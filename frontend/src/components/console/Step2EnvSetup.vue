<template>
  <div class="env-setup-panel">
    <ReplayBar v-if="!live && plan" :clock="clock" :label="names[phase] || '环境已就绪'" @restart="replay" />
    <div class="scroll-container" ref="scroll">
      <p v-if="error" role="alert" class="error">{{ error }} <button class="action-btn secondary" @click="retry">重试</button></p>
      <div v-for="(name, i) in names" :key="name" class="step-card"
        :class="{ active:phase===i, completed:phase>i }">
        <div class="card-header">
          <div class="step-info"><span class="step-num">0{{ i+1 }}</span><span class="step-title">{{ name }}</span></div>
          <span class="badge" :class="phase>i ? 'success' : phase===i ? 'processing' : 'pending'">
            {{ phase>i ? '已完成' : phase===i ? (error ? '失败' : live ? '准备中' : '回放中') : '等待' }}
          </span>
        </div>
        <template v-if="i===0">
          <p class="description" v-if="!simulation">正在读取推演和图谱…</p>
          <template v-else>
            <h3>{{ plan?.study_question || simulation.preparation?.payload?.study_question || '企业情报推演' }}</h3>
            <p v-if="plan" class="brief">{{ plan.brief }}</p>
            <div class="info-card">
              <div class="info-row"><span class="info-label">情报来源</span>
                <RouterLink class="info-value" :to="{ name:'Process', params:{projectId:simulation.project_id} }">查看入库过程与图谱 ↗</RouterLink>
              </div>
              <div v-if="layout.graphData.value" class="info-row"><span class="info-label">本轮图谱</span>
                <span class="info-value">{{ fmt(layout.graphData.value.node_count) }} 个节点 · {{ fmt(layout.graphData.value.event_count) }} 个事件</span>
              </div>
              <div class="info-row"><span class="info-label">环境状态</span><span class="info-value">已读取全库图谱与引用索引</span></div>
            </div>
          </template>
        </template>
        <template v-if="i===1">
          <p class="description">按报道涉及的业务场景生成个人角色。机构沿用原始发布身份，点击可查阅收录的报道。</p>
          <p v-if="phase===1 && !plan && !error" role="status">{{ profiles.length ? '已生成 ' + profiles.length + ' / ' + simulation.preparation.payload.expected_profiles + ' 名角色' : '正在检索原文，拟定研究方案…' }}</p>
          <div v-if="population.length" class="population-summary">
            <div v-for="item in populationStats" :key="item.label" class="population-stat"><strong>{{ fmt(item.value) }}</strong><span>{{ item.label }}</span></div>
          </div>
          <div v-if="population.length" class="profiles-preview">
            <div class="preview-header">
              <span class="preview-title">参与者池 · {{ fmt(population.length) }} 个</span>
              <span class="preview-meta">{{ profiles.length }} 名模拟发言人 · {{ institutionCount }} 个发布机构</span>
            </div>
            <div class="profile-toolbar">
              <div class="profile-filters">
                <button v-for="filter in profileFilters" :key="filter.key" type="button" :class="{ active: profileFilter===filter.key }" @click="profileFilter=filter.key">{{ filter.label }} {{ filter.count }}</button>
              </div>
              <input v-model.trim="profileQuery" type="search" aria-label="搜索参与者" placeholder="姓名、职业、MBTI 或机构" />
            </div>
            <div class="profiles-list" ref="roleList">
              <details v-for="profile in visibleProfiles" :key="profile.id" class="profile-card" @toggle="readRole">
                <summary>
                  <div class="profile-heading"><b>{{ profile.name }}</b><span v-if="profile.scheduled_time" class="profile-username">{{ profile.scheduled_time }} · {{ profile.platform === 'twitter' ? '资讯广场' : '话题社区' }}</span></div>
                  <div class="profile-tags">
                    <span v-if="profile.entity_type==='organization'" class="org-tag">机构原文</span>
                    <template v-else><span>{{ profile.profession || '模拟发言人' }}</span><span v-if="profile.mbti" class="mbti-tag">{{ profile.mbti }}</span></template>
                  </div>
                  <p class="profile-bio">{{ profile.focus || profile.bio }}</p>
                </summary>
                <div v-if="profile.entity_type==='organization'" class="profile-detail publisher-links">
                  <details v-for="post in posts.filter(p => p.source===profile.name)" :key="post.evidence_id">
                    <summary>{{ post.title }}</summary>
                    <p>{{ post.content }}</p>
                    <a v-if="isWeb(post.url)" :href="post.url" target="_blank" rel="noopener noreferrer">打开原始报道 ↗</a>
                  </details>
                </div>
                <div v-else class="profile-detail">
                  <p v-if="profile.bio">{{ profile.bio }}</p>
                  <div class="profile-detail-grid">
                    <span v-if="profile.age">年龄 {{ profile.age }} 岁</span><span v-if="profile.activity_window">活跃 {{ profile.activity_window }}</span>
                    <span v-if="profile.stance">立场 {{ profile.stance }}</span><span>个人角色 · 模拟</span>
                  </div>
                  <div v-if="profile.interested_topics?.length" class="profile-topics"><span v-for="topic in profile.interested_topics.slice(0,4)" :key="topic">{{ topic }}</span></div>
                  <p v-if="profile.question" class="role-question">本轮追问方向：{{ profile.question }}</p>
                </div>
              </details>
            </div>
            <p class="profile-count-note">{{ visibleProfiles.length ? `已显示 ${fmt(visibleProfiles.length)} / ${fmt(filteredProfiles.length)} 个参与者` : '没有匹配的参与者' }}</p>
          </div>
        </template>
        <template v-if="i===2">
          <p class="description">资讯广场跟踪业务进展，话题社区展开讨论。两边按模拟时刻交替更新。</p>
          <template v-if="phase>=2 && simulation">
            <div class="stats-grid">
              <div v-for="[number,label] in stats" :key="label" class="stat-card"><span class="stat-value">{{ number }}</span><span class="stat-label">{{ label }}</span></div>
            </div>
            <div class="info-card">
              <div class="info-row"><span class="info-label">参与者池</span><span class="info-value">{{ fmt(population.length) }} 个 · {{ institutionCount }} 个机构来源</span></div>
              <div class="info-row"><span class="info-label">每轮发言</span><span class="info-value">{{ scheduled ? '约 ' + Math.round(profiles.length / rounds) + ' 名角色，按活跃时段依次参与' : profiles.length + ' 名角色' }}</span></div>
              <div class="info-row"><span class="info-label">模拟时间</span><span class="info-value">{{ scheduled ? '08:00–24:00 · 共 16 小时' : '每轮 ' + minutes + ' 分钟 · 共 ' + minutes * rounds + ' 分钟' }}</span></div>
              <div v-if="config?.time_config?.agents_per_hour_max" class="info-row"><span class="info-label">发言节奏</span><span class="info-value">{{ hourly }} 人 / 小时</span></div>
              <label v-if="live && simulation.status === 'ready'" class="info-row live-rounds">
                <span>推演轮数</span><select v-model.number="rounds"><option v-for="n in 12" :key="n" :value="n">{{ n }} 轮</option></select>
              </label>
            </div>
            <div v-if="channels.length" class="platform-config-grid">
              <div v-for="channel in channels" :key="channel.key" class="platform-config-card" :class="channel.key">
                <div class="platform-config-title"><b>{{ channel.label }}</b><span>{{ channel.message_count }} 条消息</span></div>
                <div class="config-meters">
                  <span>{{ channel.active_population }} 名发言人</span>
                  <span>{{ channel.article_count }} 篇报道</span>
                  <span>{{ channel.source_count }} 个机构</span>
                </div>
              </div>
            </div>
          </template>
        </template>
        <template v-if="i===3">
          <p class="description">按发布日期查看本轮原文。推演时，每篇报道会在首次讨论前出现一次。</p>
          <div v-if="phase>=3 && posts.length" class="initial-posts-section">
            <div class="preview-header"><span class="preview-title">初始报道 · {{ fmt(posts.length) }} 条原文</span><span class="preview-meta">{{ uniquePostSources }} 个发布来源</span></div>
            <div class="posts-timeline">
              <details v-for="post in visiblePosts" :key="post.evidence_id" class="timeline-item" @toggle="readRole">
                <summary><span class="post-role">{{ post.poster_name || post.source }} · {{ post.published_at?.slice(0,10) }}</span><span class="org-tag">机构原文</span>
                  <span class="source-title">{{ post.title || post.content.slice(0,55) }}</span></summary>
                <div class="timeline-content"><p class="post-text">{{ post.content }}</p>
                  <button class="inline" @click="locate(post.evidence_id)">在图谱中定位</button>
                  <a v-if="isWeb(post.url)" class="inline" :href="post.url" target="_blank" rel="noopener noreferrer">打开原始报道 ↗</a></div>
              </details>
            </div>
          </div>
          <p v-if="phase===3 && !posts.length && !error">正在载入引用原文…</p>
        </template>
        <template v-if="i===4">
          <p class="description">{{ ready ? '角色、双平台与引用原文已准备好。' : '等待前面的步骤完成。' }}</p>
          <div class="action-btn-group">
            <button class="action-btn primary" :disabled="!ready" @click="startRun">{{ action }} →</button>
            <RouterLink v-if="ready && simulation.report?.status==='completed'" class="action-btn secondary"
              :to="{name:'Report',params:{reportId:simulation.report_id}}">查看本轮报告</RouterLink>
          </div>
        </template>
      </div>
    </div>
    <details class="system-logs" open>
      <summary>{{ live ? '处理日志' : '回放日志' }}</summary>
      <div class="log-content" ref="log">
        <div class="log-line" v-for="(line,i) in layout.systemLogs.value" :key="i">
          <span class="log-time">{{ line.time }}</span><span class="log-msg">{{ line.msg }}</span>
        </div>
      </div>
    </details>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch, watchEffect, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { apiMode, getSimulation, prepareSimulation, getSimulationConfig } from '@/api'
import { usePolling } from '../../utils/usePolling'
import { useReplay } from '../../utils/replay'
import ReplayBar from './ReplayBar.vue'

const props = defineProps({ simulationId: String })
const layout = inject('consoleLayout')
const router = useRouter()
const live = apiMode === 'live'
const names = ['模拟实例初始化','生成角色人设','双平台模拟配置','引入机构报道','准备完成']
const error = ref(''), simulation = ref(null), config = ref(null), rounds = ref(3)
const scroll = ref(null), log = ref(null)
const plan = computed(() => simulation.value?.preparation?.status === 'completed' ? simulation.value.preparation.payload : null)
const profiles = computed(() => simulation.value?.preparation?.payload?.profiles || simulation.value?.profiles || [])
const scheduled = computed(() => plan.value?.schedule==='one-turn-per-person')
const roleList = ref(null)
const isWeb = url => /^https?:\/\//i.test(url || '')
function locate(id) {
  layout.setFocus([id])
  layout.viewMode.value = matchMedia('(max-width: 720px)').matches ? 'graph' : 'split'
  layout.locateEvidence?.(id)
}
const channels = computed(() => [['twitter_config','资讯广场'],['reddit_config','话题社区']]
  .filter(([key]) => config.value?.[key]).map(([key,label]) => ({key,label,...config.value[key]})))
const hourly = computed(() => {
  const { agents_per_hour_min:min, agents_per_hour_max:max } = config.value.time_config
  return min === max ? max : min + '–' + max
})
const population = computed(() => [...profiles.value, ...(plan.value?.publishers || [])])
const institutionCount = computed(() => population.value.filter(item => item.entity_type === 'organization').length)
const peopleCount = computed(() => population.value.filter(item => item.entity_type !== 'organization').length)
const posts = computed(() => config.value?.event_config?.initial_posts || [])
const uniquePostSources = computed(() => new Set(posts.value.map(post => post.poster_name || post.source).filter(Boolean)).size)
const profileQuery = ref('')
const profileFilter = ref('all')
const profileFilters = computed(() => [
  { key:'all', label:'全部', count:population.value.length },
  { key:'person', label:'个人', count:peopleCount.value },
  { key:'organization', label:'机构', count:institutionCount.value },
])
const filteredProfiles = computed(() => {
  const query = profileQuery.value.toLocaleLowerCase()
  return population.value.filter(item => {
    if (profileFilter.value === 'person' && item.entity_type === 'organization') return false
    if (profileFilter.value === 'organization' && item.entity_type !== 'organization') return false
    return !query || [item.name,item.username,item.profession,item.focus,item.bio,item.mbti,item.stance,item.activity_window,...(item.interested_topics || [])].filter(Boolean)
      .some(value => String(value).toLocaleLowerCase().includes(query))
  })
})
const minutes = computed(() => config.value?.time_config?.minutes_per_round || 30)
const stats = computed(() => [[population.value.length,'参与者池'],[rounds.value,'推演轮数'],[scheduled.value ? profiles.value.length : profiles.value.length * rounds.value,'计划发言']])
const populationStats = computed(() => [
  { value:population.value.length, label:'参与者池' },
  { value:peopleCount.value, label:'个人角色' },
  { value:institutionCount.value, label:'机构来源' },
  { value:new Set(profiles.value.map(p => p.mbti).filter(Boolean)).size, label:'性格类型' },
])
const clock = useReplay('prepare', 16000, !live)
const phase = computed(() => {
  if (!simulation.value) return 0
  if (!plan.value && simulation.value.preparation) return 1
  if (!config.value) return live ? 3 : 0
  if (live || clock.done.value) return 5
  const elapsed = clock.elapsed.value
  return elapsed < 2300 ? 0 : elapsed < 7500 ? 1 : elapsed < 10500 ? 2 : elapsed < 15400 ? 3 : 4
})
const ready = computed(() => !error.value && phase.value===5)
const visibleProfiles = computed(() => {
  if (phase.value < 1) return []
  const list = filteredProfiles.value
  return live || phase.value > 1 || profileQuery.value || profileFilter.value !== 'all' ? list :
    list.slice(0, Math.max(1, Math.ceil((clock.elapsed.value - 2300) / 5200 * list.length)))
})
watch([profileQuery, profileFilter], () => {
  if (roleList.value) roleList.value.scrollTop = 0
  if (!live && !clock.done.value && !clock.paused.value) clock.toggle()
})
const visiblePosts = computed(() => phase.value > 3 ? posts.value :
  posts.value.slice(0, Math.max(1, Math.ceil((clock.elapsed.value - 10500) / 4900 * posts.value.length))))
const fmt = n => n?.toLocaleString('zh-CN')
const action = computed(() => ({ completed:'查看推演结果', running:'查看推演进度', stopping:'查看推演进度',
  stopped:'继续推演', failed:'继续推演' })[simulation.value?.status] || '开始角色推演')
const { start, stop } = usePolling(load, 1400)
let mounted = true
async function load() {
  error.value = ''
  const res = await getSimulation(props.simulationId)
  if (!mounted) return
  if (!res.success) { error.value = res.error || '读取推演失败'; stop(); return }
  if (!simulation.value) layout.loadGraph(res.data.graph_id)
  simulation.value = res.data
  rounds.value = res.data.rounds
  const prep = res.data.preparation
  if (['running','pending'].includes(prep?.status)) { start(); return }
  stop()
  if (prep?.status === 'failed') { error.value = prep.error || '生成方案失败'; return }
  layout.setFocus(plan.value?.citations)
  const response = await getSimulationConfig(props.simulationId)
  if (!mounted) return
  if (!response.success) { error.value = response.error || '无法读取初始报道'; return }
  config.value = response.data.config
  if (!posts.value.length || !profiles.value.length) { error.value = '推演缺少角色或原文资料。'; return }
  clock.play()
}
async function retry() {
  if (simulation.value?.preparation?.status === 'failed') {
    const response = await prepareSimulation({ simulation_id: props.simulationId })
    if (!response.success) { error.value = response.error; return }
  }
  await load()
}
function readRole(event) {
  if (event.target.open && !live && !clock.done.value && !clock.paused.value) clock.toggle()
}
function replay() { clock.restart(); scroll.value.scrollTop = 0; layout.setFocus(plan.value?.citations) }
function startRun() {
  const action = ['running','stopping','completed'].includes(simulation.value.status) ? 'view' : 'start'
  const query = { action }
  if (live && simulation.value.status === 'ready') query.maxRounds = rounds.value
  router.push({ name:'SimulationRun', params:{ simulationId:props.simulationId }, query })
}
watchEffect(() => {
  layout.setStatus(error.value ? 'error' : ready.value ? 'completed' : 'processing',
    error.value ? '准备失败' : ready.value ? '就绪' : clock.paused.value ? '已暂停' : '准备中')
})
watch(phase, async i => {
  layout.addLog((live ? '' : '回放 · ') + (names[i] || '环境已就绪，可以开始推演'))
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
  const cards = scroll.value?.querySelectorAll('.step-card')
  if (cards && !live) {
    const card = cards[Math.min(i,4)]
    const container = scroll.value
    if (card && container) container.scrollTo({ top:card.offsetTop - cards[0].offsetTop, behavior:'smooth' })
  }
})
onMounted(() => {
  layout.setStepInfo(2,'环境搭建')
  layout.setCurrentPhase(2)
  layout.viewMode.value = matchMedia('(max-width: 720px)').matches ? 'workbench' : 'split'
  layout.addLog(live ? '读取推演方案与引用原文' : '回放 · 模拟实例初始化')
  load()
})
onUnmounted(() => { mounted = false })
</script>
<style scoped>
.live-rounds {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.live-rounds select {
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 6px 10px;
  background: #fff;
}

.env-setup-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #FAFAFA;
  font-family: 'Space Grotesk', 'Noto Sans SC', system-ui, sans-serif;
}

.scroll-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Step Card */
.step-card {
  background: #FFF;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  border: 1px solid #EAEAEA;
  transition: all 0.3s ease;
  position: relative;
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
.badge.pending { background: #F5F5F5; color: #999; }
.badge.accent { background: #E3F2FD; color: #1565C0; }

.card-content {
  /* No extra padding - uses step-card's padding */
}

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

/* Action Section */
.action-section {
  margin-top: 16px;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn.primary {
  background: #000;
  color: #FFF;
}

.action-btn.primary:hover:not(:disabled) {
  opacity: 0.8;
}

.action-btn.secondary {
  background: #F5F5F5;
  color: #333;
}

.action-btn.secondary:hover:not(:disabled) {
  background: #E5E5E5;
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-group {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.action-group.dual {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.action-group.dual .action-btn {
  width: 100%;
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
  padding: 12px 12px;
  font-size: 11px;
  background: transparent;
  border: 1px solid #DDD;
  color: #666;
  border-radius: 6px;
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

/* Info Card */
.info-card {
  background: #F5F5F5;
  border-radius: 6px;
  padding: 16px;
  margin-top: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px dashed #E0E0E0;
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 12px;
  color: #666;
}

.info-value {
  font-size: 13px;
  font-weight: 500;
}

.info-value.mono {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
}

/* Stats Grid */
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

/* Profiles Preview */
.profiles-preview {
  margin-top: 20px;
  border-top: 1px solid #E5E5E5;
  padding-top: 16px;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.preview-title {
  font-size: 12px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.profiles-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  max-height: 320px;
  overflow-y: auto;
  padding-right: 4px;
}

.profiles-list::-webkit-scrollbar {
  width: 4px;
}

.profiles-list::-webkit-scrollbar-thumb {
  background: #DDD;
  border-radius: 2px;
}

.profiles-list::-webkit-scrollbar-thumb:hover {
  background: #CCC;
}

.profile-card {
  background: #FAFAFA;
  border: 1px solid #E5E5E5;
  border-radius: 6px;
  padding: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.profile-card:hover {
  border-color: #999;
  background: #FFF;
}

.profile-header {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 6px;
}

.profile-realname {
  font-size: 14px;
  font-weight: 700;
  color: #000;
}

.profile-username {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: #999;
}

.profile-meta {
  margin-bottom: 8px;
}

.profile-profession {
  font-size: 11px;
  color: #666;
  background: #F0F0F0;
  padding: 2px 8px;
  border-radius: 3px;
}

.profile-bio {
  font-size: 12px;
  color: #444;
  line-height: 1.6;
  margin: 0 0 10px 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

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

.initial-posts-section {
  border-top: 1px solid #EAEAEA;
  padding-top: 16px;
}

.population-summary { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin:16px 0; }
.population-stat { border:1px solid #ececec; background:#fafafa; padding:12px; }
.population-stat strong { display:block; font:700 20px 'JetBrains Mono',monospace; }
.population-stat span { display:block; margin-top:4px; color:#777; font-size:11px; }
.profile-toolbar { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:12px 0; }
.profile-filters { display:flex; flex-wrap:wrap; gap:6px; }
.profile-filters button { border:1px solid #ddd; background:#fff; padding:6px 9px; border-radius:4px; color:#666; font-size:11px; cursor:pointer; }
.profile-filters button.active { background:#111; border-color:#111; color:#fff; }
.profile-toolbar input { min-width:190px; border:1px solid #ddd; padding:7px 9px; border-radius:4px; font-size:12px; }
.preview-meta { color:#999; font-size:11px; }
.profile-heading { display:flex; align-items:baseline; gap:8px; }
.profile-heading b { font-size:13px; }
.profile-username { font:10px 'JetBrains Mono',monospace; color:#999; }
.profile-tags { display:flex; gap:6px; margin-top:6px; }
.profile-tags span,.mbti-tag,.org-tag { display:inline-flex; align-items:center; border-radius:3px; padding:2px 6px; background:#f1f1f1; color:#666; font-size:10px; }
.mbti-tag { background:#fbe8e1; color:#bd4c2b; font-family:'JetBrains Mono',monospace; }
.org-tag { background:#edf3f7; color:#315f7c; }
.profile-detail { border-top:1px solid #eee; margin-top:9px; padding-top:10px; color:#555; font-size:12px; line-height:1.6; }
.profile-detail-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:6px; margin-top:8px; color:#777; font-size:11px; }
.profile-topics { display:flex; gap:5px; flex-wrap:wrap; margin-top:8px; }
.profile-topics span { border:1px solid #e5e5e5; padding:3px 6px; font-size:10px; color:#555; }
.profile-count-note { margin:10px 0 0; color:#999; font-size:11px; }
.platform-config-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:10px; margin-top:12px; }
.platform-config-card { border:1px solid #e5e5e5; padding:12px; background:#fff; }
.platform-config-title { display:flex; justify-content:space-between; gap:8px; font-size:12px; }
.platform-config-title span { color:#999; font-size:10px; }
.config-meters { display:flex; flex-wrap:wrap; gap:5px; margin-top:10px; }
.config-meters span { background:#f7f7f7; padding:4px 6px; font:10px 'JetBrains Mono',monospace; color:#666; }
.post-role { margin-right:6px; }
.posts-timeline { max-height:440px; overflow:auto; }
@media(max-width:680px){.population-summary{grid-template-columns:repeat(2,1fr)}.profile-toolbar{align-items:stretch; flex-direction:column}.profile-toolbar input{min-width:0; width:100%}.platform-config-grid{grid-template-columns:1fr}.profile-detail-grid{grid-template-columns:1fr}}

.posts-timeline {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0;
  margin-top: 12px;
}

.timeline-item {
  position: relative;
  padding: 8px 0;
}

.timeline-marker {
  position: absolute;
  left: 0;
  top: 14px;
  width: 12px;
  height: 2px;
  background: #DDD;
}

.timeline-content {
  background: #F9F9F9;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #EEE;
}

.post-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.post-role {
  font-size: 11px;
  font-weight: 700;
  color: #333;
  text-transform: uppercase;
}

.post-agent-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.post-id,
.post-username {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #666;
  line-height: 1;
  vertical-align: baseline;
}

.post-username {
  margin-right: 6px;
}

.post-text {
  font-size: 12px;
  color: #555;
  line-height: 1.5;
  margin: 0;
}


.env-setup-panel { container-type:inline-size; }
.scroll-container { min-height:0; }
h3 { font-size:15px; line-height:1.65; font-weight:600; }
.brief,.role-question,.error { font-size:13px; line-height:1.7; margin:10px 0; }
.brief,.role-question { color:#555; }
.role-question { border-top:1px solid #ddd; padding-top:8px; }
.error { color:#a02b1c; }
summary,.inline { cursor:pointer; }
.info-row a,.inline { text-decoration:underline; text-underline-offset:3px; }
.profiles-list { max-height:390px; overflow:auto; overscroll-behavior:contain; align-items:start; }
.profile-heading,.profile-tags,.profile-toolbar { flex-wrap:wrap; }
.profile-username { color:#6b7280; }
.publisher-links details + details { border-top:1px solid #eee; margin-top:8px; padding-top:8px; }
.publisher-links p { margin:8px 0; white-space:pre-wrap; }
.publisher-links a { text-decoration:underline; }
.platform-config-card b::before { content:''; display:inline-block; width:7px; height:7px; border-radius:50%; background:#f26b38; margin-right:6px; }
.platform-config-card.reddit_config b::before { background:#357493; }
.platform-config-title span { color:#64686c; font-size:11px; }
.timeline-content .inline { display:inline-block; margin-right:16px; }
@container (max-width:520px) { .platform-config-grid { grid-template-columns:1fr; } .population-summary { grid-template-columns:repeat(2,1fr); } }
.profile-card summary { font-size:13px; list-style:none; }
.profile-card summary::-webkit-details-marker { display:none; }
.profile-heading::after { content:'⌄'; margin-left:auto; color:#777; }
.profile-card[open] .profile-heading::after { content:'⌃'; }
.profile-card { min-width:0; }
.profile-card[open] { background:white; border-color:#b8c4ce; }
.profile-username { font-size:11px; line-height:1.6; }
.profile-bio { display:block; -webkit-line-clamp:unset; margin-top:6px; line-height:1.6; overflow:visible; }
.posts-timeline { margin-left:4px; }
.source-title { font-size:13px; line-height:1.6; display:block; margin-top:4px; }
.post-text { white-space:pre-wrap; line-height:1.75; }
.timeline-content { margin-top:8px; }
.inline { font-size:12px; margin-top:8px; }
.stat-label { font-size:11px; color:#666; }
.action-btn-group { flex-wrap:wrap; }
.action-btn { justify-content:center; }
.system-logs { padding:7px 14px; font-size:12px; }
.log-content { height:62px; margin-top:6px; }
@container(max-width:480px){ .scroll-container{padding:12px;gap:12px}.step-card{padding:12px}.profiles-list{grid-template-columns:1fr}.stats-grid,.info-card{padding:10px}.info-row{flex-wrap:wrap;gap:6px}.log-content{height:42px}.timeline-item{padding-left:0}.action-btn{padding:10px 12px} }
</style>
