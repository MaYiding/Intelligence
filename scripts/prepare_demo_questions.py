"""Record the report and every participating speaker's answers via the real local API."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
from pathlib import Path
import re
import time

import httpx

from mirofish_intel.simulate import ROLE_QUESTIONS, complete_sentence, validate_claims, validate_business_terms

ROOT = Path(__file__).resolve().parents[1]
QUESTIONS = {
    'report': ['企业的 AI 投入有哪些可核查的业务成效？请举两个不同场景的例子，并说明证据边界。',
               '请用表格列出三项可继续跟踪的经营信号，分别说明原文依据和验证办法。',
               '如果只能继续核实两件事，哪些信息最可能改变报告的结论？请用有序列表回答。',
               '从采用到付费再到回本，哪些环节最容易被误读？请结合报告中的企业案例解释。'],
    'role': list(ROLE_QUESTIONS),
}


def capture(report_id, target, jobs, wait):
    if target.resolve() != target or not target.is_relative_to(ROOT):
        raise ValueError('请将输出放在本地项目目录中')
    target.parent.mkdir(parents=True, exist_ok=True)
    with httpx.Client(base_url='http://127.0.0.1:8600/api/v1', timeout=210, trust_env=False) as api:
        while True:
            report = api.get('/report/' + report_id).raise_for_status().json()['data']
            if not wait or report['status'] != 'running':
                break
            time.sleep(3)
        if report['status'] != 'completed' or report.get('error'):
            raise RuntimeError(report.get('error') or '报告还未就绪')
        sim = api.get('/simulation/' + report['simulation_id']).raise_for_status().json()['data']
        profiles = [p['id'] for p in sim['profiles']]
        if not set(profiles) == {t['agent_id'] for t in sim['turns']}:
            raise ValueError('存在未参与推演的个人')
        version = report['payload']['entries'][-1]['timestamp']
        data = {'report_id': report_id, 'version': version, **{
            kind: [{'question': q, 'replies': {}} for q in questions] for kind, questions in QUESTIONS.items()}}
        if target.exists():
            existing = json.loads(target.read_text())
            if (existing.get('report_id') == report_id and existing.get('version') == version and
                    all([item['question'] for item in existing[k]] == qs for k, qs in QUESTIONS.items())):
                data = existing

        def save():
            temporary = target.with_suffix('.partial')
            if temporary.resolve() != temporary:
                raise ValueError('临时文件不能使用链接')
            temporary.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
            temporary.replace(target)

        def respond(role, question):
            payload = {'question': question}
            if role != 'report':
                payload['agent_id'] = role
            failure = None
            for attempt in range(3):
                try:
                    response = api.post('/report/' + report_id + '/questions', json=payload)
                    item = response.json()
                    if not item.get('success'):
                        raise ValueError(item.get('error', '无法读取回答'))
                    reply = item['data']
                    answer = reply['answer']
                    if (not reply.get('citations') or not (complete_sentence(answer) or answer.endswith('|'))
                            or re.search(r'seg_|武汉大学|肖某某|mirofish|qwen|\bjev\b', answer, re.I)):
                        raise ValueError('未得到可回查的完整回答')
                    validate_claims(answer)
                    validate_business_terms(answer)
                    if role != 'report':
                        source = next(t['citations'][0] for t in sim['turns'] if t['agent_id'] == role)
                        if source not in reply['citations']:
                            raise ValueError('回答缺少本人发言依据')
                    return reply
                except (ValueError, httpx.HTTPError) as exc:
                    failure = exc
                    time.sleep(1 + attempt)
            raise ValueError(f'{role} 的回答未通过检查，{failure}')

        missed = []
        tasks = {}
        with ThreadPoolExecutor(max_workers=jobs) as pool:
            for kind, roles in [('report', ['report']), ('role', profiles)]:
                for row in data[kind]:
                    for role in roles:
                        if role not in row['replies']:
                            tasks[pool.submit(respond, role, row['question'])] = row, role
            for i, job in enumerate(as_completed(tasks), 1):
                row, role = tasks[job]
                try:
                    row['replies'][role] = job.result()
                except Exception as exc:
                    missed.append(str(exc))
                if i % 20 == 0 or i == len(tasks):
                    print(f'{i}/{len(tasks)}，待重试 {len(missed)}', flush=True)
                    save()
        if missed:
            raise RuntimeError(missed[:8])
        save()
        print('已保存完整问答', target)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--report-id', required=True)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--jobs', type=int, default=10)
    parser.add_argument('--wait', action='store_true')
    args = parser.parse_args()
    dest = args.output or Path('data/state/full-20261220') / (args.report_id + '-questions.json')
    capture(args.report_id, ROOT / dest, min(16, max(1, args.jobs)), args.wait)
