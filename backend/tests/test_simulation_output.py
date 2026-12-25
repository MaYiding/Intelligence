"""Regression tests for the generated study and the offline replay. No model requests."""
from collections import Counter
import gzip
import json
import re
import unittest
from pathlib import Path

from mirofish_intel.models.gen import InvalidGenOutput
from mirofish_intel.participants import (BLOCKED_COPY, check_discussion, environment, fact_check,
                                         select_publications, timeline_slots)
from mirofish_intel.research import repair_claims, verify_chapter_figures
from mirofish_intel.simulate import (
    DEFAULT_STUDY_QUESTION, REPORT_SECTIONS, ROLE_QUESTIONS, cited_sources, validate_business_terms, complete_sentence, include_sources, label_sources,
    make_answer, make_report, make_turn, numbers_supported, opening, validate_claims,
)


def source(index, quote):
    return dict(id=f'seg_{index}', event_id=str(index), title='案例', source='原文',
                published_at='2026-01-01', quote=quote, score=1)


class Model:
    """Pass test output through the same validators the gateway uses before caching."""
    def __init__(self, response):
        self.response = response

    def chat_text(self, messages, *, validate_result, **kwargs):
        validate_result(self.response)
        return self.response

    chat_json = chat_text


class OutputTests(unittest.TestCase):
    def setUp(self):
        self.evidence = [source(1, '产品收入6.5亿元。'), source(2, '共有5万家客户。')]
        self.graph = {'evidence': {s['id']: s for s in self.evidence}}

    def test_shortened_output_or_orphaned_id_is_rejected(self):
        self.assertFalse(complete_sentence('**有收入。** 但客户是否[E1]'))
        self.assertTrue(complete_sentence('新增了客户[E1]。'))
        for body in ('错误编号[E3]。', '无效引用[E0]。', '正文含有seg_1[E1]。', '缺少引用。'):
            with self.subTest(body=body), self.assertRaises(InvalidGenOutput):
                cited_sources(body, self.evidence)

    def test_local_ids_follow_first_appearance(self):
        refs = []
        self.assertEqual(label_sources('[E2][E1][E2]', self.evidence, refs), '〔证据 1〕〔证据 2〕〔证据 1〕')
        self.assertEqual(refs, ['seg_2', 'seg_1'])
        selected = include_sources(self.graph, self.evidence[:1], ['seg_1', 'seg_2'])
        self.assertEqual([s['id'] for s in selected], ['seg_1', 'seg_2'])
        self.assertEqual(selected[1]['quote'], self.evidence[1]['quote'])

    def test_duplicate_openings_ignore_display_labels(self):
        self.assertEqual(opening('产品收入增长〔证据 1〕。成本如何？'), opening('产品收入增长[E2]。客户如何？'))
        self.assertNotEqual(opening('产品收入增长[E2]。'), opening('客户采购增长[E2]。'))

    def test_numbers_preserve_units_and_must_be_in_cited_text(self):
        self.assertTrue(numbers_supported('营收6.5亿元[E1]。', self.evidence[:1]))
        self.assertFalse(numbers_supported('营收6.5亿元[E2]。', self.evidence[1:]))
        self.assertFalse(numbers_supported('营收5万元[E2]。', self.evidence))
        self.assertFalse(numbers_supported('营收6.5万元[E1]。', self.evidence))
        with self.assertRaises(InvalidGenOutput):
            validate_claims('全年经调整净利润率达14.5%、同比增长16.5%。')
        validate_claims('净利润同比增长16.5%，净利润率提升至14.5%。')

    def test_rejects_demand_as_investment_or_return_evidence(self):
        with self.assertRaises(InvalidGenOutput):
            validate_claims('GPU云需求快速增长，说明基础设施投入已经转化为应用收入。')

    def test_rejects_incomplete_quantities(self):
        for text in ('收入达到一定金额[E1]。', '节省近若干个月[E1]。',
                     '训练卡投入超预期倍[E1]。', '自某年以来客户增加[E1]。'):
            with self.subTest(text=text), self.assertRaises(InvalidGenOutput):
                validate_claims(text)

    def test_followup_keeps_the_previous_report_sources(self):
        from mirofish_intel.simulate import followup_references
        citations = ['seg_a', 'seg_b', 'seg_c']
        history = [
            {'role': 'user', 'content': '能否证明回本？'},
            {'role': 'assistant', 'content': '还缺成本数据〔报告证据 2〕。'},
        ]
        self.assertEqual(followup_references('那如果只再查两项数据？', history, citations), [2])
        self.assertEqual(followup_references('比较百度和飞书的收入。', history, citations), [])

    def test_report_rejects_unsupported_collective_consensus(self):
        report = {k: '这条信息还需要结合后续披露进行核实[E1]。' for k in REPORT_SECTIONS}
        report['disagreements'] = '两者均认为投入回报已经改善，但仍需后续数据核实[E1]。'
        with self.assertRaises(InvalidGenOutput):
            make_report(Model(report), self.graph, '案例', [], plan_ids=['seg_1'])
        report['disagreements'] = '角色间判断方向一致，但仍需后续数据核实[E1]。'
        with self.assertRaises(InvalidGenOutput):
            make_report(Model(report), self.graph, '案例', [], plan_ids=['seg_1'])

    def test_report_rejects_unreferenced_section_and_wrong_source(self):
        report = {k: '这条信息还需要结合后续披露进行核实[E1]。' for k in REPORT_SECTIONS}
        for key, body in [('scenarios', '如果收入与成本同步增长，仍需核实毛利变化。'),
                          ('observations', '该公司本次披露的产品营收为6.5亿元[E2]。')]:
            with self.subTest(key=key), self.assertRaises(InvalidGenOutput):
                make_report(Model({**report, key: body}), self.graph, '案例', [], plan_ids=['seg_1', 'seg_2'])

    def test_turn_retry_only_uses_its_available_excerpt(self):
        class Recover(Model):
            calls = 0

            def chat_text(self, messages, **kwargs):
                self.calls += 1
                if self.calls == 1:
                    kwargs['validate_result']('只说了一半，尚未[E1]')
                for bad in ('这是一条引用了当前材料中不存在的第二条报道的发言，无法核实[E2]。',
                            '只说了一半，尚未[E1]'):
                    with self_case.assertRaises(InvalidGenOutput):
                        kwargs['validate_result'](bad)
                return super().chat_text(messages, **kwargs)

        self_case = self
        model = Recover('这份报道给出了产品的收入规模[E1]。后续是否有同一时期的成本披露可以核对？')
        result = make_turn(model, self.graph, '案例', {'id': 'test', 'name': '分析师', 'focus': '案例'}, 1, [])
        self.assertEqual(model.calls, 2)
        self.assertEqual(len(result['citations']), 1)

    def test_reply_respects_a_short_answer_and_requested_table_shape(self):
        for question, body in [('请用一句话回答。', '产品有营收[E1]。还要看成本。'),
                               ('请用一段话回答。', '第一段有营收[E1]。\n第二段有成本。'),
                               ('请用表格列两行。', '|事实|提示|\n|---|---|\n|收入|待验证[E1]|')]:
            with self.subTest(question=question), self.assertRaises(InvalidGenOutput):
                make_answer(Model(body), self.graph, '案例', {'report': '案例'}, question)

    def test_activity_and_article_selection(self):
        articles = {
            str(i): dict(source(i, '公司披露AI产品付费用户和企业客户续费率，' * 6),
                         id=str(i), source='经济日报', url=f'https://example.org/{i}', title=f'AI 业务案例 {i}')
            for i in range(6)
        }
        articles['4']['url'] = articles['2']['url']
        articles['5']['title'] = articles['3']['title']
        for i, row in enumerate(articles.values()):
            row['quote'] = f'第{i}项，' + row['quote']
        posts = select_publications(articles)
        self.assertEqual(len(posts), 4)
        self.assertEqual(len({post['url'] for post in posts}), 4)
        slots = timeline_slots(posts, 10)
        self.assertEqual([s['platform'] for s in slots], ['twitter', 'reddit']*5)
        self.assertTrue(all(8*60 <= s['minute'] < 24*60 for s in slots))
        self.assertEqual({s['source_index'] for s in slots}, set(range(4)))

    def test_judgment_uses_the_excerpt(self):
        class Verifier(Model):
            def chat_text(self, messages, **kwargs):
                task = json.loads(messages[-1]['content'])
                if set(task) != {'新闻摘录', '发言'}:
                    raise AssertionError('unexpected material in review')
                return super().chat_text(messages, **kwargs)
        self.assertFalse(fact_check(Verifier('不通过'), self.evidence[0], '销售额等同于确认收入。'))
        self.assertTrue(fact_check(Verifier('通过。'), self.evidence[0], '产品收入是多少？'))
        with self.assertRaises(InvalidGenOutput):
            fact_check(Verifier('需要再看'), self.evidence[0], '能否确认？')
        with self.assertRaises(InvalidGenOutput):
            check_discussion('我们公司在采购该产品后顺利实现了盈利，因此可以确定该产品能有非常高的市场回报。', self.evidence[0], [])

    def test_check_each_business_claim_and_repair_only_the_unverified_one(self):
        text = '产品收入6.5亿元[E1]。客户达到5万家[E1]。'
        with self.assertRaises(InvalidGenOutput):
            verify_chapter_figures(text, self.evidence)
        fixed = repair_claims(Model('要判断续约金额，还需要查看客户合同[E1]。'), text, self.evidence)
        self.assertEqual(fixed, '产品收入6.5亿元[E1]。要判断续约金额，还需要查看客户合同[E1]。')
        verify_chapter_figures('1. 产品收入6.5亿元[E1]。\n2. 客户达到5万家[E2]。', self.evidence)
        with self.assertRaises(InvalidGenOutput):
            verify_chapter_figures('1.5亿元[E1]。', self.evidence)

    def test_unsupported_commercial_conclusions_are_rejected(self):
        for statement in ('同步采购说明这两个产品是捆绑销售。', '这是材料中唯一给出销售额的企业。',
                          '订阅服务销售额近五百万元，这是它的订阅收入。'):
            with self.subTest(statement=statement), self.assertRaises(InvalidGenOutput):
                validate_business_terms(statement)
        validate_business_terms('同步采购不能证明独立计费，销售额也不等于当期确认收入。')

    def test_demo_is_complete_and_replayable(self):
        root = Path(__file__).resolve().parents[2]
        path = root / 'frontend/src/mock/data/company-ai.json'
        self.assertEqual(path.resolve(), path)
        data = json.loads(path.read_text(encoding='utf-8'))
        plan = data['simulation']['preparation']['payload']
        turns = data['simulation']['turns']
        people = plan['profiles']
        posts = plan['initial_posts']
        orgs = plan['publishers']
        self.assertEqual(plan['schedule'], 'one-turn-per-person')
        self.assertEqual(plan['study_question'], DEFAULT_STUDY_QUESTION)
        self.assertEqual(len(people), 240)
        self.assertEqual(len({p['name'] for p in people}), 240)
        self.assertEqual(len({p['mbti'] for p in people}), 16)
        self.assertEqual(len(orgs), 37)
        self.assertEqual(len(posts), 96)
        self.assertEqual(len({p['url'] for p in posts}), 96)
        self.assertEqual(len({p['title'] for p in posts}), 96)
        self.assertEqual([p['evidence_id'] for p in posts], plan['initial_evidence_ids'])
        self.assertEqual(Counter(p['source'] for p in posts), {org['name']:org['article_count'] for org in orgs})
        self.assertTrue(all(not {'mbti', 'age', 'activity_window', 'bio'}.intersection(org) for org in orgs))
        self.assertEqual(len(turns), 240)
        self.assertEqual(len({t['statement'] for t in turns}), len(turns))
        self.assertEqual(len({opening(t['statement']) for t in turns}), len(turns))
        self.assertEqual([t['agent_id'] for t in turns], [p['id'] for p in people])
        self.assertEqual([t['simulated_time'] for t in turns], sorted(p['scheduled_time'] for p in people))
        self.assertEqual({k for t in turns for k in t['citations']}, set(plan['initial_evidence_ids']))
        self.assertEqual(sum('reply_to' in t for t in turns), 144)
        prior = {}
        for person, turn in zip(people, turns, strict=True):
            start, stop = person['activity_window'].split('–')
            self.assertTrue(start <= person['scheduled_time'] == turn['simulated_time'] <= stop)
            self.assertEqual((turn['agent_name'], turn['platform'], turn['citations']),
                             (person['name'], person['platform'], [person['evidence_id']]))
            if 'reply_to' in turn:
                parent = prior[turn['reply_to']]
                self.assertEqual((turn['reply_name'], turn['citations']), (parent['agent_name'], parent['citations']))
            prior[person['id']] = turn
        self.assertEqual(data['simulation']['rounds'], 4)
        for n in range(1, data['simulation']['rounds'] + 1):
            current = [t for t in turns if t['round'] == n]
            self.assertEqual([t['platform'] for t in current], ['twitter', 'reddit'] * 30)
        config = environment(plan, 4)
        for channel in ('twitter_config', 'reddit_config'):
            self.assertEqual(config[channel], data['mock_environment'][channel])
            self.assertEqual(config[channel]['message_count'], 168)
        report = data['report']['payload']
        self.assertEqual(report['sections'], data['report']['outline']['sections'])
        self.assertEqual([s['title'] for s in report['sections']], report['entries'][0]['headings'])
        self.assertGreaterEqual(len(report['sections']), 12)
        self.assertEqual(report['report'], '\n\n'.join(f"## {s['title']}\n\n{s['content']}" for s in report['sections']))
        self.assertGreaterEqual(report['entries'][-1]['characters'], 30000)
        self.assertTrue(any(line.startswith('|') for line in report['sections'][-1]['content'].splitlines()))
        actions = [e['action'] for e in report['entries']]
        self.assertGreaterEqual(actions.count('search'), 8)
        self.assertEqual(actions, ['plan', 'index'] + ['search'] * actions.count('search') + ['verify']
                         + ['draft', 'review', 'chapter'] * len(report['sections']) + ['complete'])
        chapters = [e for e in report['entries'] if e['action'] == 'chapter']
        self.assertEqual(sum(e['characters'] for e in chapters), report['entries'][-1]['characters'])
        self.assertTrue(all(set(item.get('ids', [])) <= data['evidence'].keys() for item in report['entries']))
        self.assertEqual(report['entries'][actions.index('verify')]['turn_ids'], [p['id'] for p in people])
        self.assertEqual(data['questions']['version'], report['entries'][-1]['timestamp'])
        self.assertEqual(data['questions']['report_id'], data['report']['report_id'])
        self.assertGreaterEqual(len(data['questions']['report']), 8)
        self.assertEqual([x['question'] for x in data['questions']['role']], list(ROLE_QUESTIONS))
        self.assertNotRegex(json.dumps([plan, turns, report, data['questions']], ensure_ascii=False), BLOCKED_COPY)
        for index, section in enumerate(report['sections']):
            self.assertRegex(section['content'], r'〔证据 \d+〕')
            self.assertTrue(complete_sentence(section['content']))
            record = chapters[index]
            refs = [report['citations'][int(i)-1] for i in re.findall(r'〔证据 (\d+)〕', section['content'])]
            self.assertEqual(record['ids'], list(dict.fromkeys(refs)))
            self.assertEqual(record['chapter'], index)
            verify_chapter_figures(re.sub(r'〔证据 (\d+)〕', r'[E\1]', section['content']),
                                   [data['evidence'][k] for k in report['citations']])
        entries = [(t['statement'], t['citations']) for t in turns] + [(report['report'], report['citations'])]
        self.assertTrue(set(plan['citations']) <= data['evidence'].keys())

        def bundle(name):
            resource = path.with_name(name + '.json.gz')
            self.assertEqual(resource.resolve(), resource)
            with gzip.open(resource, 'rt', encoding='utf-8') as stream:
                return json.load(stream)

        graph = bundle('graph')
        evidence = bundle('evidence')
        trace = bundle('trace')
        review = bundle('review')
        self.assertEqual({graph['graph_id'], trace['graph_id'], data['project']['graph_id'],
                          data['simulation']['graph_id']}, {data['graph']['graph_id']})
        self.assertEqual(data['report']['report_id'], data['simulation']['report_id'])
        self.assertEqual(data['report']['simulation_id'], data['simulation']['simulation_id'])
        self.assertEqual((len(graph['nodes']), len(graph['edges'])), (40051, 117924))
        self.assertEqual((graph['node_count'], graph['edge_count']), (len(graph['nodes']), len(graph['edges'])))
        nodes = {n['uuid'] for n in graph['nodes']}
        self.assertEqual(len(nodes), len(graph['nodes']))
        self.assertTrue(all(e['source_node_uuid'] in nodes and e['target_node_uuid'] in nodes for e in graph['edges']))
        self.assertEqual(set(evidence), {i for e in graph['edges'] for i in e['evidence_ids']})
        self.assertEqual({k: evidence[k] for k in data['evidence']}, data['evidence'])
        self.assertEqual(sum(doc['origin']=='corpus' for doc in trace['docs']), 4541)
        self.assertEqual(sum(doc['origin']=='upload' for doc in trace['docs']), 59)
        self.assertEqual(len(trace['companies']), 30)
        self.assertEqual(len({d['doc_id'] for d in trace['docs']}), 4600)
        self.assertEqual(len(trace['segments']), 21365)
        self.assertEqual(len(trace['groups']), 7866)
        self.assertEqual(len(evidence), 16343)
        self.assertEqual({key for key, group in trace['groups'].items() if group['admitted']},
                         {n['uuid'] for n in graph['nodes'] if '事件' in n['labels']})
        self.assertEqual(graph['event_count'], 6594)
        self.assertEqual({sid for doc in trace['docs'] for sid in doc['ids']}, trace['segments'].keys())
        self.assertEqual(len(review), 10950)
        self.assertEqual(sum(m['historical_status'] == 'valid' for m in review), 10277)
        self.assertEqual(sum(m['historical_status'] == 'valid' and m['verdict'] == 'support'
                             and m['linkage'] == 'same_quotation' for m in review), 8866)
        self.assertTrue(all(set(r['evidence_ids']) <= evidence.keys() for r in review))
        for sid, part in trace['segments'].items():
            self.assertIn(sid, trace['groups'][part['event']]['ids'])
            self.assertIn(part['leader'], trace['segments'])
            self.assertTrue(all(record[0] in trace['segments'] for record in part['candidates']))
            self.assertIsNotNone(part['facts'])
            self.assertEqual(part['admitted'], sid in evidence)
            if sid in evidence:
                self.assertEqual(part['text'], evidence[sid]['quote'])
                self.assertEqual(part['event'], evidence[sid]['event_id'])
        for kind, expected in [('report', {'report'}), ('role', {p['id'] for p in plan['profiles']})]:
            self.assertGreaterEqual(len(data['questions'][kind]), 2)
            for question in data['questions'][kind]:
                self.assertEqual(set(question['replies']), expected)
                for who, reply in question['replies'].items():
                    if who != 'report':
                        self.assertIn(prior[who]['citations'][0], reply['citations'])
                    entries.append((reply['answer'], reply['citations']))
        for text, refs in entries:
            self.assertTrue(refs and set(refs) <= evidence.keys())
            self.assertTrue(complete_sentence(text) or text.rstrip().endswith('|'))
            clean = re.sub(r'^\s*\d+[.、)](?!\d)\s*|〔证据 \d+〕', '', text, flags=re.M)
            self.assertTrue(numbers_supported(clean, [evidence[k] for k in refs]), text[:100])
            self.assertNotRegex(text, r'seg_|\[E\d+\]')
            self.assertEqual(set(map(int, re.findall(r'〔证据 (\d+)〕', text))), set(range(1, len(refs) + 1)))
            validate_claims(text)
