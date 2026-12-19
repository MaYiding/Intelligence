import { mockSimulationListResponse } from '../../mock/data/api-responses'
import {
  getMockSimulationResponse,
  getMockProfilesResponse,
  getMockConfigResponse,
  getMockPostsResponse,
  getMockTimelineResponse,
  getMockHistoryResponse,
  getMockAgentStatsResponse,
  getMockActionsResponse,
  getMockReportResponse
} from '../../mock/data/generated-responses'
import { realRunStatus, realRunStatusDetail, realSimulationHistory } from '../../mock/data/simulation-run-real'
import { mockResponse, createProgressTracker } from '../../mock/utils'

const prepareTrackers = {}
let simulationRunState = {
  twitter_running: false,
  reddit_running: false,
  twitter_completed: false,
  reddit_completed: false,
  twitter_current_round: 0,
  reddit_current_round: 0,
  twitter_actions_count: 0,
  reddit_actions_count: 0,
  twitter_simulated_hours: 0,
  reddit_simulated_hours: 0,
  total_rounds: 40,
  runner_status: 'idle'
}

let runCallCount = 0
// 按轮次排序的真实动作，用于渐进式推送
const allRealActions = realRunStatusDetail.all_actions || []

export const createSimulation = () => {
  const simResponse = getMockSimulationResponse()
  return mockResponse({
    simulation_id: simResponse.data.simulation_id
  }, 500)
}

export const prepareSimulation = (data) => {
  const taskId = 'task_prepare_' + Date.now()
  prepareTrackers[taskId] = createProgressTracker()
  return mockResponse({ task_id: taskId }, 500)
}

export const getPrepareStatus = (data) => {
  const taskId = data?.task_id
  if (taskId && !prepareTrackers[taskId]) {
    prepareTrackers[taskId] = createProgressTracker()
  }
  const tracker = taskId ? prepareTrackers[taskId] : createProgressTracker()
  const status = tracker()
  const simResponse = getMockSimulationResponse()

  // 计算准备阶段信息
  let currentStageIndex = 1
  let totalStages = 5
  let currentStageName = '生成Agent人设'
  let currentItem = 0
  let totalItems = 55
  let itemDescription = ''

  if (status.progress < 25) {
    currentStageIndex = 1
    currentStageName = '生成Agent人设'
    currentItem = Math.floor((status.progress / 25) * 55)
    totalItems = 55
    itemDescription = `Agent ${currentItem}/${totalItems}`
  } else if (status.progress < 50) {
    currentStageIndex = 2
    currentStageName = '生成模拟配置'
    itemDescription = '生成双平台配置参数'
    totalItems = 0
  } else if (status.progress < 75) {
    currentStageIndex = 3
    currentStageName = '准备模拟脚本'
    itemDescription = '编排初始激活序列'
    totalItems = 0
  } else {
    currentStageIndex = 4
    currentStageName = '最终检查'
    itemDescription = '验证环境配置'
    totalItems = 0
  }

  return mockResponse({
    task_id: taskId,
    status: status.status,
    progress: status.progress,
    phase: status.progress < 50 ? 'generating_profiles' : 'generating_config',
    message: `[${currentStageIndex}/${totalStages}] ${currentStageName}`,
    progress_detail: {
      current_stage: currentStageName,
      current_stage_name: currentStageName,
      stage_index: currentStageIndex,
      total_stages: totalStages,
      current_item: currentItem,
      total_items: totalItems,
      item_description: itemDescription
    },
    result: status.completed ? { simulation_id: simResponse.data.simulation_id } : null,
    already_prepared: status.completed
  }, 100)
}

export const getSimulation = () => {
  const simResponse = getMockSimulationResponse()
  return mockResponse({
    ...simResponse.data,
    status: 'completed'
  }, 200)
}

export const getSimulationProfiles = (simulationId, platform = 'reddit') => {
  const profilesResponse = getMockProfilesResponse()
  return mockResponse({
    ...profilesResponse.data,
    platform
  }, 300)
}

export const getSimulationProfilesRealtime = (simulationId, platform = 'reddit') => {
  const profilesResponse = getMockProfilesResponse()
  return mockResponse({
    ...profilesResponse.data,
    expected_total: profilesResponse.data.total,
    platform,
    completed: true
  }, 200)
}

export const getSimulationConfig = () => {
  const configResponse = getMockConfigResponse()
  return mockResponse(configResponse.data, 200)
}

export const getSimulationConfigRealtime = () => {
  const configResponse = getMockConfigResponse()
  return mockResponse({
    ...configResponse.data,
    completed: true
  }, 200)
}

export const listSimulations = () => {
  return mockResponse(mockSimulationListResponse.data, 200)
}

export const startSimulation = (data) => {
  // 重置运行状态，使用真实数据的总轮次
  runCallCount = 0
  const totalRounds = data?.max_rounds || realRunStatus.total_rounds || 30
  simulationRunState = {
    simulation_id: 'sim_3600015d7ca4',
    twitter_running: true,
    reddit_running: true,
    twitter_completed: false,
    reddit_completed: false,
    twitter_current_round: 0,
    reddit_current_round: 0,
    twitter_actions_count: 0,
    reddit_actions_count: 0,
    twitter_simulated_hours: 0,
    reddit_simulated_hours: 0,
    total_rounds: totalRounds,
    runner_status: 'running',
    process_pid: 12345
  }

  return mockResponse({
    ...simulationRunState,
    force_restarted: !!data?.force
  }, 800)
}

/**
 * 将模拟状态设为已完成（用于 action=view 直接查看最终结果）
 */
export const loadCompletedState = () => {
  simulationRunState = {
    ...realRunStatus,
    runner_status: 'completed',
    twitter_running: false,
    reddit_running: false,
    twitter_completed: true,
    reddit_completed: true
  }
}

export const stopSimulation = () => {
  simulationRunState.twitter_running = false
  simulationRunState.reddit_running = false
  simulationRunState.runner_status = 'stopped'
  return mockResponse({ success: true }, 300)
}

export const getRunStatus = () => {
  runCallCount++
  const maxRounds = simulationRunState.total_rounds

  if (simulationRunState.runner_status === 'idle') {
    // 未启动时返回空状态，表示尚未运行过模拟
    return mockResponse({
      simulation_id: 'sim_3600015d7ca4',
      runner_status: 'idle',
      twitter_running: false,
      reddit_running: false,
      twitter_completed: false,
      reddit_completed: false,
      twitter_current_round: 0,
      reddit_current_round: 0,
      twitter_actions_count: 0,
      reddit_actions_count: 0,
      total_rounds: 0
    }, 100)
  }

  // 模拟进度递增：每次调用推进 1 轮，使用真实数据的 actions 统计
  if (simulationRunState.twitter_running || simulationRunState.reddit_running) {
    // 每次 poll 推进 3 轮（加速模拟）
    simulationRunState.twitter_current_round = Math.min(
      simulationRunState.twitter_current_round + 3,
      maxRounds
    )
    simulationRunState.reddit_current_round = Math.min(
      simulationRunState.reddit_current_round + 3,
      maxRounds
    )

    // 按当前轮次比例计算 actions 数量（基于真实总数）
    const progress = simulationRunState.twitter_current_round / maxRounds
    simulationRunState.twitter_actions_count = Math.floor(realRunStatus.twitter_actions_count * progress)
    simulationRunState.reddit_actions_count = Math.floor(realRunStatus.reddit_actions_count * progress)
    simulationRunState.twitter_simulated_hours = Math.floor(realRunStatus.twitter_simulated_hours * progress)
    simulationRunState.reddit_simulated_hours = Math.floor(realRunStatus.reddit_simulated_hours * progress)

    // 检查是否完成
    if (simulationRunState.twitter_current_round >= maxRounds) {
      simulationRunState.twitter_completed = true
      simulationRunState.twitter_running = false
    }
    if (simulationRunState.reddit_current_round >= maxRounds) {
      simulationRunState.reddit_completed = true
      simulationRunState.reddit_running = false
    }
    if (simulationRunState.twitter_completed && simulationRunState.reddit_completed) {
      simulationRunState.runner_status = 'completed'
      simulationRunState.twitter_actions_count = realRunStatus.twitter_actions_count
      simulationRunState.reddit_actions_count = realRunStatus.reddit_actions_count
      simulationRunState.twitter_simulated_hours = realRunStatus.twitter_simulated_hours
      simulationRunState.reddit_simulated_hours = realRunStatus.reddit_simulated_hours
    }
  }

  return mockResponse({ ...simulationRunState }, 100)
}

export const getRunStatusDetail = () => {
  if (simulationRunState.runner_status === 'idle') {
    // 未启动时返回空状态
    return mockResponse({
      simulation_id: 'sim_3600015d7ca4',
      runner_status: 'idle',
      all_actions: [],
      twitter_actions: [],
      reddit_actions: [],
      rounds_count: 0
    }, 100)
  }

  // 根据当前轮次返回对应的真实动作
  const currentMaxRound = Math.max(
    simulationRunState.twitter_current_round,
    simulationRunState.reddit_current_round
  )

  // 从真实动作中筛选当前轮次之前的所有动作
  const visibleActions = allRealActions.filter(a => a.round_num <= currentMaxRound)

  return mockResponse({
    ...simulationRunState,
    all_actions: visibleActions,
    twitter_actions: visibleActions.filter(a => a.platform === 'twitter'),
    reddit_actions: visibleActions.filter(a => a.platform === 'reddit'),
    rounds_count: currentMaxRound
  }, 100)
}

export const getSimulationPosts = (simulationId, platform = 'reddit', limit = 50, offset = 0) => {
  const postsResponse = getMockPostsResponse()
  const filtered = postsResponse.data.posts.filter(p => platform === 'all' || p.platform === platform)
  return mockResponse({
    posts: filtered.slice(offset, offset + limit),
    total: filtered.length,
    platform
  }, 200)
}

export const getSimulationTimeline = () => {
  const timelineResponse = getMockTimelineResponse()
  return mockResponse(timelineResponse.data, 200)
}

export const getAgentStats = () => {
  const statsResponse = getMockAgentStatsResponse()
  return mockResponse(statsResponse.data, 200)
}

export const getSimulationActions = (simulationId, params = {}) => {
  const actionsResponse = getMockActionsResponse()
  let filtered = [...actionsResponse.data.actions]
  if (params.platform) {
    filtered = filtered.filter(a => a.platform === params.platform)
  }
  if (params.action_type) {
    filtered = filtered.filter(a => a.action_type === params.action_type)
  }
  return mockResponse({
    ...actionsResponse.data,
    actions: filtered,
    total: filtered.length
  }, 200)
}

export const closeSimulationEnv = () => {
  simulationRunState.twitter_running = false
  simulationRunState.reddit_running = false
  simulationRunState.runner_status = 'stopped'
  return mockResponse({ success: true, status: 'closed' }, 500)
}

export const getEnvStatus = () => {
  const simResponse = getMockSimulationResponse()
  return mockResponse({
    status: simulationRunState.runner_status === 'running' ? 'running' : 'stopped',
    simulation_id: simResponse.data.simulation_id
  }, 100)
}

const mockInterviewTemplates = [
  (name, question) => `我是${name}，关于"${question}"，我想从我自身经历出发谈几点。我平时在社交媒体上关注这类话题比较多，也和不少朋友讨论过。我个人觉得，大家之所以意见分歧很大，核心在于信息源不同——每个人接触到的内容经过了算法的不同筛选，自然会形成截然不同的判断。我建议可以多交叉对比不同平台的信息再下结论。`,
  (name, question) => `你好，我是${name}。说实话，"${question}"这个话题我之前也思考过很多次。在我看来，现在网上讨论的很多问题表面上是观点之争，实际上反映的是不同群体的利益诉求。与其急着站队，不如先弄清楚各方的真实诉求是什么，这样讨论才能更有建设性。`,
  (name, question) => `作为${name}，我对"${question}"有一些自己的想法。我注意到网络上关于这个议题的声音非常两极化，但现实中大多数人的态度其实是比较温和的。社交媒体的传播机制倾向于放大极端观点，所以我觉得在做判断之前，有必要跳出信息茧房，听听不同立场的完整表述。`,
  (name, question) => `我是${name}，谢谢你问了这个问题。关于"${question}"，我的观察是：这件事的发展走向很大程度上取决于最初几个小时的舆论定调。一旦主流叙事形成，后续的讨论基本都会围绕这个框架展开。所以如果想真正理解一个事件，最好去看最早期的一手信息，而不是经过多轮传播后的解读版本。`,
  (name, question) => `你好，${name}在这里。"${question}"这个问题挺值得深入聊的。根据我的观察，公众对这类话题的关注度通常呈现一个"快速升温—高峰持续—迅速遗忘"的曲线。真正能推动改变的，往往不是舆论最热的那几天发生了什么，而是热度消退后还有谁在持续跟进。`
]

export const interviewAgents = (data) => {
  const profilesResponse = getMockProfilesResponse()
  const profiles = profilesResponse.data.profiles || []
  const results = {}
  if (data?.interviews) {
    data.interviews.forEach((interview, index) => {
      const agentId = interview.agent_id
      const profile = profiles[agentId] || profiles[index % profiles.length] || profiles[0]
      const agentName = profile.username || profile.name || `Agent ${agentId}`
      const question = (interview.question || interview.prompt || '').substring(0, 50)
      const template = mockInterviewTemplates[(agentId + index) % mockInterviewTemplates.length]
      results[`reddit_${agentId}`] = {
        agent_id: agentId,
        agent_name: agentName,
        response: template(agentName, question)
      }
    })
  }
  return mockResponse({
    result: { results }
  }, 1000)
}

export const getSimulationHistory = () => {
  // 根据模拟运行状态返回历史数据
  // 如果模拟未完成，不返回 report_id，避免前端误判为已有报告
  const history = realSimulationHistory.map(item => {
    if (simulationRunState.runner_status !== 'completed') {
      const { report_id, ...rest } = item
      return rest
    }
    return item
  })
  return mockResponse(history, 300)
}
