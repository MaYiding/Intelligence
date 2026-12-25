"""Publish a verified run to the local, offline demo. Keep unchanged graph archives intact."""
from __future__ import annotations

import argparse
import gzip
import json
from pathlib import Path

from capture_demo import ROOT, capture, local, verify_capture
from public_data import mask_contacts

SNAPSHOT = ROOT / 'frontend/src/mock/data/company-ai.json'


def public_data(value):
    if isinstance(value, dict):
        return {k: public_data(v) for k, v in value.items() if k not in
                {'provider', 'model', 'resolved_model', 'by_model', 'base_url', 'api_key',
                 'key_hint', 'authorization', 'file_name', 'state_dir', 'corpus_dir', 'http_proxy'}}
    if isinstance(value, list):
        return [public_data(v) for v in value]
    return mask_contacts(value) if isinstance(value, str) else value


def combine_usage(rows):
    # Earlier snapshots grouped by stage and supplier. Only process totals belong in the UI.
    result = {}
    for row in rows:
        stage = row['stage']
        counts = result.setdefault(stage, {'stage': stage})
        for key in ('new_requests', 'cached_requests', 'prompt_tokens', 'completion_tokens', 'cost_usd'):
            counts[key] = counts.get(key, 0) + (row.get(key) or 0)
        counts['cost_usd'] = round(counts['cost_usd'], 8)
    return [result[key] for key in sorted(result)]


def publish(sim_id, question_file):
    dest = local(SNAPSHOT)
    original = json.loads(dest.read_text())
    qa = json.loads(local(question_file).read_text())
    snapshot = capture(sim_id, qa)
    if not (original['graph']['graph_id'] == original['project']['graph_id'] == snapshot['simulation']['graph_id']
            and original['project']['project_id'] == snapshot['simulation']['project_id']):
        raise ValueError('图谱或语料版本有变化，请先重新导出完整数据包')
    with gzip.open(local(dest.with_name('evidence.json.gz')), 'rt', encoding='utf-8') as stream:
        evidence = json.load(stream)
    if any(evidence.get(k) != public_data(v) for k, v in snapshot['evidence'].items()):
        raise ValueError('演示原文与真实版本不匹配')
    snapshot.update(project=original['project'], graph=original['graph'])
    snapshot['project']['processing_usage'] = combine_usage(snapshot['project']['processing_usage'])
    snapshot = public_data(snapshot)
    verify_capture(snapshot)
    tmp = local(dest.with_suffix('.partial'))
    tmp.write_text(json.dumps(snapshot, ensure_ascii=False, separators=(',', ':')) + '\n')
    tmp.replace(dest)
    report = snapshot['report']['payload']
    print(f"{len(snapshot['simulation']['profiles'])} 人，{len(snapshot['simulation']['turns'])} 条发言，"
          f"{len(report['sections'])} 章，{len(report['citations'])} 份报告引文，{len(report['entries'])} 步记录")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--simulation', required=True)
    parser.add_argument('--questions', required=True, type=Path)
    args = parser.parse_args()
    publish(args.simulation, args.questions)
