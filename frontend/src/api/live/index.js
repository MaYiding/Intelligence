/**
 * live 实现：请求真实后端（backend/，FastAPI，统一前缀 /api/v1）。
 * 函数签名与 mock 实现一一对应，返回同样的响应结构。
 *
 * - 情报入库（Step 1）走 /intel 与 /graph 接口，是本仓库新写的部分；
 * - 模拟与报告使用后端接口（/simulation、/report），
 *   这些阶段需要配置生成模型。
 */
import { request, failure, sleep } from './http'

const enc = encodeURIComponent

const PROJECT_STATUS_TEXT = {
  created: '正在接收文件...',
  intel_running: '情报处理中...',
  intel_completed: '情报处理完成',
  graph_building: '情报网络构建中...',
  graph_completed: '情报网络构建完成',
  failed: '处理失败',
}

// ---------------- 系统 ----------------

/** 健康检查 */
export const getHealth = () => request('/health', { timeoutMs: 8000 })

/** 企业语料库：{ companies: [{ slug, name, article_count, first_published_at, last_published_at }] } */
export const getCorpusCompanies = () => request('/intel/corpus/companies', { timeoutMs: 15000 })

export const listProjects = () => request('/intel/projects', { query: { limit: 8 } })

export const createIntelligenceProject = (formData) =>
  request('/intel/projects', { method: 'POST', body: formData, timeoutMs: 300000 })

export const appendProjectDocuments = (projectId, files) => {
  const formData = new FormData()
  files.forEach(file => formData.append('files', file))
  return request(`/intel/projects/${enc(projectId)}/documents`, { method: 'POST', body: formData, timeoutMs: 300000 })
}

// ---------------- 情报入库（Step 1） ----------------

/**
 * 新建项目并做情报处理（事件抽取 → 事件合并 → 信息抽取 → 入库判定）。
 * 上传文件与模拟需求走 multipart。处理是后端的一段较长的任务，这里轮询项目状态直到处理完成，
 * 期间通过 onProgress({ message, stages, project }) 回传进度与各子步状态。
 */
export async function generateOntology(formData, onProgress) {
  const created = await createIntelligenceProject(formData)
  if (!created.success) return created

  const projectId = created.data?.project_id
  if (!projectId) return failure('后端没有返回项目 ID')

  for (;;) {
    const res = await request(`/intel/projects/${enc(projectId)}`)
    if (!res.success) return res
    const project = res.data
    onProgress?.({
      message: project.intel?.current_message || PROJECT_STATUS_TEXT[project.status] || '处理中...',
      stages: project.intel?.stages || null,
      project,
    })
    if (project.status === 'failed') return failure(project.error || '情报处理失败')
    if (project.status !== 'created' && project.status !== 'intel_running') return res
    await sleep(1500)
  }
}

/** 启动情报网络图构建任务，返回 { task_id } */
export function buildGraph({ project_id } = {}) {
  return request(`/intel/projects/${enc(project_id)}/graph/build`, { method: 'POST', body: { project_id } })
}

/** 构建任务状态：{ task_id, status, progress, message, result: { graph_id } | null, error } */
export function getTaskStatus(taskId) {
  return request(`/intel/tasks/${enc(taskId)}`)
}

/** 情报网络图数据，包含节点、关系及统计（nodes / edges / node_count / edge_count） */
export function getGraphData(graphId) {
  return request(`/graph/data/${enc(graphId)}`)
}

export const getProcessingTrace = id => request(`/intel/projects/${enc(id)}/trace`, { timeoutMs: 90000 })
export const getArchiveReview = id => request(`/intel/projects/${enc(id)}/review`, { timeoutMs: 60000 })

export const getEvidence = (graphId, id) => request(`/graph/${enc(graphId)}/evidence/${enc(id)}`)

/**
 * 模拟过程中的图谱。情报网络本身不随模拟进度变化，直接返回当前图谱；
 * 模拟阶段接入后若产生新增节点，由后端增量放进同一张图里。
 */
export async function getSimulationGraphData() {
  const m = window.location.pathname.match(/\/console\/(?:simulation|interaction)\/([^/]+)/)
  if (!m) return failure('缺少模拟 ID，无法加载图谱')
  const simulation = await getSimulation(decodeURIComponent(m[1]))
  if (!simulation.success || !simulation.data?.graph_id) return simulation
  return getGraphData(simulation.data.graph_id)
}

/** 项目详情：{ project_id, name, status, ontology, intel, graph_id, graph_build_task_id, error } */
export function getProject(projectId) {
  return request(`/intel/projects/${enc(projectId)}`)
}

// ---------------- 模拟（Step 2–3） ----------------

// 旧控制台的部分接口不带 simulation_id（mock 实现把它省掉了）。
// live 下依次取：显式传入的 ID → 最近一次创建/准备得到的 ID → 当前路由里的 ID。
let lastSimulationId = null

function pickSimulationId(explicit) {
  if (typeof explicit === 'string' && explicit) return explicit
  if (explicit && typeof explicit === 'object' && explicit.simulation_id) return explicit.simulation_id
  if (lastSimulationId) return lastSimulationId
  const m = window.location.pathname.match(/\/console\/simulation\/([^/]+)/)
  return m ? decodeURIComponent(m[1]) : null
}

function withId(explicit, run) {
  const id = pickSimulationId(explicit)
  return id ? run(id) : Promise.resolve(failure('缺少模拟 ID，无法请求'))
}

const remember = (res) => {
  if (res?.success && res.data?.simulation_id) lastSimulationId = res.data.simulation_id
  return res
}

export function createSimulation(data = {}) {
  return request('/simulation/create', { method: 'POST', body: data }).then(remember)
}

export function prepareSimulation(data = {}) {
  return request('/simulation/prepare', { method: 'POST', body: data }).then(remember)
}

export function getPrepareStatus(data = {}) {
  return request('/simulation/prepare/status', { method: 'POST', body: data }).then(remember)
}

export const getSimulation = (simulationId) => withId(simulationId, id => request(`/simulation/${enc(id)}`))

export const getSimulationProfiles = (simulationId, platform = 'reddit') =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/profiles`, { query: { platform } }))

export const getSimulationProfilesRealtime = (simulationId, platform = 'reddit') =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/profiles/realtime`, { query: { platform } }))

export const getSimulationConfig = (simulationId) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/config`))

export const getSimulationConfigRealtime = (simulationId) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/config/realtime`))

export const listSimulations = (projectId) =>
  request('/simulation/list', { query: { project_id: projectId } })

export const startSimulation = (data = {}) =>
  request('/simulation/start', { method: 'POST', body: data })

/** mock 实现用它把演示状态置为「已完成」；live 下状态只来自后端，这里不需要做任何事 */
export const loadCompletedState = () => Promise.resolve({ code: 0, success: true, data: null, msg: null })

export const stopSimulation = (data = {}) =>
  withId(data, id => request('/simulation/stop', { method: 'POST', body: { ...(data || {}), simulation_id: id } }))

export const getRunStatus = (simulationId) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/run-status`))

export const getRunStatusDetail = (simulationId) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/run-status/detail`))

export const getSimulationPosts = (simulationId, platform = 'reddit', limit = 50, offset = 0) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/posts`, { query: { platform, limit, offset } }))

export const getSimulationTimeline = (simulationId) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/timeline`))

export const getAgentStats = (simulationId) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/agent-stats`))

export const getSimulationActions = (simulationId, params = {}) =>
  withId(simulationId, id => request(`/simulation/${enc(id)}/actions`, { query: params }))

export const closeSimulationEnv = (data = {}) =>
  withId(data, id => request('/simulation/close-env', { method: 'POST', body: { ...(data || {}), simulation_id: id } }))

export const getEnvStatus = (data = {}) =>
  withId(data, id => request('/simulation/env-status', { method: 'POST', body: { ...(data || {}), simulation_id: id } }))

export const interviewAgents = (data = {}) =>
  request('/simulation/interview', { method: 'POST', body: data, timeoutMs: 180000 })

export const getSimulationHistory = (limit = 50) =>
  request('/simulation/history', { query: { limit } })

// ---------------- 报告（Step 4–5） ----------------

export const generateReport = (data = {}) =>
  request('/report/generate', { method: 'POST', body: data })

export const getReportStatus = (data = {}) =>
  request('/report/generate/status', { method: 'POST', body: data })

export const getAgentLog = (reportId, fromLine = 0) =>
  request(`/report/${enc(reportId)}/agent-log`, { query: { from_line: fromLine } })

export const getConsoleLog = (reportId, fromLine = 0) =>
  request(`/report/${enc(reportId)}/console-log`, { query: { from_line: fromLine } })

export const getReport = (reportId) =>
  request(`/report/${enc(reportId)}`)

export const chatWithReport = (data = {}) =>
  request('/report/chat', { method: 'POST', body: data, timeoutMs: 120000 })
