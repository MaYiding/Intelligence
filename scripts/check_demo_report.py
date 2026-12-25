"""Check the static report against the packaged evidence. No server or model is needed."""
from __future__ import annotations

import gzip
import json
from pathlib import Path
import re

DATA = Path(__file__).resolve().parents[1] / 'frontend/src/mock/data'
LABEL = re.compile(r'〔证据 ([1-9]\d*)〕')
HAN = re.compile(r'[\u3400-\u4dbf\u4e00-\u9fff]')
SUBHEADING = re.compile(r'^###\s+(.+)$', re.M)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def body_stats(sections):
    """Same count as the reader. Exclude headings, table cells, quotations and repeated prose."""
    seen = set()
    headings = []
    for section in sections:
        headings.extend(SUBHEADING.findall(section['content']))
        for line in section['content'].splitlines():
            if line.lstrip().startswith(('#', '|', '>')):
                continue
            text = ''.join(HAN.findall(LABEL.sub('', line)))
            if not text:
                continue
            require(text not in seen or len(text) < 40, f'正文段落重复，起始内容为 {text[:24]}')
            seen.add(text)
    require(len(headings) == len(set(headings)), '小节标题重复')
    return sum(map(len, seen)), len(headings)


def search(evidence, terms):
    """Run the same literal, case-insensitive OR search used to prepare the replay."""
    require(terms and all(term.strip() for term in terms), '缺少检索词')
    pattern = re.compile('|'.join(map(re.escape, terms)), re.I)
    return {key for key, item in evidence.items() if pattern.search(item['quote'])}


def load_data(name):
    path = DATA / name
    require(path.resolve() == path, '演示资料路径异常')
    with (gzip.open if name.endswith('.gz') else open)(path, 'rt', encoding='utf-8') as stream:
        return json.load(stream)


def verify_report(snapshot, evidence=None):
    report, simulation = snapshot['report'], snapshot['simulation']
    body, outline = report['payload'], report['outline']
    sections, citations, entries = body['sections'], body['citations'], body['entries']
    embedded = snapshot['evidence']
    if evidence is None:
        evidence = load_data('evidence.json.gz')
    require(len(sections) >= 12 and sections == outline['sections'], '正文章节与目录不符')
    titles = [s['title'] for s in sections]
    require(len(set(titles)) == len(titles) and entries[0]['headings'] == titles, '提纲与章节不符')
    require(entries[0]['text'] == snapshot['question'] == simulation['preparation']['payload']['study_question'],
            '研究问题与推演主题不符')
    require(body['report'] == '\n\n'.join(f"## {s['title']}\n\n{s['content']}" for s in sections), '合稿顺序不符')
    require(len(citations) == len(set(citations)) and
            list(dict.fromkeys(map(int, LABEL.findall(body['report'])))) == list(range(1, len(citations) + 1)),
            '引用须按首次出现的顺序编号，且不能包含未引用的原文')
    require(all(k in embedded and embedded[k] == evidence.get(k) for k in citations), '原文片段与静态资料不符')
    chars, headings = body_stats(sections)
    require(chars >= 30000 and headings >= 36, '演示长报告内容不完整')
    searches = [e for e in entries if e['action'] == 'search']
    actions = ['plan', 'index'] + ['search'] * len(searches) + ['verify']
    actions += ['draft', 'review', 'chapter'] * len(sections) + ['complete']
    require(len(searches) >= 8 and actions == [e['action'] for e in entries], '报告回放缺少检索、撰写或复核阶段')
    require(len({tuple(e['query']) for e in searches}) == len(searches), '检索条件重复')
    require(entries[1]['indexed'] == len(evidence), '本地索引数量与回放不一致')
    selected = set()
    for item in searches:
        hits = search(evidence, item['query'])
        require(item['hits'] == len(hits) and item['distinct'] == len({evidence[k]['url'] for k in hits}),
                item['title'] + ' 的命中数或报道数与重新检索结果不一致')
        require(item['ids'] and set(item['ids']) <= hits, item['title'] + ' 中存在未命中的材料')
        selected.update(item['ids'])
    require(set(citations) <= selected, '正文用了未检索到的资料')
    check = next(e for e in entries if e['action'] == 'verify')
    turns = {t['agent_id']: t for t in simulation['turns']}
    require(check['turn_ids'] == list(turns) and check['checked'] == len(turns), '发言人名单与核对数量不一致')
    selected_speakers = {who for s in sections for who in s['turn_ids']}
    require(check['selected'] == len(selected_speakers) and
            check['articles'] == len(simulation['preparation']['payload']['initial_posts']), '发言或初始报道统计不符')
    positions = {key: i for i, key in enumerate(citations, 1)}
    for item in entries:
        ids = item.get('ids', [])
        require(set(ids) <= embedded.keys(), '回放含有无法打开的原文')
        if ids:
            require(len(set(ids)) == len(ids) == len(item['labels']) and all(
                    k in positions and label == f"证据 {positions[k]} · {embedded[k]['title']}"
                    for k, label in zip(ids, item['labels'])), '回放证据编号或标题与原文不符')
    records = [e for e in entries if 'chapter' in e]
    figures = 0
    for i, section in enumerate(sections):
        title = section['title']
        refs = list(dict.fromkeys(map(int, LABEL.findall(section['content']))))
        ids = [citations[n-1] for n in refs]
        require(refs and SUBHEADING.search(section['content']), title + ' 缺少小节或原文')
        voices = section['turn_ids']
        require(voices and len(voices) == len(set(voices)) and all(
            who in turns and set(turns[who]['citations']) <= set(ids) for who in voices),
            title + ' 的模拟发言与本章引用不符')
        draft, review, final = records[i*3:(i+1)*3]
        require(all(e['chapter'] == i and title in e['title'] for e in (draft, review, final)),
                title + ' 的撰写顺序或标题不符')
        require(draft['headings'] == SUBHEADING.findall(section['content']) and final['text'] == section['takeaway'],
                title + ' 的小节或定稿摘要与回放不符')
        require(set(ids) <= set(draft['ids']) <= selected and review['ids'] == final['ids'] == ids,
                title + ' 的检索、核对和引用不符')
        require(review.get('turn_ids') == voices and final['characters'] == body_stats([section])[0],
                title + ' 的复核发言或字数不符')
        if figure := section.get('figure'):
            figures += 1
            require(len(figure['rows']) >= 2 and all(r['ref'] in refs and 0 < r['value'] <= figure['max']
                    and str(r['value']) in embedded[citations[r['ref']-1]]['quote'] for r in figure['rows']),
                    title + ' 的图表数据缺少原文')
    require(figures >= 2 and len(outline['highlights']) == 3, '缺少摘要指标或对比图表')
    for metric in outline['highlights']:
        require(1 <= metric['ref'] <= len(citations), '摘要没有可用出处')
        quote = embedded[citations[metric['ref']-1]]['quote']
        require(all(x in quote for x in re.findall(r'\d+(?:\.\d+)?|[一二三四五六七八九]成', metric['value'])),
                '摘要数字与引用不匹配')
    end = entries[-1]
    require((end['characters'], end['subsections'], end['sources']) == (chars, headings, len(citations)),
            '汇总信息与实际报告不符')
    questions = snapshot['questions']
    require(questions['version'] == end['timestamp'] and questions['report_id'] == report['report_id'],
            '报告和问答版本不符')
    require(len({item['question'] for item in questions['report']}) == len(questions['report']) >= 8,
            '示例问题缺失或重复')
    for item in questions['report']:
        reply = item['replies']['report']
        require(reply['citations'] and set(reply['citations']) <= set(citations), '追问使用了不在报告中的证据')
        require(set(map(int, LABEL.findall(reply['answer']))) == set(range(1, len(reply['citations'])+1)),
                '追问的局部引用编号不完整')
    return (f"离线报告核对通过，{len(sections)} 章、{headings} 节、正文 {chars:,} 字、"
            f"{len(citations)} 条引文、{len(searches)} 次检索、{len(entries)} 步、"
            f"{len(questions['report'])} 个预录追问。")


if __name__ == '__main__':
    print(verify_report(load_data('company-ai.json')))
