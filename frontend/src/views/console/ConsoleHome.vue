<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <nav class="navbar">
      <Logo to="/" dark />
      <div class="nav-links">
        <a
          href="https://github.com/666ghj/MiroFish"
          target="_blank"
          class="github-btn"
        >
          <svg class="github-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          Star on GitHub
          <span class="arrow">↗</span>
        </a>
      </div>
    </nav>

    <div class="main-content">
      <!-- 双栏布局 -->
      <section class="dashboard-section">
        <!-- 左栏：状态与步骤 -->
        <div class="left-panel">
          <div class="panel-header">
            <span class="status-dot">■</span> 系统状态
          </div>

          <template v-if="backendState === 'ready'">
            <h2 class="section-title">系统已就绪</h2>
            <p class="section-desc">
              系统已准备好，可以开始使用
            </p>
          </template>
          <template v-else-if="backendState === 'checking'">
            <h2 class="section-title">正在连接服务</h2>
            <p class="section-desc">
              检查情报服务是否可用
            </p>
          </template>
          <template v-else>
            <h2 class="section-title">服务未连接</h2>
            <p class="section-desc">
              暂时无法连接情报服务，现在不能新建项目。
              <a href="#" class="inline-link" @click.prevent="checkBackend">重新连接</a>
            </p>
          </template>

          <!-- 工作流步骤介绍 -->
          <div class="steps-container">
            <div class="steps-header">
               <span class="diamond-icon">◇</span> 工作流步骤
            </div>
            <div class="workflow-list">
              <div class="workflow-item">
                <span class="step-num">01</span>
                <div class="step-info">
                  <div class="step-title">情报入库</div>
                  <div class="step-desc">事件抽取 & 事件合并 & 信息抽取 & 入库判定 & 情报网络图</div>
                </div>
              </div>
              <div class="workflow-item">
                <span class="step-num">02</span>
                <div class="step-info">
                  <div class="step-title">环境搭建</div>
                  <div class="step-desc">实体关系抽取 & 人设生成 & 环境配置Agent注入仿真参数</div>
                </div>
              </div>
              <div class="workflow-item">
                <span class="step-num">03</span>
                <div class="step-info">
                  <div class="step-title">开始模拟</div>
                  <div class="step-desc">双平台并行模拟 & 自动解析预测需求 & 动态更新时序记忆</div>
                </div>
              </div>
              <div class="workflow-item">
                <span class="step-num">04</span>
                <div class="step-info">
                  <div class="step-title">报告生成</div>
                  <div class="step-desc">ReportAgent拥有丰富的工具集与模拟后环境进行深度交互</div>
                </div>
              </div>
              <div class="workflow-item">
                <span class="step-num">05</span>
                <div class="step-info">
                  <div class="step-title">深度互动</div>
                  <div class="step-desc">与模拟世界中的任意一位进行对话 & 与ReportAgent进行对话</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右栏 -->
        <div class="right-panel">
          <!-- mock：预置演示数据 -->
          <div v-if="!isLive" class="console-box">
            <div class="console-section">
              <div class="console-header">
                <span class="console-label">01 / 现实种子</span>
                <span class="console-meta">PDF</span>
              </div>
              <div class="mock-file">
                <span class="file-icon">📄</span>
                <a :href="`${baseUrl}demo/武汉大学品牌声誉深度分析报告.pdf`" target="_blank" class="file-name">
                  武汉大学品牌声誉深度分析报告.pdf
                </a>
                <a :href="`${baseUrl}demo/武汉大学品牌声誉深度分析报告.pdf`" download class="download-btn">↓</a>
              </div>
            </div>

            <div class="console-divider">
              <span>输入参数</span>
            </div>

            <div class="console-section">
              <div class="console-header">
                <span class="console-label">>_ 02 / 模拟需求</span>
              </div>
              <div class="input-wrapper">
                <div class="code-input readonly">
                  如果武汉大学发布了对肖某某处分的撤销公告，大众舆情走向会怎么样
                </div>
                <div class="model-badge">引擎: MiroFish-V0.1</div>
              </div>
            </div>

            <div class="console-section btn-section">
              <button class="start-engine-btn" @click="startDemo">
                <span>立即体验</span>
                <span class="btn-arrow">→</span>
              </button>
            </div>
          </div>

          <!-- live：真实输入 -->
          <div v-else class="console-box">
            <div class="console-section">
              <div class="console-header">
                <span class="console-label">01 / 现实种子</span>
                <span class="console-meta">企业语料库</span>
              </div>

              <div v-if="companiesState === 'loading'" class="picker-hint">
                正在读取企业语料库...
              </div>
              <div v-else-if="companiesState === 'error'" class="picker-hint error">
                读取企业语料库失败：{{ companiesError }}
                <a href="#" class="inline-link" @click.prevent="loadCompanies">重试</a>
              </div>
              <div v-else-if="companiesState === 'empty'" class="picker-hint">
                语料库里还没有企业，请先导入语料，或在下方上传材料
              </div>
              <template v-else>
                <div class="picker-toolbar">
                  <span>已选 {{ selected.size }} / {{ companies.length }} 家</span>
                  <span class="picker-actions">
                    <button type="button" class="link-btn" @click="selectAll">全选</button>
                    <button type="button" class="link-btn" @click="clearSelection">清空</button>
                  </span>
                </div>
                <div class="company-grid">
                  <button
                    v-for="c in companies"
                    :key="c.slug"
                    type="button"
                    class="company-chip"
                    :class="{ active: selected.has(c.slug) }"
                    :title="`${c.article_count} 篇报道`"
                    @click="toggleCompany(c.slug)"
                  >
                    {{ c.name }}
                    <span class="chip-count">{{ c.article_count }}</span>
                  </button>
                </div>
              </template>

              <!-- 补充材料：选中的企业报道之外，再上传自己的文件 -->
              <div
                class="upload-zone"
                :class="{ dragging }"
                @click="fileInput?.click()"
                @dragover.prevent="dragging = true"
                @dragleave.prevent="dragging = false"
                @drop.prevent="onDrop"
              >
                <input
                  ref="fileInput"
                  type="file"
                  multiple
                  accept=".pdf,.txt,.md,.markdown,.docx,.html,.htm,.json"
                  class="upload-input"
                  @change="onPick"
                />
                <span class="upload-icon">+</span>
                <span class="upload-text">上传补充材料（PDF / TXT / MD / DOCX / HTML），或拖拽到此处</span>
              </div>
              <p v-if="fileError" class="picker-hint error">{{ fileError }}</p>

              <div v-if="files.length" class="file-list">
                <div
                  v-for="(f, i) in files"
                  :key="`${f.name}-${f.size}-${i}`"
                  class="file-row"
                >
                  <span class="file-icon">📄</span>
                  <span class="file-name" :title="f.name">{{ f.name }}</span>
                  <span class="file-size">{{ formatSize(f.size) }}</span>
                  <button type="button" class="file-remove" :aria-label="`移除 ${f.name}`" @click="removeFile(i)">×</button>
                </div>
              </div>
            </div>

            <div class="console-divider">
              <span>输入参数</span>
            </div>

            <div class="console-section">
              <div class="console-header">
                <span class="console-label">>_ 02 / 情报需求</span>
              </div>
              <div class="input-wrapper">
                <textarea
                  v-model="requirement"
                  class="code-input"
                  rows="5"
                  placeholder="说明这次要关注的范围，例如：关注新能源汽车与智能驾驶领域的竞争格局、人事变动与融资事件，评估未来一个季度的舆情风险。"
                ></textarea>
                <div class="model-badge">引擎: MiroFish Intelligence</div>
              </div>
            </div>

            <div class="console-section btn-section">
              <button
                class="start-engine-btn"
                :disabled="!canStart"
                @click="startProject"
              >
                <span>启动引擎</span>
                <span class="btn-arrow">→</span>
              </button>
              <p v-if="backendState === 'ready' && !hasSource" class="picker-hint">
                至少选择一家企业，或上传一份材料
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import Logo from '../../components/common/Logo.vue'
import { apiMode, getHealth, getCorpusCompanies } from '@/api'
import { setPendingUpload } from '../../store/pendingUpload'

const router = useRouter()
const baseUrl = import.meta.env.BASE_URL
const isLive = apiMode === 'live'

// ---- 系统状态：live 模式下以后端健康检查为准 ----
const backendState = ref(isLive ? 'checking' : 'ready')   // checking | ready | error

const checkBackend = async () => {
  if (!isLive) return
  backendState.value = 'checking'
  const res = await getHealth()
  backendState.value = res.success ? 'ready' : 'error'
}

// ---- 企业语料库 ----
const companies = ref([])
const companiesState = ref(isLive ? 'loading' : 'empty')   // loading | ready | error | empty
const companiesError = ref('')
const selected = ref(new Set())

const loadCompanies = async () => {
  if (!isLive) return
  companiesState.value = 'loading'
  const res = await getCorpusCompanies()
  if (!res.success) {
    companiesError.value = res.error || '未知错误'
    companiesState.value = 'error'
    return
  }
  companies.value = res.data?.companies || []
  if (!companies.value.length) {
    companiesState.value = 'empty'
    return
  }
  // 首次进入默认全选：一轮跑完整个语料库，增量与重放由后端保证
  if (selected.value.size === 0) {
    selected.value = new Set(companies.value.map(c => c.slug))
  }
  companiesState.value = 'ready'
}

const toggleCompany = (slug) => {
  const next = new Set(selected.value)
  next.has(slug) ? next.delete(slug) : next.add(slug)
  selected.value = next
}

const selectAll = () => {
  selected.value = new Set(companies.value.map(c => c.slug))
}

const clearSelection = () => {
  selected.value = new Set()
}

// ---- 补充材料 ----
const ACCEPTED = ['pdf', 'txt', 'md', 'markdown', 'docx', 'html', 'htm', 'json']
const MAX_FILE_MB = 50

const fileInput = ref(null)
const files = ref([])
const dragging = ref(false)
const fileError = ref('')

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

const addFiles = (list) => {
  fileError.value = ''
  const incoming = Array.from(list || [])
  if (!incoming.length) return

  const accepted = []
  for (const f of incoming) {
    const ext = (f.name.split('.').pop() || '').toLowerCase()
    if (!ACCEPTED.includes(ext)) {
      fileError.value = `不支持的文件类型：${f.name}`
      return
    }
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      fileError.value = `文件超过 ${MAX_FILE_MB} MB：${f.name}`
      return
    }
    accepted.push(f)
  }

  // 同名同大小的文件视为重复，不重复加入
  const seen = new Set(files.value.map(f => `${f.name}|${f.size}`))
  files.value = [...files.value, ...accepted.filter(f => !seen.has(`${f.name}|${f.size}`))]
}

const onPick = (e) => {
  addFiles(e.target.files)
  e.target.value = ''   // 允许再次选择同一个文件
}

const onDrop = (e) => {
  dragging.value = false
  addFiles(e.dataTransfer?.files)
}

const removeFile = (index) => {
  files.value = files.value.filter((_, i) => i !== index)
}

// ---- 情报需求 ----
const requirement = ref('')

const hasSource = computed(() => selected.value.size > 0 || files.value.length > 0)
const canStart = computed(() => isLive && backendState.value === 'ready' && hasSource.value)

const startProject = () => {
  if (!canStart.value) return
  setPendingUpload(files.value, requirement.value.trim(), { companies: [...selected.value] })
  router.push({ name: 'Process', params: { projectId: 'new' } })
}

// ---- mock：用预置演示数据开始体验 ----
const startDemo = () => {
  setPendingUpload(
    [],   // 无需真实文件，mock 实现直接返回演示数据
    '如果武汉大学发布了对肖某某处分的撤销公告，大众舆情走向会怎么样'
  )
  router.push({ name: 'Process', params: { projectId: 'new' } })
}

onMounted(() => {
  checkBackend()
  loadCompanies()
})
</script>

<style scoped>
/* 全局变量 */
:root {
  --black: #000000;
  --white: #FFFFFF;
  --orange: #FF4500;
  --gray-text: #666666;
  --border: #E5E5E5;
  --font-mono: 'JetBrains Mono', monospace;
  --font-sans: 'Space Grotesk', 'Noto Sans SC', system-ui, sans-serif;
}

.home-container {
  min-height: 100vh;
  background: var(--white);
  font-family: var(--font-sans);
  color: var(--black);
}

/* 顶部导航 */
.navbar {
  height: 60px;
  background: var(--black);
  color: var(--white);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
}

.nav-links {
  display: flex;
  align-items: center;
}

.github-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--white);
  color: var(--black);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.2s;
}

.github-btn:hover {
  background: #E5E5E5;
}

.github-icon {
  width: 18px;
  height: 18px;
}

.arrow {
  font-family: sans-serif;
  font-size: 0.75rem;
  opacity: 0.5;
}

/* 主要内容区 */
.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px;
  min-height: calc(100vh - 60px);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Dashboard 双栏布局 */
.dashboard-section {
  display: flex;
  gap: 60px;
  align-items: center;
  width: 100%;
}

.dashboard-section .left-panel,
.dashboard-section .right-panel {
  display: flex;
  flex-direction: column;
}

/* 左侧面板 */
.left-panel {
  flex: 0.8;
}

.panel-header {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: #999;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
}

.status-dot {
  color: var(--orange);
  font-size: 0.8rem;
}

.section-title {
  font-size: 2rem;
  font-weight: 520;
  margin: 0 0 15px 0;
}

.section-desc {
  color: var(--gray-text);
  margin-bottom: 25px;
  line-height: 1.6;
}

.inline-link {
  color: var(--black);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.inline-link:hover {
  color: var(--orange);
}

/* 工作流步骤介绍 */
.steps-container {
  border: 1px solid var(--border);
  padding: 30px 30px 30px 0;
  position: relative;
}

.steps-header {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: #999;
  margin-bottom: 25px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.diamond-icon {
  font-size: 1.2rem;
  line-height: 1;
}

.workflow-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.workflow-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.step-num {
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--black);
  opacity: 0.3;
}

.step-info {
  flex: 1;
}

.step-title {
  font-weight: 520;
  font-size: 1rem;
  margin-bottom: 4px;
}

.step-desc {
  font-size: 0.85rem;
  color: var(--gray-text);
  line-height: 1.6;
}

/* 右侧交互控制台 */
.right-panel {
  flex: 1.2;
  min-width: 0;
}

.console-box {
  border: 1px solid #CCC;
  padding: 8px;
}

.console-section {
  padding: 20px;
}

.console-section.btn-section {
  padding-top: 0;
}

.console-header {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 15px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #666;
}

/* 演示文件展示 */
.mock-file {
  display: flex;
  align-items: center;
  background: #FAFAFA;
  border: 1px solid #EEE;
  padding: 12px 16px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
}

.mock-file .file-icon {
  margin-right: 10px;
}

.mock-file .file-name {
  flex: 1;
  color: var(--black);
  text-decoration: none;
  transition: color 0.2s;
}

.mock-file .file-name:hover {
  color: var(--orange);
}

.mock-file .download-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #DDD;
  color: #666;
  text-decoration: none;
  font-size: 1rem;
  transition: all 0.2s;
}

.mock-file .download-btn:hover {
  border-color: var(--black);
  color: var(--black);
}

/* 企业语料选择 */
.picker-hint {
  font-size: 0.8rem;
  color: var(--gray-text);
  line-height: 1.6;
  margin: 0 0 12px 0;
}

.picker-hint.error {
  color: #C62828;
}

.picker-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #666;
  margin-bottom: 10px;
}

.picker-actions {
  display: flex;
  gap: 12px;
}

.link-btn {
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--black);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.link-btn:hover {
  color: var(--orange);
}

.company-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.company-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: var(--white);
  border: 1px solid #DDD;
  color: #333;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.15s;
}

.company-chip:hover {
  border-color: var(--black);
  color: var(--black);
}

.company-chip.active {
  background: var(--black);
  border-color: var(--black);
  color: var(--white);
}

.chip-count {
  font-size: 0.7rem;
  opacity: 0.55;
}

/* 上传区 */
.upload-zone {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px dashed #CCC;
  background: #FAFAFA;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-zone:hover,
.upload-zone.dragging {
  border-color: var(--black);
  background: #F5F5F5;
}

.upload-input {
  display: none;
}

.upload-icon {
  font-family: var(--font-mono);
  font-size: 1.1rem;
  color: #999;
  line-height: 1;
}

.upload-zone:hover .upload-icon,
.upload-zone.dragging .upload-icon {
  color: var(--black);
}

.upload-text {
  font-size: 0.8rem;
  color: var(--gray-text);
  line-height: 1.5;
}

.file-list {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.file-row {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #FAFAFA;
  border: 1px solid #EEE;
  padding: 10px 12px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.file-icon {
  margin-right: 0;
}

.file-row .file-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--black);
}

.file-size {
  color: #999;
  font-size: 0.7rem;
  white-space: nowrap;
}

.file-remove {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: 1px solid transparent;
  color: #999;
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
}

.file-remove:hover {
  color: var(--black);
  border-color: #DDD;
}

/* 分割线 */
.console-divider {
  display: flex;
  align-items: center;
  margin: 10px 0;
}

.console-divider::before,
.console-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #EEE;
}

.console-divider span {
  padding: 0 15px;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: #BBB;
  letter-spacing: 1px;
}

/* 输入框 */
.input-wrapper {
  position: relative;
  border: 1px solid #DDD;
  background: #FAFAFA;
}

.code-input {
  width: 100%;
  padding: 20px;
  padding-bottom: 44px;   /* 给右下角的引擎标识留位置 */
  font-family: var(--font-mono);
  font-size: 0.9rem;
  line-height: 1.6;
  min-height: 120px;
  color: var(--black);
  background: transparent;
  border: none;
  outline: none;
  resize: vertical;
  display: block;
}

.code-input::placeholder {
  color: #AAA;
}

.code-input:focus {
  box-shadow: inset 0 0 0 1px var(--black);
}

.code-input.readonly {
  cursor: default;
  user-select: text;
}

.model-badge {
  position: absolute;
  bottom: 10px;
  right: 15px;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: #AAA;
  pointer-events: none;
}

/* 启动按钮 */
.start-engine-btn {
  width: 100%;
  background: var(--black);
  color: var(--white);
  border: 1px solid var(--black);
  padding: 20px;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 1.1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 1px;
  position: relative;
  overflow: hidden;
  animation: pulse-border 2s infinite;
}

.start-engine-btn:hover:not(:disabled) {
  background: var(--orange);
  border-color: var(--orange);
  transform: translateY(-2px);
}

.start-engine-btn:active:not(:disabled) {
  transform: translateY(0);
}

.start-engine-btn:disabled {
  background: #CCC;
  border-color: #CCC;
  cursor: not-allowed;
  animation: none;
}

@keyframes pulse-border {
  0% { box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.2); }
  70% { box-shadow: 0 0 0 6px rgba(0, 0, 0, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 0, 0, 0); }
}

/* 响应式适配 */
@media (max-width: 1024px) {
  .dashboard-section {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (max-width: 640px) {
  .navbar {
    padding: 0 16px;
  }

  .github-btn {
    padding: 6px 10px;
    font-size: 0.75rem;
  }

  .main-content {
    padding: 24px 16px;
  }

  .dashboard-section {
    gap: 32px;
  }

  .section-title {
    font-size: 1.5rem;
  }

  .steps-container {
    padding: 20px 16px 20px 0;
  }

  .workflow-item {
    gap: 12px;
  }

  .console-section {
    padding: 16px;
  }

  .start-engine-btn {
    padding: 16px;
    font-size: 1rem;
  }
}
</style>
