/**
 * 接口层统一入口。组件只从这里导入接口函数。
 *
 * 构建时按 VITE_API_MODE 选择实现（变量在仓库根目录的 .env / .env.demo）：
 *   live —— 连真实后端（./live），系统默认
 *   mock —— 读仓库内置的演示数据（./mock），不请求后端
 * 两个实现导出同名函数、返回同样的响应结构 { code, success, data, error, msg }。
 *
 * 实现用动态导入加载：没选中的那份（连同它的演示数据）不会进入产物。
 * 所有接口本来就返回 Promise，所以多一层 await 不改变调用方式。
 */
const mode = import.meta.env.VITE_API_MODE === 'mock' ? 'mock' : 'live'

/** 当前模式：'live' | 'mock'。个别视图需要据此决定展示真实输入区还是演示卡片。 */
export const apiMode = mode

let implPromise = null

function loadImpl() {
  if (!implPromise) {
    implPromise = import('@console-api')
  }
  return implPromise
}

const wrap = (name) => async (...args) => {
  const impl = await loadImpl()
  return impl[name](...args)
}

// ---- 系统 ----
export const getHealth = wrap('getHealth')
export const getCorpusCompanies = wrap('getCorpusCompanies')

// ---- 图谱 / 情报入库 ----
export const generateOntology = wrap('generateOntology')
export const buildGraph = wrap('buildGraph')
export const getTaskStatus = wrap('getTaskStatus')
export const getGraphData = wrap('getGraphData')
export const getSimulationGraphData = wrap('getSimulationGraphData')
export const getProject = wrap('getProject')
export const createIntelligenceProject = wrap('createIntelligenceProject')
export const appendProjectDocuments = wrap('appendProjectDocuments')
export const listProjects = wrap('listProjects')
export const getProcessingTrace = wrap('getProcessingTrace')
export const getArchiveReview = wrap('getArchiveReview')
export const getEvidence = wrap('getEvidence')

// ---- 模拟 ----
export const createSimulation = wrap('createSimulation')
export const prepareSimulation = wrap('prepareSimulation')
export const getPrepareStatus = wrap('getPrepareStatus')
export const getSimulation = wrap('getSimulation')
export const getSimulationProfiles = wrap('getSimulationProfiles')
export const getSimulationProfilesRealtime = wrap('getSimulationProfilesRealtime')
export const getSimulationConfig = wrap('getSimulationConfig')
export const getSimulationConfigRealtime = wrap('getSimulationConfigRealtime')
export const listSimulations = wrap('listSimulations')
export const startSimulation = wrap('startSimulation')
export const setReplaySpeed = wrap('setReplaySpeed')
export const setReplayVisible = wrap('setReplayVisible')
export const loadCompletedState = wrap('loadCompletedState')
export const stopSimulation = wrap('stopSimulation')
export const getRunStatus = wrap('getRunStatus')
export const getRunStatusDetail = wrap('getRunStatusDetail')
export const getSimulationPosts = wrap('getSimulationPosts')
export const getSimulationTimeline = wrap('getSimulationTimeline')
export const getAgentStats = wrap('getAgentStats')
export const getSimulationActions = wrap('getSimulationActions')
export const closeSimulationEnv = wrap('closeSimulationEnv')
export const getEnvStatus = wrap('getEnvStatus')
export const interviewAgents = wrap('interviewAgents')
export const getSimulationHistory = wrap('getSimulationHistory')

// ---- 报告 ----
export const generateReport = wrap('generateReport')
export const getReportStatus = wrap('getReportStatus')
export const getAgentLog = wrap('getAgentLog')
export const getConsoleLog = wrap('getConsoleLog')
export const getReport = wrap('getReport')
export const chatWithReport = wrap('chatWithReport')
export const getDemoQuestions = wrap('getDemoQuestions')
