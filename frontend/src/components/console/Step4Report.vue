<template>
  <div class="report-panel">
    <ReplayBar v-if="replaying && hasReport" :clock="clock" :label="progressLabel" @restart="restart" />
    <div class="report-nav">
      <RouterLink :to="{ name:'SimulationRun', params:{simulationId:report.simulation_id}, query:{action:mock?'archive':'view'} }">← 回看推演发言</RouterLink>
      <button v-if="mock && !replaying" class="replay-link" @click="restart">↻ 回放报告生成</button>
      <button v-if="done" type="button" class="focus-toggle" :aria-pressed="readingOnly" @click="readingOnly=!readingOnly">
        {{ readingOnly ? '查看生成记录' : '专注阅读' }}
      </button>
      <button v-if="awayFromSteps && !readingOnly && (done || clock.paused.value)" type="button"
        class="back-steps" :class="{ 'only-wide':!showProcess }" @click="right.scrollTop=0">↑ 回到步骤</button>
      <button class="narrow-tab" @click="togglePane">{{ showProcess ? '查看正文' : '生成过程' }}</button>
      <RouterLink v-if="done" class="narrow-tab advance" :class="{ focused:readingOnly }" :to="interaction">进入深度互动 →</RouterLink>
    </div>
    <div class="main-split-layout" :class="{ 'show-process':showProcess, 'reading-only':readingOnly }">
      <div class="left-panel report-style" ref="left"
        @wheel.passive="pauseReading" @touchmove.passive="pauseReading" @click="pauseReading" @keydown="pauseReading">
        <HistoryNotice :simulation="simulation" />
        <div v-if="report.error || report.status==='failed'" role="alert" class="retry-warning">
          <p v-if="hasReport">更新报告失败，当前保留上一次成功的版本。</p>
          <p>{{ report.error || '报告生成失败' }}</p>
          <button :disabled="retrying" @click="$emit('retry')">{{ retrying ? '正在重试…' : '重新生成报告' }}</button>
        </div>
        <ReportArticle v-if="displayReport" ref="article" :report="displayReport" :graph-id="graphId" :limit="visible"
          :turns="turns" :question="plan?.study_question" :complete="done" :replay="replaying"
          :writing="writing" :reviews="reviews" @review="goReview">
          <template v-if="mock && done" #tools>
            <button class="download-report" type="button" :disabled="exporting" @click="downloadReport">
              {{ exporting ? '正在整理原文…' : '↓ 导出 Markdown' }}
            </button>
            <small v-if="exportError" role="alert">{{ exportError }}</small>
          </template>
          <template #research>
            <EvidenceReferences v-if="preview" reader inline-only :graph-id="graphId" :ids="[preview.id]"
              :labels="turnLabels({citations:[preview.id]})">
              <button class="source-preview" type="button" data-citation="1">
                <span>入选原文 · {{ preview.source }}　{{ preview.published_at?.slice(0,10) }}<em>查看原文 ↗</em></span>
                <b>{{ preview.title }}</b>
                <span class="preview-quote">{{ preview.quote }}</span>
              </button>
            </EvidenceReferences>
            <div v-else-if="replaying && recent?.action==='verify' && sampleTurn" class="source-preview">
              <span>核对模拟发言 · {{ sampleTurn.agent_name }}　{{ sampleTurn.profession }}</span>
              <EvidenceReferences reader inline-only :graph-id="graphId" :ids="sampleTurn.citations" :labels="turnLabels(sampleTurn)">
                <div v-html="renderMarkdown(sampleTurn.statement,{labels:turnLabels(sampleTurn)})"></div>
              </EvidenceReferences>
            </div>
          </template>
        </ReportArticle>
        <div v-else-if="report.status!=='failed'" class="generating" role="status">
          <b>报告生成中</b>
          <h1>{{ plan?.title || '企业情报推演报告' }}</h1>
          <p>{{ plan?.study_question }}</p>
          <p>正在综合本轮推演和原文证据。正文通过引用校验后将自动显示。</p>
        </div>
      </div>
      <div class="right-panel" ref="right" @wheel.passive="pauseReading" @touchmove.passive="pauseReading"
        @keydown="pauseReading" @scroll.passive="awayFromSteps=$event.target.scrollTop>240">
        <div class="workflow-overview">
          <div class="workflow-metrics">
            <div class="metric"><span class="metric-label">章节</span><span class="metric-value mono">{{ visible }}/{{ sections.length || '待生成' }}</span></div>
            <div class="metric"><span class="metric-label">角色发言</span><span class="metric-value mono">{{ turns.length }}</span></div>
            <div class="metric"><span class="metric-label">引用原文</span><span class="metric-value mono">{{ visibleReferences || '待确认' }}</span></div>
            <div class="metric metric-right"><span class="metric-pill" :class="done ? 'pill--completed':'pill--processing'">{{ status }}</span></div>
          </div>
          <div class="workflow-steps">
            <button v-for="(step,i) in milestones" :key="step.name" class="wf-step" :class="'wf-step--'+step.status"
              :disabled="step.status==='todo'" @click="focusStep(i)">
              <span class="wf-step-connector"><span class="wf-step-dot"></span><span v-if="i+1<milestones.length" class="wf-step-line"></span></span>
              <span class="wf-step-title-row">
                <span class="wf-step-index mono">{{ number(i) }}</span><span class="wf-step-title">{{ step.name }}</span>
                <span class="wf-step-meta mono">{{ step.detail }}</span>
              </span>
            </button>
          </div>
          <RouterLink v-if="done" class="next-step-btn" :to="interaction">进入深度互动 →</RouterLink>
          <div class="workflow-divider"></div>
        </div>
        <div class="workflow-timeline">
          <h2>报告智能体 · {{ done ? '生成记录' : replaying ? '生成过程回放' : '正在分析' }}
            <span v-if="entries.length">{{ entries.length }}{{ !done && replaying ? ' / ' + records.length : '' }} 步</span>
          </h2>
          <p v-if="!entries.length" class="empty-record">正在准备研究提纲与资料索引…</p>
          <div v-for="(entry,i) in entries" :key="i + '-' + entry.title" class="timeline-item node--done"
            :class="{ current: !done && i===entries.length-1 }" :data-kind="entry.action" :ref="el=>timeline[i]=el">
            <div class="timeline-connector"><div class="connector-dot dot-done"></div><div class="connector-line"></div></div>
            <details class="timeline-content" @click="pauseReading">
              <summary class="timeline-header"><span class="action-label">{{ entry.title }}</span><span class="action-time">{{ entry.note }}　⌄</span></summary>
              <div class="timeline-body">
                <button v-if="entry.chapter!=null && entry.chapter < visible" class="replay-link locate-chapter"
                  @click="goChapter(entry.chapter)">定位正文章节 →</button>
                <p v-if="entry.text">{{ entry.text }}</p>
                <div v-if="entry.query" class="search-terms"><span v-for="term in entry.query" :key="term">{{ term }}</span></div>
                <ol v-if="entry.headings" class="entry-outline"><li v-for="heading in entry.headings" :key="heading">{{ heading }}</li></ol>
                <time v-if="entry.timestamp" class="entry-time">{{ formatStamp(entry.timestamp) }}</time>
                <template v-if="entry.turns?.length">
                  <p class="entry-voices">{{ entry.action==='verify' ? '本轮模拟发言' : '本章相关发言' }} · {{ entry.turns.length }} 条</p>
                  <details v-for="turn in entry.turns.slice(0,turnLimit)" :key="turn.round + '-' + turn.agent_id" class="turn">
                    <summary>第 {{ turn.round }} 轮 · {{ turn.agent_name }} · {{ turn.platform === 'twitter' ? '资讯广场' : '话题社区' }}</summary>
                    <EvidenceReferences reader inline-only :graph-id="graphId" :ids="turn.citations" :labels="turnLabels(turn)">
                      <div class="generated-content" v-html="renderMarkdown(turn.statement,{labels:turnLabels(turn)})"></div>
                    </EvidenceReferences>
                  </details>
                  <button v-if="entry.turns.length>turnLimit" class="replay-link" @click="turnLimit+=20">再查看 {{ Math.min(20,entry.turns.length-turnLimit) }} 条发言</button>
                </template>
                <EvidenceReferences v-if="entry.ids?.length" reader :graph-id="graphId" :ids="entry.ids" :labels="entry.labels" />
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
    <details class="console-logs" :open="!done">
      <summary>{{ mock ? '回放日志' : '控制台输出' }}</summary>
      <div class="log-content" ref="log">
        <div v-for="(line,i) in reportLogs" :key="i" class="log-line"><span class="log-msg">{{ line.time }}　{{ line.msg }}</span></div>
      </div>
    </details>
  </div>
</template>

<script setup>
import { computed, inject, nextTick, onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiMode, getEvidence } from '@/api'
import { useReplay, writeState } from '../../utils/replay'
import { renderMarkdown } from '../../utils/markdown'
import { reportLabels } from '../../utils/reportReader'
import EvidenceReferences from './EvidenceReferences.vue'
import HistoryNotice from './HistoryNotice.vue'
import ReportArticle from './ReportArticle.vue'
import ReplayBar from './ReplayBar.vue'

const props = defineProps({ report: {type:Object,required:true}, simulation:Object, graphId:String, retrying:Boolean })
defineEmits(['retry'])
const layout = inject('consoleLayout')
const mock = apiMode === 'mock'
const router = useRouter(), route = useRoute()
const replaying = mock && route.query.replay === '1'
const showProcess = ref(replaying || props.report.status==='running')
const article = ref(null), left = ref(null), right = ref(null), log = ref(null)
const timeline = []
const readingOnly = ref(false), awayFromSteps = ref(false)
const exporting = ref(false), exportError = ref('')
async function downloadReport() {
  if (!mock || !done.value || exporting.value) return
  exporting.value=true
  exportError.value=''
  try {
    const { reportMarkdown } = await import('../../utils/reportExport')
    const sources = await Promise.all(citations.value.map(async id => {
      const result=await getEvidence(props.graphId,id)
      if (!result.success) throw new Error('缺少原文')
      return [id,result.data]
    }))
    const text=reportMarkdown(props.report,turns.value,Object.fromEntries(sources))
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([text], {type:'text/markdown;charset=utf-8'}))
    link.download='企业 AI 投入与业务价值研究报告.md'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  } catch {
    exportError.value='报告未能导出，请重试。'
  } finally {
    exporting.value=false
  }
}
const reportLogs = computed(() => mock
  ? entries.value.map((entry,i)=>({time:'步骤 ' + number(i), msg:entry.title + ' · ' + entry.note}))
  : layout.systemLogs.value)
const turnLimit = ref(8)
const number = n => String(n + 1).padStart(2,'0')
const formatStamp = stamp => new Date(stamp).toLocaleString('zh-CN',{hour12:false})
const interaction = computed(() => ({ name:'Interaction', params:{reportId:props.report.report_id} }))
const hasReport = computed(() => props.report.status==='completed' && Boolean(props.report.outline))
const plan = computed(() => props.simulation?.preparation?.payload)
const turns = computed(() => props.simulation?.turns || [])
const progress = computed(() => props.report.progress || props.report.payload || {})
const citations = computed(() => progress.value.citations || [])
const turnLabels = t => reportLabels(t.citations, citations.value, '发言原文')
const displayReport = computed(() => {
  if (hasReport.value) return props.report
  const state = props.report.progress
  if (!state?.outline) return null
  return { ...props.report, payload:state, outline:{ title:plan.value?.title || '企业情报推演报告',
    summary:state.study_question, sections:state.outline.map((title,i) => state.sections[i] || {title,content:''}) } }
})
const sections = computed(() => displayReport.value?.outline?.sections || [])
const records = computed(() => {
  if (progress.value.entries?.length) return progress.value.entries
  if (!hasReport.value) return []
  // Historical versions have no retrieval trace. Only show their saved chapters and sources.
  return sections.value.map((s,i) => {
    const refs = [...new Set([...s.content.matchAll(/〔证据 (\d+)〕/g)].map(m => Number(m[1])))]
    return { action:'chapter', chapter:i, title:s.title, note:refs.length+' 条原文',
      ids:refs.map(n => citations.value[n-1]), labels:refs.map(n => '证据 '+n) }
  })
})
// Leave time to read search results. Move quickly through the shorter chapter checks.
const playbackStops = computed(() => {
  let elapsed = 0
  return records.value.map(({action}) => {
    const start = elapsed
    elapsed += ({ plan:2400, index:1400, search:2050, verify:2600, draft:1100, review:950, chapter:1350 })[action] || 900
    return start
  })
})
const clock = useReplay('report', playbackStops.value.at(-1) || 1, replaying)
const done = computed(() => hasReport.value && (!replaying || clock.done.value))
const entryCount = computed(() => {
  if (!replaying || done.value) return records.value.length
  const next = playbackStops.value.findIndex(time => time > clock.elapsed.value)
  return next < 0 ? records.value.length : next
})
const annotated = computed(() => {
  const byId = new Map(turns.value.map(t => [t.agent_id,t]))
  return records.value.map(r => {
    if (r.action==='verify') return { ...r, turns:turns.value }
    if (!r.turn_ids?.length) return r
    return { ...r, turns:r.turn_ids.map(id => byId.get(id)).filter(Boolean) }
  })
})
const entries = computed(() => annotated.value.slice(0,entryCount.value))
const visible = computed(() => done.value ? sections.value.length : entries.value.filter(e => e.action==='chapter').length)
const recent = computed(() => entries.value.at(-1))
const writing = computed(() => replaying && !done.value && ['draft','review'].includes(recent.value?.action)
  ? recent.value : undefined)
const reviews = computed(() => mock ? new Set(entries.value.filter(e => e.action==='review').map(e=>e.chapter)) : null)
const sampleTurn = computed(() => {
  const id = sections.value[0]?.turn_ids?.[0]
  return turns.value.find(t => t.agent_id===id)
})
const preview = ref(null)
watch(recent, async (entry, _, onCleanup) => {
  preview.value=null
  if (!replaying || entry?.action!=='search' || !entry.ids?.length) return
  let active=true
  onCleanup(() => { active=false })
  const item=await getEvidence(props.graphId,entry.ids[0])
  if (active && item.success) preview.value=item.data
}, {immediate:true})
const visibleReferences = computed(() => new Set(sections.value.slice(0,visible.value)
  .flatMap(s => [...s.content.matchAll(/〔证据 (\d+)〕/g)].map(m => m[1]))).size)
const status = computed(() => done.value ? '已完成' : props.report.status==='failed' ? '生成失败' :
  replaying ? clock.paused.value ? '已暂停' : '回放中' : '生成中')
const progressLabel = computed(() => done.value ? '成稿 · ' + sections.value.length + ' 章'
  : entryCount.value + '/' + records.value.length + '　' + (entries.value.at(-1)?.title || '研究提纲'))
const stages = [
  ['研究提纲与索引',['plan','index']], ['检索相关原文',['search']], ['核对角色发言',['verify']],
  ['分章撰写与复核',['draft','review','chapter']], ['报告汇总',['complete']],
]
const milestones = computed(() => {
  const recent = entries.value.at(-1)?.action
  const at = done.value ? stages.length : Math.max(0,stages.findIndex(([,kinds]) => kinds.includes(recent)))
  const searches = entries.value.filter(e => e.action === 'search')
  const details = [entries.value.find(e => e.action==='index')?.note || '拟定提纲',
    searches.length ? searches.length + ' 次检索' : '等待检索', turns.value.length + ' 条发言',
    visible.value + ' / ' + (sections.value.length || '…') + ' 章', done.value ? '已完成' : '等待汇总']
  return stages.map(([name,kinds],i) => {
    const recorded = entries.value.some(e => kinds.includes(e.action))
    return { name,detail:recorded ? details[i] : done.value ? '未记录' : '等待',
      status:!recorded ? 'todo' : i < at ? 'done' : i===at ? 'active' : 'todo' }
  })
})
function pauseReading(event) {
  if (event?.type==='keydown' && !['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) return
  if (replaying && !clock.done.value && !clock.paused.value) clock.toggle()
}
async function togglePane() {
  showProcess.value=!showProcess.value
  if (!showProcess.value) pauseReading()
  await nextTick()
  if (showProcess.value && !done.value) scrollToEntry(timeline[entryCount.value - 1])
}
function scrollToEntry(node) {
  const panel = right.value
  if (!node || !panel?.clientHeight) return
  const offset = node.getBoundingClientRect().top - panel.getBoundingClientRect().top
  panel.scrollTop += offset - 12
}
function restart() {
  if (!replaying) {
    writeState('report',null)
    router.replace({query:{replay:'1'}})
    return
  }
  readingOnly.value = false
  article.value?.reset()
  right.value.querySelectorAll('details[open]').forEach(el => { el.open=false })
  clock.restart()
  turnLimit.value = 8
  showProcess.value = true
  left.value.scrollTop = right.value.scrollTop = 0
}
async function goChapter(i) {
  pauseReading()
  showProcess.value=false
  await nextTick()
  article.value?.reveal(i)
}
function goReview(i) {
  readingOnly.value=false
  showProcess.value=true
  focusEntry(entries.value.findIndex(e => e.action==='review' && e.chapter===i))
}
function focusStep(i) {
  focusEntry(entries.value.findIndex(e => stages[i][1].includes(e.action)))
}
async function focusEntry(target) {
  if (target < 0) return
  pauseReading()
  await nextTick()
  const el = timeline[target]
  if (!el) return
  el.querySelector('details').open = true
  scrollToEntry(el)
}
watchEffect(() => layout.setStatus(done.value ? 'completed' : props.report.status==='failed' ? 'error' : 'processing',status.value))
watch([() => entries.value.length, done], async ([count, finished], before) => {
  const last = entries.value.at(-1)
  if (!last && props.report.status!=='failed') return
  const label = props.report.status==='failed' ? '报告生成失败' : last.title + ' · ' + last.note
  if (!mock) layout.addLog(label)
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
  if (!finished && last?.ids?.length) layout.setFocus(last.ids)
  if (finished) {
    layout.setFocus(citations.value)
    if (left.value) left.value.scrollTop = 0
    if (right.value) right.value.scrollTop = 0
    showProcess.value = false
    right.value?.querySelectorAll('.timeline-content[open]').forEach(el => { el.open=false })
    const firstSearch = timeline.find(node => node?.dataset.kind==='search')
    if (firstSearch) firstSearch.querySelector('details').open = true
    return
  }
  // Follow a new chapter only during hands-off playback. Scrolling, opening
  // a citation or navigating to a step pauses the clock and preserves position.
  if (replaying && !clock.paused.value && last?.chapter!=null &&
      last.chapter!==records.value[(before?.[0] || 0)-1]?.chapter) {
    article.value?.reveal(last.chapter)
  }
  const current = timeline[count - 1]
  if (current && (!clock.paused.value || !before?.[0])) {
    const previous = timeline[(before?.[0] || 0) - 1]
    if (previous && previous !== current) previous.querySelector('details').open = false
    current.querySelector('details').open = true
    if (count > 1) scrollToEntry(current)
  }
}, { immediate:true })
onMounted(() => clock.play())
</script>
<style scoped>
.report-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #F8F9FA;
  font-family: 'Inter', 'Noto Sans SC', system-ui, sans-serif;
  overflow: hidden;
}

/* Main Split Layout */
.main-split-layout {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.left-panel.report-style {
  width: 45%;
  min-width: 450px;
  background: #FFFFFF;
  border-right: 1px solid #E5E7EB;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 30px 50px 60px 50px;
}

.left-panel::-webkit-scrollbar {
  width: 6px;
}

.left-panel::-webkit-scrollbar-track {
  background: transparent;
}

.left-panel::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 3px;
  transition: background 0.3s ease;
}

.left-panel:hover::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
}

.left-panel::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.25);
}

.right-panel {
  flex: 1;
  background: #FFFFFF;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  /* Functional palette (low saturation, status-based) */
  --wf-border: #E5E7EB;
  --wf-divider: #F3F4F6;

  --wf-active-bg: #FAFAFA;
  --wf-active-border: #1F2937;
  --wf-active-dot: #1F2937;
  --wf-active-text: #1F2937;

  --wf-done-bg: #F9FAFB;
  --wf-done-border: #E5E7EB;
  --wf-done-dot: #10B981;

  --wf-muted-dot: #D1D5DB;
  --wf-todo-text: #9CA3AF;
}

.right-panel::-webkit-scrollbar {
  width: 6px;
}

.right-panel::-webkit-scrollbar-track {
  background: transparent;
}

.right-panel::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 3px;
  transition: background 0.3s ease;
}

.right-panel:hover::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
}

.right-panel::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.25);
}

.mono {
  font-family: 'JetBrains Mono', monospace;
}

/* Workflow Overview */
.workflow-overview {
  padding: 16px 20px 0 20px;
}

.workflow-metrics {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.metric {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}

.metric-right {
  margin-left: auto;
}

.metric-label {
  font-size: 11px;
  font-weight: 600;
  color: #9CA3AF;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.metric-value {
  font-size: 12px;
  color: #374151;
}

.metric-pill {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--wf-border);
  background: #F9FAFB;
  color: #6B7280;
}

.metric-pill.pill--processing {
  background: var(--wf-active-bg);
  border-color: var(--wf-active-border);
  color: var(--wf-active-text);
}

.metric-pill.pill--completed {
  background: #ECFDF5;
  border-color: #A7F3D0;
  color: #065F46;
}

.metric-pill.pill--pending {
  background: transparent;
  border-style: dashed;
  color: #6B7280;
}

.workflow-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 10px;
}

.wf-step {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--wf-divider);
  border-radius: 8px;
  background: #FFFFFF;
}

.wf-step--active {
  background: var(--wf-active-bg);
  border-color: var(--wf-active-border);
}

.wf-step--done {
  background: var(--wf-done-bg);
  border-color: var(--wf-done-border);
}

.wf-step--todo {
  background: transparent;
  border-color: var(--wf-border);
  border-style: dashed;
}

.wf-step-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 24px;
  flex-shrink: 0;
}

.wf-step-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--wf-muted-dot);
  border: 2px solid #FFFFFF;
  z-index: 1;
}

.wf-step-line {
  width: 2px;
  flex: 1;
  background: var(--wf-divider);
  margin-top: -2px;
}

.wf-step--active .wf-step-dot {
  background: var(--wf-active-dot);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
}

.wf-step--done .wf-step-dot {
  background: var(--wf-done-dot);
}

.wf-step-title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.wf-step-index {
  font-size: 11px;
  font-weight: 700;
  color: #9CA3AF;
  letter-spacing: 0.02em;
  flex-shrink: 0;
}

.wf-step-title {
  font-family: 'Times New Roman', Times, serif;
  font-size: 13px;
  font-weight: 600;
  color: #111827;
  line-height: 1.35;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wf-step-meta {
  margin-left: auto;
  font-size: 10px;
  font-weight: 700;
  color: var(--wf-active-text);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  flex-shrink: 0;
}

.wf-step--todo .wf-step-title,
.wf-step--todo .wf-step-index {
  color: var(--wf-todo-text);
}

.workflow-divider {
  height: 1px;
  background: var(--wf-divider);
  margin: 14px 0 0 0;
}

/* Workflow Timeline */
.workflow-timeline {
  padding: 14px 20px 24px;
  flex: 1;
}

.timeline-item {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 12px;
  padding: 10px 12px;
  margin-bottom: 10px;
  border: 1px solid var(--wf-divider);
  border-radius: 8px;
  background: #FFFFFF;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.timeline-item:hover {
  background: #F9FAFB;
  border-color: var(--wf-border);
}

.timeline-item.node--active {
  background: var(--wf-active-bg);
  border-color: var(--wf-active-border);
}

.timeline-item.node--active:hover {
  background: var(--wf-active-bg);
  border-color: var(--wf-active-border);
}

.timeline-item.node--done {
  background: var(--wf-done-bg);
  border-color: var(--wf-done-border);
}

.timeline-item.node--done:hover {
  background: var(--wf-done-bg);
  border-color: var(--wf-done-border);
}

.timeline-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 24px;
  flex-shrink: 0;
}

.connector-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--wf-muted-dot);
  border: 2px solid #FFFFFF;
  z-index: 1;
}

.connector-line {
  width: 2px;
  flex: 1;
  background: var(--wf-divider);
  margin-top: -2px;
}

/* Connector dot: status only */
.dot-active {
  background: var(--wf-active-dot);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
}

.dot-done {
  background: var(--wf-done-dot);
}

.dot-muted {
  background: var(--wf-muted-dot);
}

.timeline-content {
  min-width: 0;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  margin: 0;
  transition: none;
}

.timeline-content:hover {
  box-shadow: none;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.action-label {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.action-time {
  font-size: 11px;
  color: #9CA3AF;
  font-family: 'JetBrains Mono', monospace;
}

.timeline-body {
  font-size: 13px;
  color: #4B5563;
}

.next-step-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: calc(100% - 40px);
  margin: 4px 20px 0 20px;
  padding: 14px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #FFFFFF;
  background: #1F2937;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.next-step-btn:hover {
  background: #374151;
}

.next-step-btn svg {
  transition: transform 0.2s ease;
}

.next-step-btn:hover svg {
  transform: translateX(4px);
}

.console-logs {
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

.log-title {
  text-transform: uppercase;
  letter-spacing: 0.1em;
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
  line-height: 1.5;
}

.log-msg {
  color: #BBB;
  word-break: break-all;
}

.log-msg.error { color: #EF5350; }
.log-msg.warning { color: #FFA726; }
.log-msg.success { color: #66BB6A; }

.report-panel { container-type:inline-size; }
.source-preview { display:block; text-align:left; width:100%; margin:0 0 18px; font-size:14px; line-height:1.8; padding:14px 16px; border:1px solid #e4e8ed; border-radius:6px; background:#f9fafb; }
button.source-preview { cursor:pointer; }
button.source-preview:hover { border-color:#9eafbc; }
.source-preview > span:first-child { display:block; font-size:12px; line-height:1.6; color:#606f80; margin-bottom:6px; }
.source-preview em { font-style:normal; color:#245779; float:right; }
.source-preview b { display:block; margin-bottom:4px; font-weight:600; color:#172330; }
.preview-quote { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; color:#485566; }
.back-steps, .locate-chapter,.download-report { cursor:pointer; color:#245779; }
.download-report { white-space:nowrap; margin-left:auto; }
.download-report:hover { text-decoration:underline; }
.download-report:disabled { cursor:wait; }
.locate-chapter { margin-bottom:8px; }
.back-steps:hover { text-decoration:underline; }
.timeline-item { scroll-margin-block:12px; }
.timeline-item.current { background:#fffbf7; border-color:#ffc8a7; }
.search-terms { display:flex; flex-wrap:wrap; gap:5px; margin:9px 0; }
.search-terms span { background:#f0f1f2; color:#374451; font-size:11px; padding:2px 7px; border-radius:4px; }
.entry-time { display:block; font-size:11px; color:#757b80; margin-top:7px; }
.entry-outline { list-style:decimal; padding-left:21px; margin:7px 0; font-size:12px; }
.timeline-body :deep(.references > button) { margin:5px 4px 2px 0; text-align:left; line-height:1.6; }
.timeline-body :deep(.references > button:hover) { border-color:#919aa1; }
.timeline-body :deep(.references > span) { display:block; }
.timeline-body :deep(.references) { overflow-wrap:anywhere; }
.workflow-overview,.workflow-timeline { flex-shrink:0; }
.empty-record { color:#666; font-size:13px; }
.main-split-layout,.left-panel,.right-panel { min-height:0; min-width:0; }
.left-panel.report-style { min-width:0; width:min(60%,calc(100% - 345px)); padding:0 clamp(24px,3.6vw,50px) 60px; overscroll-behavior:contain; }
.report-nav { padding:10px 20px; display:flex; align-items:center; gap:12px; flex-wrap:wrap; color:#444; font-size:12px; background:white; border-bottom:1px solid #eee; }
.report-nav > :first-child { margin-right:auto; }
.report-nav a,.replay-link,.retry-warning button { text-decoration:underline; text-underline-offset:3px; cursor:pointer; }
.retry-warning { background:#fff4e5; padding:12px; font-size:13px; margin-bottom:16px; }
.wf-step { cursor:pointer; text-align:left; align-items:center; }
.wf-step[disabled]{cursor:default;}
.wf-step-connector { align-self:stretch; justify-content:center; }
.wf-step-line { display:none; }
.workflow-timeline h2 { font-size:13px; margin-bottom:10px; font-weight:650; }
.timeline-header { margin:0; gap:8px; }
.timeline-content summary { cursor:pointer; }
.timeline-body { margin-top:10px; line-height:1.8; }
.action-time { white-space:nowrap; }
.turn { border-top:1px solid #eee; padding:8px 0; font-size:12px; }
.turn .generated-content { font-size:13px; margin-top:8px; }
.console-logs { padding:7px 14px; font-size:12px; }
.console-logs summary { cursor:pointer; }
.log-content { height:54px; margin-top:6px; }
.generating { padding:28px 0; line-height:1.8; }
.generating h1 { font-size:24px; margin:12px 0; font-weight:700; }
.generating p { margin:12px 0; font-size:14px; color:#666; }
.narrow-tab { display:none; }
.focus-toggle { cursor:pointer; padding:0 4px; font-weight:600; color:#243648; }
.workflow-timeline h2 span { float:right; color:#64707d; font-size:11px; font-weight:400; }
.entry-voices { color:#556378; font-size:12px; margin:12px 0 5px; }
.right-panel { overscroll-behavior:contain; overflow-anchor:none; }
.timeline-item { grid-template-columns:16px minmax(0,1fr); gap:10px; }
.timeline-connector { width:16px; }
.timeline-item.current .connector-dot { background:#ee6436; }
.timeline-item.current .action-label { color:#a03713; }
.timeline-content[open] .action-time { color:#5b6570; }
.timeline-body :deep(.references > button) { display:block; max-width:100%; }
.timeline-body :deep(.references > span) { font-weight:600; font-size:12px; }
@container(min-width:851px) {
  .reading-only .right-panel { display:none; }
  .reading-only .left-panel.report-style { width:100%; border-right:none; }
  .narrow-tab.advance.focused { display:inline-block; }
}
@container(max-width:850px) {
  .narrow-tab { display:inline-block; cursor:pointer; }
  .focus-toggle,.back-steps.only-wide { display:none; }
  .main-split-layout:not(.show-process) .right-panel, .main-split-layout.show-process .left-panel { display:none; }
  .left-panel.report-style { width:100%; padding:0 20px 44px; }
  .report-nav { gap:8px; padding:8px 12px; }
  .report-nav a.advance { background:black; color:white; border-radius:4px; padding:6px 10px; text-decoration:none; }
  .workflow-overview,.workflow-timeline { padding:12px; }
}
@container(max-width:480px){ .log-content{height:36px}.left-panel.report-style{padding:0 14px 40px}.metric-right{margin:0}.wf-step{padding:9px 6px;gap:4px}.timeline-item{gap:4px;padding:10px 6px} }
</style>
