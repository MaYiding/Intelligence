/** Static, read-only model outputs. No backend requests, generated progress or paid calls. */
import snapshot from '../../mock/data/company-ai.json'
import graphUrl from '../../mock/data/graph.json.gz?url'
import traceUrl from '../../mock/data/trace.json.gz?url'
import reviewUrl from '../../mock/data/review.json.gz?url'
import evidenceUrl from '../../mock/data/evidence.json.gz?url'
import { discussionFeed } from '../../utils/timeline'
import { readState, writeState } from '../../utils/replay'

const projectId = 'demo_company_ai'
const simulationId = 'demo_company_ai_run'
const reportId = 'demo_company_ai_report'
const graphId = snapshot.graph.graph_id
const project = { ...snapshot.project, project_id: projectId, graph_id: graphId, question: snapshot.question,
  sample_id: snapshot.simulation.preparation.payload.citations[0] }
const { turns, rounds, created_at, preparation } = snapshot.simulation
const plan = preparation.payload
const configuredPosts = plan.initial_posts || []
const profiles = plan.profiles
const population = [...profiles, ...(plan.publishers || [])]
const ok = data => ({ success: true, code: 0, data })
const error = (message, code = 404) => ({ success: false, code, error: message, data: null })
const bundles = new Map()
async function readBundle(url) {
  if (!bundles.has(url)) {
    bundles.set(url, (async () => {
      const response = await fetch(url)
      if (!response.ok) throw new Error('离线资料读取失败')
      const bytes = new Uint8Array(await response.arrayBuffer())
      // Some static hosts transparently decompress .gz responses.
      const stream = new Blob([bytes]).stream()
      const body = bytes[0] === 31 && bytes[1] === 139 ? stream.pipeThrough(new DecompressionStream('gzip')) : stream
      const data = await new Response(body).json()
      if (data.graph_id && data.graph_id !== graphId) throw new Error('离线图谱版本不一致')
      return ok(data)
    })().catch(() => {
      bundles.delete(url)
      return error('无法读取离线数据包，请检查静态文件是否完整并重试。', 500)
    }))
  }
  return bundles.get(url)
}

export const getHealth = () => ok({ mode: 'mock', gen_configured: false, cache_only: true })
export const getCorpusCompanies = () => ok({ companies: project.companies })
export const listProjects = () => ok([project])
export const getProject = id => id === projectId ? ok(project) : error('演示项目不存在')
export const getProcessingTrace = id => id === projectId ? readBundle(traceUrl) : error('演示项目不存在')
export const getArchiveReview = id => id === projectId ? readBundle(reviewUrl) : error('演示项目不存在')
export const getGraphData = id => id === graphId ? readBundle(graphUrl) : error('演示图谱不存在')
export const getSimulationGraphData = () => getGraphData(graphId)
export async function getEvidence(id, key) {
  if (id !== graphId) return error('演示图谱不存在')
  if (Object.hasOwn(snapshot.evidence, key)) return ok(snapshot.evidence[key])
  const evidence = await readBundle(evidenceUrl)
  if (!evidence.success) return evidence
  return Object.hasOwn(evidence.data, key) ? ok(evidence.data[key]) : error('找不到对应的原文')
}

export const createIntelligenceProject = () => error('离线演示使用内置语料，无法修改资料库', 409)
export const appendProjectDocuments = createIntelligenceProject
export const generateOntology = createIntelligenceProject
export const buildGraph = createIntelligenceProject
export const getTaskStatus = createIntelligenceProject

// Build the complete timeline once. Revealing a prefix keeps previous cards stationary.
const actions = turns.map(turn => ({
  ...turn, id: 'turn-' + turn.round + '-' + turn.agent_id, action_type: 'CREATE_POST',
  action_args: { content: turn.statement },
}))
const timeline = discussionFeed(actions, configuredPosts)
const turnCounts = [0]
for (const item of timeline) {
  turnCounts.push(turnCounts.at(-1) + Number(item.action_type !== 'SOURCE_ARTICLE'))
}
const messageInterval = 540
const state = () => readState('simulation')
const save = value => writeState('simulation', value)
function runState(archive = false) {
  if (archive) return { count: turns.length, shown: timeline.length, status: 'completed', report: true }
  const data = state()
  const delta = data.started ? Math.max(0, (Date.now() - data.started) * (data.speed || 1) / messageInterval) : 0
  const position = Math.min(timeline.length, (data.offset || 0) + delta)
  const shown = Math.floor(position)
  const count = turnCounts[shown]
  const status = count === turns.length ? 'completed' : data.started ? 'running' :
    data.offset !== undefined ? 'stopped' : 'ready'
  return { ...data, position, count, shown, status }
}
export function createSimulation({ project_id } = {}) {
  if (project_id !== projectId) return error('演示项目不存在')
  writeState('prepare', null)
  writeState('report', null)
  save({ created: true })
  return ok({ simulation_id: simulationId, project_id: projectId, graph_id: graphId })
}
export function getSimulation(id, archive = false) {
  if (id !== simulationId) return error('演示推演不存在')
  const { count, status, report } = runState(archive)
  return ok({ simulation_id: simulationId, project_id: projectId, graph_id: graphId,
    status, rounds, created_at, preparation, profiles, population, turns: turns.slice(0, count),
    report_id: report ? reportId : null, report: report ? { report_id: reportId, status: 'completed' } : null })
}
export const prepareSimulation = () => ok(preparation)
export const getPrepareStatus = prepareSimulation
export const getSimulationProfiles = () => ok({ profiles, total_expected: profiles.length })
export const getSimulationProfilesRealtime = getSimulationProfiles
export const listSimulations = () => ok(state().created ? [getSimulation(simulationId).data] : [])
export const getSimulationHistory = listSimulations
export const getAgentStats = () => ok({ profiles })

export const getSimulationConfig = () => ok({
  config_generated: true,
  config: {
    ...snapshot.mock_environment,
    event_config: { ...snapshot.mock_environment.event_config,
      initial_posts: [...configuredPosts].sort((a,b) => (a.published_at || '').localeCompare(b.published_at || '')) },
  },
  summary: snapshot.mock_environment.summary,
})
export const getSimulationConfigRealtime = getSimulationConfig

export function startSimulation({ simulation_id } = {}) {
  if (simulation_id !== simulationId) return error('演示推演不存在')
  const { count, position, status, speed } = runState()
  if (status !== 'running') {
    save({ created: true, offset: count === turns.length ? 0 : position, started: Date.now(), speed: speed || 1 })
    if (count === turns.length) writeState('report', null)
  }
  return getRunStatus(simulationId)
}
export function stopSimulation() {
  const { position } = runState()
  save({ ...state(), offset: position, started: null, suspended: false })
  return getRunStatus(simulationId)
}
// Keep the playhead still while another stage, browser tab, or page is visible.
// A manual pause must remain paused when the user comes back.
export function setReplayVisible(visible) {
  const data = state()
  const { position, status } = runState()
  if (!visible && status === 'running') {
    save({ ...data, offset: position, started: null, suspended: true })
  } else if (visible && data.suspended) {
    save({ ...data, suspended: false, started: Date.now() })
  }
}
export function setReplaySpeed(speed) {
  const { position, status } = runState()
  save({ ...state(), speed, offset: position, started: status === 'running' ? Date.now() : null })
  return getRunStatus(simulationId)
}
export const loadCompletedState = () => {
  save({ ...state(), created: true, offset: timeline.length, started: null, suspended: false })
  return getRunStatus(simulationId)
}
export const getEnvStatus = () => ok({ env_alive: runState().status === 'running' })
export const closeSimulationEnv = stopSimulation

export function getRunStatus(id, archive = false) {
  if (id !== simulationId) return error('演示推演不存在')
  const { status, count } = runState(archive)
  const result = { simulation_id: simulationId, runner_status: status, total_rounds: rounds, speed: state().speed || 1 }
  for (const platform of ['twitter', 'reddit']) {
    const feed = turns.slice(0, count).filter(turn => turn.platform === platform)
    result[platform + '_actions_count'] = feed.length
    result[platform + '_current_round'] = feed.at(-1)?.round || 0
    result[platform + '_running'] = status === 'running'
    result[platform + '_completed'] = status === 'completed'
  }
  return ok(result)
}
export function getRunStatusDetail(id, archive = false) {
  if (id !== simulationId) return error('演示推演不存在')
  const { count, shown } = runState(archive)
  return ok({ all_actions: actions.slice(0, count), timeline: timeline.slice(0, shown),
    source_ids: plan.initial_evidence_ids, publications: configuredPosts })
}
export function getSimulationActions(id, { platform, offset = 0, limit = 50 } = {}) {
  const result = getRunStatusDetail(id)
  if (!result.success) return result
  const items = result.data.all_actions.filter(a => !platform || a.platform === platform)
  return ok({ actions: items.slice(offset, offset + limit), total: items.length })
}
export const getSimulationTimeline = id => getSimulationActions(id)
export function getSimulationPosts(id, platform, limit, offset) {
  const items = getSimulationActions(id, { platform, limit, offset })
  return items.success ? ok({ posts: items.data.actions, total: items.data.total }) : items
}

export function generateReport({ simulation_id } = {}) {
  if (simulation_id !== simulationId || runState().status !== 'completed') return error('请先完成演示推演', 409)
  writeState('report', null)
  save({ ...state(), report: true })
  return ok({ report_id: reportId, simulation_id: simulationId, status: 'completed' })
}
export function getReport(id) {
  if (id !== reportId) return error('演示报告不存在')
  return ok({ ...snapshot.report, report_id: reportId, simulation_id: simulationId })
}
export const getReportStatus = ({ report_id }) => getReport(report_id)
export function getAgentLog(id, from = 0) {
  if (id !== reportId) return error('演示报告不存在')
  const logs = snapshot.report.payload.entries || []
  return ok({ logs: logs.slice(from), from_line: from, next_line: logs.length })
}
export const getConsoleLog = (id, from = 0) => {
  const logs = snapshot.report.payload.entries.map(e => ({ timestamp:e.timestamp, message:e.title + ' · ' + e.note }))
  return ok({ logs:logs.slice(from), next_line:logs.length })
}

const examples = snapshot.questions
export const getDemoQuestions = () => ok({ report: examples.report.map(x => x.question), role: examples.role.map(x => x.question) })
const exampleError = () => error('请选择离线快照中的示例问题。', 422)
function answer(type, question, role) {
  const reply = examples[type].find(x => x.question === question?.trim())?.replies[role]
  return reply && { response: reply.answer, citations: reply.citations }
}
export function chatWithReport({ simulation_id, message, report_id }) {
  if (simulation_id !== simulationId || report_id !== reportId) return error('演示报告不存在')
  const reply = answer('report', message, 'report')
  return reply ? ok(reply) : exampleError()
}
export function interviewAgents({ simulation_id, interviews }) {
  if (simulation_id !== simulationId) return error('演示推演不存在')
  const results = {}
  for (const item of interviews || []) {
    const profile = profiles[item.agent_id] || profiles.find(p => p.id === item.agent_id)
    const reply = profile && answer('role', item.question || item.prompt, profile.id)
    if (!reply) return exampleError()
    results['reddit_' + item.agent_id] = reply
  }
  return ok({ result: { results } })
}
