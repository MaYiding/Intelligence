<template>
  <div class="workbench-panel">
    <Teleport defer to="#process-inspector">
      <TraceInspector v-if="inspecting" :stage="inspecting" :trace="trace" :review="review" :selected="selected"
        :error="traceError" :can-graph="complete || !!graphData"
        @jump="inspect" @graph="showGraph" @inspect="pauseForReading" @retry="loadDetails"
        @expand="layout.viewMode.value = layout.viewMode.value === 'graph' ? 'split' : 'graph'" />
    </Teleport>
    <ReplayBar v-if="!isLive && !archive && trace" :clock="clock" :label="activeLabel" @restart="restart" />
    <div class="scroll-container" ref="scroll">
      <p v-if="error || actionError" class="run-error" role="alert">{{ error || actionError }}</p>
      <p v-if="traceError" class="run-error" role="alert">{{ traceError }} <button @click="loadDetails">重试</button></p>
      <div class="step-card" :class="{ active: !complete && phase < 1, completed: phase > 0 }">
        <div class="card-header">
          <div class="step-info"><span class="step-num">01</span><span class="step-title">情报处理</span></div>
          <span class="badge" :class="phase > 0 ? 'success' : 'processing'">{{ phase > 0 ? '已完成' : error ? '失败' : isLive ? '处理中' : '过程回放' }}</span>
        </div>
        <p class="description" v-if="totals">
          {{ fmt(totals.companies) }} 家企业 · {{ fmt(totals.news) }} 篇企业新闻 · {{ fmt(totals.supplements) }} 份专题资料
        </p>
        <p class="description" v-else>{{ ontologyProgress?.message || '正在读取资料与处理记录…' }}</p>
        <div class="stage-list">
          <div v-for="(st,i) in stages" :key="st.key" class="stage-block" :class="{ selected: inspecting===st.key }">
            <button class="stage-row" :class="stateOf(i)" :disabled="!trace" :aria-expanded="inspecting===st.key" @click="inspect(st.key)">
              <span class="stage-name">{{ st.name }}</span>
              <span class="stage-detail">{{ st.summary }}</span>
              <span class="stage-badge">{{ badge(i) }}</span>
              <span v-if="stateOf(i)==='running'" class="stage-bar"><i :style="{ width: progressOf(i) + '%' }"></i></span>
            </button>
            <div v-if="inspecting === st.key" class="stage-explanation">
              <strong>{{ st.method }}</strong><p>{{ st.description }}</p>
              <button v-if="!isLive && !archive && !complete && trace" class="inline" @click="nextStage(i)">进入下一阶段 →</button>
            </div>
          </div>
        </div>
        <p v-if="trace" class="hint">点击任一阶段查看原文与处理结果。{{ !isLive && !complete ? '查阅明细时自动暂停。' : '' }}</p>
        <details v-if="archiveAssessment" class="archive-review" :open="inspecting === 'review'">
          <summary>历史事件提及复审 · {{ fmt(archiveAssessment.expected.valid) }} 条历史有效</summary>
          <p>共复审 {{ fmt(archiveAssessment.reviewed) }} 条，其中 {{ fmt(archiveAssessment.expected.invalid) }} 条原已作废。历史提及独立复审，不计入本轮事件数。</p>
          <p>历史有效提及中，有 {{ fmt(supportedLegacy) }} 条得到原文支持<span v-if="linkedLegacy != null">，其中 {{ fmt(linkedLegacy) }} 条在图中定位到同一引文</span>。</p>
          <p>待复核 {{ fmt(legacyCount('review')) }} 条 · 未获支持 {{ fmt(legacyCount('unsupported')) }} 条 · 缺少定位 {{ fmt(legacyCount('missing_anchor')) }} 条</p>
          <button v-if="projectData.archive_review.linkage" class="inline" @click="inspect('review')">查看逐条复审结果 →</button>
        </details>
        <details class="usage" v-if="usageRows.length">
          <summary>{{ isLive ? '上次入库用量' : '历史处理用量 · 本次离线回放零调用' }}</summary>
          <p class="hint">{{ isLive ? '统计本项目最近一次入库任务。' : '统计本库历次入库、补抽和修复任务，包含重试。' }}</p>
          <div v-for="row in usageRows" :key="row.stage">
            <strong>{{ stageNames[row.stage] || '' }}</strong>
            <span>{{ fmt(row.new_requests) }} 次请求 · {{ fmt(row.cached_requests) }} 次缓存命中{{ row.cost_usd ? ' · $' + row.cost_usd.toFixed(4) : '' }}</span>
          </div>
        </details>
        <details v-if="canRunAgain" class="usage">
          <summary>追加资料或重放入库</summary>
          <form class="replay-form" @submit.prevent="submitRun">
            <input type="file" multiple aria-label="追加资料" accept=".pdf,.txt,.md,.markdown,.docx,.html,.htm,.json" :disabled="submitting" @change="onFilesChanged">
            <p v-if="fileError" class="run-error" role="alert">{{ fileError }}</p>
            <button type="submit" class="action-btn" :disabled="submitting || !!fileError">{{ submitting ? '正在提交…' : files.length ? '处理新增资料' : projectData.status==='failed' ? '继续处理' : '重放本项目' }}</button>
          </form>
        </details>
      </div>
      <div class="step-card" :class="{ active: phase === 1, completed: complete }" ref="graphCard">
        <div class="card-header">
          <div class="step-info"><span class="step-num">02</span><span class="step-title">情报网络图</span></div>
          <span class="badge" :class="complete ? 'success' : phase===1 ? 'processing' : 'pending'">{{ complete ? '已完成' : phase===1 ? graphPercent + '%' : '等待' }}</span>
        </div>
        <p class="description">将通过判定的事件连接到企业、人物、实体与来源资料。选择节点查看原文，沿相邻关系继续查询。</p>
        <div v-if="phase >= 1" class="stats-grid">
          <div v-for="[value,label] in graphStats" :key="label" class="stat-card"><span class="stat-value">{{ fmt(value) }}</span><span class="stat-label">{{ label }}</span></div>
        </div>
        <div v-if="phase >= 1 && graphData" class="tags-list graph-tags">
          <span class="entity-tag" v-for="(count,name) in graphData.node_types" :key="name">{{ name }} {{ fmt(count) }}</span>
        </div>
        <button v-if="graphData && (complete || phase === 1)" class="inline" @click="showGraph()">浏览完整图谱 →</button>
      </div>
      <div class="step-card" :class="{ completed: complete }" ref="finishCard">
        <div class="card-header">
          <div class="step-info"><span class="step-num">03</span><span class="step-title">构建完成</span></div>
          <span v-if="complete" class="badge success">已完成</span>
        </div>
        <p class="description">{{ complete ? '所选资料已完成建图。下一步将围绕企业 AI 投入与业务价值，从中选取相关原文、安排角色和推演轮次。' : '等待情报网络构建完成。' }}</p>
        <p v-if="complete && !generationReady" class="description">当前生成服务不可用，仍可查看已有推演。</p>
        <div class="action-btn-group">
          <button v-if="existingSimulationId && complete" class="action-btn" @click="goToExistingSimulation">{{ isLive ? '查看上轮推演' : '继续上次演示' }}</button>
          <button :class="existingSimulationId && complete ? 'action-btn-mini' : 'action-btn'"
            :disabled="!complete || creatingSimulation || !generationReady" @click="handleEnterEnvSetup">
            {{ creatingSimulation ? '创建中…' : existingSimulationId && complete ? (isLive ? '开始新推演' : '重新搭建环境') : '进入环境搭建 →' }}
          </button>
        </div>
      </div>
    </div>
    <details class="system-logs" open>
      <summary>{{ isLive ? '处理日志' : '回放日志' }}</summary>
      <div class="log-content" ref="logContent">
        <div class="log-line" v-for="(log, idx) in systemLogs" :key="idx"><span class="log-time">{{ log.time }}</span><span class="log-msg">{{ log.msg }}</span></div>
      </div>
    </details>
  </div>
</template>

<script setup>
import { computed, inject, nextTick, onUnmounted, ref, shallowRef, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiMode, createSimulation, getProcessingTrace, getArchiveReview } from '@/api'
import TraceInspector from './TraceInspector.vue'
import ReplayBar from './ReplayBar.vue'
import { useReplay } from '../../utils/replay'

const router = useRouter()
const layout = inject('consoleLayout')
const isLive = apiMode === 'live'
const archive = !isLive && useRoute().query.view === 'graph'
const props = defineProps({
  currentPhase: Number, projectData: Object, ontologyProgress: Object, buildProgress: Object, graphData: Object,
  error: String, submitting: Boolean, systemLogs: { type: Array, default: () => [] }, existingSimulationId: String,
})
const emit = defineEmits(['run-again'])
const logContent = ref(null), scroll = ref(null), graphCard = ref(null), finishCard = ref(null)
const creatingSimulation = ref(false), files = ref([]), fileError = ref(''), actionError = ref('')
const trace = shallowRef(null), review = shallowRef(null), traceError = ref('')
const inspecting = ref(!isLive && !archive ? 'ingest' : ''), selected = ref('')
const totals = computed(() => trace.value?.totals || props.projectData?.totals)
const fmt = n => n == null ? '…' : n.toLocaleString('zh-CN')
const usageRows = computed(() => props.projectData?.processing_usage || props.projectData?.intel?.usage?.by_stage || [])
const stageNames = { segment:'事件抽取', merge:'事件合并', extract:'信息抽取', gate:'入库判定' }
const steps = ['ingest','segment','merge','extract','gate','review','graph']
const names = ['资料登记','事件抽取','事件合并','信息抽取','知识入库判定','历史提及复审','情报网络图']
const stages = computed(() => {
  const t = totals.value || {}
  const rows = [
    [fmt(t.documents) + ' 篇资料', '语料登记', '保留原始标题、日期、来源和正文，按企业或专题资料查找。'],
    [fmt(t.segments) + ' 个事件片段', '边界判断', '逐句判断边界，把多事件长文拆成可独立核查的片段。'],
    [fmt(t.groups) + ' 个候选事件', '事件合并', '比较多篇报道是否指向同一事件。共有 ' + fmt(t.multi_source) + ' 组跨资料事件。'],
    [fmt(t.facts) + ' 份结构化记录', '信息抽取', '查看识别出的企业、人物、时间、指标和候选关系，并回到原文核对。'],
    [fmt(t.admitted) + ' 个入图事件', '入库判定', '按关注度、影响度、证据强度、新颖性和可行动性加权。保留 ' + fmt(t.evidence) + ' 条原文证据。'],
  ]
  return rows.map(([summary,method,description],i) => {
    const live = (props.ontologyProgress?.stages || props.projectData?.intel?.stages || []).find(st => st.key === steps[i])
    return { key:steps[i], name:names[i], summary:totals.value ? summary : live?.summary || live?.detail || '', method, description, live }
  })
})
const segmentDuration = 6500
const clock = useReplay('process', steps.length * segmentDuration, !isLive && !archive)
const position = computed(() => Math.floor(clock.elapsed.value / segmentDuration))
const complete = computed(() => isLive ? props.currentPhase >= 2 : clock.done.value && Boolean(props.graphData))
const activeLabel = computed(() => complete.value ? '情报入库' : names[position.value] || '正在读取图谱')
const phase = computed(() => isLive ? props.currentPhase : complete.value ? 2 : position.value >= 6 ? 1 : 0)
const graphPercent = computed(() => isLive ? (props.buildProgress?.progress || 0) : progressOf(6))
const graphStats = computed(() => [
  [props.graphData?.node_count ?? totals.value?.nodes,'图谱节点'],[props.graphData?.edge_count ?? totals.value?.edges,'关系边'],
  [props.graphData?.event_count ?? totals.value?.admitted,'入图事件'],
])
function stateOf(i) {
  if (isLive) return props.currentPhase >= 1 ? 'completed' : stages.value[i].live?.status || 'pending'
  return i < position.value ? 'completed' : i === position.value ? 'running' : 'pending'
}
function progressOf(i) {
  if (isLive) return Math.round(stages.value[i]?.live?.progress || 0)
  return Math.max(0,Math.min(100,Math.floor((clock.elapsed.value / segmentDuration - i) * 100)))
}
function badge(i) {
  return ({ completed:'完成', running:progressOf(i)+'%', failed:'失败', pending:'等待', skipped:'跳过' })[stateOf(i)] || '等待'
}
let mounted = true
let sequence = 0
async function loadDetails() {
  const id = props.projectData?.project_id
  const graphId = props.projectData?.graph_id
  if (!id || !graphId) return
  const request = ++sequence
  traceError.value = ''
  const result = await getProcessingTrace(id)
  if (!mounted || sequence !== request) return
  if (!result.success || result.data.graph_id !== graphId) { traceError.value = result.error || '处理记录与图谱不匹配'; return }
  trace.value = result.data
  const sample = props.projectData.sample_id || Object.values(trace.value.segments).find(x => x.admitted && x.facts?.relations.length && x.leader !== x.id && x.text.includes('AI'))?.id
  selected.value = sample || trace.value.docs.find(d => d.ids.length)?.ids[0]
  if (!isLive && !archive) { follow(); clock.play() }
  if (props.projectData.archive_review?.linkage) {
    const history = await getArchiveReview(id)
    if (!mounted || sequence !== request) return
    if (history.success) review.value = history.data
    else traceError.value = history.error
  }
}
watch(() => props.projectData?.graph_id, id => {
  trace.value = review.value = null
  if (id) loadDetails()
  else if (isLive) inspecting.value = ''
}, { immediate:true })
function pauseForReading() {
  if (!isLive && !archive && !clock.done.value && !clock.paused.value) clock.toggle()
}
function inspect(stage, id) {
  pauseForReading()
  if (!isLive && !clock.done.value && steps.indexOf(stage) !== position.value) {
    clock.seek(steps.indexOf(stage) * segmentDuration)
  }
  if (id) selected.value = id
  inspecting.value = stage
  if (layout.viewMode.value === 'workbench') layout.viewMode.value = 'split'
  if (matchMedia('(max-width: 720px)').matches) layout.viewMode.value = 'graph'
}
function showGraph(ids = []) {
  pauseForReading()
  inspecting.value = ''
  layout.setFocus(ids)
  if (matchMedia('(max-width: 720px)').matches) layout.viewMode.value = 'graph'
  else if (layout.viewMode.value === 'workbench') layout.viewMode.value = 'split'
}
function nextStage(i) {
  clock.seek((i + 1) * segmentDuration)
  if (clock.paused.value) clock.toggle()
}
function restart() {
  layout.setFocus([])
  selected.value = props.projectData.sample_id
  const same = position.value === 0
  clock.restart()
  if (same) follow()
  if (scroll.value) scroll.value.scrollTop = 0
}
function follow() {
  if (isLive || archive || !trace.value) return
  const i = position.value
  inspecting.value = i < 6 ? steps[i] : ''
  layout.setFocus([])
  const detail = stages.value[i]?.summary
  layout.addLog(i >= steps.length ? '全量图谱回放完成，可以进入环境搭建' :
    '回放 · ' + names[i] + (detail ? '　' + detail : ''))
  nextTick(() => {
    if (!scroll.value) return
    const active = i >= steps.length ? finishCard.value : i === 6 ? graphCard.value :
      i === 5 ? scroll.value.querySelector('.archive-review') : scroll.value.querySelector('.stage-block.selected')
    active?.scrollIntoView({ block:'nearest', behavior:'smooth' })
  })
}
watch(position, follow)
watchEffect(() => {
  layout.showTrace.value = Boolean(inspecting.value)
  if (!isLive) {
    layout.setCurrentPhase(phase.value)
    layout.graphProgress.value = phase.value === 1 ? Math.max(5, Math.ceil(graphPercent.value / 10) * 10) : 100
    layout.setStatus(traceError.value ? 'error' : complete.value ? 'completed' : 'processing',
      traceError.value ? '读取失败' : complete.value ? '就绪' : clock.paused.value ? '已暂停' : activeLabel.value)
  }
})
onUnmounted(() => { mounted = false; layout.showTrace.value = false; layout.graphProgress.value = 100 })
const archiveAssessment = computed(() => props.projectData?.archive_review?.assessment)
const legacyCount = verdict => (archiveAssessment.value?.by_result || [])
  .filter(row => row.historical_status === 'valid' && row.verdict === verdict)
  .reduce((count, row) => count + row.count, 0)
const supportedLegacy = computed(() => legacyCount('support'))
const linkedLegacy = computed(() => props.projectData?.archive_review?.linkage?.by_linkage
  .filter(row => row.historical_status === 'valid' && row.verdict === 'support' && row.linkage === 'same_quotation')
  .reduce((total, row) => total + row.count, 0) ?? null)
const generationReady = computed(() => !isLive || props.projectData?.generation_ready)
const canRunAgain = computed(() => isLive && ['failed', 'graph_completed'].includes(props.projectData?.status))

function onFilesChanged(event) {
  files.value = Array.from(event.target.files)
  fileError.value = files.value.length > 10 ? '一次最多追加 10 份文件' :
    files.value.some(file => file.size > 50 * 1024 * 1024) ? '单份材料最多 50 MB' : ''
}

function submitRun(event) {
  emit('run-again', files.value)
  event.target.reset()
  files.value = []
}

// 进入已有的环境搭建
const goToExistingSimulation = () => {
  if (props.existingSimulationId) {
    router.push({
      name: 'Simulation',
      params: { simulationId: props.existingSimulationId }
    })
  }
}

// 进入环境搭建 - 创建 simulation 并跳转
let requestId
const handleEnterEnvSetup = async () => {
  if (!props.projectData?.project_id || !props.projectData?.graph_id) {
    console.error('缺少项目或图谱信息')
    return
  }
  
  creatingSimulation.value = true
  
  try {
    const res = await createSimulation({
      project_id: props.projectData.project_id,
      ...(isLive && { request_id: requestId ||= globalThis.crypto.randomUUID() }),
      graph_id: props.projectData.graph_id,
      enable_twitter: true,
      enable_reddit: true
    })
    
    if (res.success && res.data?.simulation_id) {
      requestId = undefined
      // 跳转到 simulation 页面
      router.push({
        name: 'Simulation',
        params: { simulationId: res.data.simulation_id }
      })
    } else {
      console.error('创建模拟失败:', res.error)
      actionError.value = res.error || '创建模拟失败'
    }
  } catch (err) {
    console.error('创建模拟异常:', err)
    actionError.value = err.message
  } finally {
    creatingSimulation.value = false
  }
}

// Auto-scroll logs
watch(() => props.systemLogs.length, () => {
  nextTick(() => {
    if (logContent.value) {
      logContent.value.scrollTop = logContent.value.scrollHeight
    }
  })
})
</script>

<style scoped>
.run-error { color: #a92626; margin: 0; overflow-wrap: anywhere; }
.run-summary { margin: 12px 0; font-size: 13px; color: #535353; }
.model-usage { margin: 0 0 12px; padding-left: 18px; font-size: 12px; line-height: 1.55; color: #535353; }
.archive-review { margin-top: 14px; border-top: 1px solid #e8e8e8; padding-top: 10px; }
.archive-review h3 { margin: 0 0 6px; font-size: 14px; }
.archive-review p { margin: 4px 0; color: #535353; font-size: 13px; }
.replay-form { display: grid; gap: 8px; margin-top: 12px; }
.replay-form label { display: grid; gap: 6px; font-size: 13px; min-width: 0; }
.replay-form input { width: 100%; }
.workbench-panel {
  height: 100%;
  background-color: #FAFAFA;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.scroll-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.step-card {
  background: #FFF;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #EAEAEA;
  transition: all 0.3s ease;
  position: relative; /* For absolute overlay */
}

.step-card.active {
  border-color: #FF5722;
  box-shadow: 0 4px 12px rgba(255, 87, 34, 0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.step-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.step-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 20px;
  font-weight: 700;
  color: #E0E0E0;
}

.step-card.active .step-num,
.step-card.completed .step-num {
  color: #000;
}

.step-title {
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.5px;
}

.badge {
  font-size: 10px;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
}

.badge.success { background: #E8F5E9; color: #2E7D32; }
.badge.processing { background: #FF5722; color: #FFF; }
.badge.accent { background: #FF5722; color: #FFF; }
.badge.pending { background: #F5F5F5; color: #999; }

.api-note {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #999;
  margin-bottom: 8px;
}

.description {
  font-size: 12px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 16px;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.entity-tag {
  background: #F5F5F5;
  border: 1px solid #EEE;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 11px;
  color: #333;
  font-family: 'JetBrains Mono', monospace;
  transition: all 0.2s;
}

.entity-tag.clickable {
    cursor: pointer;
}

.entity-tag.clickable:hover {
    background: #E0E0E0;
    border-color: #CCC;
}

.stage-list {
  display: flex;
  flex-direction: column;
  margin-bottom: 4px;
}

.stage-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 0;
  border-bottom: 1px dashed #F0F0F0;
  font-size: 11px;
  overflow: hidden;
}

.stage-row:last-child {
  border-bottom: none;
}

.stage-name {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
}

.stage-row.pending .stage-name {
  color: #AAA;
  font-weight: 500;
}

.stage-row.running .stage-name {
  color: #FF5722;
}

.stage-detail {
  flex: 1;
  min-width: 0;
  color: #888;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stage-row.failed .stage-detail {
  color: #C62828;
}

.stage-badge {
  font-size: 10px;
  color: #999;
  white-space: nowrap;
}

.stage-row.completed .stage-badge {
  color: #2E7D32;
}

.stage-row.running .stage-badge {
  color: #FF5722;
}

.stage-row.failed .stage-badge {
  color: #C62828;
}

.stage-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: #FFF3EE;
}

.stage-bar i {
  display: block;
  height: 100%;
  background: #FF5722;
  transition: width 0.4s ease;
}

/* Step 02 Stats */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  background: #F9F9F9;
  padding: 16px;
  border-radius: 6px;
}

.stat-card {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: #000;
  font-family: 'JetBrains Mono', monospace;
}

.stat-label {
  font-size: 9px;
  color: #999;
  text-transform: uppercase;
  margin-top: 4px;
  display: block;
}

/* Step 03 Button */
.action-btn-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  width: 100%;
  background: #000;
  color: #FFF;
  border: none;
  padding: 14px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.action-btn-group .action-btn {
  width: auto;
  flex: 1;
}

.action-btn:hover:not(:disabled) {
  opacity: 0.8;
}

.action-btn:disabled {
  background: #CCC;
  cursor: not-allowed;
}

/* 小按钮样式 */
.action-btn-mini {
  padding: 14px 12px;
  font-size: 11px;
  background: transparent;
  border: 1px solid #DDD;
  color: #666;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  white-space: nowrap;
}

.action-btn-mini:hover:not(:disabled) {
  border-color: #999;
  color: #333;
  background: #F5F5F5;
}

.action-btn-mini:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-btn-mini .icon {
  font-size: 12px;
}

.spinner-xs {
  width: 10px;
  height: 10px;
  border: 1.5px solid #DDD;
  border-top-color: #666;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.progress-section {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: #FF5722;
  margin-bottom: 12px;
}

.spinner-sm {
  width: 14px;
  height: 14px;
  border: 2px solid #FFCCBC;
  border-top-color: #FF5722;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* System Logs */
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
  color: #888;
}

.log-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 80px; /* Approx 4 lines visible */
  overflow-y: auto;
  padding-right: 4px;
}

.log-content::-webkit-scrollbar {
  width: 4px;
}

.log-content::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 2px;
}

.log-line {
  font-size: 11px;
  display: flex;
  gap: 12px;
  line-height: 1.5;
}

.log-time {
  color: #666;
  min-width: 75px;
}

.log-msg {
  color: #CCC;
  word-break: break-all;
}
.system-logs { padding: 7px 14px; font-size: 12px; }
.system-logs summary { cursor: pointer; }
.workbench-panel { container-type: inline-size; }
@container (max-width: 480px) {
  .scroll-container { padding: 12px; }
  .step-card { padding: 12px; }
  .stage-row { flex-wrap: wrap; }
  .action-btn-group { flex-wrap: wrap; }
  .stat-value { font-size: 16px; }
  .stats-grid { gap: 6px; }
  .stat-card { padding: 8px 4px; min-width: 0; }
}

.stage-block { padding:0 8px; border:1px solid transparent; }
.stage-block.selected { background:#fff9f6; border-color:#ffddd0; border-radius:4px; }
.stage-row { width:100%; background:none; min-height:36px; text-align:left; border:none; padding:9px 0; cursor:pointer; }
.stage-row:hover:not(:disabled) .stage-name { color:#d54011; }
.stage-row:disabled { cursor:default; }
.stage-detail { text-align:right; }
.stage-explanation,.hint,.usage { font-size:12px; color:#666; line-height:1.65; }
.stage-explanation { padding:8px 0 12px; }
.stage-explanation strong { color:#333; font:600 11px monospace; }
.stage-explanation p { margin:5px 0; }
.hint { margin:10px 0 0; }
.inline { color:#333; text-decoration:underline; text-underline-offset:3px; font-size:12px; cursor:pointer; margin-top:10px; }
.archive-review, .usage { border-top:1px solid #eee; margin-top:12px; padding:10px 0 0; }
.archive-review summary, .usage summary { cursor:pointer; font-weight:600; color:#555; font-size:12px; }
.archive-review p { line-height:1.7; }
.usage > div { display:flex; align-items:center; gap:5px 16px; justify-content:space-between; margin-top:6px; flex-wrap:wrap; }
.graph-tags { margin-top:12px; }
.stat-label { font-size:11px; color:#666; }
.log-content { margin-top:6px; height:62px; }
.system-logs { flex-shrink:0; }
@container (max-width:440px){.stage-detail{font-size:11px;white-space:normal}.stage-row{gap:5px}.log-content{height:42px}.stage-block{padding:0 4px}.stage-list{gap:2px}.log-time{min-width:68px}.step-info{gap:7px}}
</style>
