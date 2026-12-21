"""Read the exact inputs and intermediate model outputs of a saved graph. No model calls."""
from __future__ import annotations

import json
from collections import Counter, defaultdict
from pathlib import Path

from ..replay import work_key
from .params import PipelineParams


def read_review(root: Path, graph_id: str) -> list:
    path = root / 'legacy-event-reconciliation.jsonl'
    if path.resolve() != path or not path.is_file():
        return []
    fields = ('mention_id', 'title', 'historical_status', 'historical_invalid_reason', 'verdict',
              'linkage', 'quotes', 'source_name', 'published_at', 'frame', 'document_ids',
              'evidence_ids', 'claims_probability', 'event_probability', 'url', 'quote_status')
    with path.open(encoding='utf-8') as stream:
        return [{k: item.get(k) for k in fields} for line in stream if line.strip()
                and (item := json.loads(line)).get('graph_id') == graph_id]


def read_trace(db, project, graph, companies, judge_key):
    """Use the gate's dependency fingerprint, never the most recent extract for an ID."""
    params = PipelineParams()
    docs = [dict(row) for row in db.all('''
        SELECT doc_id,company_slug AS slug,title,source_name AS source,published_at AS date,
               url,origin,content FROM corpus_docs JOIN project_docs USING(doc_id)
        WHERE project_id=? ORDER BY published_at DESC, doc_id''', (project['project_id'],))]
    docs_by_id = {d['doc_id']: d for d in docs}
    counts = Counter(d['slug'] for d in docs if d['slug'])
    member_map = {}
    groups = {}
    for event, decision in graph['decisions'].items():
        group = []
        for member in decision['members']:
            sid = member['segment_id']
            if sid in member_map:
                raise ValueError('事件成员重复')
            member_map[sid] = member
            group.append(sid)
        groups[event] = {'title': decision['title'], 'admitted': decision['admitted'], 'ids': group}
    facts = {}
    for row in db.all("SELECT item_id,work_key,payload FROM artifacts WHERE stage='extract' AND status='done'"):
        sid = row['item_id'].partition(':')[0]
        if sid not in member_map:
            continue
        gate_key = work_key(params.version, judge_key,
                            (params.gate_weights, params.gate_threshold, params.gate_min_focus),
                            (sid, project['requirement']), [row['work_key']])
        if gate_key == member_map[sid]['key']:
            data = json.loads(row['payload'])['value']
            facts[sid] = {key: data[key] for key in ('entities', 'relations', 'dates', 'metrics')}
    segments = {}
    event_by_id = {sid: event for event, group in groups.items() for sid in group['ids']}
    for row in db.all("SELECT item_id,payload FROM artifacts WHERE stage='segment' AND status='done'"):
        if row['item_id'].partition(':')[0] not in docs_by_id:
            continue
        for part in json.loads(row['payload'])['value']:
            sid = part['id']
            member = member_map.get(sid)
            if not member or sid in segments:
                continue
            record = {key: part[key] for key in ('id', 'doc_id', 'text', 'start', 'end', 'cut_prob')}
            record.update({key: member[key] for key in ('leader', 'reason', 'criteria', 'score', 'admitted')})
            record.update(event=event_by_id[sid], facts=facts.get(sid),
                          candidates=[[item['leader'], item['probability'], item['similarity']]
                                      for item in member['candidates']])
            segments[sid] = record
    if segments.keys() != member_map.keys():
        raise ValueError('缺少与图谱一致的原始事件片段')
    if {sid for sid, part in segments.items() if part['admitted']} != graph['evidence'].keys():
        raise ValueError('入库判定与图谱证据不一致')
    by_document = defaultdict(list)
    for item in segments.values():
        by_document[item['doc_id']].append(item['id'])
    for doc in docs:
        doc['ids'] = sorted(by_document[doc['doc_id']], key=lambda key: segments[key]['start'])
    totals = dict(documents=len(docs), news=sum(d['origin'] == 'corpus' for d in docs),
                  supplements=sum(d['origin'] == 'upload' for d in docs), companies=len(counts),
                  segments=len(segments), groups=len(groups), admitted=graph['event_count'],
                  evidence=len(graph['evidence']), nodes=len(graph['nodes']), edges=len(graph['edges']),
                  facts=len(facts), relations=sum(len(v['relations']) for v in facts.values()),
                  multi_source=sum(len({segments[i]['doc_id'] for i in g['ids']}) > 1 for g in groups.values()))
    return dict(graph_id=graph['graph_id'], docs=docs, segments=segments, groups=groups,
                companies=[{'slug': slug, 'name': companies.get(slug, {}).get('name', slug),
                            'article_count': n} for slug, n in sorted(counts.items())],
                totals=totals, params=params.as_dict(), requirement=project['requirement'])
