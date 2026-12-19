import { mockResponse } from '../../mock/utils'
import reportJson from '../../mock/data/report.json'
import agentLogJson from '../../mock/data/report-agent-log.json'
import consoleLogJson from '../../mock/data/report-console-log.json'

const realReportData = reportJson.data
const realAgentLog = agentLogJson.data
const realConsoleLog = consoleLogJson.data

let agentLogCursor = 0
let consoleLogCursor = 0
let reportGenerating = false
let pauseUntil = 0  // 暂停截止时间

// 每次 poll 返回的增量条数
const AGENT_LOG_BATCH = 5
const CONSOLE_LOG_BATCH = 20
// 阶段性暂停时长（毫秒）
const STAGE_PAUSE_MS = 2000
// 需要暂停的 action（出现后截断并暂停）
const PAUSE_ACTIONS = ['planning_start', 'planning_complete']

/**
 * 开始报告生成
 */
export const generateReport = (data) => {
  agentLogCursor = 0
  consoleLogCursor = 0
  reportGenerating = true
  pauseUntil = 0
  return mockResponse({ report_id: realReportData.report_id }, 800)
}

/**
 * 获取报告生成状态
 */
export const getReportStatus = (reportId) => {
  const totalLogs = realAgentLog.total_lines
  const progress = Math.min(Math.floor((agentLogCursor / totalLogs) * 100), 100)
  const completed = agentLogCursor >= totalLogs

  return mockResponse({
    report_id: reportId,
    status: completed ? 'completed' : 'processing',
    progress,
    result: completed ? { report_id: reportId } : null
  }, 100)
}

/**
 * 获取 Agent 日志（增量 - 使用真实数据渐进推送）
 */
export const getAgentLog = (reportId, fromLine = 0) => {
  const allLogs = realAgentLog.logs || []
  const totalLines = allLogs.length

  if (!reportGenerating) {
    // 未在生成中，返回全部日志
    return mockResponse({
      logs: allLogs.slice(fromLine),
      total_lines: totalLines,
      from_line: fromLine,
      has_more: false
    }, 200)
  }

  // 暂停期间，返回空结果
  if (pauseUntil && Date.now() < pauseUntil) {
    return mockResponse({
      logs: [],
      total_lines: totalLines,
      from_line: fromLine,
      has_more: true
    }, 200)
  }
  pauseUntil = 0

  // 生成中：渐进推送
  let endLine = Math.min(agentLogCursor + AGENT_LOG_BATCH, totalLines)

  // 如果本批包含需要暂停的 action，截断到该条为止并触发暂停
  const batch = allLogs.slice(fromLine, endLine)
  const pauseIdx = batch.findIndex(l => PAUSE_ACTIONS.includes(l.action))
  if (pauseIdx !== -1) {
    endLine = fromLine + pauseIdx + 1
    pauseUntil = Date.now() + STAGE_PAUSE_MS
  }

  const newLogs = allLogs.slice(fromLine, endLine)
  agentLogCursor = endLine

  if (agentLogCursor >= totalLines) {
    reportGenerating = false
  }

  return mockResponse({
    logs: newLogs,
    total_lines: totalLines,
    from_line: fromLine,
    has_more: agentLogCursor < totalLines
  }, 200)
}

/**
 * 获取控制台日志（增量 - 使用真实数据渐进推送）
 */
export const getConsoleLog = (reportId, fromLine = 0) => {
  const allLogs = realConsoleLog.logs || []
  const totalLines = allLogs.length

  if (!reportGenerating) {
    // 未在生成中，返回全部日志
    return mockResponse({
      logs: allLogs.slice(fromLine),
      total_lines: totalLines,
      from_line: fromLine,
      has_more: false
    }, 200)
  }

  // 生成中：渐进推送（console log 比 agent log 更快）
  const progress = agentLogCursor / (realAgentLog.total_lines || 1)
  const targetLine = Math.min(Math.floor(progress * totalLines) + CONSOLE_LOG_BATCH, totalLines)
  const endLine = Math.max(targetLine, consoleLogCursor)
  const newLogs = allLogs.slice(fromLine, endLine)
  consoleLogCursor = endLine

  return mockResponse({
    logs: newLogs,
    total_lines: totalLines,
    from_line: fromLine,
    has_more: consoleLogCursor < totalLines
  }, 200)
}

/**
 * 获取报告详情
 */
export const getReport = (reportId) => {
  return mockResponse(realReportData, 300)
}

/**
 * 与 Report Agent 对话
 */
export const chatWithReport = (data) => {
  const message = data?.message || ''
  return mockResponse({
    response: `这是一个很好的问题。关于"${message.substring(0, 30)}"，根据本次模拟分析的结果，我们发现社交媒体上的舆论传播具有快速扩散和情绪导向的特点。具体来说，在武汉大学肖某某处分撤销事件中，公众反应初期以负面情绪为主（震惊、愤怒），但随着专业人士（如法律专家和学术诚信专家）的介入，讨论逐渐趋于理性。55个Agent在72小时模拟中产生了435个动作，其中世界1中240个、世界2中195个。舆论的分化主要体现在支持教育公平与质疑校方公信力两个维度。`,
    chat_id: 'chat_mock_001'
  }, 1500)
}
