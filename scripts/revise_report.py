"""Validate an editorial revision of a live report against its original graph.

Input is a project-local JSON object with report_id, version and sections. The
original model run, search logs and evidence order are retained. This command
does not initialise a service, submit generation jobs or modify graph records.
The offline long-form edition has its own outline and retrieval trace. Validate
that snapshot with check_demo_report.py, independently of this live schema.
"""
from __future__ import annotations

import argparse
from contextlib import closing
import json
from pathlib import Path
import re
import sqlite3

from capture_demo import local
from mirofish_intel.config import Settings
from mirofish_intel.participants import BLOCKED_COPY
from mirofish_intel.replay import canonical
from mirofish_intel.research import CHAPTERS, check_chapter, verify_chapter_figures
from mirofish_intel.run import now
from mirofish_intel.simulate import validate_report_semantics

LABEL = re.compile(r'〔证据 ([1-9]\d*)〕')


def revise(original, sections, evidence):
    body = json.loads(canonical(original))
    entries, ids = body['entries'], body['citations']
    if (not entries or entries[-1]['action'] != 'complete'
            or [s['title'] for s in sections] != [c[0] for c in CHAPTERS]
            or [s['title'] for s in sections] != [s['title'] for s in original['sections']]):
        raise ValueError('校读稿必须保留原报告的完整章节与标题')
    if [e['action'] for e in entries] != (
            ['plan', 'index'] + ['search'] * 6 + ['verify'] + ['draft', 'review', 'chapter'] * len(sections) + ['complete']):
        raise ValueError('原报告缺少完整检索与复核记录')
    sources = [evidence[key] for key in ids]
    changed = 0
    for i, section in enumerate(sections):
        content = section['content'].strip()
        if not content or BLOCKED_COPY.search(content) or re.search(r'\[E\d+\]|seg_|〔(?!证据 [1-9]\d*〕)', content):
            raise ValueError('正文有内部标记或无效编号')
        if i == 6 and '模拟' not in content:
            raise ValueError('推演意见须明确标注为模拟')
        text = LABEL.sub(r'[E\1]', content)
        check_chapter(text, sources, table=i == len(sections) - 1)
        verify_chapter_figures(text, sources)
        draft, record = entries[9 + 3*i], entries[11 + 3*i]
        numbers = list(dict.fromkeys(map(int, LABEL.findall(content))))
        used = [ids[n-1] for n in numbers]
        if draft.get('chapter') != i or record.get('chapter') != i or not set(used) <= set(draft['ids']):
            raise ValueError(f"章节“{section['title']}”使用了原检索范围之外的材料")
        record.update(ids=used, labels=[f"证据 {n} · {sources[n-1]['title']}" for n in numbers],
                      note=f'{len(used)} 条引用')
        changed += content != body['sections'][i]['content']
        body['sections'][i]['content'] = content
    if not changed:
        raise ValueError('没有需要更新的章节')
    markdown = '\n\n'.join(f"## {s['title']}\n\n{s['content']}" for s in body['sections'])
    if list(dict.fromkeys(map(int, LABEL.findall(markdown)))) != list(range(1, len(ids)+1)):
        raise ValueError('校读必须保留引用次序与全部原始出处')
    validate_report_semantics(markdown)
    body['report'] = markdown
    entries[-1].update(
        note=f'{len(sections)} 章 · {len(ids)} 条原文', timestamp=now(),
        text=f"正文共 {len(re.findall('[一-龥]', markdown)):,} 个汉字，涉及 {len({s['source'] for s in sources})} 个发布来源。"
             '已逐章校读业务主体、统计期间和计量单位，保留原始检索记录。')
    return body


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('revision', type=Path)
    parser.add_argument('--publish', action='store_true', help='校验通过后，备份原稿并发布')
    args = parser.parse_args()
    revision = json.loads(local(args.revision).read_text())
    report_id = revision['report_id']
    if not re.fullmatch(r'report_[a-z0-9]+', report_id):
        raise ValueError('报告编号格式错误')
    path = local(Settings.load().state_dir / 'intel.db')
    mode = 'rw' if args.publish else 'ro'
    with closing(sqlite3.connect(path.as_uri() + '?mode=' + mode, uri=True, timeout=10)) as db:
        row = db.execute("""SELECT r.payload, s.graph_id FROM reports r JOIN simulations s USING(simulation_id)
                            WHERE r.report_id=? AND r.status='completed' AND s.status='completed'""",
                         (report_id,)).fetchone()
        if not row:
            raise ValueError('请指定已完成的推演报告')
        raw, graph_id = row
        original = json.loads(raw)
        if original['entries'][-1]['timestamp'] != revision['version']:
            raise ValueError('报告版本已变化，请重新校读最新版本')
        evidence = json.loads(db.execute("SELECT json_extract(data,'$.evidence') FROM graph_snapshots WHERE graph_id=?",
                                         (graph_id,)).fetchone()[0])
        updated = revise(original, revision['sections'], evidence)
        print(updated['entries'][-1]['text'])
        if args.publish:
            with db:
                db.execute('BEGIN IMMEDIATE')
                if db.execute("SELECT 1 FROM runs WHERE status='running' LIMIT 1").fetchone():
                    raise RuntimeError('有运行中的任务，请稍后再发布')
                backup = local(path.parent / (report_id + '-before-' + updated['entries'][-1]['timestamp'].replace(':', '-') + '.json'))
                with backup.open('x', encoding='utf-8') as file:
                    file.write(raw + '\n')
                change = db.execute("UPDATE reports SET payload=? WHERE report_id=? AND status='completed' AND payload=?",
                                    (canonical(updated), report_id, raw))
                if change.rowcount != 1:
                    raise RuntimeError('报告已发生变化，取消更新')
            print('已发布', report_id, '原稿备份', backup.name)


if __name__ == '__main__':
    main()
