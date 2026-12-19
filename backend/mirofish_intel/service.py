"""Persistent jobs and read models for the console."""
from __future__ import annotations

import json
import logging
from concurrent.futures import ThreadPoolExecutor

from .config import Settings
from .models.base import ModelError, ModelGateway
from .models.gen import Gen
from .models.jev import Jev
from .pipeline.corpus import Corpus, attach_documents, project_documents
from .pipeline.engine import Pipeline
from .pipeline.graph import project_graph
from .replay import canonical, fp, new_id
from .run import RunContext, now
from .simulate import PROFILES, make_answer, make_report, make_turn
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
        self.jobs = ThreadPoolExecutor(max_workers=1, thread_name_prefix='mirofish')
        message = '进程已重启，可以从已保存的产物继续'
        with self.db.tx():
            self.db.execute("UPDATE projects SET status='failed',error=? WHERE status IN ('created','intel_running','graph_building')", (message,))
            self.db.execute("UPDATE tasks SET status='failed',error=? WHERE status IN ('pending','processing')", (message,))
            self.db.execute("UPDATE runs SET status='failed',error=?,finished_at=? WHERE status='running'", (message, now()))
            self.db.execute("UPDATE simulations SET status='failed',error=? WHERE status IN ('running','stopping')", (message,))
            self.db.execute("UPDATE reports SET status='failed',error=? WHERE status='running'", (message,))

    def close(self):
        self.jobs.shutdown()
        self.cache.close()
        self.db.close()

    def _one(self, table, key, value):
        row = self.db.one(f'SELECT * FROM {table} WHERE {key}=?', (value,))
        if row is None:
            raise ServiceError(404, '找不到对应记录')
        return dict(row)

    def public_error(self, exc):
        if isinstance(exc, (ModelError, ServiceError)):
            return str(exc)
        log.error('作业失败（%s）', type(exc).__name__, exc_info=True)
        return '处理出现内部错误，请检查后端日志后重试'

    def ready(self, *, generate=False):
        if generate and not self.settings.gen_configured:
            raise ServiceError(409, '生成模型尚未配置，请填写 GEN_API_KEY、GEN_BASE_URL、GEN_MODEL 后重启服务')
        if not generate and not self.settings.jev_configured:
            raise ServiceError(409, 'Jev 尚未配置，请在根目录 .env 填写 JEV_API_KEY 后重启服务')

    def project(self, project_id):
        project = self._one('projects', 'project_id', project_id)
        project['intel'] = None
        if project['last_run_id']:
            run = self._one('runs', 'run_id', project['last_run_id'])
            stages = list(json.loads(run['stats']).values())
            current = next((st for st in stages if st['status'] == 'running'), None)
            project['intel'] = {'run_id': run['run_id'], 'stages': stages, 'status': run['status'],
                                'current_message': current['detail'] if current else '情报处理完成' if run['status'] == 'completed' else '等待处理',
                                'usage': summarize(self.db, run_id=run['run_id'])}
        project['document_count'] = self.db.scalar('SELECT COUNT(*) FROM project_docs WHERE project_id=?', (project_id,))
        project['generation_ready'] = self.settings.gen_configured
        return project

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

    def graph(self, graph_id):
        return json.loads(self._one('graph_snapshots', 'graph_id', graph_id)['data'])

    def usage(self, project_id):
        self.project(project_id)
        return {'runs': recent_runs(self.db, project_id=project_id, limit=100), **summarize(self.db, project_id=project_id)}

    def create_simulation(self, project_id, rounds):
        self.ready(generate=True)
        with self.db.tx():
            project = self.project(project_id)
            graph_id = project['graph_id']
            if project['status'] != 'graph_completed' or not graph_id:
                raise ServiceError(409, '情报网络尚未就绪')
            if not self.graph(graph_id)['evidence']:
                raise ServiceError(409, '情报网络没有已入库的证据，无法开始模拟')
            sim_id = 'sim_' + fp(graph_id, rounds, self.settings.gen_base_url, self.settings.gen_model,
                                 self.settings.gen_temperature)
            self.db.execute("INSERT OR IGNORE INTO simulations VALUES (?,?,?,'ready',?,?,NULL,?)",
                            (sim_id, project_id, graph_id, rounds, canonical(PROFILES), now()))
        return self.simulation(sim_id)

    def simulation(self, sim_id, *, include_turns=True):
        simulation = self._one('simulations', 'simulation_id', sim_id)
        simulation['profiles'] = json.loads(simulation['profiles'])
        row = self.db.one('SELECT report_id,status,error FROM reports WHERE simulation_id=?', (sim_id,))
        simulation['report'] = dict(row) if row else None
        if include_turns:
            simulation['turns'] = [json.loads(r['payload']) for r in self.db.all('''
                SELECT payload FROM simulation_turns WHERE simulation_id=? ORDER BY round,rowid
            ''', (sim_id,))]
        return simulation

    def simulations(self, project_id):
        return [self.simulation(row['simulation_id'], include_turns=False) for row in self.db.all(
            'SELECT simulation_id FROM simulations WHERE project_id=? ORDER BY created_at DESC', (project_id,))]

    def start_simulation(self, sim_id):
        self.ready(generate=True)
        with self.db.tx():
            simulation = self.simulation(sim_id, include_turns=False)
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
            requirement = self.project(sim['project_id'])['requirement']
            gen = Gen(gateway, self.settings)
            seen = {(turn['round'], turn['agent_id']): turn for turn in sim['turns']}
            profiles = sim['profiles']
            for number in range(1, sim['rounds'] + 1):
                previous = [seen[(number - 1, p['id'])] for p in profiles] if number > 1 else []
                for profile in profiles:
                    key = number, profile['id']
                    if self.db.scalar('SELECT status FROM simulations WHERE simulation_id=?', (sim_id,)) == 'stopping':
                        self.finish_simulation(sim_id, run, 'stopped')
                        return
                    if key in seen:
                        continue
                    turn = make_turn(gen, graph, requirement, profile, number, previous)
                    seen[key] = turn
                    self.db.execute('INSERT INTO simulation_turns VALUES (?,?,?,?)', (sim_id, *key, canonical(turn)))
            self.finish_simulation(sim_id, run, 'completed')
        except Exception as exc:
            self.finish_simulation(sim_id, run, 'failed', self.public_error(exc))
        finally:
            gateway.close()

    def finish_simulation(self, sim_id, run, status, error=None):
        with self.db.tx():
            if self.db.scalar('SELECT status FROM simulations WHERE simulation_id=?', (sim_id,)) == 'stopping':
                status, error = 'stopped', None
            self.db.execute('UPDATE simulations SET status=?,error=? WHERE simulation_id=?', (status, error, sim_id))
            run.finish(status, error)

    def start_report(self, sim_id):
        self.ready(generate=True)
        with self.db.tx():
            sim = self.simulation(sim_id, include_turns=False)
            if sim['status'] != 'completed':
                raise ServiceError(409, '请先完成模拟')
            current = sim['report']
            if current and current['status'] in ('running', 'completed'):
                return self.report(current['report_id'])
            report_id = 'report_' + fp(sim_id)
            self.db.execute("INSERT INTO reports VALUES (?,?,'running',NULL,NULL) "
                            "ON CONFLICT(report_id) DO UPDATE SET status='running',error=NULL", (report_id, sim_id))
            run = RunContext(self.db, project_id=sim['project_id'], kind='report')
        self.jobs.submit(self.run_report, report_id, run)
        return self.report(report_id)

    def report(self, report_id):
        report = self._one('reports', 'report_id', report_id)
        report['payload'] = json.loads(report['payload']) if report['payload'] else None
        return report

    def run_report(self, report_id, run):
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            report = self.report(report_id)
            sim = self.simulation(report['simulation_id'])
            graph = self.graph(sim['graph_id'])
            requirement = self.project(sim['project_id'])['requirement']
            payload = make_report(Gen(gateway, self.settings), graph, requirement, sim['turns'])
            with self.db.tx():
                self.db.execute("UPDATE reports SET status='completed',payload=? WHERE report_id=?", (canonical(payload), report_id))
                run.finish('completed')
        except Exception as exc:
            error = self.public_error(exc)
            with self.db.tx():
                self.db.execute("UPDATE reports SET status='failed',error=? WHERE report_id=?", (error, report_id))
                run.finish('failed', error)
        finally:
            gateway.close()

    def answer(self, report_id, query, agent_id=None):
        self.ready(generate=True)
        report = self.report(report_id)
        if report['status'] != 'completed':
            raise ServiceError(409, '报告尚未生成')
        sim = self.simulation(report['simulation_id'], include_turns=False)
        profile = next((p for p in sim['profiles'] if p['id'] == agent_id), None)
        if agent_id and not profile:
            raise ServiceError(422, '未知参与者')
        graph = self.graph(sim['graph_id'])
        requirement = self.project(sim['project_id'])['requirement']
        run = RunContext(self.db, project_id=sim['project_id'], kind='answer')
        gateway = ModelGateway(self.settings, self.cache, self.db, run)
        try:
            result = make_answer(Gen(gateway, self.settings), graph, requirement, report['payload']['report'], query, profile)
        except Exception as exc:
            error = self.public_error(exc)
            run.finish('failed', error)
            raise ServiceError(502, error) from exc
        finally:
            gateway.close()
        run.finish('completed')
        return result
