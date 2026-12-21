"""HTTP entry point for the live console."""
from __future__ import annotations

import fcntl
import gzip
import json
from functools import lru_cache
import logging
from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import APIRouter, FastAPI, File, Form, Query, Request, UploadFile
from fastapi.responses import JSONResponse, Response
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

from .config import Settings
from .pipeline.trace import read_review, read_trace
from .pipeline.corpus import MAX_FILE_BYTES, upload_documents
from .service import Service, ServiceError
from .participants import environment
from .simulate import DEFAULT_STUDY_QUESTION, select_evidence, turn_platform

log = logging.getLogger(__name__)
router = APIRouter(prefix='/api/v1')


def ok(data):
    return {'code': 0, 'success': True, 'data': data}


def service(request: Request) -> Service:
    return request.app.state.service


async def inputs(svc, files, companies):
    if len(files) > 10 or len(companies) > 30:
        raise ServiceError(422, '一次最多选择 30 家企业、上传 10 份文件')
    try:
        docs = await run_in_threadpool(svc.corpus.articles, companies)
    except (OSError, ValueError) as exc:
        raise ServiceError(422, str(exc)) from exc
    for upload in files:
        name = upload.filename or '未命名文件'
        try:
            raw = await upload.read(MAX_FILE_BYTES + 1)
            docs.extend(await run_in_threadpool(upload_documents, name, raw))
        except ValueError as exc:
            raise ServiceError(422, f'{name}：{exc}') from exc
        except Exception as exc:
            log.info('上传文件解析失败（%s）', type(exc).__name__)
            raise ServiceError(422, f'{name} 无法读取，请确认文件完整且正文可提取') from exc
        finally:
            await upload.close()
    return docs


def create_app(settings: Settings | None = None):
    @asynccontextmanager
    async def lifespan(app):
        cfg = settings or Settings.load()
        cfg.state_dir.mkdir(parents=True, exist_ok=True)
        # This service uses a local SQLite state directory with one job runner.
        with (cfg.state_dir / 'service.lock').open('a') as lock:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError as exc:
                raise RuntimeError('已有服务在使用这个状态目录') from exc
            app.state.service = Service(cfg)
            try:
                yield
            finally:
                app.state.service.close()
                _trace_bytes.cache_clear()
                _graph_bytes.cache_clear()

    app = FastAPI(title='企业情报推演', lifespan=lifespan)
    app.include_router(router)

    @app.exception_handler(ServiceError)
    async def service_error(_request, exc):
        return JSONResponse({'code': exc.status, 'success': False, 'error': str(exc)}, status_code=exc.status)

    return app


@router.get('/health')
def health(request: Request):
    cfg = service(request).settings
    return ok({'mode': 'live', 'review_ready': cfg.jev_configured,
               'gen_configured': cfg.gen_configured, 'cache_only': cfg.cache_only})


@router.get('/intel/corpus/companies')
def companies(request: Request):
    fields = ('slug', 'name', 'article_count', 'first_published_at', 'last_published_at')
    return ok({'companies': [{key: company[key] for key in fields}
                             for company in service(request).corpus.companies.values()]})


@router.get('/intel/projects')
def list_projects(request: Request, limit: Annotated[int, Query(ge=1, le=100)] = 20):
    svc = service(request)
    rows = svc.db.all('''
        SELECT p.project_id,p.name,p.status,p.updated_at,p.graph_id,
               (SELECT count(*) FROM project_docs WHERE project_id=p.project_id) AS document_count,
               (SELECT count(*) FROM project_companies WHERE project_id=p.project_id) AS company_count,
               g.event_count,
               (SELECT s.simulation_id FROM simulations s JOIN simulation_plans t USING(simulation_id)
                 WHERE s.graph_id=p.graph_id AND s.project_id=p.project_id ORDER BY s.created_at DESC LIMIT 1) AS simulation_id,
               (SELECT r.report_id FROM simulations s JOIN reports r USING(simulation_id)
                 JOIN simulation_plans t USING(simulation_id)
                 WHERE s.graph_id=p.graph_id AND s.project_id=p.project_id AND r.status='completed' ORDER BY s.created_at DESC LIMIT 1) AS report_id
        FROM projects p LEFT JOIN graph_snapshots g ON g.graph_id=p.graph_id
        ORDER BY p.updated_at DESC LIMIT ?
    ''', (limit,))
    return ok([{**dict(row), 'is_archive': bool(svc.archive_review(row['project_id'], row['graph_id']))}
               for row in rows])


@router.post('/intel/projects', status_code=202)
async def create_project(request: Request, simulation_requirement: Annotated[str, Form(max_length=2000)],
                         companies: Annotated[list[str] | None, Form()] = None,
                         files: Annotated[list[UploadFile] | None, File()] = None):
    requirement = simulation_requirement.strip()
    if not requirement:
        raise ServiceError(422, '请输入情报需求')
    svc = service(request)
    svc.ready()
    docs = await inputs(svc, files or [], companies or [])
    return ok(await run_in_threadpool(svc.new_project, docs, companies or [], requirement))


@router.get('/intel/projects/{project_id}')
def get_project(request: Request, project_id: str):
    return ok(service(request).project(project_id))


@lru_cache(maxsize=3)
def _trace_bytes(svc, project_id, graph_id, kind):
    project = svc.project(project_id)
    if not graph_id or project['graph_id'] != graph_id or project['status'] != 'graph_completed':
        raise ServiceError(409, '请等待当前图谱构建完成')
    if kind == 'review':
        info = project.get('archive_review', {}).get('linkage', {})
        if info.get('graph_id') != graph_id:
            raise ServiceError(404, '本图谱没有历史提及复审记录')
        data = read_review(svc.settings.state_dir.resolve(), graph_id)
    else:
        data = read_trace(svc.db, project, svc.graph(graph_id), svc.corpus.companies,
                          (svc.settings.jev_model, svc.settings.jev_base_url))
    body = json.dumps(ok(data), ensure_ascii=False, separators=(',', ':')).encode()
    return gzip.compress(body, compresslevel=2, mtime=0)


def trace_response(request, project_id, kind):
    svc = service(request)
    graph_id = svc.project(project_id)['graph_id']
    try:
        payload = _trace_bytes(svc, project_id, graph_id, kind)
    except ValueError as exc:
        raise ServiceError(409, '缺少对应版本的模型处理记录') from exc
    return compressed_json(request, payload)


def compressed_json(request, payload):
    headers = {'Cache-Control': 'private, no-store', 'Vary': 'Accept-Encoding'}
    supported = request.headers.get('accept-encoding', '').lower().replace(' ', '').split(',')
    if any(codec.split(';')[0] == 'gzip' and codec.split(';')[-1] not in ('q=0', 'q=0.0', 'q=0.00', 'q=0.000')
           for codec in supported):
        headers['Content-Encoding'] = 'gzip'
    else:
        payload = gzip.decompress(payload)
    return Response(payload, media_type='application/json', headers=headers)


@router.get('/intel/projects/{project_id}/trace')
def processing_trace(request: Request, project_id: str):
    return trace_response(request, project_id, 'trace')


@router.get('/intel/projects/{project_id}/review')
def review_records(request: Request, project_id: str):
    return trace_response(request, project_id, 'review')


@router.post('/intel/projects/{project_id}/documents', status_code=202)
async def append_documents(request: Request, project_id: str, companies: Annotated[list[str] | None, Form()] = None,
                           files: Annotated[list[UploadFile] | None, File()] = None):
    svc = service(request)
    svc.ready()
    docs = await inputs(svc, files or [], companies or [])
    return ok(await run_in_threadpool(svc.append, project_id, docs, companies or []))


@router.get('/intel/projects/{project_id}/usage')
def get_usage(request: Request, project_id: str):
    return ok(service(request).usage(project_id))


@router.post('/intel/projects/{project_id}/graph/build')
def build_graph(request: Request, project_id: str):
    project = service(request).project(project_id)
    if project['status'] == 'failed':
        raise ServiceError(409, project['error'])
    return ok({'task_id': project['graph_build_task_id']})


@router.get('/intel/tasks/{task_id}')
def get_task(request: Request, task_id: str):
    return ok(service(request).task(task_id))


@lru_cache(maxsize=2)
def _graph_bytes(svc, graph_id):
    graph = svc.graph(graph_id, detail=False)
    body = json.dumps(ok(graph), ensure_ascii=False, separators=(',', ':')).encode()
    return gzip.compress(body, compresslevel=2, mtime=0)


@router.get('/graph/data/{graph_id}')
def get_graph(request: Request, graph_id: str, detail: bool = False):
    svc = service(request)
    if detail:
        return ok(svc.graph(graph_id, detail=True))
    return compressed_json(request, _graph_bytes(svc, graph_id))


@router.get('/graph/{graph_id}/evidence/{evidence_id}')
def get_evidence(request: Request, graph_id: str, evidence_id: str):
    return ok(service(request).evidence(graph_id, evidence_id))


class SimulationInput(BaseModel):
    project_id: str
    rounds: int = Field(default=3, ge=1, le=12)
    request_id: str | None = Field(default=None, min_length=12, max_length=80, pattern=r'^[a-zA-Z0-9_-]+$')
    study_question: str = Field(default=DEFAULT_STUDY_QUESTION, min_length=1, max_length=600)


@router.post('/simulation/create')
def create_simulation(request: Request, body: SimulationInput):
    return ok(service(request).create_simulation(body.project_id, body.rounds, body.request_id,
                                                 body.study_question.strip() or DEFAULT_STUDY_QUESTION))


@router.get('/simulation/list')
def list_simulations(request: Request, project_id: str):
    return ok(service(request).simulations(project_id))


@router.get('/simulation/history')
def simulation_history(request: Request, limit: Annotated[int, Query(ge=1, le=100)] = 50):
    svc = service(request)
    rows = svc.db.all('SELECT simulation_id FROM simulations ORDER BY created_at DESC LIMIT ?', (limit,))
    return ok([svc.simulation(row['simulation_id'], include_turns=False) for row in rows])


@router.get('/simulation/{sim_id}')
def get_simulation(request: Request, sim_id: str):
    return ok(service(request).simulation(sim_id))


@router.post('/simulation/{sim_id}/start', status_code=202)
def start_simulation(request: Request, sim_id: str):
    return ok(service(request).start_simulation(sim_id))


@router.post('/simulation/{sim_id}/stop', status_code=202)
def stop_simulation(request: Request, sim_id: str):
    return ok(service(request).stop_simulation(sim_id))


@router.post('/simulation/{sim_id}/report', status_code=202)
def generate_report(request: Request, sim_id: str):
    return ok(service(request).start_report(sim_id))


@router.get('/report/{report_id}')
def get_report(request: Request, report_id: str):
    return ok(service(request).report(report_id))


class Question(BaseModel):
    question: str = Field(min_length=1, max_length=4000)
    agent_id: str | None = None
    chat_history: list[dict] = Field(default_factory=list)


@router.post('/report/{report_id}/questions')
def ask(request: Request, report_id: str, body: Question):
    query = body.question.strip()
    if not query:
        raise ServiceError(422, '请输入问题')
    return ok(service(request).answer(report_id, query, body.agent_id, chat_history(body.chat_history)))


# Compatibility routes for the existing console components. They intentionally expose
# the same live state through the older MiroFish-shaped names.
@router.post('/simulation/prepare')
def prepare_simulation(request: Request, body: dict):
    svc = service(request)
    simulation = svc.prepare_plan(body.get('simulation_id'))
    if simulation['preparation']:
        return ok(simulation['preparation'])
    graph = svc.graph(simulation['graph_id'], detail=False)
    return ok({'already_prepared': True, 'status': 'completed', 'task_id': simulation['simulation_id'],
               'expected_entities_count': len(simulation['profiles']),
               'entity_types': sorted({node['labels'][-1] for node in graph['nodes']})})


@router.post('/simulation/prepare/status')
def prepare_status(request: Request, body: dict):
    simulation = service(request).simulation(body.get('simulation_id'), include_turns=False)
    if simulation['preparation']:
        return ok(simulation['preparation'])
    return ok({'status': 'completed', 'progress': 100, 'message': '准备完成', 'already_prepared': True,
               'task_id': body.get('task_id') or simulation['simulation_id']})


@router.get('/simulation/{sim_id}/profiles')
def simulation_profiles(request: Request, sim_id: str):
    profiles = service(request).simulation(sim_id, include_turns=False)['profiles']
    return ok({'profiles': [{'profession': p['name'], 'bio': p['focus'], 'entity_type': 'person', **p}
                            for p in profiles]})


@router.get('/simulation/{sim_id}/profiles/realtime')
def simulation_profiles_realtime(request: Request, sim_id: str):
    response = simulation_profiles(request, sim_id)
    response['data']['total_expected'] = len(response['data']['profiles'])
    return response


def simulation_sources(svc, simulation, requirement):
    plan = (simulation['preparation'] or {}).get('payload') or {}
    seeds = ([svc.evidence(simulation['graph_id'], k) for k in plan['citations']] if plan.get('citations')
             else select_evidence(svc.graph(simulation['graph_id']), requirement, limit=12, quote_limit=None))
    return sorted(seeds, key=lambda e: (e['published_at'] or '', e['id']))


@router.get('/simulation/{sim_id}/config')
def simulation_config(request: Request, sim_id: str):
    svc = service(request)
    simulation = svc.simulation(sim_id, include_turns=False)
    requirement = svc.simulation_focus(simulation)
    plan = (simulation['preparation'] or {}).get('payload') or {}
    if plan.get('schedule') == 'one-turn-per-person':
        config = environment(plan, simulation['rounds'])
        return ok({'config_generated': True, 'config': config,
                   'summary': {'total_agents': len(plan['profiles']), 'simulation_hours': 16,
                               'initial_posts_count': len(plan['initial_posts']),
                               'hot_topics_count': len(config['event_config']['hot_topics'])}})
    seeds = simulation_sources(svc, simulation, requirement)
    posts = [{'poster_type': '原始报道', 'title': e['title'], 'source': e['source'], 'published_at': e['published_at'],
              'evidence_id': e['id'], 'content': e['quote']} for e in seeds]
    return ok({'config_generated': True, 'config': {'time_config': {'minutes_per_round': 30,
        'total_simulation_hours': simulation['rounds'] / 2}, 'agent_count': len(simulation['profiles']),
        'event_config': {'narrative_direction': requirement, 'hot_topics': list(dict.fromkeys(e['title'] for e in seeds)),
                         'initial_posts': posts}},
        'summary': {'total_agents': len(simulation['profiles']), 'simulation_hours': simulation['rounds'] / 2,
                    'initial_posts_count': len(posts), 'hot_topics_count': len({e['title'] for e in seeds})}})


@router.get('/simulation/{sim_id}/config/realtime')
def simulation_config_realtime(request: Request, sim_id: str):
    response = simulation_config(request, sim_id)
    response['data']['generation_stage'] = 'completed'
    return response


@router.post('/simulation/start', status_code=202)
def start_simulation_compat(request: Request, body: dict):
    svc = service(request)
    sim_id = body.get('simulation_id')
    if body.get('max_rounds') is not None:
        try:
            rounds = max(1, min(12, int(body['max_rounds'])))
        except (TypeError, ValueError) as exc:
            raise ServiceError(422, '模拟轮数必须是 1–12 的整数') from exc
        svc.db.execute("UPDATE simulations SET rounds=? WHERE simulation_id=? AND status='ready'", (rounds, sim_id))
    simulation = svc.start_simulation(sim_id)
    return ok({'simulation_id': simulation['simulation_id'], 'runner_status': simulation['status'],
               'process_pid': None})


@router.post('/simulation/stop', status_code=202)
def stop_simulation_compat(request: Request, body: dict):
    return ok(service(request).stop_simulation(body.get('simulation_id')))


def run_status_data(svc, sim_id):
    simulation = svc.simulation(sim_id)
    status = simulation['status']
    total = simulation['rounds']
    current = {'twitter': 0, 'reddit': 0}
    for i, turn in enumerate(simulation['turns']):
        current[turn.get('platform', turn_platform(i))] = turn['round']
    running = status in ('running', 'stopping')
    completed = status == 'completed'
    plaza_count = sum(turn.get('platform', turn_platform(i)) == 'twitter'
                      for i, turn in enumerate(simulation['turns']))
    return {'simulation_id': sim_id, 'runner_status': status, 'total_rounds': total,
            'error': simulation['error'], 'twitter_running': running, 'reddit_running': running,
            'twitter_completed': completed, 'reddit_completed': completed,
            'twitter_current_round': current['twitter'], 'reddit_current_round': current['reddit'],
            'twitter_actions_count': plaza_count, 'reddit_actions_count': len(simulation['turns']) - plaza_count}


@router.get('/simulation/{sim_id}/run-status')
def run_status(request: Request, sim_id: str):
    return ok(run_status_data(service(request), sim_id))


@router.get('/simulation/{sim_id}/run-status/detail')
def run_status_detail(request: Request, sim_id: str):
    svc = service(request)
    simulation = svc.simulation(sim_id)
    plan = (simulation['preparation'] or {}).get('payload') or {}
    source_ids = plan.get('initial_evidence_ids') or plan.get('citations')
    if source_ids is None:
        source_ids = [item['id'] for item in simulation_sources(svc, simulation, svc.simulation_focus(simulation))]
    actions = [{'id': f"turn-{turn['round']}-{turn['agent_id']}", 'round': turn['round'],
                'agent_id': turn['agent_id'], 'agent_name': turn['agent_name'],
                'action_type': 'CREATE_POST', 'action_args': {'content': turn['statement']},
                'platform': turn.get('platform', turn_platform(i)),
                'citations': turn['citations'], 'timestamp': turn.get('timestamp', simulation['created_at']),
                **{k: turn[k] for k in ('profession', 'simulated_time', 'reply_to', 'reply_name') if k in turn}}
               for i, turn in enumerate(simulation['turns'])]
    return ok({'all_actions': actions, 'source_ids': source_ids, 'publications': plan.get('initial_posts', [])})


@router.get('/simulation/{sim_id}/env-status')
def env_status(request: Request, sim_id: str):
    return ok({'env_alive': service(request).simulation(sim_id, include_turns=False)['status'] == 'running'})


@router.post('/simulation/env-status')
def env_status_post(request: Request, body: dict):
    return env_status(request, body.get('simulation_id'))


@router.post('/simulation/close-env')
def close_env(request: Request, body: dict):
    simulation = service(request).stop_simulation(body.get('simulation_id'))
    return ok({'closed': simulation['status'] != 'stopping', 'status': simulation['status']})


@router.post('/report/generate', status_code=202)
def report_generate(request: Request, body: dict):
    return ok(service(request).start_report(body.get('simulation_id'), force=body.get('force_regenerate') is True))


@router.post('/report/generate/status')
def report_generate_status(request: Request, body: dict):
    report = service(request).report(body.get('report_id'))
    return ok(report)


@router.get('/report/{report_id}/agent-log')
def report_agent_log(request: Request, report_id: str, from_line: int = 0):
    report = service(request).report(report_id)
    lines = (report.get('progress') or report.get('payload') or {}).get('entries', []).copy()
    if report['status'] == 'completed' and report['payload'] and not lines:
        lines.append({'action': 'planning_complete', 'details': {'outline': report['outline']}})
        lines.extend({'action': 'section_complete', 'section_index': index,
                      'details': {'content': section['content']}}
                     for index, section in enumerate(report['outline']['sections'], 1))
        lines.append({'action': 'report_complete', 'details': {}})
    elif report['status'] == 'failed':
        lines.append({'action': 'report_failed', 'details': {'error': report['error']}})
    return ok({'logs': lines[from_line:], 'from_line': from_line, 'next_line': len(lines)})


@router.get('/report/{report_id}/console-log')
def report_console_log(request: Request, report_id: str, from_line: int = 0):
    report = service(request).report(report_id)
    entries = (report.get('progress') or report.get('payload') or {}).get('entries', [])
    lines = [{'timestamp': e['timestamp'], 'message': e['title'] + ' · ' + e['note']} for e in entries]
    return ok({'logs': lines[from_line:], 'from_line': from_line, 'next_line': len(lines)})


@router.post('/report/chat')
def report_chat(request: Request, body: dict):
    svc = service(request)
    sim_id = body.get('simulation_id')
    report = svc.db.one('SELECT report_id FROM reports WHERE simulation_id=?', (sim_id,))
    if not report:
        raise ServiceError(404, '找不到模拟报告')
    if body.get('report_id') and body['report_id'] != report['report_id']:
        raise ServiceError(409, '所选报告与推演批次不匹配')
    response = svc.answer(report['report_id'], str(body.get('message') or ''), body.get('agent_id'),
                          chat_history(body.get('chat_history')))
    return ok({'response': response['answer'], 'citations': response['citations']})


def chat_history(raw_history):
    history = [{'role': item['role'], 'content': item['content'][:1000]}
               for item in raw_history[-6:] if isinstance(item, dict)
               and item.get('role') in ('user', 'assistant') and isinstance(item.get('content'), str)
               and item['content'].strip()] if isinstance(raw_history, list) else []
    return history


@router.post('/simulation/interview')
def interview(request: Request, body: dict):
    svc = service(request)
    sim_id = body.get('simulation_id')
    report = svc.db.one('SELECT report_id FROM reports WHERE simulation_id=?', (sim_id,))
    if not report:
        raise ServiceError(409, '请先生成报告')
    profiles = svc.simulation(sim_id, include_turns=False)['profiles']
    results = {}
    for item in body.get('interviews') or []:
        agent = item.get('agent_id')
        profile_id = agent
        if type(agent) is int and 0 <= agent < len(profiles):
            profile_id = profiles[agent]['id']
        if not isinstance(profile_id, str):
            raise ServiceError(422, '未知参与者')
        response = svc.answer(report['report_id'], str(item.get('question') or item.get('prompt') or ''),
                              profile_id, chat_history(item.get('chat_history')))
        results[f'reddit_{agent}'] = {'response': response['answer'], 'citations': response['citations']}
    return ok({'result': {'results': results}})

app = create_app()
