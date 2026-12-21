"""Capture a completed, internally consistent local run without starting new jobs."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re

import httpx

from mirofish_intel.participants import BLOCKED_COPY
from mirofish_intel.simulate import complete_sentence, numbers_supported, opening, validate_claims, validate_business_terms

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT / 'data/state/full-20261220'


def local(path):
    path = ROOT / path
    if path.resolve() != path or not path.is_relative_to(ROOT):
        raise ValueError('请使用项目内的实际路径')
    return path


def verify_capture(snapshot):
    sim, report = snapshot['simulation'], snapshot['report']
    body, plan = report['payload'], sim['preparation']['payload']
    turns, posts = sim['turns'], plan['initial_posts']
    people = plan['profiles']
    if not (sim['status'] == report['status'] == 'completed' and not report.get('error') and
            report['report_id'] == sim['report_id'] and report['simulation_id'] == sim['simulation_id']):
        raise ValueError('报告与推演版本不一致或任务尚未完成')
    if not (len(people) == len(turns) == len({p['name'] for p in people}) ==
            len({t['agent_id'] for t in turns}) == len({opening(t['statement']) for t in turns})):
        raise ValueError('存在未参与的角色、重复姓名或重复发言')
    if not (len(posts) == len({o['url'] for o in posts}) == len({o['title'] for o in posts})
            and {o['source'] for o in posts} == {org['name'] for org in plan['publishers']}):
        raise ValueError('机构和原文未一一对应')
    if len(body.get('sections', [])) < 8 or len(body['report']) < 4000 or not body.get('entries'):
        raise ValueError('请导出经过检索和复核的完整报告')
    if BLOCKED_COPY.search(json.dumps([plan, turns, body, snapshot.get('questions')], ensure_ascii=False)):
        raise ValueError('发现不适合公开展示的说明文字')
    if snapshot.get('questions') is not None:
        for group in ('report', 'role'):
            for row in snapshot['questions'][group]:
                for role, reply in row['replies'].items():
                    text, keys = reply['answer'], reply['citations']
                    plain = re.sub(r'^\s*\d+[.、)](?!\d)\s*|〔证据 \d+〕', '', text, flags=re.M)
                    labels = set(map(int, re.findall(r'〔证据 (\d+)〕', text)))
                    if (not keys or labels != set(range(1, len(keys)+1))
                            or not numbers_supported(plain, [snapshot['evidence'][k] for k in keys])):
                        raise ValueError(f'{role} 的回答未通过引文核对')
                    validate_claims(text)
                    validate_business_terms(text)
    for row in turns:
        if not complete_sentence(row['statement']) or not numbers_supported(
                re.sub('〔证据 [0-9]+〕', '', row['statement']), [snapshot['evidence'][k] for k in row['citations']]):
            raise ValueError('推演文本不完整或数字缺少依据')


def capture(simulation, questions=None):
    with httpx.Client(base_url='http://127.0.0.1:8600/api/v1', timeout=120, trust_env=False) as client:
        def get(path):
            return client.get(path).raise_for_status().json()['data']
        sim = get('/simulation/' + simulation)
        rep = get('/report/' + sim['report_id'])
        plan = sim['preparation']['payload']
        config = get('/simulation/' + simulation + '/config')
        # The plan already stores each article once.
        environment = config['config']
        environment['event_config'].pop('initial_posts', None)
        environment['summary'] = config['summary']
        keys = set(plan['citations'] + plan['initial_evidence_ids'] + rep['payload']['citations'])
        for record in rep['payload']['entries']:
            keys.update(record.get('ids', []))
        if questions is not None:
            if (questions['report_id'] != rep['report_id'] or
                    questions['version'] != rep['payload']['entries'][-1]['timestamp']):
                raise ValueError('问答的生成批次与报告不符')
            for kind in ('report', 'role'):
                expected = {'report'} if kind == 'report' else {p['id'] for p in plan['profiles']}
                rows = questions[kind]
                if len({row['question'] for row in rows}) != len(rows) or len(rows) < 2:
                    raise ValueError('示例问题缺少或重复')
                for row in rows:
                    if set(row['replies']) != expected:
                        raise ValueError('存在缺少预录回答的角色')
                    for reply in row['replies'].values():
                        keys.update(reply['citations'])
        evidence = {k: get(f"/graph/{sim['graph_id']}/evidence/{k}") for k in sorted(keys)}
        snapshot = {'question': plan['study_question'], 'simulation': sim, 'report': rep, 'evidence': evidence,
                    'mock_environment': environment, 'questions': questions}
        verify_capture(snapshot)
        return snapshot


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--simulation', required=True)
    parser.add_argument('--output', type=Path, default=STATE / 'company-ai-current.json')
    parser.add_argument('--questions', type=Path)
    args = parser.parse_args()
    target = local(args.output)
    questions = json.loads(local(args.questions).read_text()) if args.questions else None
    snapshot = capture(args.simulation, questions)
    target.write_text(json.dumps(snapshot, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(target, len(snapshot['simulation']['turns']), len(snapshot['evidence']))


if __name__ == '__main__':
    main()
