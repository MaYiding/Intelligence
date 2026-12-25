"""Read-only acceptance checks for the local enterprise console. Never start model jobs."""
from __future__ import annotations

import argparse
import re

import httpx

from capture_demo import verify_capture
from check_demo_report import load_data, verify_report
from mirofish_intel.participants import environment
from mirofish_intel.research import CHAPTERS, verify_chapter_figures
from mirofish_intel.simulate import (ROLE_QUESTIONS, complete_sentence, numbers_supported, opening,
                                     reject_claimed_experience, validate_claims, validate_report_semantics)

LABEL = re.compile(r'〔证据 (\d+)〕')


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_text(text, ids, excerpts, where):
    require(complete_sentence(text) or (text.strip().endswith('|') and '\n|' in text), f'{where}缺少完整结尾')
    require(not re.search(r'seg_|\[E\d+\]', text), f'{where}残留内部编号')
    labels = set(map(int, LABEL.findall(text)))
    require(ids and labels == set(range(1, len(ids) + 1)), f'{where}的引用编号与原文不匹配')
    clean = re.sub(r'^\s*\d+[.、)](?!\d)\s*', '', LABEL.sub('', text), flags=re.M)
    require(numbers_supported(clean, [excerpts[k] for k in ids]), f'{where}的数字或单位不符')
    validate_claims(text)


def check_demo(demo):
    """Verify the complete offline edition without connecting to a live service."""
    verify_capture(demo)
    evidence = load_data('evidence.json.gz')
    summary = verify_report(demo, evidence)
    sim, body, excerpts = demo['simulation'], demo['report']['payload'], demo['evidence']
    plan = sim['preparation']['payload']
    people, turns = plan['profiles'], sim['turns']
    prior = {t['agent_id']: t for t in turns}
    require(all(item == evidence.get(k) for k, item in excerpts.items()), '演示摘录与打包原文不匹配')
    require(list(prior) == [p['id'] for p in people], '角色与发言排期不符')
    require([t['platform'] for t in turns] == [['twitter', 'reddit'][i % 2] for i in range(len(turns))],
            '频道未交替发言')
    require([q['question'] for q in demo['questions']['role']] == list(ROLE_QUESTIONS), '角色问题不匹配')
    config = environment(plan, sim['rounds'])
    for channel in ('twitter_config', 'reddit_config'):
        require(demo['mock_environment'][channel] == config[channel], '频道人数或报道统计不符')
    for i, turn in enumerate(turns, 1):
        check_text(turn['statement'], turn['citations'], excerpts, f'演示发言 {i}')
        reject_claimed_experience(turn['statement'])
    check_text(body['report'], body['citations'], excerpts, '演示报告')
    validate_report_semantics(body['report'])
    sources = [excerpts[k] for k in body['citations']]
    for section in body['sections']:
        verify_chapter_figures(LABEL.sub(r'[E\1]', section['content']), sources)
    print(summary)
    answers = 0
    for kind, expected in [('report', {'report'}), ('role', {p['id'] for p in people})]:
        for item in demo['questions'][kind]:
            require(set(item['replies']) == expected, '预录回答缺少角色')
            for actor, reply in item['replies'].items():
                answers += 1
                check_text(reply['answer'], reply['citations'], excerpts, f'回答 {actor}')
                if actor != 'report':
                    reject_claimed_experience(reply['answer'])
                    require(prior[actor]['citations'][0] in reply['citations'], f'{actor} 未引用本人的报道')
    print(f'演示问答 {answers} 份，核对成功。')


def check_report(get, project, demo):
    report = get('/report/' + project['report_id'])
    sim = get('/simulation/' + report['simulation_id'])
    require(sim['graph_id'] == project['graph_id'] and sim['project_id'] == project['project_id'],
            '报告与当前资料库的图谱不一致')
    require(sim['status'] == report['status'] == 'completed' and not report.get('error'), '报告或推演未成功完成')
    plan = sim['preparation']['payload']
    turns = sim['turns']
    people = plan['profiles']
    scheduled = plan.get('schedule') == 'one-turn-per-person'
    require(people and (scheduled or len(people) == 4), '方案角色不完整')
    count = len(people) if scheduled else sim['rounds'] * len(people)
    require(len(turns) == count == len({opening(t['statement']) for t in turns}),
            '存在缺失发言或重复开场句')
    if scheduled:
        require([p['id'] for p in people] == [t['agent_id'] for t in turns], '发言顺序与角色排期不一致')
        require([t['platform'] for t in turns] == [['twitter','reddit'][i%2] for i in range(count)], '频道顺序不符')
        require({key for t in turns for key in t['citations']} == set(plan['initial_evidence_ids']), '初始报道缺失')
        prior = {}
        for person, turn in zip(people, turns, strict=True):
            start, end = person['activity_window'].split('–')
            require(start <= person['scheduled_time'] == turn['simulated_time'] <= end, '发言不在活跃时段内')
            require(turn['platform'] == person['platform'] and turn['citations'] == [person['evidence_id']],
                    '频道或引用与排期不符')
            if 'reply_to' in turn:
                parent = prior[turn['reply_to']]
                require(parent['agent_name'] == turn['reply_name'] and turn['citations'] == parent['citations'],
                        '回复与原发言不对应')
            prior[turn['agent_id']] = turn
    for n in range(1, sim['rounds'] + 1):
        group = [t for t in turns if t['round'] == n]
        require(group and abs(sum(1 if t['platform']=='twitter' else -1 for t in group)) <= 1,
                f'第 {n} 轮频道分布不均')
        if not scheduled:
            require([t['platform'] for t in group] == ['twitter', 'reddit'] * 2, f'第 {n} 轮频道顺序不符')
            require({t['agent_id'] for t in group} == {p['id'] for p in people}, f'第 {n} 轮角色不完整')
    body = report['payload']
    require(body['sections'] == report['outline']['sections'], '目录与正文不一致')
    if body.get('entries'):
        require([s['title'] for s in body['sections']] == [c[0] for c in CHAPTERS], '章节不完整')
        require([e['action'] for e in body['entries']] ==
                ['plan','index'] + ['search']*6 + ['verify'] + ['draft','review','chapter']*8 + ['complete'],
                '缺少检索、撰写或复核步骤')
        require(body['entries'][8]['turn_ids'] == [t['agent_id'] for t in turns], '报告核对的发言人不一致')
        for i, section in enumerate(body['sections']):
            ids = [body['citations'][int(n)-1] for n in LABEL.findall(section['content'])]
            record = body['entries'][11 + i*3]
            require(record['chapter'] == i and list(dict.fromkeys(ids)) == record['ids'], '章节和原文不匹配')
    else:
        require(len(body['sections']) == 4, '历史报告缺少章节')
    keys = set(body['citations']) | set(plan['citations'])
    for turn in turns:
        keys.update(turn['citations'])
    for entry in body.get('entries', []):
        keys.update(entry.get('ids', []))
    if demo:
        # The offline report is edited independently, but the two presentations
        # share the saved simulation and the underlying graph evidence.
        require(demo['simulation']['turns'] == turns and demo['simulation']['preparation'] == sim['preparation'],
                '演示快照与当前推演或环境配置不一致')
        keys.update(demo['evidence'])
    excerpts = {}
    for key in sorted(keys):
        item = get(f"/graph/{sim['graph_id']}/evidence/{key}")
        require(item['id'] == key and item['quote'].strip(), f'{key} 缺少原文')
        if demo and key in demo['evidence']:
            require(item == demo['evidence'][key], f'{key} 演示原文不一致')
        excerpts[key] = item
    for i, turn in enumerate(turns, 1):
        check_text(turn['statement'], turn['citations'], excerpts, f'发言 {i}')
    check_text(body['report'], body['citations'], excerpts, '报告')
    validate_report_semantics(body['report'])
    for section in body['sections']:
        text = section['content']
        require(complete_sentence(text) and LABEL.search(text), f"{section['title']} 缺少正文或引文")
        if body.get('entries'):
            verify_chapter_figures(LABEL.sub(r'[E\1]', text), [excerpts[k] for k in body['citations']])
        else:
            for sentence in re.split(r'(?<=[。！？])', text):
                sources = [excerpts[body['citations'][int(i) - 1]] for i in LABEL.findall(sentence)]
                require(numbers_supported(LABEL.sub('', sentence), sources), f"{section['title']} 有数字未能回查")
    print(f"{project['document_count']:,} 条资料，{len(turns)} 条发言，{len(body['citations'])} 条报告引文，"
          f"{len(keys)} 份原文可回查。{report['report_id']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--demo-only', action='store_true', help='仅核对离线报告、演示发言和问答，无需启动后端')
    mode.add_argument('--check-demo', action='store_true', help='核对真实库与演示版各自的报告，并比对共用推演和原文')
    args = parser.parse_args()
    demo = None
    if args.check_demo or args.demo_only:
        demo = load_data('company-ai.json')
        check_demo(demo)
        if args.demo_only:
            return
    with httpx.Client(base_url='http://127.0.0.1:8600/api/v1', timeout=45, trust_env=False) as client:
        def get(path):
            response = client.get(path)
            response.raise_for_status()
            data = response.json()
            require(data['success'], f'{path} 读取失败')
            return data['data']

        projects = [p for p in get('/intel/projects?limit=100') if p.get('report_id')]
        require(projects, '未找到可检查的报告')
        require(not demo or any(p['is_archive'] for p in projects), '未找到演示对应的全量库')
        for project in projects:
            check_report(get, project, demo if project['is_archive'] else None)


if __name__ == '__main__':
    main()
