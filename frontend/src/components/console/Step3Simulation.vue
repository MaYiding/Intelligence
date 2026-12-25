<template>
  <div class="simulation-panel">
    <!-- Top Control Bar -->
    <div class="control-bar">
      <div class="status-group">
        <!-- Twitter 平台进度 -->
        <div class="platform-status twitter" :class="{ active: runStatus.twitter_running, completed: runStatus.twitter_completed }">
          <div class="platform-header">
            <svg class="platform-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span class="platform-name">资讯广场</span>
            <span v-if="runStatus.twitter_completed" class="status-badge">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
          </div>
          <div class="platform-stats">
            <span class="stat">
              <span class="stat-label">轮次</span>
              <span class="stat-value mono">{{ runStatus.twitter_current_round || 0 }}<span class="stat-total">/{{ runStatus.total_rounds || maxRounds || '-' }}</span></span>
            </span>
            <span class="stat">
              <span class="stat-label">模拟时间</span>
              <span class="stat-value mono">{{ twitterElapsedTime }}</span>
            </span>
            <span class="stat">
              <span class="stat-label">发言数</span>
              <span class="stat-value mono">{{ runStatus.twitter_actions_count || 0 }}</span>
            </span>
          </div>
        </div>
        
        <!-- Reddit 平台进度 -->
        <div class="platform-status reddit" :class="{ active: runStatus.reddit_running, completed: runStatus.reddit_completed }">
          <div class="platform-header">
            <svg class="platform-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            <span class="platform-name">话题社区</span>
            <span v-if="runStatus.reddit_completed" class="status-badge">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
          </div>
          <div class="platform-stats">
            <span class="stat">
              <span class="stat-label">轮次</span>
              <span class="stat-value mono">{{ runStatus.reddit_current_round || 0 }}<span class="stat-total">/{{ runStatus.total_rounds || maxRounds || '-' }}</span></span>
            </span>
            <span class="stat">
              <span class="stat-label">模拟时间</span>
              <span class="stat-value mono">{{ redditElapsedTime }}</span>
            </span>
            <span class="stat">
              <span class="stat-label">发言数</span>
              <span class="stat-value mono">{{ runStatus.reddit_actions_count || 0 }}</span>
            </span>
          </div>
        </div>
      </div>

      <div class="action-controls">
        <button v-if="runStatus.runner_status === 'running'" class="action-btn-mini"
          :disabled="isStopping" @click="handleStopSimulation">{{ isLive ? '停止模拟' : '暂停回放' }}</button>
        <button v-if="['stopped', 'failed', 'ready'].includes(runStatus.runner_status)"
          class="action-btn-mini" :disabled="isStarting" @click="doStartSimulation">{{ runStatus.runner_status === 'ready' ? (isLive ? '开始模拟' : '开始回放') : isLive ? '继续模拟' : '继续回放' }}</button>
        <button v-if="!isLive && !archivedDemo && phase!==2" class="action-btn-mini" title="切换回放速度" @click="changeSpeed">{{ runStatus.speed || 1 }}×</button>
        <button v-if="!isLive && !archivedDemo && phase!==2" class="action-btn-mini" @click="finishDemo">跳到完成</button>
        <button v-if="!isLive && !archivedDemo && phase===2" class="action-btn-mini" @click="doStartSimulation">↻ 重播</button>
        <!-- 双按钮布局：已有报告时显示 -->
        <div v-if="existingReportId && phase === 2" class="action-btn-group">
          <button
            class="action-btn primary"
            @click="goToExistingReport"
          >
            查看已有报告 →
          </button>
          <button v-if="isLive"
            class="action-btn-mini"
            :disabled="isGeneratingReport"
            @click="handleNextStep"
          >
            <span v-if="isGeneratingReport" class="spinner-xs"></span>
            <span v-else class="icon">↻</span>
            {{ isGeneratingReport ? '生成中' : '重新生成报告' }}
          </button>
        </div>

        <!-- 原有按钮：无报告时显示 -->
        <button
          v-else
          class="action-btn primary"
          :disabled="phase !== 2 || isGeneratingReport || !allActions.length"
          @click="handleNextStep"
        >
          <span v-if="isGeneratingReport" class="loading-spinner-small"></span>
          {{ isGeneratingReport ? '正在打开…' : isLive ? '开始生成结果报告' : archivedDemo ? '返回报告' : '回放报告生成' }}
          <span v-if="!isGeneratingReport" class="arrow-icon">→</span>
        </button>
      </div>
    </div>
    <p v-if="startError" class="simulation-error" role="alert">{{ startError }}
      <RouterLink v-if="projectData?.preparation && projectData.preparation.status !== 'completed'"
        :to="{ name: 'Simulation', params: { simulationId } }">返回推演方案</RouterLink>
      <button v-else-if="!runStatus.runner_status || phase === 2" type="button" @click="loadExistingSimulation">重新读取</button>
    </p>

    <div class="source-documents">
      <RouterLink :to="{name:'Simulation',params:{simulationId}}">← 环境搭建</RouterLink>
      <button v-for="[key,label] in feedOptions" :key="key" :aria-pressed="feed===key" @click="feed=key">{{ label }}</button>
      <button v-if="isUserScrolled && phase===1" type="button" @click="forceScrollToBottom">跟随更新 ↓</button>
    </div>
    <!-- Main Content: Dual Timeline -->
    <div class="main-content-area" ref="scrollContainer">
      <HistoryNotice :simulation="projectData" />
      <details v-if="sourceIds.length" class="seed-sources">
        <summary>初始报道 · {{ sourceIds.length }} 条</summary>
        <details v-for="id in sourceIds" :key="id" class="initial-post">
          <summary>{{ articles[id]?.title || '正在读取报道…' }}</summary>
          <template v-if="articles[id]">
            <small>{{ articles[id].source }} · {{ articles[id].published_at?.slice(0,10) }}</small>
            <p>{{ articles[id].quote }}</p>
            <a v-if="/^https?:\/\//i.test(articles[id].url || '')" :href="articles[id].url" target="_blank" rel="noopener noreferrer">打开原始报道 ↗</a>
          </template>
        </details>
      </details>
      <div class="timeline-feed" :class="{ compact: feed!=='all' }">
        <article v-for="action in chronologicalActions" :key="action.id" class="timeline-item"
          :class="[action.platform, { 'is-source': action.action_type==='SOURCE_ARTICLE' }]"
          :data-agent="action.agent_id" :data-round="action.round">
          <div v-if="action.action_type==='SOURCE_ARTICLE'" class="timeline-card article-card">
            <header class="story-head">
              <span class="publisher-avatar" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M5 4h15v15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8h2m2-4v15a2 2 0 0 1-2 2M10 8h7M10 12h7M10 16h4" />
                </svg>
              </span>
              <strong>{{ action.source }}</strong>
              <span class="post-kind">机构原文</span>
              <span class="channel" :class="action.platform">{{ channelName(action.platform) }}</span>
            </header>
            <details>
              <summary>{{ action.title }}</summary>
              <p>{{ action.quote }}</p>
              <a v-if="/^https?:\/\//i.test(action.url || '')" :href="action.url" target="_blank" rel="noreferrer noopener">打开原始报道 ↗</a>
            </details>
            <footer class="card-footer"><span>{{ action.published_at?.slice(0,10) }} 发布</span><span>第 {{ action.round }} 轮引入</span></footer>
          </div>
          <div v-else class="timeline-card">
            <header class="story-head">
              <div class="avatar-placeholder">{{ action.agent_name?.[0] }}</div>
              <div class="speaker"><strong>{{ action.agent_name }}</strong><small>{{ action.profession }}</small></div>
              <span class="channel" :class="action.platform">{{ channelName(action.platform) }}</span>
            </header>
            <button v-if="action.reply_name" class="reply-link" type="button" @click="showParent(action)">回复 {{ action.reply_name }} ↗</button>
            <div class="card-body">
              <EvidenceReferences :graph-id="graphData?.graph_id" :ids="action.citations" inline-only>
                <div class="content-text main-text" v-html="renderMarkdown(displayStatement(action), { labels:action.citations?.map(()=>'原文') })"></div>
              </EvidenceReferences>
            </div>
            <footer class="card-footer">
              <span>模拟发言 · 第 {{ action.round }} 轮</span>
              <time>{{ action.simulated_time || formatActionTime(action.timestamp) }}</time>
            </footer>
          </div>
        </article>

        <div v-if="mixed.length === 0 && !startError" class="waiting-state">
          <div class="pulse-ring"></div>
          <span>{{ runStatus.runner_status === 'stopped' ? (isLive ? '已停止，继续后将显示发言' : '已暂停，继续回放后将显示发言') : runStatus.runner_status === 'ready' ? (isLive ? '点击开始模拟查看发言' : '点击开始回放查看发言') : '等待角色发言…' }}</span>
        </div>
      </div>
    </div>

    <!-- Bottom Info / Logs -->
    <details class="system-logs" open>
      <summary>{{ isLive ? '模拟监控' : '回放日志' }}</summary>
      <div class="log-content" ref="logContentRef">
        <div class="log-line" v-for="(log, idx) in systemLogs" :key="idx">
          <span class="log-time">{{ log.time }}</span>
          <span class="log-msg">{{ log.msg }}</span>
        </div>
      </div>
    </details>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { apiMode, getEvidence, loadCompletedState, setReplaySpeed, setReplayVisible, startSimulation, stopSimulation, getRunStatus, getRunStatusDetail, generateReport } from '@/api'
import { useAutoScroll } from '../../utils/useAutoScroll'
import { usePolling } from '../../utils/usePolling'
import { renderMarkdown } from '../../utils/markdown'
import { discussionFeed } from '../../utils/timeline'
import EvidenceReferences from './EvidenceReferences.vue'
import HistoryNotice from './HistoryNotice.vue'

const props = defineProps({
  simulationId: String,
  maxRounds: Number, // 从Step2传入的最大轮数
  minutesPerRound: {
    type: Number,
    default: 30 // 默认每轮30分钟
  },
  projectData: Object,
  graphData: Object,
  systemLogs: Array,
  existingReportId: { type: String, default: null },  // 已存在的 report ID
  action: {
    type: String,
    default: 'start'  // 'start' 启动新模拟, 'view' 只查看现有模拟
  }
})

const emit = defineEmits(['add-log', 'update-status', 'focus-evidence'])

const router = useRouter()
const route = useRoute()
const isLive = apiMode === 'live'
const archivedDemo = !isLive && props.action === 'archive'

// State
const isGeneratingReport = ref(false)
const phase = ref(0) // 0: 未开始, 1: 运行中, 2: 已完成
const isStarting = ref(false)
const isStopping = ref(false)
const startError = ref(null)
const runStatus = ref({})
const allActions = ref([]) // 所有动作（增量累积）
const sourceIds = ref([])
const actionIds = ref(new Set()) // 用于去重的动作ID集合

// Auto-scroll composables
const { containerRef: scrollContainer, scrollToBottom: scrollMainToBottom, forceScrollToBottom, isUserScrolled } = useAutoScroll()
const { containerRef: logContentRef, scrollToBottom: scrollLogToBottom } = useAutoScroll()

// Computed
function displayStatement(action) {
  return action.action_args.content.replace(/\[?(seg_[0-9a-f]+)\]?/g, (_, id) => {
    const index = action.citations?.indexOf(id) ?? -1
    return index < 0 ? '〔原文编号不完整〕' : '〔证据 ' + (index + 1) + '〕'
  })
}

const feed = ref('all')
const articles = ref({})
const requested = new Set()
const channelName = key => key === 'twitter' ? '资讯广场' : '话题社区'
const publications = ref([])
const replayTimeline = ref(null)
const mixed = computed(() => {
  if (replayTimeline.value) return replayTimeline.value
  const sources = publications.value.length ? publications.value :
    Object.entries(articles.value).map(([key, item]) => ({ ...item, evidence_id:key, content:item.quote, platform:null }))
  return discussionFeed(allActions.value, sources)
})
const articleActions = computed(() => mixed.value.filter(action => action.action_type === 'SOURCE_ARTICLE'))
const roleActions = computed(() => allActions.value)
const feedOptions = computed(() => [['all','全部 ' + mixed.value.length],['articles','机构原文 ' + articleActions.value.length],['roles','模拟发言 ' + roleActions.value.length]])
const chronologicalActions = computed(() => feed.value === 'articles' ? articleActions.value :
  feed.value === 'roles' ? roleActions.value : mixed.value)
function showParent(action) {
  const item = [...scrollContainer.value.querySelectorAll('[data-agent]')].find(n => n.dataset.agent === action.reply_to)
  if (!item) return
  item.scrollIntoView({ block:'center', behavior:'smooth' })
  item.querySelector('.timeline-card')?.animate([{background:'#fff1dd'},{background:'#fff'}], {duration:1800})
}
watch(feed, () => { if (scrollContainer.value) scrollContainer.value.scrollTop = 0 })
async function changeSpeed() {
  const current = runStatus.value.speed || 1
  const result = await setReplaySpeed(current === 1 ? 2 : current === 2 ? 4 : 1)
  if (result.success) runStatus.value = result.data
}
async function loadArticles() {
  const graph = props.graphData?.graph_id
  if (!graph) return
  const keys = [...new Set([...sourceIds.value, ...allActions.value.flatMap(a => a.citations || [])])]
  // Read each quotation only once, without assigning any simulated opinion to a publisher.
  for (const id of keys) {
    if (!mounted || requested.has(id) || articles.value[id]) continue
    requested.add(id)
    const response = await getEvidence(graph, id)
    if (!mounted) return
    if (response.success) articles.value[id] = { ...response.data, action_type:'SOURCE_ARTICLE', platform:'article' }
    else requested.delete(id)
  }
}
let mounted = true
watch([() => props.graphData?.graph_id, () => allActions.value.length, () => sourceIds.value.length], loadArticles)
// 格式化模拟流逝时间（根据轮次和每轮分钟数计算）
const formatElapsedTime = (currentRound) => {
  if (!currentRound || currentRound <= 0) return '0 分钟'
  const totalMinutes = Math.round(currentRound * props.minutesPerRound)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return [hours && hours + ' 小时', minutes && minutes + ' 分钟'].filter(Boolean).join(' ')
}

// Twitter平台的模拟流逝时间
const twitterElapsedTime = computed(() => {
  return roleActions.value.findLast(a => a.platform === 'twitter')?.simulated_time || formatElapsedTime(runStatus.value.twitter_current_round || 0)
})

// Reddit平台的模拟流逝时间
const redditElapsedTime = computed(() => {
  return roleActions.value.findLast(a => a.platform === 'reddit')?.simulated_time || formatElapsedTime(runStatus.value.reddit_current_round || 0)
})

// Methods
const addLog = (msg) => {
  emit('add-log', msg)
}

// 重置所有状态（用于重新启动模拟）
const resetAllState = () => {
  phase.value = 0
  runStatus.value = {}
  allActions.value = []
  sourceIds.value = []
  articles.value = {}
  publications.value = []
  replayTimeline.value = null
  requested.clear()
  feed.value = 'all'
  actionIds.value = new Set()
  prevTwitterRound.value = 0
  prevRedditRound.value = 0
  startError.value = null
  isStarting.value = false
  isStopping.value = false
  stopPolling()  // 停止之前可能存在的轮询
}

// 启动模拟
const doStartSimulation = async () => {
  if (archivedDemo) {
    router.push({ name: 'Report', params: { reportId: 'demo_company_ai_report' } })
    return
  }
  if (!props.simulationId) {
    addLog('无法找到当前推演')
    return
  }
  
  // 先重置所有状态，确保不会受到上一次模拟的影响
  if (runStatus.value.runner_status !== 'stopped') resetAllState()

  isStarting.value = true
  startError.value = null
  addLog(isLive ? '正在启动基于原文证据的角色推演…' : '正在回放案例发言…')
  emit('update-status', 'processing')
  
  try {
    const params = {
      simulation_id: props.simulationId,
    }
    
    if (props.maxRounds) {
      params.max_rounds = props.maxRounds
      addLog(`设置最大模拟轮数: ${props.maxRounds}`)
    }
    
    
    const res = await startSimulation(params)
    
    if (res.success && res.data) {
      addLog(isLive ? '推演已启动' : '案例回放已启动')
      
      phase.value = 1
      runStatus.value = res.data

      // 模拟已启动，将 URL 参数替换为 action=view，防止刷新页面时重复启动
      router.replace({ query: { ...route.query, action: 'view' } })

      await loadExistingSimulation()
    } else {
      startError.value = res.error || '✗ 启动失败'
      addLog(`✗ 启动失败: ${res.error || '未知错误'}`)
      emit('update-status', 'error')
    }
  } catch (err) {
    // 400 表示模拟已在运行，切换到查看模式
    if (err.response?.status === 400) {
      addLog('模拟已在运行，切换到查看模式...')
      router.replace({ query: { ...route.query, action: 'view' } })
      await loadExistingSimulation()
    } else {
      startError.value = err.message
      addLog(`✗ 启动异常: ${err.message}`)
      emit('update-status', 'error')
    }
  } finally {
    isStarting.value = false
  }
}

// 加载现有模拟状态（不启动新模拟）
const loadExistingSimulation = async () => {
  if (!props.simulationId) return

  startError.value = ''
  addLog(isLive ? '读取模拟状态…' : '读取回放进度…')

  try {
    const res = await getRunStatus(props.simulationId, archivedDemo)
    if (res.success && res.data) {
      const data = res.data
      if (applyRunStatus(data)) {
        startStatusPolling()
        startDetailPolling()
      }

      // 加载动作数据
      await fetchRunStatusDetail()
    } else {
      startError.value = res.error || '未找到模拟状态数据'
      emit('update-status', 'error')
    }
  } catch (err) {
    startError.value = `加载状态失败：${err.message}`
    emit('update-status', 'error')
  }
}

// 停止模拟
async function finishDemo() {
  if (isLive || archivedDemo) return
  await loadCompletedState()
  await loadExistingSimulation()
}
const handleStopSimulation = async () => {
  if (!props.simulationId) return
  
  isStopping.value = true
  addLog(isLive ? '正在停止模拟…' : '正在暂停回放…')
  
  try {
    const res = await stopSimulation({ simulation_id: props.simulationId })
    
    if (res.success) {
      await fetchRunStatus()
    } else {
      startError.value = res.error || '停止失败，请重试'
      addLog(startError.value)
    }
  } catch (err) {
    startError.value = err.message || '停止失败，请重试'
    addLog(startError.value)
  } finally {
    isStopping.value = false
  }
}

// 轮询状态 (sequential: waits for previous request before scheduling next)
const { start: startStatusPolling, stop: stopStatusPolling } = usePolling(() => fetchRunStatus(), isLive ? 1000 : 210)
const { start: startDetailPolling, stop: stopDetailPolling } = usePolling(() => fetchRunStatusDetail(), isLive ? 1100 : 210)
const stopPolling = () => { stopStatusPolling(); stopDetailPolling() }

const applyRunStatus = (data) => {
  runStatus.value = data
  const status = data.runner_status
  if (status === 'running' || status === 'stopping') {
    phase.value = 1
    emit('update-status', status === 'stopping' ? 'stopping' : 'processing')
    return true
  }

  stopPolling()
  phase.value = status === 'completed' ? 2 : 0
  if (status === 'failed') {
    startError.value = data.error || '模拟执行失败'
    addLog(startError.value)
  } else if (status === 'stopped') {
    addLog(isLive ? '模拟已停止，已有发言可继续查看' : '回放已暂停，已有发言可继续查看')
  } else if (status === 'completed') {
    addLog(isLive ? '✓ 模拟已完成' : '✓ 发言回放完成')
  }
  const headerStatus = { failed: 'error', stopped: 'stopped', completed: 'completed' }
  emit('update-status', headerStatus[status] || 'idle')
  return false
}

// 追踪各平台的上一次轮次，用于检测变化并输出日志
const prevTwitterRound = ref(0)
const prevRedditRound = ref(0)

const fetchRunStatus = async () => {
  if (!props.simulationId) return
  
  try {
    const res = await getRunStatus(props.simulationId, archivedDemo)
    
    if (res.success && res.data) {
      const data = res.data
      startError.value = ''
      // 分别检测各平台的轮次变化并输出日志
      if (data.twitter_current_round > prevTwitterRound.value) {
        addLog(`[资讯广场] 轮次 ${data.twitter_current_round}/${data.total_rounds} | 发言 ${data.twitter_actions_count}`)
        prevTwitterRound.value = data.twitter_current_round
      }
      
      if (data.reddit_current_round > prevRedditRound.value) {
        addLog(`[话题社区] 轮次 ${data.reddit_current_round}/${data.total_rounds} | 发言 ${data.reddit_actions_count}`)
        prevRedditRound.value = data.reddit_current_round
      }
      
      if (!applyRunStatus(data)) await fetchRunStatusDetail()
    } else {
      throw new Error(res.error || '无法读取模拟状态')
    }
  } catch (err) {
    startError.value = err.message + '，正在重试…'
    throw err
  }
}

const fetchRunStatusDetail = async () => {
  if (!props.simulationId) return
  
  try {
    const res = await getRunStatusDetail(props.simulationId, archivedDemo)
    
    if (!res.success || !res.data) throw new Error(res.error || '读取发言失败')
    if (res.success && res.data) {
      // 使用 all_actions 获取完整的动作列表
      const serverActions = res.data.all_actions || []
      const timeline = res.data.timeline
      const advanced = timeline && timeline.length !== replayTimeline.value?.length
      if (advanced) replayTimeline.value = timeline
      if (!publications.value.length && res.data.publications?.length) {
        publications.value = res.data.publications
        articles.value = Object.fromEntries(publications.value.map(post => [post.evidence_id, { ...post, quote:post.content }]))
      }
      if (!sourceIds.value.length) sourceIds.value = res.data.source_ids || []
      
      // 增量添加新动作（去重）
      let newActionsAdded = 0
      serverActions.forEach(action => {
        // 生成唯一ID
        const actionId = action.id || `${action.timestamp}-${action.platform}-${action.agent_id}-${action.action_type}`
        
        if (!actionIds.value.has(actionId)) {
          actionIds.value.add(actionId)
          allActions.value.push({
            ...action,
            _uniqueId: actionId
          })
          newActionsAdded++
        }
      })
      
      if (newActionsAdded || !allActions.value.length) {
        emit('focus-evidence', allActions.value.slice(-8).flatMap(item => item.citations || []))
      }

      // 有新动作时平滑滚动到底部（用户上滚时自动暂停）
      if ((advanced || newActionsAdded > 0) && phase.value === 1) {
        nextTick(() => scrollMainToBottom())
      }
    }
  } catch (err) {
    startError.value = err.message
    throw err
  }
}

// 进入已有的报告
const goToExistingReport = () => {
  if (props.existingReportId) {
    router.push({
      name: 'Report',
      params: { reportId: props.existingReportId }
    })
  }
}

const formatActionTime = (timestamp) => {
  if (!timestamp) return ''
  try {
    return new Date(timestamp).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  } catch {
    return ''
  }
}

const handleNextStep = async () => {
  if (archivedDemo) {
    router.push({ name: 'Report', params: { reportId: 'demo_company_ai_report' } })
    return
  }
  if (!props.simulationId) {
    addLog('无法找到当前推演')
    return
  }
  
  if (isGeneratingReport.value) {
    addLog('报告生成请求已发送，请稍候...')
    return
  }
  
  isGeneratingReport.value = true
  addLog(isLive ? '正在启动报告生成…' : '正在读取报告快照…')
  
  try {
    const res = await generateReport({
      simulation_id: props.simulationId,
      force_regenerate: Boolean(props.existingReportId && isLive)
    })
    
    if (res.success && res.data) {
      const reportId = res.data.report_id
      addLog(isLive ? '✓ 报告生成任务已启动' : '✓ 报告快照已就绪')
      
      // 跳转到报告页面
      router.push({ name: 'Report', params: { reportId }, query: isLive ? {} : { replay:'1' } })
    } else {
      startError.value = res.error || '报告生成失败'
      addLog(`✗ 启动报告生成失败: ${res.error || '未知错误'}`)
      isGeneratingReport.value = false
    }
  } catch (err) {
    startError.value = err.message
    addLog(`✗ 启动报告生成异常: ${err.message}`)
    isGeneratingReport.value = false
  }
}

// Scroll log to bottom
watch(() => props.systemLogs?.length, () => {
  nextTick(() => scrollLogToBottom())
})

async function visibilityChanged() {
  if (!mounted) return
  await setReplayVisible(!document.hidden)
  if (document.hidden) stopPolling()
  else if (mounted) await loadExistingSimulation()
}
const suspendReplay = () => setReplayVisible(false)
onMounted(async () => {
  if (!isLive && !archivedDemo) {
    document.addEventListener('visibilitychange', visibilityChanged)
    window.addEventListener('pagehide', suspendReplay)
    await setReplayVisible(!document.hidden)
    if (!mounted) return
  }
  addLog(isLive ? '初始化推演' : '读取企业推演回放')
  if (props.simulationId) {
    if (props.action !== 'start') {
      // 只查看，不启动新模拟
      loadExistingSimulation()
    } else {
      // 启动新模拟（默认行为）
      doStartSimulation()
    }
  }
})

onUnmounted(() => {
  mounted = false
  stopPolling()
  if (!isLive && !archivedDemo) {
    document.removeEventListener('visibilitychange', visibilityChanged)
    window.removeEventListener('pagehide', suspendReplay)
    suspendReplay()
  }
})
</script>

<style scoped>
.source-documents {
  border: 1px solid #dce4e9;
  border-radius: 7px;
  background: #f7f9fb;
  padding: 8px 12px;
  margin: 12px 16px;
  font-size: 13px;
}
.source-documents { display:flex; gap:5px; align-items:center; flex-wrap:wrap; background:white; border-color:#e5e5e5; }
.source-documents a { color:#555; margin-right:auto; }
.source-documents button { padding:4px 7px; border-radius:4px; cursor:pointer; }
.source-documents button[aria-pressed=true] { color:white; background:#222; }
.seed-sources { margin:10px 16px; font-size:12px; color:#666; }
.initial-post { margin:10px 0 0 12px; line-height:1.7; }
.initial-post p { margin:5px 0; white-space:pre-wrap; }
.initial-post a { text-decoration:underline; }
.seed-sources summary,.article-card summary { cursor:pointer; }
.timeline-item.article { padding:0 5%; }
.timeline-item.article .article-card { width:100%; margin:0; background:#fafafa; border:1px dashed #ccc; padding:12px 16px; }
.article-card .card-header { font-size:11px; padding:0 0 6px; margin:0 0 6px; color:#777; }
.article-card summary { font-size:13px; font-weight:550; }
.article-card p { font-size:13px; white-space:pre-wrap; margin:8px 0; line-height:1.75; }
.article-card a { font-size:12px; text-decoration:underline; }
.timeline-item.article .timeline-marker { display:none; }
.system-logs .log-content { height:55px; }
.system-logs .log-header { display:none; }
.system-logs summary { margin-bottom:6px; }
.simulation-error :is(button, a) { text-decoration: underline; margin-inline-start: 6px; }
.simulation-error {
  margin: 0;
  padding: 10px 16px;
  color: #a42d26;
  background: #fff2ee;
}

.simulation-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #FFFFFF;
  font-family: 'Space Grotesk', 'Noto Sans SC', system-ui, sans-serif;
  overflow: hidden;
}

/* --- Control Bar --- */
.control-bar {
  background: #FFF;
  padding: 12px 24px;
  display: flex;
  flex-wrap: wrap-reverse;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #EAEAEA;
  z-index: 10;
  min-height: 64px;
}

.status-group {
  display: flex;
  gap: 12px;
  flex: 1 0 auto;
}

.action-controls {
  flex-shrink: 0;
  margin-left: auto;
}

/* Platform Status Cards */
.platform-status {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 10px;
  background: linear-gradient(135deg,#fff 0%,#fafafa 100%);
  border: 1px solid #EAEAEA;
  border-top: 3px solid #d2d2d2;
  opacity: 0.7;
  transition: all 0.3s;
  min-width: 140px;
  position: relative;
}

.platform-status.active {
  opacity: 1;
  border-color: #333;
  background: #FFF;
}

.platform-status.twitter { border-top-color:#ff6b35; }
.platform-status.reddit { border-top-color:#357493; }
.platform-status.twitter.active { box-shadow:0 5px 16px rgba(255,107,53,.12); }
.platform-status.reddit.active { box-shadow:0 5px 16px rgba(53,116,147,.12); }

.platform-status.completed {
  opacity: 1;
  border-color: #1A936F;
  background: #F2FAF6;
}

/* Actions Tooltip */
.actions-tooltip {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 8px;
  padding: 10px 14px;
  background: #000;
  color: #FFF;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
  z-index: 100;
  min-width: 180px;
  pointer-events: none;
}

.actions-tooltip::before {
  content: '';
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 6px solid #000;
}

.platform-status:hover .actions-tooltip {
  opacity: 1;
  visibility: visible;
}

.tooltip-title {
  font-size: 10px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 8px;
}

.tooltip-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tooltip-action {
  font-size: 10px;
  font-weight: 600;
  padding: 3px 8px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  color: #FFF;
  letter-spacing: 0.03em;
}

.platform-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.platform-name {
  font-size: 11px;
  font-weight: 700;
  color: #000;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.platform-status.twitter .platform-icon { color: #d65428; }
.platform-status.reddit .platform-icon { color: #357493; }

.platform-stats {
  display: flex;
  gap: 10px;
}

.stat {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.stat-label {
  font-size: 8px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-value {
  font-size: 11px;
  font-weight: 600;
  color: #333;
}

.stat-total, .stat-unit {
  font-size: 9px;
  color: #999;
  font-weight: 400;
}

.status-badge {
  margin-left: auto;
  color: #1A936F;
  display: flex;
  align-items: center;
}

/* Action Button */
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.action-btn.primary {
  background: #000;
  color: #FFF;
}

.action-btn.primary:hover:not(:disabled) {
  background: #333;
}

.action-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

/* 双按钮组布局 */
.action-btn-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn-group .action-btn.primary {
  flex: 1;
}

/* 小按钮样式 */
.action-btn-mini {
  padding: 10px 12px;
  font-size: 11px;
  background: transparent;
  border: 1px solid #CCC;
  color: #555;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  white-space: nowrap;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.action-btn-mini:hover:not(:disabled) {
  border-color: #999;
  color: #000;
  background: #F5F5F5;
}

.action-btn-mini:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-btn-mini .icon {
  font-size: 11px;
}

.spinner-xs {
  width: 10px;
  height: 10px;
  border: 1.5px solid #DDD;
  border-top-color: #555;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* --- Main Content Area --- */
.main-content-area {
  flex: 1;
  overflow-y: auto;
  position: relative;
  background: #FFF;
}

/* Paired posts preserve the original two-channel reading direction. */
.timeline-feed { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; align-items:start;
  max-width:1080px; margin:0 auto; padding:10px 16px 30px; position:relative; min-height:180px; }
.timeline-item { min-width:0; }
.timeline-item.twitter { grid-column:1; }
.timeline-item.reddit { grid-column:2; }
.timeline-card { border:1px solid #e3e5e7; background:#fff; padding:15px; border-radius:10px;
  box-shadow:0 2px 6px rgba(20,25,30,.025); overflow-wrap:anywhere; }
.timeline-card:hover { border-color:#c7cbcf; box-shadow:0 4px 12px rgba(20,25,30,.045); }
.story-head { display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:13px; margin-bottom:12px; }
.speaker { display:flex; flex-direction:column; gap:3px; flex:1; min-width:70px; }
.speaker small { color:#6a727a; line-height:1.35; font-size:11px; }
.avatar-placeholder,.publisher-avatar { display:grid; place-items:center; width:31px; height:31px; font-size:14px; font-weight:600; border-radius:50%; flex:none; }
.twitter .avatar-placeholder { color:#b44315; background:#fff0e8; }
.reddit .avatar-placeholder { color:#295e78; background:#e6f1f6; }
.publisher-avatar { background:#2a2b2d; color:white; border-radius:8px; }
.channel { display:inline-flex; align-items:center; gap:5px; margin-left:auto; font-size:11px; color:#626970; white-space:nowrap; }
.channel::before { content:''; width:6px; height:6px; background:#f3733f; border-radius:50%; }
.channel.reddit::before { background:#4487a6; }
.post-kind { color:#6a7076; font-size:11px; }
.article-card { background:#fcfcfb; }
.article-card summary { color:#16181a; font-weight:600; font-size:14px; line-height:1.65; }
.article-card p { font-size:13px; line-height:1.75; margin:10px 0; white-space:pre-wrap; }
.reply-link { background:#f4f5f6; color:#425669; padding:4px 8px; font-size:11px; line-height:1.5; margin:0 0 7px; border-radius:5px; cursor:pointer; }
.reply-link:hover { background:#e9edf1; }
.card-footer { display:flex; align-items:center; justify-content:space-between; gap:8px; color:#747b82; font-size:11px; margin-top:14px; }
.card-footer time { font-family:var(--font-mono); }
.content-text { font-size:14px; line-height:1.78; color:#262a2f; }
.content-text :deep(p) { margin:0; }
.content-text :deep(.inline-reference) { color:#365d79; background:#eef3f6; font-size:11px; }
/* Waiting State */
.waiting-state {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: #CCC;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.pulse-ring {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid #EAEAEA;
  animation: ripple 2s infinite;
}

@keyframes ripple {
  0% { transform: scale(0.8); opacity: 1; border-color: #CCC; }
  100% { transform: scale(2.5); opacity: 0; border-color: #EAEAEA; }
}

/* Animation */
.timeline-item-enter-active,
.timeline-item-leave-active {
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.timeline-item-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.timeline-item-leave-to {
  opacity: 0;
}

/* Logs */
.system-logs {
  background: #000;
  color: #DDD;
  padding: 16px;
  font-family: 'JetBrains Mono', monospace;
  border-top: 1px solid #222;
  flex-shrink: 0;
}

.log-header {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #333;
  padding-bottom: 8px;
  margin-bottom: 8px;
  font-size: 10px;
  color: #666;
}

.log-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 100px;
  overflow-y: auto;
  padding-right: 4px;
}

.log-content::-webkit-scrollbar { width: 4px; }
.log-content::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

.log-line {
  font-size: 11px;
  display: flex;
  gap: 12px;
  line-height: 1.5;
}

.log-time { color: #555; min-width: 75px; }
.log-msg { color: #BBB; word-break: break-all; }
.mono { font-family: 'JetBrains Mono', monospace; }

/* Loading spinner for button */
.loading-spinner-small {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #FFF;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-right: 6px;
}

.simulation-panel { container-type: inline-size; }
.system-logs { padding: 7px 14px; font-size: 12px; }
.system-logs summary { cursor: pointer; }
.stat-label, .stat-total { font-size: 11px; color: #485a62; }
.main-content-area { min-height:0; background:#fafafa; overflow-anchor:none; }
.source-documents { margin:0; border:0; border-bottom:1px solid #eee; border-radius:0; padding:10px 16px; font-size:12px; }
.seed-sources { margin:12px 18px 4px; }
.status-group { min-width:0; }
.platform-status { flex:1; }
.action-controls { display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
@container (max-width: 810px) {
  .control-bar { padding: 10px 12px; }
  .status-group { flex: 1 0 100%; gap: 6px; }
  .platform-status { min-width: 0; padding: 6px 8px; }
  .platform-stats, .action-btn-group { flex-wrap: wrap; gap: 5px; }
  .timeline-header { padding: 6px 8px; }
  .action-controls { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .action-btn { padding: 8px 10px; }
}
@container (max-width: 590px) {
  .timeline-feed { display:flex; flex-direction:column; padding:10px 12px 24px; gap:10px; }
  .timeline-item { width:96%; }
  .timeline-item.reddit { align-self:flex-end; }
  .timeline-card { padding:13px; }
  .story-head { gap:6px; }
  .source-documents { padding:8px 10px; }
  .source-documents a { font-size:11px; }
  .source-documents button { font-size:11px; padding:4px 5px; }
}
@container (max-width: 480px) {
  .platform-stats .stat:nth-child(2), .action-badge { display: none; }
  .timeline-card .card-header { padding-bottom: 6px; margin-bottom: 6px; }
}
</style>
