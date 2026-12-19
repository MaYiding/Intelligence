"""Project the admitted evidence into a deterministic, provenance-bearing graph."""
from __future__ import annotations

from collections import Counter

from ..replay import canonical, fp
from ..run import now


def project_graph(db, project_id: str, processed: dict, docs: list[dict]) -> dict:
    docs = {d['doc_id']: d for d in docs}
    rows = {segment['id']: (segment, fact, gate) for segment, fact, gate in
            zip(processed['segments'], processed['facts'], processed['gates'], strict=True)}
    nodes, edges, evidence, decisions = {}, {}, {}, {}

    def node(ident, name, kind, summary='', **attributes):
        nodes.setdefault(ident, {'uuid': ident, 'name': name, 'labels': ['Entity', kind],
                                 'summary': summary, 'attributes': attributes})
        return ident

    def edge(src, dst, kind, quote, evidence_id):
        ident = 'edge_' + fp(src, dst, kind, quote)
        current = edges.setdefault(ident, {'uuid': ident, 'source_node_uuid': src, 'target_node_uuid': dst,
                                           'name': kind, 'fact_type': kind, 'fact': quote, 'evidence_ids': []})
        if evidence_id not in current['evidence_ids']:
            current['evidence_ids'].append(evidence_id)

    for leader, members in processed['events'].items():
        event_id = 'event_' + fp(leader)
        admitted = [member for member in members if rows[member['segment_id']][2]['admitted']]
        decisions[event_id] = {'title': rows[leader][0]['title'], 'admitted': bool(admitted), 'members': [
            {**member, **rows[member['segment_id']][2], 'title': rows[member['segment_id']][0]['title'],
             'source': docs[rows[member['segment_id']][0]['doc_id']]['source_name']}
            for member in members]}
        if not admitted:
            continue
        primary = rows[admitted[0]['segment_id']][0]
        node(event_id, primary['title'], '事件', primary['text'][:250],
             收录证据=len(admitted), 来源数量=len({rows[m['segment_id']][0]['doc_id'] for m in admitted}))
        for member in admitted:
            segment, facts, gate = rows[member['segment_id']]
            doc = docs[segment['doc_id']]
            evid = segment['id']
            evidence[evid] = {'id': evid, 'event_id': event_id, 'title': doc['title'], 'url': doc['url'],
                              'source': doc['source_name'], 'published_at': doc['published_at'],
                              'quote': segment['text'], 'sentences': [segment['start'], segment['end']],
                              'metrics': facts['metrics'], 'dates': facts['dates'], 'score': gate['score']}
            source = node(segment['doc_id'], doc['title'], '资料', '', 来源=doc['source_name'],
                          发布时间=doc['published_at'] or '未知', 链接=doc['url'] or '')
            edge(event_id, source, '报道来源', segment['text'][:320], evid)
            known = {}
            for entity in facts['entities']:
                name, kind = entity['name'], entity['type']
                ident = node('entity_' + fp(name, kind), name, kind)
                known[name] = ident
                known[entity['evidence']] = ident
                edge(ident, event_id, '出现在事件', entity['evidence'], evid)
            for relation in facts['relations']:
                participants = []
                for name in (relation['subject'], relation['object']):
                    ident = known.get(name) or node('entity_' + fp(name, '实体'), name, '实体')
                    edge(ident, event_id, '出现在事件', relation['evidence'], evid)
                    participants.append(ident)
                if participants[0] != participants[1]:
                    edge(*participants, relation['relation'], relation['evidence'], evid)

    node_list = sorted(nodes.values(), key=lambda n: (n['labels'][-1] != '事件', n['uuid']))
    edge_list = sorted(edges.values(), key=lambda e: e['uuid'])
    types = dict(Counter(n['labels'][-1] for n in node_list))
    data = {'nodes': node_list, 'edges': edge_list, 'node_count': len(nodes), 'edge_count': len(edges),
            'event_count': types.get('事件', 0), 'node_types': types, 'evidence': evidence, 'decisions': decisions}
    digest = fp('graph-v1', data)
    graph_id = 'graph_' + fp(project_id, digest)
    data.update(graph_id=graph_id, fingerprint=digest)
    db.execute('INSERT OR IGNORE INTO graph_snapshots VALUES (?,?,?,?,?,?,?,?)',
               (graph_id, project_id, len(nodes), len(edges), data['event_count'], canonical(data), digest, now()))
    return data
