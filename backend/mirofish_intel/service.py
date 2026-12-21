"""Persistent jobs and read models for the console."""
from __future__ import annotations

import json
import logging
import re
from functools import lru_cache
from threading import Lock
from concurrent.futures import ThreadPoolExecutor

from .config import Settings
from .models.base import ModelError, ModelGateway
from .models.gen import Gen
from .models.jev import Jev
from .participants import discussion_turn, expand_plan
from .pipeline.corpus import Corpus, attach_documents, project_documents
from .pipeline.engine import Pipeline
from .pipeline.graph import project_graph
from .research import research_report
from .replay import canonical, fp, new_id
from .run import RunContext, now
from .simulate import DEFAULT_STUDY_QUESTION, complete_sentence, make_answer, make_plan, make_report, make_turn, turn_platform
from .store.db import connect
from .usage import recent_runs, summarize

log = logging.getLogger(__name__)


class ServiceError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


class Service:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.corpus = Corpus(settings.corpus_dir)
        self.db = connect(settings.state_dir / 'intel.db', 'schema.sql')
        self.cache = connect(settings.state_dir / 'model_cache.db', 'cache_schema.sql')
        # A graph ID is content-addressed. Share its evidence between readers without
        # repeatedly traversing a full snapshot for every inline citation.
        self._evidence_lock = Lock()
        self._evidence_index = lru_cache(maxsize=2)(self._read_evidence_index)
        self.jobs = ThreadPoolExecutor(max_workers=1, thread_name_prefix='mirofish')
        message = '进程已重启，可以从已保存的产物继续'
        with self.db.tx():
            self.db.execute("UPDATE projects SET status='failed',error=? WHERE status IN ('created','intel_running','graph_building')", (message,))
            self.db.execute("UPDATE tasks SET status='failed',error=? WHERE status IN ('pending','processing')", (message,))
            self.db.execute("UPDATE runs SET status='failed',error=?,finished_at=? WHERE status='running'", (message, now()))
            self.db.execute("UPDATE simulations SET status='failed',error=? WHERE status IN ('running','stopping')", (message,))
            self.db.execute("UPDATE simulation_plans SET status='failed',error=? WHERE status='running'", (message,))
            self.db.execute("UPDATE reports SET status=CASE WHEN payload IS NULL THEN 'failed' ELSE 'completed' END,"
                            "error=? WHERE status='running'", (message,))

    def close(self):
        self.jobs.shutdown()
        self._evidence_index.cache_clear()
        self.cache.close()
        self.db.close()

    def _one(self, table, key, value):
        row = self.db.one(f'SELECT * FROM {table} WHERE {key}=?', (value,))
        if row is None:
            raise ServiceError(404, '找不到对应记录')
        return dict(row)

    def public_error(self, exc):
        if isinstance(exc, (ModelError, ServiceError)):
            return re.sub(r'(?i)openrouter-decisions|openai-chat|mirofish|jev(?:\s*1\.16)?|qwen[\w.-]*', '处理服务', str(exc))
        log.error('作业失败（%s）', type(exc).__name__, exc_info=True)
        return '处理出现内部错误，请检查后端日志后重试'

    def ready(self, *, generate=False):
        if generate and not self.settings.gen_configured:
            raise ServiceError(409, '生成服务尚未配置，请联系管理员')
        if not generate and not self.settings.jev_configured:
            raise ServiceError(409, '资料审核服务尚未配置，请联系管理员')

    def project(self, project_id):
        project = self._one('projects', 'project_id', project_id)
        project['intel'] = None
        if project['last_run_id']:
            run = self._one('runs', 'run_id', project['last_run_id'])
            stages = list(json.loads(run['stats']).values())
            current = next((st for st in stages if st['status'] == 'running'), None)
            project['intel'] = {'run_id': run['run_id'], 'stages': stages, 'status': run['status'],
                                'current_message': current['detail'] if current else '情报处理完成' if run['status'] == 'completed' else '等待处理',
                                'usage': {k: v for k, v in summarize(self.db, run_id=run['run_id']).items()
                                          if k in ('by_stage', 'totals')}}
        project['document_count'] = self.db.scalar('SELECT COUNT(*) FROM project_docs WHERE project_id=?', (project_id,))
        project['generation_ready'] = self.settings.gen_configured and not self.settings.cache_only
        review = self.archive_review(project_id, project['graph_id'])
        if review:
            project['archive_review'] = review
        return project

    def archive_review(self, project_id, graph_id):
        root = self.settings.state_dir.resolve()
        result = {}
        for kind, filename in (('assessment', 'archive-review-summary.json'),
                               ('linkage', 'archive-review-linkage.json')):
            path = (root / filename).resolve()
            if not path.is_relative_to(root):
                continue
            try:
                data = json.loads(path.read_text(encoding='utf-8'))
            except (OSError, ValueError):
                continue
            if (isinstance(data, dict) and data.get('project_id') == project_id
                    and (kind == 'assessment' or data.get('graph_id') == graph_id)):
                result[kind] = data
        return result

    def new_project(self, docs, companies, requirement):
        self.ready()
        if not docs:
            raise ServiceError(422, '请选择企业语料或上传有效资料')
        project_id = new_id('project')
        title = requirement.splitlines()[0][:44]
        with self.db.tx():
            ts = now()
            self.db.execute('''INSERT INTO projects (project_id,name,requirement,status,created_at,updated_at)
                               VALUES (?,?,?,'created',?,?)''', (project_id, title, requirement, ts, ts))
            attach_documents(self.db, project_id, docs, companies)
            run, task_id = self.queue_intel(project_id)
        self.jobs.submit(self.run_intel, project_id, run, task_id)
        return self.project(project_id)

    def append(self, project_id, docs, companies):
        self.ready()
        with self.db.tx():
            project = self.project(project_id)
            if project['status'] in ('created', 'intel_running', 'graph_building'):
                raise ServiceError(409, '当前项目已有情报任务在运行')
            attach_documents(self.db, project_id, docs, companies)
            run, task_id = self.queue_intel(project_id)
        self.jobs.submit(self.run_intel, project_id, run, task_id)
        return self.project(project_id)

    def queue_intel(self, project_id):
        run = RunContext(self.db, project_id=project_id, kind='intel')
        task_id, ts = new_id('task'), now()
        self.db.execute('''INSERT INTO tasks (task_id,project_id,kind,status,message,created_at,updated_at)
                           VALUES (?,?,'graph','pending','等待情报处理',?,?)''', (task_id, project_id, ts, ts))
        self.db.execute('''UPDATE projects SET status='intel_running',error=NULL,last_run_id=?,
                           graph_id=NULL,graph_build_task_id=?,updated_at=? WHERE project_id=?''',
                        (run.run_id, task_id, ts, project_id))
        return run, task_id

    def run_intel(self, project_id, run, task_id):
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            project = self.project(project_id)
            docs = project_documents(self.db, project_id)
            pipeline = Pipeline(run, Jev(gateway, self.settings), Gen(gateway, self.settings), self.corpus.companies)
            processed = pipeline.execute(docs, project['requirement'])
            self.db.execute("UPDATE projects SET status='graph_building',updated_at=? WHERE project_id=?", (now(), project_id))
            self.db.execute("UPDATE tasks SET status='processing',progress=60,message='正在投影图谱',updated_at=? WHERE task_id=?",
                            (now(), task_id))
            with self.db.tx():
                graph = project_graph(self.db, project_id, processed, docs)
                self.db.execute("UPDATE projects SET status='graph_completed',graph_id=?,updated_at=? WHERE project_id=?",
                                (graph['graph_id'], now(), project_id))
                self.db.execute("UPDATE tasks SET status='completed',progress=100,message='情报网络已就绪',result=?,updated_at=? WHERE task_id=?",
                                (canonical({'graph_id': graph['graph_id']}), now(), task_id))
                run.finish('completed')
        except Exception as exc:
            error = self.public_error(exc)
            with self.db.tx():
                run.finish('failed', error)
                self.db.execute("UPDATE projects SET status='failed',error=?,updated_at=? WHERE project_id=?", (error, now(), project_id))
                self.db.execute("UPDATE tasks SET status='failed',error=?,updated_at=? WHERE task_id=?", (error, now(), task_id))
        finally:
            gateway.close()

    def task(self, task_id):
        result = self._one('tasks', 'task_id', task_id)
        result['result'] = json.loads(result['result']) if result['result'] else None
        return result

    def graph(self, graph_id, *, detail=True):
        if detail:
            return json.loads(self._one('graph_snapshots', 'graph_id', graph_id)['data'])
        row = self.db.one("""SELECT json_remove(data, '$.evidence', '$.decisions') AS data
                             FROM graph_snapshots WHERE graph_id=?""", (graph_id,))
        if row is None:
            raise ServiceError(404, '找不到对应记录')
        return json.loads(row['data'])

    def _read_evidence_index(self, graph_id):
        row = self.db.one("""SELECT json_extract(data, '$.evidence') AS items
                             FROM graph_snapshots WHERE graph_id=?""", (graph_id,))
        if row is None:
            raise ServiceError(404, '找不到对应图谱')
        return json.loads(row['items'])

    def evidence(self, graph_id, evidence_id):
        with self._evidence_lock:
            item = self._evidence_index(graph_id).get(evidence_id)
        if item is None:
            raise ServiceError(404, '找不到对应证据')
        return item

    def usage(self, project_id):
        self.project(project_id)
        return {'runs': recent_runs(self.db, project_id=project_id, limit=100),
                **{k: v for k, v in summarize(self.db, project_id=project_id).items() if k in ('by_stage', 'totals')}}

    def create_simulation(self, project_id, rounds, request_id=None, study_question=DEFAULT_STUDY_QUESTION):
        self.ready(generate=True)
        # API clients without an idempotency key still get a model-generated plan.
        request_id = request_id or new_id('request')
        if self.settings.cache_only:
            raise ServiceError(409, '当前服务为缓存模式，无法开展新推演')
        with self.db.tx():
            project = self.project(project_id)
            graph_id = project['graph_id']
            if project['status'] != 'graph_completed' or not graph_id:
                raise ServiceError(409, '情报网络尚未就绪')
            if not self.db.scalar("""SELECT EXISTS(
                    SELECT 1 FROM graph_snapshots, json_each(data,'$.evidence') WHERE graph_id=?
                    )""", (graph_id,)):
                raise ServiceError(409, '情报网络没有已入库的证据，无法开始模拟')
            model = (self.settings.gen_base_url, self.settings.gen_model, self.settings.gen_temperature,
                     *self.settings.gen_request_options.items())
            sim_id = 'sim_' + fp(graph_id, rounds, *model,
                                 'scheduled-discussion-v3', study_question, request_id)
            cursor = self.db.execute("INSERT OR IGNORE INTO simulations VALUES (?,?,?,'ready',?,?,NULL,?)",
                                     (sim_id, project_id, graph_id, rounds, canonical([]), now()))
            if cursor.rowcount:
                self.db.execute("INSERT INTO simulation_plans VALUES (?,'pending',?,NULL)",
                                (sim_id, canonical({'study_question': study_question})))
        return self.prepare_plan(sim_id)

    def prepare_plan(self, sim_id):
        self.ready(generate=True)
        run = None
        with self.db.tx():
            sim = self.simulation(sim_id, include_turns=False)
            if sim['preparation'] and sim['preparation']['status'] in ('pending', 'failed'):
                self.db.execute("UPDATE simulation_plans SET status='running',error=NULL WHERE simulation_id=?", (sim_id,))
                run = RunContext(self.db, project_id=sim['project_id'], kind='simulation_plan')
        if run:
            self.jobs.submit(self.run_plan, sim_id, run)
        return self.simulation(sim_id, include_turns=False)

    def run_plan(self, sim_id, run):
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            sim = self.simulation(sim_id, include_turns=False)
            planned_input = sim['preparation']['payload'] or {}
            question = planned_input.get('study_question', DEFAULT_STUDY_QUESTION)
            graph = self.graph(sim['graph_id'])
            gen = Gen(gateway, self.settings)
            plan = make_plan(gen, graph, sim_id, sim['rounds'], question)

            def publish(people, total):
                partial = {'study_question': question, 'profiles': people, 'expected_profiles': total}
                self.db.execute('UPDATE simulation_plans SET payload=? WHERE simulation_id=?',
                                (canonical(partial), sim_id))
            plan = expand_plan(gen, graph, plan, question, publish)
            plan['study_question'] = question
            with self.db.tx():
                self.db.execute("UPDATE simulations SET profiles=? WHERE simulation_id=?", (canonical(plan['profiles']), sim_id))
                self.db.execute("UPDATE simulation_plans SET status='completed',payload=? WHERE simulation_id=?",
                                (canonical(plan), sim_id))
                run.finish('completed')
        except Exception as exc:
            error = self.public_error(exc)
            with self.db.tx():
                self.db.execute("UPDATE simulation_plans SET status='failed',error=? WHERE simulation_id=?", (error, sim_id))
                run.finish('failed', error)
        finally:
            gateway.close()

    def simulation(self, sim_id, *, include_turns=True):
        simulation = self._one('simulations', 'simulation_id', sim_id)
        simulation['profiles'] = json.loads(simulation['profiles'])
        row = self.db.one('SELECT status,payload,error FROM simulation_plans WHERE simulation_id=?', (sim_id,))
        simulation['preparation'] = dict(row) if row else None
        if row and row['payload']:
            simulation['preparation']['payload'] = json.loads(row['payload'])
        row = self.db.one('SELECT report_id,status,error FROM reports WHERE simulation_id=?', (sim_id,))
        simulation['report'] = dict(row) if row else None
        simulation['report_id'] = row['report_id'] if row else None
        if include_turns:
            simulation['turns'] = [json.loads(r['payload']) for r in self.db.all('''
                SELECT payload FROM simulation_turns WHERE simulation_id=? ORDER BY round,rowid
            ''', (sim_id,))]
            # Preserve earlier batches as written, with an explicit warning for incomplete prose.
            incomplete = sum(not complete_sentence(re.sub(r'〔证据 \d+〕', '', turn['statement']))
                             for turn in simulation['turns'])
            if incomplete:
                simulation['incomplete_turn_count'] = incomplete
                simulation['latest_report_id'] = self.db.scalar('''
                    SELECT r.report_id FROM simulations s JOIN reports r USING(simulation_id)
                    JOIN simulation_plans p USING(simulation_id)
                    WHERE s.project_id=? AND s.graph_id=? AND r.status='completed' AND s.created_at>?
                    ORDER BY s.created_at DESC LIMIT 1
                ''', (simulation['project_id'], simulation['graph_id'], simulation['created_at']))
        return simulation

    def simulations(self, project_id):
        return [self.simulation(row['simulation_id'], include_turns=False) for row in self.db.all(
            'SELECT simulation_id FROM simulations WHERE project_id=? ORDER BY created_at DESC', (project_id,))]

    def start_simulation(self, sim_id):
        self.ready(generate=True)
        with self.db.tx():
            simulation = self.simulation(sim_id, include_turns=False)
            if simulation['preparation'] and simulation['preparation']['status'] != 'completed':
                raise ServiceError(409, '请先完成推演方案生成')
            if simulation['status'] in ('running', 'completed'):
                return simulation
            if simulation['status'] == 'stopping':
                raise ServiceError(409, '正在停止，请等待当前发言结束')
            self.db.execute("UPDATE simulations SET status='running',error=NULL WHERE simulation_id=?", (sim_id,))
            run = RunContext(self.db, project_id=simulation['project_id'], kind='simulation')
        self.jobs.submit(self.run_simulation, sim_id, run)
        return self.simulation(sim_id)

    def stop_simulation(self, sim_id):
        self.db.execute("UPDATE simulations SET status='stopping' WHERE simulation_id=? AND status='running'", (sim_id,))
        return self.simulation(sim_id)

    def run_simulation(self, sim_id, run):
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            sim = self.simulation(sim_id)
            graph = self.graph(sim['graph_id'])
            requirement = self.simulation_focus(sim)
            gen = Gen(gateway, self.settings)
            seen = {(turn['round'], turn['agent_id']): turn for turn in sim['turns']}
            profiles = sim['profiles']
            plan = (sim['preparation'] or {}).get('payload') or {}
            if plan.get('schedule') == 'one-turn-per-person':
                self.run_schedule(sim, run, graph, gen, requirement, seen)
                return
            for number in range(1, sim['rounds'] + 1):
                previous = [seen[(number - 1, p['id'])] for p in profiles] if number > 1 else []
                # Alternate the two channels without tying a role to one channel forever.
                offset = (number - 1) % len(profiles)
                for index, profile in enumerate(profiles[offset:] + profiles[:offset]):
                    key = number, profile['id']
                    if self.db.scalar('SELECT status FROM simulations WHERE simulation_id=?', (sim_id,)) == 'stopping':
                        self.finish_simulation(sim_id, run, 'stopped')
                        return
                    if key in seen:
                        continue
                    turn = {**make_turn(gen, graph, requirement, profile, number, previous, earlier=seen.values(),
                                        simulation_id=sim_id if sim['preparation'] else None,
                                        plan_ids=((sim['preparation'] or {}).get('payload') or {}).get('citations', []),
                                        platform=turn_platform((number - 1) * len(profiles) + index)),
                            'timestamp': now()}
                    seen[key] = turn
                    self.db.execute('INSERT INTO simulation_turns VALUES (?,?,?,?)', (sim_id, *key, canonical(turn)))
            self.finish_simulation(sim_id, run, 'completed')
        except Exception as exc:
            self.finish_simulation(sim_id, run, 'failed', self.public_error(exc))
        finally:
            gateway.close()

    def run_schedule(self, sim, run, graph, gen, requirement, seen):
        """Generate concurrently, but persist in the scheduled order, including on resume."""
        sim_id = sim['simulation_id']
        profiles = sim['profiles']
        def stopping():
            return self.db.scalar('SELECT status FROM simulations WHERE simulation_id=?', (sim_id,)) == 'stopping'

        def speak(profile, number, related):
            previous = [t.result() if hasattr(t, 'result') else t for t in related]
            if stopping() or any(turn is None for turn in previous):
                return None
            turn = discussion_turn(gen, graph, requirement, profile, number, previous, sim_id)
            return {**turn, 'timestamp': now()}

        by_source = {}
        with ThreadPoolExecutor(max_workers=12, thread_name_prefix='discussion') as pool:
            for start in range(0, len(profiles), 40):
                futures = {}
                for index, profile in enumerate(profiles[start:start+40], start):
                    number = 1 + index * sim['rounds'] // len(profiles)
                    key = number, profile['id']
                    related = by_source.setdefault(profile['evidence_id'], [])
                    if key in seen:
                        related.append(seen[key])
                    else:
                        future = pool.submit(speak, profile, number, related.copy())
                        futures[key] = future
                        related.append(future)
                for key, future in futures.items():
                    turn = future.result()
                    if turn is None or stopping():
                        for pending in futures.values():
                            pending.cancel()
                        self.finish_simulation(sim_id, run, 'stopped')
                        return
                    self.db.execute('INSERT INTO simulation_turns VALUES (?,?,?,?)', (sim_id, *key, canonical(turn)))
        self.finish_simulation(sim_id, run, 'completed')

    def finish_simulation(self, sim_id, run, status, error=None):
        with self.db.tx():
            if self.db.scalar('SELECT status FROM simulations WHERE simulation_id=?', (sim_id,)) == 'stopping':
                status, error = 'stopped', None
            self.db.execute('UPDATE simulations SET status=?,error=? WHERE simulation_id=?', (status, error, sim_id))
            run.finish(status, error)

    def start_report(self, sim_id, *, force=False):
        self.ready(generate=True)
        with self.db.tx():
            sim = self.simulation(sim_id, include_turns=False)
            if sim['status'] != 'completed':
                raise ServiceError(409, '请先完成模拟')
            current = sim['report']
            if current and (current['status'] == 'running' or current['status'] == 'completed' and not force):
                return self.report(current['report_id'])
            report_id = 'report_' + fp(sim_id)
            self.db.execute("INSERT INTO reports VALUES (?,?,'running',NULL,NULL) "
                            "ON CONFLICT(report_id) DO UPDATE SET status='running',error=NULL", (report_id, sim_id))
            self.db.execute("DELETE FROM report_progress WHERE report_id=?", (report_id,))
            run = RunContext(self.db, project_id=sim['project_id'], kind='report')
        self.jobs.submit(self.run_report, report_id, run, regenerate=bool(force and current))
        return self.report(report_id)

    def report(self, report_id):
        report = self._one('reports', 'report_id', report_id)
        report['payload'] = json.loads(report['payload']) if report['payload'] else None
        if report['status'] != 'completed':
            report['payload'] = None
            partial = self.db.scalar('SELECT progress FROM report_progress WHERE report_id=?', (report_id,))
            if partial:
                report['progress'] = json.loads(partial)
        if report['payload']:
            payload = report['payload']
            sections = payload.get('sections')
            if not sections:
                # Early structured reports stored the four headings in one Markdown string.
                sections = []
                for block in payload['report'].split('\n## '):
                    title, _, content = block.removeprefix('## ').partition('\n')
                    if title and content.strip():
                        sections.append({'title': title, 'content': content.strip()})
                if not payload['report'].startswith('## ') or len(sections) < 2:
                    sections = [{'title': '观察、情景与待验证信号', 'content': payload['report']}]
            # Older reports sometimes left storage IDs in secondary sections.
            if 'seg_' in payload['report']:
                graph_id = self.db.scalar('SELECT graph_id FROM simulations WHERE simulation_id=?',
                                          (report['simulation_id'],))
                citations = payload.setdefault('citations', [])

                def resolve_reference(match):
                    key = match[0]
                    if key not in citations:
                        try:
                            self.evidence(graph_id, key)
                        except ServiceError:
                            return '原文缺失'
                        citations.append(key)
                    return f'〔证据 {citations.index(key) + 1}〕'

                for section in sections:
                    section['content'] = re.sub(r'seg_[0-9a-f]+', resolve_reference, section['content'])
                payload['report'] = re.sub(r'seg_[0-9a-f]+', resolve_reference, payload['report'])
            plan = self.db.scalar('SELECT payload FROM simulation_plans WHERE simulation_id=?',
                                  (report['simulation_id'],))
            context = json.loads(plan) if plan else {}
            report['outline'] = {'title': context.get('title') or '情报推演报告',
                                 'summary': context.get('study_question', ''), 'sections': sections}
        return report

    def run_report(self, report_id, run, *, regenerate=False):
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            report = self.report(report_id)
            sim = self.simulation(report['simulation_id'])
            graph = self.graph(sim['graph_id'])
            requirement = self.simulation_focus(sim)
            plan = (sim['preparation'] or {}).get('payload') or {}
            gen = Gen(gateway, self.settings)
            revision = run.run_id if regenerate else None
            if plan.get('schedule') == 'one-turn-per-person' and plan.get('study_question') == DEFAULT_STUDY_QUESTION:
                def publish(partial):
                    self.db.execute('INSERT OR REPLACE INTO report_progress VALUES (?,?)',
                                    (report_id, canonical(partial)))
                payload = research_report(gen, graph, plan, sim['turns'], publish, revision=revision)
            else:
                payload = make_report(gen, graph, requirement, sim['turns'],
                                      simulation_id=sim['simulation_id'] if sim['preparation'] else None,
                                      plan_ids=plan.get('citations', []), revision=revision)
            with self.db.tx():
                self.db.execute("UPDATE reports SET status='completed',payload=? WHERE report_id=?", (canonical(payload), report_id))
                self.db.execute("DELETE FROM report_progress WHERE report_id=?", (report_id,))
                run.finish('completed')
        except Exception as exc:
            error = self.public_error(exc)
            with self.db.tx():
                # Keep the last complete report readable when a replacement fails.
                self.db.execute("UPDATE reports SET status=CASE WHEN payload IS NULL THEN 'failed' ELSE 'completed' END,"
                                "error=? WHERE report_id=?", (error, report_id))
                run.finish('failed', error)
        finally:
            gateway.close()

    def answer(self, report_id, query, agent_id=None, history=()):
        self.ready(generate=True)
        report = self.report(report_id)
        query = query.strip()
        if not query or len(query) > 4000:
            raise ServiceError(422, '请输入 1–4000 字的问题')
        if report['status'] != 'completed':
            raise ServiceError(409, '报告尚未生成')
        sim = self.simulation(report['simulation_id'], include_turns=False)
        profile = next((p for p in sim['profiles'] if p['id'] == agent_id), None)
        if agent_id and not profile:
            raise ServiceError(422, '未知参与者')
        with self._evidence_lock:
            graph = {'evidence': self._evidence_index(sim['graph_id'])}
        requirement = self.simulation_focus(sim)
        run = RunContext(self.db, project_id=sim['project_id'], kind='answer')
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            own_turns = [json.loads(row['payload']) for row in self.db.all(
                'SELECT payload FROM simulation_turns WHERE simulation_id=? AND agent_id=? ORDER BY round',
                (sim['simulation_id'], agent_id),
            )] if profile else []
            result = make_answer(Gen(gateway, self.settings), graph, requirement,
                                 report['payload'], query, profile, history, own_turns=own_turns,
                                 simulation_id=sim['simulation_id'] if sim['preparation'] else None)
        except Exception as exc:
            error = self.public_error(exc)
            run.finish('failed', error)
            raise ServiceError(502, error) from exc
        finally:
            gateway.close()
        run.finish('completed')
        return result

    def simulation_focus(self, sim):
        plan = (sim['preparation'] or {}).get('payload')
        if plan and plan.get('title'):
            return ' '.join(part for part in (plan.get('study_question'), plan['title'], plan['brief']) if part)
        return self.project(sim['project_id'])['requirement']
