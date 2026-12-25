<template>
  <div class="home-container">
    <nav class="navbar">
      <Logo to="/" />
      <span class="mode-badge">{{ isLive ? '真实运行' : 'Mock 演示' }}</span>
    </nav>

    <main class="main-content">
      <section class="dashboard-section">
        <div class="left-panel">
          <div class="panel-header"><span class="status-dot">■</span> 系统状态</div>
          <template v-if="!isLive || backendState === 'ready'">
            <h1 class="section-title">系统已就绪</h1>
          </template>
          <template v-else-if="backendState === 'checking'">
            <h1 class="section-title">正在连接服务</h1>
            <p class="section-desc">检查情报服务是否可用。</p>
          </template>
          <template v-else>
            <h1 class="section-title">服务未连接</h1>
            <p class="section-desc">暂时无法连接情报服务。<button class="inline-link" @click="load">重新连接</button></p>
          </template>

          <div class="steps-container">
            <div class="steps-header"><span class="diamond-icon">◇</span> 工作流步骤</div>
            <div class="workflow-list">
              <div v-for="step in workflow" :key="step.no" class="workflow-item">
                <span class="step-num">{{ step.no }}</span>
                <div class="step-info"><div class="step-title">{{ step.title }}</div><div class="step-desc">{{ step.desc }}</div></div>
              </div>
            </div>
          </div>
        </div>

        <div class="right-panel">
          <div v-if="!isLive && demo" class="console-box">
            <div class="console-section">
              <div class="console-header"><span class="console-label">01 / 企业情报全量库</span><span class="console-meta">离线快照</span></div>
              <div class="scope-grid">
                <div v-for="[value,label] in scope" :key="label"><strong>{{ value.toLocaleString() }}</strong><span>{{ label }}</span></div>
              </div>
              <details class="companies"><summary>{{ demo.company_count }} 家企业 · 查看资料分布</summary>
                <div><span v-for="item in demo.companies" :key="item.slug">{{ item.name }} {{ item.article_count }}</span></div>
              </details>
            </div>
            <div class="console-divider"><span>研究主线</span></div>
            <div class="console-section">
              <div class="console-header"><span class="console-label">&gt;_ 02 / 推演问题</span></div>
              <div class="question-card">{{ demo.question }}</div>
            </div>
            <div class="console-section btn-section">
              <button class="start-engine-btn" @click="startDemo"><span>{{ hasProgress ? '重新演示完整流程' : '开始完整演示' }}</span><span class="btn-arrow">→</span></button>
              <div class="shortcuts">
              <RouterLink v-if="hasProgress" class="secondary-link" :to="resumeRoute">继续演示</RouterLink>
              <RouterLink class="secondary-link" to="/console/process/demo_company_ai?view=graph">浏览完整图谱</RouterLink>
              <RouterLink class="secondary-link" :to="{ name: 'Report', params: { reportId: 'demo_company_ai_report' } }">直接查看最新报告</RouterLink></div>
            </div>
          </div>

          <div v-else-if="!isLive" class="console-box console-section">{{ error || '正在读取离线资料…' }}</div>
          <div v-else class="console-box live-box">
            <div class="console-section">
              <div class="console-header"><span class="console-label">01 / 企业情报库</span><span class="console-meta">{{ projects.length }} 个项目</span></div>
              <p v-if="loading" class="picker-hint">正在读取情报库…</p>
              <p v-if="error" class="picker-hint error">{{ error }} <button class="inline-link" @click="load">重试</button></p>
              <template v-if="!loading && !loadFailed">
                <p v-if="!generationReady" class="picker-hint">配置生成服务并重启后端后即可发起新推演。</p>
                <div v-for="project in projects" :key="project.project_id" class="project-row">
                  <div>
                    <h2>{{ project.is_archive ? '企业情报全量库' : project.name || '企业情报资料库' }}</h2>
                    <p>{{ project.company_count ? project.company_count + ' 家企业 · ' : '' }}{{ project.document_count?.toLocaleString() }} 条资料
                      <template v-if="project.graph_id"> · {{ project.event_count?.toLocaleString() }} 个事件</template>
                    </p>
                  </div>
                  <div class="project-actions">
                    <button v-if="project.graph_id" class="start-engine-btn compact" :disabled="!!starting || !generationReady" @click="start(project)">{{ starting === project.project_id ? '正在创建…' : '开始新推演' }}</button>
                    <RouterLink :to="{ name: 'Process', params: { projectId: project.project_id } }">
                      {{ project.graph_id ? '入库过程与图谱' : project.status === 'failed' ? '查看失败原因与重试' : '查看入库进度' }}
                    </RouterLink>
                    <RouterLink v-if="project.simulation_id" :to="{ name: 'Simulation', params: { simulationId: project.simulation_id } }">最近推演</RouterLink>
                    <RouterLink v-if="project.report_id" :to="{ name: 'Report', params: { reportId: project.report_id } }">查看最新报告</RouterLink>
                  </div>
                </div>
                <LiveCorpusPicker :initial="!projects.length" :ready="reviewReady" />
              </template>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { readState, resetReplay } from '../../utils/replay'
import Logo from '../../components/common/Logo.vue'
import { apiMode, createSimulation, getHealth, listProjects } from '@/api'

const router = useRouter()
const isLive = apiMode === 'live'
const LiveCorpusPicker = import.meta.env.VITE_API_MODE === 'live'
  ? defineAsyncComponent(() => import('../../components/console/LiveCorpusPicker.vue')) : null
const reviewReady = ref(false)
const backendState = ref(isLive ? 'checking' : 'ready')
const projects = ref([])
const loading = ref(isLive)
const loadFailed = ref(false)
const generationReady = ref(false)
const error = ref('')
const starting = ref(null)
const requestIds = new Map()
const demo = ref(null)
const previous = isLive ? {} : readState('simulation')
const hasProgress = !isLive && (readState('process').offset > 0 || previous.created || readState('report').offset > 0)
const resumeRoute = previous.report || !isLive && readState('report').offset > 0
  ? { name: 'Report', params: { reportId: 'demo_company_ai_report' }, query: { replay: '1' } }
  : previous.created
    ? { name: previous.offset != null || previous.started ? 'SimulationRun' : 'Simulation',
        params: { simulationId: 'demo_company_ai_run' } }
    : { name: 'Process', params: { projectId: 'demo_company_ai' } }
const scope = computed(() => {
  const info = demo.value
  return [[info.totals.news,'企业新闻'], [info.totals.supplements,'专题资料'],
    [info.archive_review.assessment.expected.valid,'历史有效提及'], [info.totals.nodes,'图谱节点']]
})
const workflow = [
  { no: '01', title: '情报入库', desc: '语料登记、事件抽取、事件合并、信息抽取、入库判定与情报网络图' },
  { no: '02', title: '环境搭建', desc: '读取图谱，生成角色与研究问题，配置双平台和初始报道' },
  { no: '03', title: '开始模拟', desc: '资讯广场与话题社区并行推演，逐轮保留角色发言和引用' },
  { no: '04', title: '报告生成', desc: '报告智能体梳理原文与角色观点，分章呈现成效和证据缺口' },
  { no: '05', title: '深度互动', desc: '向报告智能体或任意角色追问，并回到图谱原文核对依据' },
]

async function load() {
  backendState.value = 'checking'
  generationReady.value = false
  loading.value = true; loadFailed.value = false; error.value = ''
  const [health, list] = await Promise.all([getHealth(), listProjects()])
  loading.value = false
  if (!health.success || !list.success) { projects.value = []; loadFailed.value = true; error.value = health.error || list.error || '无法读取情报库'; backendState.value = 'error'; return }
  backendState.value = 'ready'; generationReady.value = health.data.gen_configured && !health.data.cache_only
  reviewReady.value = health.data.review_ready && !health.data.cache_only
  projects.value = list.data
}
async function start(project) {
  starting.value = project.project_id; error.value = ''
  if (!requestIds.has(project.project_id)) requestIds.set(project.project_id, globalThis.crypto.randomUUID())
  try {
    const result = await createSimulation({ project_id: project.project_id, request_id: requestIds.get(project.project_id) })
    if (!result.success) { error.value = result.error || '创建推演失败'; return }
    requestIds.delete(project.project_id)
    await router.push({ name: 'Simulation', params: { simulationId: result.data.simulation_id } })
  } finally { starting.value = null }
}
function startDemo() { resetReplay(); router.push({ name: 'Process', params: { projectId: 'demo_company_ai' } }) }
onMounted(async () => {
  if (isLive) return load()
  const result = await listProjects()
  if (result.success) demo.value = result.data[0]
  else error.value = result.error
})
</script>

<style scoped>
.home-container { --black: #000; --white: #fff; --orange: #ff5722; --gray-text: #666; --border: #e5e5e5; --font-mono: 'JetBrains Mono', monospace; --font-sans: 'Space Grotesk', 'Noto Sans SC', system-ui, sans-serif; }
.home-container { min-height: 100vh; background: var(--white); color: var(--black); font-family: var(--font-sans); }
.navbar { height: 60px; background: var(--black); color: var(--white); display:flex; justify-content:space-between; align-items:center; padding:0 40px; }
.mode-badge { font: 600 .8rem var(--font-mono); color:#aaa; }
.main-content { max-width:1400px; margin:0 auto; padding:40px; min-height:calc(100vh - 60px); display:flex; align-items:center; justify-content:center; }
.dashboard-section { display:flex; gap:60px; align-items:center; width:100%; }
.left-panel { flex:.8; } .right-panel { flex:1.2; min-width:0; }
.panel-header { font: .8rem var(--font-mono); color:#999; display:flex; gap:8px; align-items:center; margin-bottom:20px; } .status-dot { color:var(--orange); }
.section-title { font-size:2rem; font-weight:520; margin:0 0 15px; line-height:1.25; } .section-desc { color:var(--gray-text); line-height:1.6; margin-bottom:25px; }
.steps-container { border:1px solid var(--border); padding:30px 30px 30px 0; } .steps-header { font:.8rem var(--font-mono); color:#999; margin:0 0 25px 30px; } .workflow-list { display:flex; flex-direction:column; gap:20px; }
.workflow-item { display:flex; align-items:flex-start; gap:20px; } .step-num { font:700 1rem var(--font-mono); color:#000; opacity:.3; margin-left:30px; } .step-info { flex:1; } .step-title { font-weight:520; margin-bottom:4px; } .step-desc { color:var(--gray-text); font-size:.85rem; line-height:1.6; }
.console-box { border:1px solid #ccc; padding:8px; width:100%; box-sizing:border-box; } .console-section { padding:20px; } .btn-section { padding-top:0; } .console-header { display:flex; justify-content:space-between; gap:12px; margin-bottom:15px; font:.75rem var(--font-mono); color:#666; } .console-meta { color:#999; }
.scope-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; } .scope-grid div { border:1px solid #eee; background:#fafafa; padding:12px 8px; } .scope-grid strong { display:block; font:700 1.2rem var(--font-mono); } .scope-grid span { display:block; margin-top:6px; color:#777; font-size:.72rem; line-height:1.35; }
.console-divider { border-top:1px solid #eee; padding:12px 20px 0; color:#999; font:.7rem var(--font-mono); } .question-card { border:1px solid #ddd; padding:14px; line-height:1.7; color:#333; background:#fafafa; }
.start-engine-btn { border:none; background:#000; color:#fff; padding:12px 18px; display:inline-flex; align-items:center; justify-content:space-between; gap:24px; cursor:pointer; font-weight:600; } .start-engine-btn:hover:not(:disabled) { background:#333; } .start-engine-btn:disabled { opacity:.45; cursor:not-allowed; } .start-engine-btn.compact { padding:9px 12px; font-size:.8rem; } .btn-arrow { font-size:1.2rem; } .secondary-link { margin-left:16px; color:#555; text-decoration:underline; font-size:.82rem; }
.live-box { background:#fff; } .project-row { display:flex; justify-content:space-between; align-items:center; gap:16px; padding:16px 0; border-top:1px solid #eee; } .project-row h2 { font-size:1rem; overflow-wrap:anywhere; margin:0 0 6px; } .project-row p { margin:0; color:#777; font-size:.8rem; } .project-actions { display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:flex-end; } .project-actions a { color:#555; text-decoration:underline; font-size:.8rem; }
.picker-hint { color:#777; font-size:.85rem; line-height:1.5; } .picker-hint.error { color:#a42d26; } .inline-link { border:0; padding:0; background:none; color:#000; text-decoration:underline; cursor:pointer; }
.start-engine-btn:not(.compact) { width:100%; padding:20px; font:700 1.1rem var(--font-mono); letter-spacing:1px; }
.start-engine-btn:hover:not(:disabled) { background:var(--orange); }
.shortcuts { display:flex; flex-wrap:wrap; gap:10px 20px; margin-top:16px; justify-content:flex-end; }
.secondary-link { margin:0; }
.companies { margin-top:12px; color:#555; font-size:13px; }
.companies summary { cursor:pointer; }
.companies > div { display:grid; grid-template-columns:repeat(auto-fit,minmax(105px,1fr)); gap:8px; padding:12px 0; }
@media (max-width: 900px) { .dashboard-section { flex-direction:column; gap:32px; align-items:stretch; } .left-panel,.right-panel { flex:none; } .main-content { padding:24px 16px; } .scope-grid { grid-template-columns:repeat(2,1fr); } .navbar { padding:0 16px; } }
@media (max-width: 620px) { .project-row { align-items:flex-start; flex-direction:column; } .project-actions { justify-content:flex-start; } }
</style>
