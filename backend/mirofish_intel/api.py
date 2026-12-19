"""HTTP entry point for the live console."""
from __future__ import annotations

import fcntl
import logging
from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import APIRouter, FastAPI, File, Form, Query, Request, UploadFile
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

from .config import Settings
from .pipeline.corpus import MAX_FILE_BYTES, upload_documents
from .service import Service, ServiceError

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

    app = FastAPI(title='MiroFish Intelligence', lifespan=lifespan)
    app.include_router(router)

    @app.exception_handler(ServiceError)
    async def service_error(_request, exc):
        return JSONResponse({'code': exc.status, 'success': False, 'error': str(exc)}, status_code=exc.status)

    return app


@router.get('/health')
def health(request: Request):
    cfg = service(request).settings
    return ok({'mode': 'live', 'jev_configured': cfg.jev_configured,
               'gen_configured': cfg.gen_configured, 'cache_only': cfg.cache_only})


@router.get('/intel/corpus/companies')
def companies(request: Request):
    fields = ('slug', 'name', 'article_count', 'first_published_at', 'last_published_at')
    return ok({'companies': [{key: company[key] for key in fields}
                             for company in service(request).corpus.companies.values()]})


@router.get('/intel/projects')
def list_projects(request: Request, limit: Annotated[int, Query(ge=1, le=100)] = 20):
    return ok([dict(row) for row in service(request).db.all('''
        SELECT project_id,name,status,updated_at FROM projects ORDER BY updated_at DESC LIMIT ?
    ''', (limit,))])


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


@router.get('/graph/data/{graph_id}')
def get_graph(request: Request, graph_id: str, detail: bool = False):
    graph = service(request).graph(graph_id)
    if not detail:
        for key in ('evidence', 'decisions'):
            graph.pop(key)
    return ok(graph)


@router.get('/graph/{graph_id}/evidence/{evidence_id}')
def get_evidence(request: Request, graph_id: str, evidence_id: str):
    evidence = service(request).graph(graph_id)['evidence'].get(evidence_id)
    if not evidence:
        raise ServiceError(404, '找不到对应证据')
    return ok(evidence)


class SimulationInput(BaseModel):
    project_id: str
    rounds: int = Field(default=3, ge=1, le=12)


@router.post('/simulation/create')
def create_simulation(request: Request, body: SimulationInput):
    return ok(service(request).create_simulation(body.project_id, body.rounds))


@router.get('/simulation/list')
def list_simulations(request: Request, project_id: str):
    return ok(service(request).simulations(project_id))


@router.get('/simulation/{sim_id}')
def get_simulation(request: Request, sim_id: str):
    svc = service(request)
    # FastAPI matches this single-segment route before the compatibility list/history routes.
    if sim_id in ('list', 'history'):
        rows = svc.db.all('SELECT simulation_id FROM simulations ORDER BY created_at DESC LIMIT 50')
        return ok([svc.simulation(row['simulation_id'], include_turns=False) for row in rows])
    return ok(svc.simulation(sim_id))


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
    question: str = Field(min_length=1, max_length=2000)
    agent_id: str | None = None


@router.post('/report/{report_id}/questions')
def ask(request: Request, report_id: str, body: Question):
    query = body.question.strip()
    if not query:
        raise ServiceError(422, '请输入问题')
    return ok(service(request).answer(report_id, query, body.agent_id))


# Compatibility routes for the existing console components. They intentionally expose
# the same live state through the older MiroFish-shaped names.
@router.post('/simulation/prepare')
def prepare_simulation(request: Request, body: dict):
    simulation = service(request).simulation(body.get('simulation_id'), include_turns=False)
    graph = service(request).graph(simulation['graph_id'])
    return ok({'already_prepared': True, 'status': 'completed', 'task_id': simulation['simulation_id'],
               'expected_entities_count': len(simulation['profiles']),
               'entity_types': sorted({node['labels'][-1] for node in graph['nodes']})})


@router.post('/simulation/prepare/status')
def prepare_status(request: Request, body: dict):
    simulation = service(request).simulation(body.get('simulation_id'), include_turns=False)
    return ok({'status': 'completed', 'progress': 100, 'message': '准备完成', 'already_prepared': True,
               'task_id': body.get('task_id') or simulation['simulation_id']})


@router.get('/simulation/{sim_id}/profiles')
def simulation_profiles(request: Request, sim_id: str):
    return ok({'profiles': service(request).simulation(sim_id, include_turns=False)['profiles']})


@router.get('/simulation/{sim_id}/profiles/realtime')
def simulation_profiles_realtime(request: Request, sim_id: str):
    profiles = service(request).simulation(sim_id, include_turns=False)['profiles']
    return ok({'profiles': profiles, 'total_expected': len(profiles)})


@router.get('/simulation/{sim_id}/config')
def simulation_config(request: Request, sim_id: str):
    simulation = service(request).simulation(sim_id, include_turns=False)
    return ok({'config_generated': True, 'config': {'time_config': {'minutes_per_round': 30,
        'total_simulation_hours': simulation['rounds'] / 2}, 'agent_count': len(simulation['profiles'])},
        'summary': {'total_agents': len(simulation['profiles']), 'simulation_hours': simulation['rounds'] / 2,
                    'initial_posts_count': 0, 'hot_topics_count': len(service(request).graph(simulation['graph_id'])['decisions'])}})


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
    current = max((turn['round'] for turn in simulation['turns']), default=0)
    running = status == 'running'
    completed = status == 'completed'
    return {'simulation_id': sim_id, 'runner_status': status, 'total_rounds': total,
            'twitter_running': running, 'reddit_running': running,
            'twitter_completed': completed, 'reddit_completed': completed,
            'twitter_current_round': current, 'reddit_current_round': current,
            'twitter_actions_count': len(simulation['turns']), 'reddit_actions_count': len(simulation['turns'])}


@router.get('/simulation/{sim_id}/run-status')
def run_status(request: Request, sim_id: str):
    return ok(run_status_data(service(request), sim_id))


@router.get('/simulation/{sim_id}/run-status/detail')
def run_status_detail(request: Request, sim_id: str):
    simulation = service(request).simulation(sim_id)
    actions = [{'id': f"turn-{turn['round']}-{turn['agent_id']}", 'round': turn['round'],
                'agent_id': turn['agent_id'], 'agent_name': turn['agent_name'],
                'action_type': 'CREATE_POST', 'content': turn['statement'],
                'timestamp': turn.get('timestamp')} for turn in simulation['turns']]
    return ok({'all_actions': actions})


@router.get('/simulation/history')
def simulation_history(request: Request, limit: Annotated[int, Query(ge=1, le=100)] = 50):
    rows = service(request).db.all('SELECT simulation_id FROM simulations ORDER BY created_at DESC LIMIT ?', (limit,))
    return ok([service(request).simulation(row['simulation_id'], include_turns=False) for row in rows])


@router.get('/simulation/{sim_id}/env-status')
def env_status(request: Request, sim_id: str):
    return ok({'env_alive': service(request).simulation(sim_id, include_turns=False)['status'] == 'running'})


@router.post('/simulation/env-status')
def env_status_post(request: Request, body: dict):
    return env_status(request, body.get('simulation_id'))


@router.post('/simulation/close-env')
def close_env(request: Request, body: dict):
    return ok({'closed': True})


@router.post('/report/generate', status_code=202)
def report_generate(request: Request, body: dict):
    return ok(service(request).start_report(body.get('simulation_id')))


@router.post('/report/generate/status')
def report_generate_status(request: Request, body: dict):
    report = service(request).report(body.get('report_id'))
    return ok(report)


@router.get('/report/{report_id}/agent-log')
def report_agent_log(request: Request, report_id: str, from_line: int = 0):
    report = service(request).report(report_id)
    lines = []
    if report['payload']:
        lines.append({'action': 'section_complete', 'section_index': 0,
                      'details': {'content': report['payload']['report']}})
    return ok({'logs': lines[from_line:], 'next_line': len(lines)})


@router.get('/report/{report_id}/console-log')
def report_console_log(request: Request, report_id: str, from_line: int = 0):
    return ok({'logs': [], 'next_line': from_line})


@router.post('/report/chat')
def report_chat(request: Request, body: dict):
    svc = service(request)
    sim_id = body.get('simulation_id')
    report = svc.db.one('SELECT report_id FROM reports WHERE simulation_id=?', (sim_id,))
    if not report:
        raise ServiceError(404, '找不到模拟报告')
    response = svc.answer(report['report_id'], str(body.get('message') or ''), body.get('agent_id'))
    return ok({'response': response['answer'], 'citations': response['citations']})


@router.post('/simulation/interview')
def interview(request: Request, body: dict):
    svc = service(request)
    sim_id = body.get('simulation_id')
    report = svc.db.one('SELECT report_id FROM reports WHERE simulation_id=?', (sim_id,))
    if not report:
        raise ServiceError(409, '请先生成报告')
    results = {}
    for item in body.get('interviews') or []:
        agent = item.get('agent_id')
        response = svc.answer(report['report_id'], str(item.get('question') or item.get('prompt') or ''),
                              agent if isinstance(agent, str) else None)
        results[f'reddit_{agent}'] = {'response': response['answer'], 'citations': response['citations']}
    return ok({'result': {'results': results}})

app = create_app()
