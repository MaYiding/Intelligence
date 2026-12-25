"""Export the complete offline console from an existing read-only intelligence run."""
from __future__ import annotations

import argparse
import gzip
import json
import sqlite3
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'backend'))
from mirofish_intel.config import Settings
from mirofish_intel.pipeline.trace import read_review, read_trace
from mirofish_intel.store.db import DB
from sync_mock_snapshot import public_data, verify_capture
from public_data import mask_contacts


def read(path):
    if path.resolve() != path:
        raise ValueError('请使用项目内的实际文件路径')
    return json.loads(path.read_text(encoding='utf-8'))


def dump(obj):
    return mask_contacts(json.dumps(obj, ensure_ascii=False, separators=(',', ':'))).encode()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--state', default='data/state')
    parser.add_argument('--case', default='company-ai-current.json')
    parser.add_argument('--questions', default=None)
    args = parser.parse_args()
    root = ROOT / args.state
    target = ROOT / 'frontend/src/mock/data'
    for path in (target, root, root / 'intel.db', root / args.case):
        if path.resolve() != path or not path.is_relative_to(ROOT):
            parser.error('请使用项目内的实际路径')
    snapshot = read(root / args.case)
    sim = snapshot['simulation']
    conn = sqlite3.connect((root / 'intel.db').as_uri() + '?mode=ro', uri=True)
    conn.row_factory = sqlite3.Row
    db = DB(conn)
    db.execute('BEGIN')
    project = dict(db.one('SELECT * FROM projects WHERE project_id=?', (sim['project_id'],)))
    if project['graph_id'] != sim['graph_id'] or sim['report_id'] != snapshot['report']['report_id']:
        raise ValueError('图谱、项目或报告版本不一致')
    graph = json.loads(db.scalar('SELECT data FROM graph_snapshots WHERE graph_id=? AND project_id=?',
                                 (sim['graph_id'], sim['project_id'])))
    companies = {c['slug']: c for c in read(ROOT / 'data/corpus/manifest.json')['companies']}
    settings = Settings.load()
    trace = read_trace(db, project, graph, companies, (settings.jev_model, settings.jev_base_url))
    totals = trace['totals']
    if totals['facts'] != totals['segments']:
        raise ValueError('图谱对应的抽取产物不完整，请核对判断模型和版本')
    review = read_review(root, sim['graph_id'])
    assessment = read(root / 'archive-review-summary.json')
    linkage = read(root / 'archive-review-linkage.json')
    if (len(review) != assessment['reviewed'] or linkage['graph_id'] != sim['graph_id']
            or assessment['project_id'] != project['project_id']):
        raise ValueError('复审资料不匹配')
    if any(graph['evidence'].get(k) != v for k, v in snapshot['evidence'].items()):
        raise ValueError('推演引用与图谱不匹配')
    usage = [dict(r) for r in db.all("""
        SELECT stage,SUM(1-cached) AS new_requests,SUM(cached) AS cached_requests,
               SUM(prompt_tokens) AS prompt_tokens,SUM(completion_tokens) AS completion_tokens,
               ROUND(SUM(cost_usd),8) AS cost_usd
        FROM usage_ledger JOIN runs USING(run_id) WHERE project_id=?
        AND kind IN ('intel','archive_extract_gate','archive_extract_repair')
        GROUP BY stage ORDER BY stage""", (sim['project_id'],))]
    project.update(document_count=totals['documents'], company_count=totals['companies'], generation_ready=True,
                   archive_review={'assessment': assessment, 'linkage': linkage},
                   totals=totals, processing_usage=usage, companies=trace['companies'])
    snapshot['project'] = project
    snapshot['graph'] = {k: graph[k] for k in ('graph_id', 'node_count', 'edge_count', 'event_count', 'node_types')}
    if args.questions:
        snapshot['questions'] = read(root / args.questions)
    if not snapshot.get('questions'):
        raise ValueError('请使用包含完整问答的快照，或提供 --questions')
    if (snapshot['questions']['report_id'] != sim['report_id'] or
            snapshot['questions']['version'] != snapshot['report']['payload']['entries'][-1]['timestamp']):
        raise ValueError('问答与报告版本不一致')
    snapshot = public_data(snapshot)
    verify_capture(snapshot)
    # The small manifest carries only the evidence used by the plan, turns, report and answers.
    # The four independent compressed resources are loaded as needed by the static demo.
    evidence = graph.pop('evidence')
    graph.pop('decisions')
    with TemporaryDirectory(dir=target) as temp:
        tmp = Path(temp)
        for name, data in [('graph', graph), ('evidence', evidence), ('trace', trace), ('review', review)]:
            payload = gzip.compress(dump(data), compresslevel=6, mtime=0)
            (tmp / (name + '.json.gz')).write_bytes(payload)
            print(f'{name}: {len(payload):,} bytes', flush=True)
        (tmp / 'company-ai.json').write_bytes(dump(snapshot) + b'\n')
        for path in tmp.iterdir():
            path.replace(target / path.name)
    db.close()
    print(totals)


if __name__ == '__main__':
    main()
