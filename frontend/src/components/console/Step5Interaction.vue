<template>
  <div class="interaction-panel" :class="{ 'reading-chapter':readingChapter }">
    <button v-if="readingChapter" type="button" class="return-chat" @click="returnToChat">← 返回深度互动</button>
    <!-- Main Split Layout -->
    <div class="main-split-layout">
      <div ref="readerPane" class="left-panel report-style">
        <ReportArticle ref="reader" :report="report" :graph-id="graphId" :turns="simulation?.turns" />
      </div>
      <!-- RIGHT PANEL: Interaction Interface -->
      <div class="right-panel" ref="rightPanel">
        <div class="interaction-nav">
          <RouterLink :to="{ name: 'Report', params: { reportId } }">查看完整报告</RouterLink>
          <span v-if="!isLive">离线演示仅支持示例问题</span>
        </div>
        <HistoryNotice :simulation="simulation" />
        <p v-if="profileError" class="survey-error-banner" role="alert">{{ profileError }}
          <button type="button" @click="loadProfiles">重新读取角色</button>
        </p>
        <div class="action-bar">
        <div class="action-bar-header">
          <svg class="action-bar-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <div class="action-bar-text">
            <span class="action-bar-title">互动工具</span>
            <span class="action-bar-subtitle mono">{{ profiles.length }} 个推演角色</span>
          </div>
        </div>
          <div class="action-bar-tabs">
            <button 
              class="tab-pill" :disabled="isSending"
              :class="{ active: activeTab === 'chat' && chatTarget === 'report_agent' }"
              @click="selectReportAgentChat"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
              </svg>
              <span>报告问答</span>
            </button>
            <div class="agent-dropdown" v-if="profiles.length > 0">
              <button 
                class="tab-pill agent-pill" :disabled="isSending"
                :class="{ active: activeTab === 'chat' && chatTarget === 'agent' }"
                @click="toggleAgentDropdown"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>{{ selectedAgent ? selectedAgent.name : '选择角色' }}</span>
                <svg class="dropdown-arrow" :class="{ open: showAgentDropdown }" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div v-if="showAgentDropdown" class="dropdown-menu">
                <div class="dropdown-header">
                  <input v-model.trim="chatSearch" type="search" aria-label="搜索对话角色" placeholder="姓名、职业或 MBTI" @keydown.esc="showAgentDropdown=false">
                  <p v-if="!chatPeople.length">没有匹配的角色</p>
                </div>
                <button type="button"
                  v-for="{agent,idx} in chatPeople"
                  :key="idx"
                  class="dropdown-item"
                  @click="selectAgent(agent, idx)"
                >
                  <div class="agent-avatar">{{ (agent.name || 'A')[0] }}</div>
                  <div class="agent-info">
                    <span class="agent-name">{{ agent.name }}</span>
                    <span class="agent-role">{{ agent.profession || agent.focus }} {{ agent.mbti }}</span>
                  </div>
                </button>
              </div>
            </div>
            <div class="tab-divider"></div>
            <button 
              class="tab-pill survey-pill" :disabled="isSending"
              :class="{ active: activeTab === 'survey' }"
              @click="selectSurveyTab"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
              <span>多角色问卷</span>
            </button>
          </div>
        </div>

        <!-- Chat Mode -->
        <div v-if="activeTab === 'chat'" class="chat-container">

          <div v-if="chatTarget === 'report_agent'" class="report-agent-tools-card">
            <div class="tools-card-header">
              <div class="tools-card-info">
                <div class="tools-card-name">报告智能体</div>
                <div class="tools-card-subtitle">{{ isLive ? '结合本轮报告、原文证据和对话上下文回答。' : '内置案例问答' }}</div>
              </div>
            </div>
          </div>

          <!-- Agent Profile Card -->
          <div v-if="chatTarget === 'agent' && selectedAgent" class="agent-profile-card">
            <div class="profile-card-header">
              <div class="profile-card-avatar">{{ (selectedAgent.name || 'A')[0] }}</div>
              <div class="profile-card-info">
                <div class="profile-card-name">{{ selectedAgent.name }}</div>
                <div class="profile-card-meta">
                  <span v-if="selectedAgent.mbti" class="profile-card-handle">{{ selectedAgent.mbti }}</span>
                  <span class="profile-card-profession">{{ selectedAgent.profession || '未知职业' }}</span>
                </div>
              </div>
              <button class="profile-card-toggle" aria-label="查看角色资料" :aria-expanded="showFullProfile" @click="showFullProfile = !showFullProfile">
                <svg :class="{ 'is-expanded': showFullProfile }" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
            </div>
            <div v-if="showFullProfile && selectedAgent.bio" class="profile-card-body">
              <div class="profile-card-bio">
                <div class="profile-card-label">简介</div>
                <p>{{ selectedAgent.bio }}</p>
                <p v-if="selectedAgent.activity_window">活跃时段 {{ selectedAgent.activity_window }} · {{ selectedAgent.stance }}</p>
                <p v-if="selectedAgent.question">{{ selectedAgent.question }}</p>
              </div>
            </div>
          </div>

          <!-- Chat Messages -->
          <div class="chat-messages" ref="chatMessages">
            <div v-if="!chatHistory.length && demoQuestion?.length" class="question-samples">
              <div class="sample-head">
                <span>{{ chatTarget==='report_agent' ? '点选报告问题' : '向'+selectedAgent.name+'提问' }}</span>
                <button v-if="demoQuestion.length>4" type="button" @click="nextExamples">换一组 ↻</button>
              </div>
              <button v-for="q in suggestions" :key="q" type="button" class="sample-question"
                :disabled="isSending" @click="askExample(q)"><span>{{ q }}</span><span aria-hidden="true">→</span></button>
            </div>
            <div v-else-if="chatHistory.length === 0" class="chat-empty">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <p class="empty-text">
                {{ chatTarget === 'report_agent' ? '向报告智能体追问结论和原文依据' : '向当前角色追问本轮判断' }}
              </p>
            </div>
            <div
              v-for="(msg, idx) in chatHistory"
              :key="idx"
              class="chat-message"
              :class="[msg.role, { error: msg.isError }]"
            >
              <div class="message-avatar">
                <span v-if="msg.role === 'user'">U</span>
                <span v-else-if="msg.isError">!</span>
                <span v-else>{{ msg.role === 'assistant' && chatTarget === 'report_agent' ? 'R' : (selectedAgent?.name?.[0] || 'A') }}</span>
              </div>
              <div class="message-content">
                <div class="message-header">
                  <span class="sender-name">
                    {{ msg.isError ? '系统提示' : (msg.role === 'user' ? '你' : (chatTarget === 'report_agent' ? '报告智能体' : (selectedAgent?.name || '模拟角色'))) }}
                  </span>
                  <span class="message-time">{{ formatTime(msg.timestamp) }}</span>
                </div>
                <EvidenceReferences reader :graph-id="graphId" :ids="msg.citations" :labels="answerLabels(msg.citations)">
                  <div class="message-text" v-html="renderMarkdown(msg.content, { labels: answerLabels(msg.citations) })"></div>
                </EvidenceReferences>
                <div class="answer-chapters" v-if="msg.related?.length">
                  <button v-for="i in msg.related" :key="i" type="button" @click="openChapter(i,$event.currentTarget)">
                    第 {{ i+1 }} 章 · {{ report.outline.sections[i].title }} ↗
                  </button>
                </div>
              </div>
            </div>
            <div v-if="isSending" class="chat-message assistant">
              <div class="message-avatar">
                <span>{{ chatTarget === 'report_agent' ? 'R' : (selectedAgent?.name?.[0] || 'A') }}</span>
              </div>
              <div class="message-content">
                <div class="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Chat Input -->
          <label v-if="!isLive && demoQuestion?.length" class="example-picker">示例问题
            <select aria-label="选择示例问题" v-model="chatInput" :disabled="isSending">
              <option value="">选择已生成的问题</option>
              <option v-for="q in demoQuestion" :key="q" :value="q">{{ q }}</option>
            </select>
            <button type="button" :disabled="isSending" @click="chatInput=demoQuestion[0]">填入示例问题</button>
          </label>
          <div class="chat-input-area">
            <textarea 
              v-model="chatInput"
              class="chat-input"
              :placeholder="isLive ? '输入问题，按 Enter 发送' : '从上方选择一个示例问题'"
              :readonly="!isLive" maxlength="4000"
              @keydown.enter.exact.prevent="sendMessage"
              :disabled="!simulationId || isSending || (!selectedAgent && chatTarget === 'agent')"
              :rows="isLive ? 2 : 3"
              ref="chatInputRef"
            ></textarea>
            <button 
              class="send-btn"
              aria-label="发送问题"
              @click="sendMessage"
              :disabled="!simulationId || !chatInput.trim() || isSending || (!selectedAgent && chatTarget === 'agent')"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>

        <!-- Survey Mode -->
        <div v-if="activeTab === 'survey'" class="survey-container">
          <!-- Survey Setup -->
          <div v-if="showSurveySetup" class="survey-setup">
              <div class="survey-setup-body" :inert="isSurveying">
                <div class="setup-section">
                  <div class="section-header">
                    <span class="section-title">选择调查对象</span>
                    <span class="selection-count">已选 {{ selectedAgents.size }} / {{ profiles.length }}</span>
                  </div>
                  <input v-model.trim="surveySearch" class="survey-search" type="search" aria-label="搜索问卷角色" placeholder="按姓名、职业、MBTI 或关注点筛选">
                  <p v-if="!surveyPeople.length">没有匹配的角色</p>
                  <div class="agents-grid">
                    <label
                      v-for="{agent,idx} in surveyPeople"
                      :key="idx"
                      class="agent-checkbox"
                      :class="{ checked: selectedAgents.has(idx) }"
                    >
                      <input
                        type="checkbox"
                        :checked="selectedAgents.has(idx)"
                        @change="toggleAgentSelection(idx)"
                      >
                      <div class="checkbox-avatar">{{ (agent.name || 'A')[0] }}</div>
                      <div class="checkbox-info">
                        <span class="checkbox-name">{{ agent.name }}</span>
                        <span class="checkbox-role">{{ agent.profession || agent.focus }} {{ agent.mbti }}</span>
                      </div>
                      <div class="checkbox-indicator">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                    </label>
                  </div>
                  <div class="selection-actions">
                    <button class="action-link" @click="selectAllAgents">{{ surveySearch ? `选择匹配的 ${surveyPeople.length} 人` : '全选' }}</button>
                    <span class="action-divider">|</span>
                    <button class="action-link" @click="clearAgentSelection">清空</button>
                  </div>
                </div>

                <div class="setup-section">
                  <div class="section-header">
                    <span class="section-title">问卷问题</span>
                    <button v-if="!isLive && demoQuestions.role" type="button" class="action-link"
                      @click="surveyQuestion = demoQuestions.role[0]">填入示例问题</button>
                  </div>
                  <label v-if="!isLive" class="example-picker">问卷示例
                    <select v-model="surveyQuestion" aria-label="选择问卷示例" :disabled="isSurveying">
                      <option value="">选择已生成的问题</option>
                      <option v-for="q in demoQuestions.role" :key="q" :value="q">{{ q }}</option>
                    </select>
                  </label>
                  <textarea
                    v-model="surveyQuestion"
                    class="survey-input"
                    :placeholder="isLive ? '输入要向所选角色提出的问题' : '点击填入示例问题'"
                    :readonly="!isLive || isSurveying" maxlength="4000"
                    rows="3"
                  ></textarea>
                </div>

                <div class="survey-action-row">
                  <button
                    class="survey-submit-btn"
                    :disabled="selectedAgents.size === 0 || !surveyQuestion.trim() || isSurveying"
                    @click="submitSurvey"
                  >
                    <span v-if="isSurveying" role="status">已收到 {{ received }} / {{ selectedAgents.size }} 份</span>
                    <span v-else>发送问卷</span>
                  </button>
                  <button v-if="surveyResults.length > 0" class="survey-cancel-btn" @click="cancelNewSurvey">
                    取消
                  </button>
                </div>
              </div>
          </div>

          <!-- Survey Error -->
          <div v-if="surveyError" class="survey-error-banner">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <span>{{ surveyError }}</span>
          </div>

          <!-- Survey Results -->
          <div v-if="surveyResults.length > 0 && !showSurveySetup" class="survey-results" ref="surveyResultsRef" @scroll="onSurveyResultsScroll">
            <div class="results-header" :class="{ 'is-stuck': isSurveyResultsScrolled }">
              <span class="results-title">调查结果</span>
              <span class="results-count">{{ surveyResults.length }} 条回复</span>
              <button class="new-survey-btn" @click="startNewSurvey">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
                <span>发起新问卷</span>
              </button>
            </div>
            <div class="results-list">
              <div
                v-for="(result, idx) in surveyResults"
                :key="idx"
                class="result-card"
              >
                <div class="result-header">
                  <div class="result-avatar">{{ (result.agent_name || 'A')[0] }}</div>
                  <div class="result-info">
                    <span class="result-name">{{ result.agent_name }}</span>
                    <span v-if="result.profession !== result.agent_name" class="result-role">{{ result.profession || '未知职业' }}</span>
                  </div>
                </div>
                <div class="result-question">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                  </svg>
                  <span>{{ result.question }}</span>
                </div>
                <EvidenceReferences reader :graph-id="graphId" :ids="result.citations" :labels="answerLabels(result.citations)">
                  <div class="result-answer" v-html="renderMarkdown(result.answer, { labels: answerLabels(result.citations) })"></div>
                </EvidenceReferences>
              </div>
            </div>
            <div class="results-footer">
              <button class="new-survey-btn" @click="startNewSurvey">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
                <span>发起新问卷</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { apiMode, chatWithReport, interviewAgents, getSimulationProfilesRealtime, getDemoQuestions } from '@/api'
import { renderMarkdown } from '../../utils/markdown'
import { relatedChapters, reportLabels } from '../../utils/reportReader'
import EvidenceReferences from './EvidenceReferences.vue'
import ReportArticle from './ReportArticle.vue'
import HistoryNotice from './HistoryNotice.vue'

const props = defineProps({
  report: Object,
  simulation: Object,
  reportId: String,
  simulationId: String,
  graphId: String
})

const emit = defineEmits(['add-log', 'update-status'])

// State
const activeTab = ref('chat')
const chatTarget = ref('report_agent')
const showAgentDropdown = ref(false)
const selectedAgent = ref(null)
const selectedAgentIndex = ref(null)
const showFullProfile = ref(false)
const isLive = apiMode === 'live'
const demoQuestions = ref({})
const demoQuestion = computed(() => demoQuestions.value[chatTarget.value === 'report_agent' ? 'report' : 'role'])

const samplePage = ref(0)
const suggestions = computed(() => {
  const items = demoQuestion.value || []
  const start = items.length > 4 ? samplePage.value * 4 : 0
  return items.slice(start, start+4)
})
function nextExamples() {
  samplePage.value = (samplePage.value + 1) % Math.ceil(demoQuestion.value.length / 4)
}
function askExample(question) {
  chatInput.value = question
  sendMessage()
}

const reader = ref(null), readerPane = ref(null), readingChapter = ref(false)
let chapterButton
async function openChapter(i, button) {
  chapterButton = button
  readingChapter.value = !readerPane.value?.clientWidth
  await nextTick()
  reader.value?.reveal(i)
}
async function returnToChat() {
  readingChapter.value = false
  await nextTick()
  chapterButton?.focus({preventScroll:true})
}

// Chat State
const chatInput = ref('')
const chatHistory = ref([])
const chatHistoryCache = ref({}) // 缓存所有对话记录: { 'report_agent': [], 'agent_0': [], 'agent_1': [], ... }
const isSending = ref(false)
const chatMessages = ref(null)
const chatInputRef = ref(null)

// Survey State
const selectedAgents = ref(new Set())
const surveyQuestion = ref('')
const surveyResults = ref([])
let pendingSurvey = null
const isSurveying = ref(false)
const showSurveySetup = ref(true)
const surveyError = ref('')
const surveyResultsRef = ref(null)
const isSurveyResultsScrolled = ref(false)

const profiles = ref([])
const received = ref(0)
const chatSearch = ref(''), surveySearch = ref('')
function peopleMatching(text) {
  const q = text.toLocaleLowerCase()
  return profiles.value.map((agent,idx) => ({agent,idx})).filter(({agent}) =>
    !q || [agent.name,agent.profession,agent.mbti,agent.focus,agent.bio,agent.stance].filter(Boolean)
      .some(v => v.toLocaleLowerCase().includes(q)))
}
const chatPeople = computed(() => peopleMatching(chatSearch.value))
const surveyPeople = computed(() => peopleMatching(surveySearch.value))
let mounted = true
const profileError = ref('')
const drafts = new Map()
const currentTarget = () => selectedAgentIndex.value === null ? 'report_agent' : 'agent_' + selectedAgentIndex.value

const addLog = (msg) => {
  emit('add-log', msg)
}

const saveChatHistory = () => {
  const key = currentTarget()
  chatHistoryCache.value[key] = chatHistory.value
  drafts.set(key, chatInput.value)
}

const selectAgent = (agent, idx) => {
  if (isSending.value) return
  saveChatHistory()
  activeTab.value = 'chat'
  selectedAgent.value = agent
  selectedAgentIndex.value = idx
  chatTarget.value = agent ? 'agent' : 'report_agent'
  showAgentDropdown.value = false
  showFullProfile.value = false
  chatHistory.value = chatHistoryCache.value[currentTarget()] || []
  chatInput.value = drafts.get(currentTarget()) || ''
  scrollToBottom()
}

const selectReportAgentChat = () => selectAgent(null, null)

const selectSurveyTab = () => {
  saveChatHistory()
  activeTab.value = 'survey'
  showAgentDropdown.value = false
}

const toggleAgentDropdown = () => {
  showAgentDropdown.value = !showAgentDropdown.value
}

const formatTime = (timestamp) => {
  if (!timestamp) return ''
  try {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit'
    })
  } catch {
    return ''
  }
}


// Keep report source numbers stable even if a reply only cites one source.
function answerLabels(ids) {
  return reportLabels(ids, props.report.payload?.citations)
}

function historyEntry({ role, content, citations }) {
  if (role !== 'assistant') return { role, content }
  const labels = answerLabels(citations)
  return { role, content: content.replace(/〔证据 (\d+)〕/g, (_, n) => '〔' + (labels[n - 1] || '原文') + '〕') }
}

// Chat Methods
const sendMessage = async () => {
  if (!chatInput.value.trim() || isSending.value) return
  
  showAgentDropdown.value = false
  const message = chatInput.value.trim()
  chatInput.value = ''
  
  // Add user message
  chatHistory.value.push({
    role: 'user',
    content: message,
    timestamp: new Date().toISOString()
  })
  
  scrollToBottom()
  isSending.value = true
  
  try {
    if (chatTarget.value === 'report_agent') {
      await sendToReportAgent(message)
    } else {
      await sendToAgent(message)
    }
  } catch (err) {
    chatInput.value = message
    chatHistory.value.at(-1).failed = true
    addLog(`发送失败: ${err.message}`)
    chatHistory.value.push({
      role: 'assistant',
      content: err.message || '发送失败，请重试。',
      timestamp: new Date().toISOString(),
      isError: true
    })
  } finally {
    isSending.value = false
    // Keep long answers at the start while shorter exchanges retain the question above.
    nextTick(() => {
      const pane = chatMessages.value
      const answer = pane?.querySelector('.chat-message.assistant:last-child')
      if (!answer) return
      pane.scrollTop += answer.getBoundingClientRect().top - pane.getBoundingClientRect().top - 12
    })
    // 自动保存对话记录到缓存
    saveChatHistory()
  }
}

const sendToReportAgent = async (message) => {
  addLog(`向 报告智能体 发送: ${message.substring(0, 50)}...`)
  
  // Build chat history for API
  const historyForApi = chatHistory.value
    .slice(0, -1)
    .filter(msg => !msg.isError && !msg.failed)
    .slice(-10) // Keep last 10 messages
    .map(historyEntry)
  
  const res = await chatWithReport({
    simulation_id: props.simulationId,
    report_id: props.reportId,
    message: message,
    chat_history: historyForApi
  })
  
  if (res.success && res.data) {
    chatHistory.value.push({
      role: 'assistant',
      content: res.data.response || res.data.answer || '无响应',
      citations: res.data.citations,
      related: isLive ? [] : relatedChapters(props.report.payload?.entries, res.data.citations),
      timestamp: new Date().toISOString()
    })
    addLog('报告智能体 已回复')
  } else {
    throw new Error(res.error || '请求失败')
  }
}

const sendToAgent = async (message) => {
  if (!selectedAgent.value || selectedAgentIndex.value === null) {
    throw new Error('请先选择一个模拟个体')
  }
  
  addLog(`向 ${selectedAgent.value.name} 发送: ${message.substring(0, 50)}...`)
  
  const history = chatHistory.value.slice(0, -1).filter(msg => !msg.isError && !msg.failed).slice(-6)
    .map(historyEntry)

  const res = await interviewAgents({
    simulation_id: props.simulationId,
    interviews: [{
      agent_id: selectedAgentIndex.value,
      prompt: message,
      question: message,
      chat_history: history
    }]
  })
  
  if (res.success && res.data) {
    // 正确的数据路径: res.data.result.results 是一个对象字典
    // 格式: {"twitter_0": {...}, "reddit_0": {...}} 或单平台 {"reddit_0": {...}}
    const resultData = res.data.result || res.data
    const resultsDict = resultData.results || resultData
    
    // 将对象字典转换为数组，优先获取 reddit 平台的回复
    let agentResult = null
    const agentId = selectedAgentIndex.value
    
    if (typeof resultsDict === 'object' && !Array.isArray(resultsDict)) {
      // 优先使用 reddit 平台回复，其次 twitter
      const redditKey = `reddit_${agentId}`
      const twitterKey = `twitter_${agentId}`
      agentResult = resultsDict[redditKey] || resultsDict[twitterKey] || Object.values(resultsDict)[0]
    } else if (Array.isArray(resultsDict) && resultsDict.length > 0) {
      // 兼容数组格式
      agentResult = resultsDict[0]
    }
    const responseContent = agentResult?.response || agentResult?.answer
    if (responseContent) {
      chatHistory.value.push({
        role: 'assistant',
        content: responseContent,
        citations: agentResult.citations,
        timestamp: new Date().toISOString()
      })
      addLog(`${selectedAgent.value.name} 已回复`)
    } else {
      throw new Error('无响应数据')
    }
  } else {
    throw new Error(res.error || '请求失败')
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (chatMessages.value) {
      chatMessages.value.scrollTop = chatMessages.value.scrollHeight
    }
  })
}

// Survey Methods
const toggleAgentSelection = (idx) => {
  const newSet = new Set(selectedAgents.value)
  if (newSet.has(idx)) {
    newSet.delete(idx)
  } else {
    newSet.add(idx)
  }
  selectedAgents.value = newSet
}

const selectAllAgents = () => {
  const newSet = new Set(selectedAgents.value)
  surveyPeople.value.forEach(({idx}) => newSet.add(idx))
  selectedAgents.value = newSet
}

const onSurveyResultsScroll = (e) => {
  isSurveyResultsScrolled.value = e.target.scrollTop > 0
}

const startNewSurvey = () => {
  showSurveySetup.value = true
}

const cancelNewSurvey = () => {
  surveyError.value = ''
  showSurveySetup.value = false
}

const clearAgentSelection = () => {
  selectedAgents.value = new Set()
}

const submitSurvey = async () => {
  if (!selectedAgents.value.size || !surveyQuestion.value.trim() || isSurveying.value) return
  isSurveying.value = true
  received.value = 0
  surveyError.value = ''
  const question = surveyQuestion.value.trim()
  const ids = [...selectedAgents.value]
  const retry = pendingSurvey && pendingSurvey.question === question &&
    ids.every(id => pendingSurvey.failed.has(id))
  const results = retry ? new Map(pendingSurvey.results) : new Map()
  const order = retry ? pendingSurvey.order : ids
  // Keep the live questionnaire responsive and retry only the affected people.
  const queue = isLive ? ids.map(id => [id]) : [ids]
  const worker = async () => {
    while (queue.length && mounted) {
      const batch = queue.shift()
      let replies
      try {
        const response = await interviewAgents({ simulation_id:props.simulationId,
          interviews:batch.map(id => ({agent_id:id,prompt:question})) })
        replies = response.data?.result?.results
      } catch {
        // Only this batch failed. Other workers can complete and keep their replies.
      }
      if (!mounted) return
      for (const id of batch) {
        const agent = profiles.value[id]
        const reply = replies?.['reddit_' + id] || replies?.['twitter_' + id]
        if (!reply?.response) continue
        results.set(id, { agent_id:id, agent_name:agent.name, profession:agent.profession, question,
          answer:reply.response, citations:reply.citations })
        received.value++
      }
    }
  }
  try {
    await Promise.all(Array.from({length:Math.min(8, queue.length)},worker))
    if (!mounted) return
    surveyResults.value = order.map(id => results.get(id)).filter(Boolean)
    showSurveySetup.value = !results.size
    const pending = order.filter(id => !results.has(id))
    pendingSurvey = pending.length ? { question, order, results, failed: new Set(pending) } : null
    if (pending.length) {
      surveyError.value = pending.length + ' 名角色暂未回复。' + (results.size ? '已保留其他回答，重新发起时默认只重试未回复的角色。' : '请稍后重试。')
      selectedAgents.value = new Set(pending)
    }
    addLog('收到 ' + results.size + ' 条问卷回复')
  } catch (err) {
    surveyError.value = err.message || '问卷请求失败'
  } finally {
    isSurveying.value = false
  }
}

const loadProfiles = async () => {
  profileError.value = ''
  const res = await getSimulationProfilesRealtime(props.simulationId, 'reddit')
  if (res.success) profiles.value = (res.data.profiles || []).filter(p => p.entity_type!=='organization')
  else profileError.value = res.error || '读取推演角色失败'
}

// Click outside to close dropdown
const handleClickOutside = (e) => {
  const dropdown = document.querySelector('.agent-dropdown')
  if (dropdown && !dropdown.contains(e.target)) {
    showAgentDropdown.value = false
  }
}

// Lifecycle
onMounted(() => {
  addLog('正在读取报告和推演角色…')
  loadProfiles()
  if (!isLive) getDemoQuestions().then(result => { if (result.success) demoQuestions.value = result.data })
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  mounted = false
  document.removeEventListener('click', handleClickOutside)
})

</script>

<style scoped>
.example-picker { display:flex; align-items:center; gap:8px; padding:9px 15px; font-size:12px; color:#555; flex-wrap:wrap; flex-shrink:0; }
.example-picker select { flex:1; min-width:0; width:0; border:1px solid #ddd; padding:6px; border-radius:4px; background:#fff; }
.example-picker button { text-decoration:underline; cursor:pointer; }
.demo-question {
  align-self: flex-start;
  margin: 8px 16px 0;
  color: #205378;
  text-decoration: underline;
  font-size: 13px;
}
.interaction-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #F8F9FA;
  font-family: 'Inter', 'Noto Sans SC', system-ui, sans-serif;
  overflow: hidden;
}

/* Utility Classes */
.mono {
  font-family: 'JetBrains Mono', 'SF Mono', 'Monaco', 'Consolas', monospace;
}

/* Main Split Layout */
.main-split-layout {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.left-panel.report-style {
  width: 44%;
  background: white;
  border-right: 1px solid #dce4e9;
  padding: 0 clamp(18px, 3vw, 42px) 60px;
  overflow-y: auto;
}
.interaction-nav {
  padding: 10px 18px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: space-between;
  font-size: 13px;
  color: #536776;
}
.interaction-nav a { color: #205378; text-decoration: underline; }

.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #FFFFFF;
  overflow: hidden;
}

/* Action Bar - Professional Design */
.action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-bottom: 1px solid #E5E7EB;
  background: linear-gradient(180deg, #FFFFFF 0%, #FAFBFC 100%);
  gap: 16px;
}

.action-bar-header {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 160px;
}

.action-bar-icon {
  color: #1F2937;
  flex-shrink: 0;
}

.action-bar-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.action-bar-title {
  font-size: 13px;
  font-weight: 600;
  color: #1F2937;
  letter-spacing: -0.01em;
}

.action-bar-subtitle {
  font-size: 11px;
  color: #9CA3AF;
}

.action-bar-subtitle.mono {
  font-family: 'JetBrains Mono', 'SF Mono', monospace;
}

.action-bar-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  justify-content: flex-end;
}

.tab-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 500;
  color: #6B7280;
  background: #F3F4F6;
  border: 1px solid transparent;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.tab-pill:hover {
  background: #E5E7EB;
  color: #374151;
}

.tab-pill.active {
  background: #1F2937;
  color: #FFFFFF;
  box-shadow: 0 2px 8px rgba(31, 41, 55, 0.15);
}

.tab-pill svg {
  flex-shrink: 0;
  opacity: 0.7;
}

.tab-pill.active svg {
  opacity: 1;
}

.tab-divider {
  width: 1px;
  height: 24px;
  background: #E5E7EB;
  margin: 0 6px;
}

.agent-pill {
  width: 200px;
  justify-content: space-between;
}

.agent-pill span {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
}

.survey-pill {
  background: #ECFDF5;
  color: #047857;
}

.survey-pill:hover {
  background: #D1FAE5;
  color: #065F46;
}

.survey-pill.active {
  background: #047857;
  color: #FFFFFF;
  box-shadow: 0 2px 8px rgba(4, 120, 87, 0.2);
}

/* Interaction Header */
.interaction-header {
  padding: 16px 24px;
  border-bottom: 1px solid #E5E7EB;
  background: #FAFAFA;
}

.tab-switcher {
  display: flex;
  gap: 8px;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 600;
  color: #6B7280;
  background: transparent;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  background: #F9FAFB;
  border-color: #D1D5DB;
}

.tab-btn.active {
  background: #1F2937;
  color: #FFFFFF;
  border-color: #1F2937;
}

.tab-btn svg {
  flex-shrink: 0;
}

/* Chat Container */
.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 报告智能体 Tools Card */
.report-agent-tools-card {
  border-bottom: 1px solid #E5E7EB;
  background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%);
}

.tools-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
}

.tools-card-avatar {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  background: linear-gradient(135deg, #1F2937 0%, #374151 100%);
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(31, 41, 55, 0.2);
}

.tools-card-info {
  flex: 1;
  min-width: 0;
}

.tools-card-name {
  font-size: 15px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 2px;
}

.tools-card-subtitle {
  font-size: 12px;
  color: #6B7280;
}

.tools-card-toggle {
  width: 28px;
  height: 28px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6B7280;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.tools-card-toggle:hover {
  background: #F9FAFB;
  border-color: #D1D5DB;
}

.tools-card-toggle svg {
  transition: transform 0.3s ease;
}

.tools-card-toggle svg.is-expanded {
  transform: rotate(180deg);
}

.tools-card-body {
  padding: 0 20px 16px 20px;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.tool-item {
  display: flex;
  gap: 10px;
  padding: 12px;
  background: #FFFFFF;
  border-radius: 10px;
  border: 1px solid #E5E7EB;
  transition: all 0.2s ease;
}

.tool-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.tool-icon-wrapper {
  width: 32px;
  height: 32px;
  min-width: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tool-purple .tool-icon-wrapper {
  background: rgba(139, 92, 246, 0.1);
  color: #8B5CF6;
}

.tool-blue .tool-icon-wrapper {
  background: rgba(59, 130, 246, 0.1);
  color: #3B82F6;
}

.tool-orange .tool-icon-wrapper {
  background: rgba(249, 115, 22, 0.1);
  color: #F97316;
}

.tool-green .tool-icon-wrapper {
  background: rgba(34, 197, 94, 0.1);
  color: #22C55E;
}

.tool-content {
  flex: 1;
  min-width: 0;
}

.tool-name {
  font-size: 12px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 4px;
}

.tool-desc {
  font-size: 11px;
  color: #6B7280;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Agent Profile Card */
.agent-profile-card {
  border-bottom: 1px solid #E5E7EB;
  background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%);
}

.profile-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
}

.profile-card-avatar {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  background: linear-gradient(135deg, #1F2937 0%, #374151 100%);
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(31, 41, 55, 0.2);
}

.profile-card-info {
  flex: 1;
  min-width: 0;
}

.profile-card-name {
  font-size: 15px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 2px;
}

.profile-card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #6B7280;
}

.profile-card-handle {
  color: #9CA3AF;
}

.profile-card-profession {
  padding: 2px 8px;
  background: #E5E7EB;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}

.profile-card-toggle {
  width: 28px;
  height: 28px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6B7280;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.profile-card-toggle:hover {
  background: #F9FAFB;
  border-color: #D1D5DB;
}

.profile-card-toggle svg {
  transition: transform 0.3s ease;
}

.profile-card-toggle svg.is-expanded {
  transform: rotate(180deg);
}

.profile-card-body {
  padding: 0 20px 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.profile-card-label {
  font-size: 11px;
  font-weight: 600;
  color: #9CA3AF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 6px;
}

.profile-card-bio {
  background: #FFFFFF;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #E5E7EB;
}

.profile-card-bio p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #4B5563;
}

/* Target Selector */
.target-selector {
  padding: 16px 24px;
  border-bottom: 1px solid #E5E7EB;
}

.selector-label {
  font-size: 11px;
  font-weight: 600;
  color: #9CA3AF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.selector-options {
  display: flex;
  gap: 12px;
}

.target-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  background: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.target-option:hover {
  border-color: #D1D5DB;
}

.target-option.active {
  background: #1F2937;
  color: #FFFFFF;
  border-color: #1F2937;
}

/* Agent Dropdown */
.agent-dropdown {
  position: relative;
}

.dropdown-arrow {
  margin-left: 4px;
  transition: transform 0.2s ease;
  opacity: 0.6;
}

.dropdown-arrow.open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  min-width: 240px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06);
  max-height: 320px;
  overflow-y: auto;
  z-index: 100;
}

.dropdown-header {
  padding: 12px 16px 8px;
  font-size: 11px;
  font-weight: 600;
  color: #9CA3AF;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #F3F4F6;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  cursor: pointer;
  transition: all 0.15s ease;
  border-left: 3px solid transparent;
}

.dropdown-item:hover {
  background: #F9FAFB;
  border-left-color: #1F2937;
}

.dropdown-item:first-of-type {
  margin-top: 4px;
}

.dropdown-item:last-child {
  margin-bottom: 4px;
}

.agent-avatar {
  width: 32px;
  height: 32px;
  min-width: 32px;
  min-height: 32px;
  background: linear-gradient(135deg, #1F2937 0%, #374151 100%);
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
  box-shadow: 0 2px 4px rgba(31, 41, 55, 0.1);
}

.agent-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.agent-name {
  font-size: 13px;
  font-weight: 600;
  color: #1F2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.agent-role {
  font-size: 11px;
  color: #9CA3AF;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Chat Messages */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: #9CA3AF;
}

.question-samples {
  flex:none; margin-block:auto; padding:5px 0; align-self:center;
  display:grid; gap:9px; width:min(100%,560px); font-size:13px;
}
.sample-head,.sample-question { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.sample-head { padding:0 2px 3px; color:#475569; font-size:12px; font-weight:600; }
.sample-head button { color:#526273; font-weight:400; cursor:pointer; }
.sample-question { width:100%; border:1px solid #e1e6eb; padding:12px 14px; border-radius:8px; line-height:1.65; text-align:left; color:#233142; cursor:pointer; }
.sample-question:hover,.sample-question:focus-visible { border-color:#97a6b6; background:#f6f8fa; }
.sample-question span:last-child { color:#637286; }
.answer-chapters { display:flex; flex-wrap:wrap; gap:5px 12px; }
.answer-chapters button,.return-chat { color:#245779; font-size:12px; cursor:pointer; text-align:left; }
.answer-chapters button:hover { text-decoration:underline; }
.return-chat { display:none; background:#fff; padding:10px 14px; border-bottom:1px solid #e5e7eb; }

.empty-icon {
  opacity: 0.3;
}

.empty-text {
  font-size: 14px;
  text-align: center;
  max-width: 280px;
  line-height: 1.6;
}

.chat-message {
  display: flex;
  gap: 12px;
}

.chat-message.user {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 36px;
  height: 36px;
  min-width: 36px;
  min-height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.chat-message.user .message-avatar {
  background: #1F2937;
  color: #FFFFFF;
}

.chat-message.assistant .message-avatar {
  background: #F3F4F6;
  color: #374151;
}

.message-content {
  max-width: 70%;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.chat-message.user .message-content {
  align-items: flex-end;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.chat-message.user .message-header {
  flex-direction: row-reverse;
}

.sender-name {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
}

.message-time {
  font-size: 11px;
  color: #9CA3AF;
}

.message-text {
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.5;
}

.chat-message.user .message-text {
  background: #1F2937;
  color: #FFFFFF;
  border-bottom-right-radius: 4px;
}

.chat-message.assistant .message-text {
  background: #F3F4F6;
  color: #374151;
  border-bottom-left-radius: 4px;
}

.chat-message.error .message-avatar {
  background: #FEE2E2;
  color: #DC2626;
}

.chat-message.error .message-text {
  background: #FEF2F2;
  color: #991B1B;
  border: 1px solid #FECACA;
}

.chat-message.error .sender-name {
  color: #DC2626;
}

.survey-error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: #FEF2F2;
  border: 1px solid #FECACA;
  border-radius: 8px;
  color: #991B1B;
  font-size: 13px;
  margin-bottom: 12px;
}

.message-text :deep(.md-p) {
  margin: 0;
}

.message-text :deep(.md-p:last-child) {
  margin-bottom: 0;
}

.message-text :deep(.md-ol) {
  list-style: decimal;
  padding-inline-start: 1.5em;
  margin: 8px 0;
}

/* 无序列表样式 */
.message-text :deep(.md-ul) {
  padding-left: 20px;
  margin: 8px 0;
}

.message-text :deep(.md-li) {
  margin: 4px 0;
}

/* Typing Indicator */
.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 10px 14px;
  background: #F3F4F6;
  border-radius: 12px;
  border-bottom-left-radius: 4px;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background: #9CA3AF;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) { animation-delay: 0s; }
.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-8px); }
}

/* Chat Input */
.chat-input-area {
  padding: 16px 24px;
  border-top: 1px solid #E5E7EB;
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.chat-input {
  flex: 1;
  padding: 12px 16px;
  font-size: 14px;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  resize: none;
  font-family: inherit;
  line-height: 1.5;
  transition: border-color 0.2s ease;
}

.chat-input:focus {
  outline: none;
  border-color: #1F2937;
}

.chat-input:disabled {
  background: #F9FAFB;
  cursor: not-allowed;
}

.send-btn {
  width: 44px;
  height: 44px;
  background: #1F2937;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;
}

.send-btn:hover:not(:disabled) {
  background: #374151;
}

.send-btn:disabled {
  background: #E5E7EB;
  color: #9CA3AF;
  cursor: not-allowed;
}

/* Survey Container */
.survey-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.survey-setup {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-bottom: 1px solid #E5E7EB;
  overflow: hidden;
}

.survey-setup-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

.setup-section {
  margin-bottom: 24px;
}

.setup-section:first-child {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
}

.setup-section:last-child {
  margin-bottom: 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.setup-section .section-header .section-title {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}

.selection-count {
  font-size: 12px;
  color: #9CA3AF;
}

/* Agents Grid */
.agents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
  flex: 1;
  overflow-y: auto;
  padding: 4px;
  align-content: start;
}

.agent-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.agent-checkbox:hover {
  border-color: #D1D5DB;
}

.agent-checkbox.checked {
  background: #F0FDF4;
  border-color: #10B981;
}

.agent-checkbox input {
  display: none;
}

.checkbox-avatar {
  width: 28px;
  height: 28px;
  min-width: 28px;
  min-height: 28px;
  background: #E5E7EB;
  color: #374151;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  flex-shrink: 0;
}

.agent-checkbox.checked .checkbox-avatar {
  background: #10B981;
  color: #FFFFFF;
}

.checkbox-info {
  flex: 1;
  min-width: 0;
}

.checkbox-name {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #1F2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.checkbox-role {
  display: block;
  font-size: 10px;
  color: #9CA3AF;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.checkbox-indicator {
  width: 20px;
  height: 20px;
  border: 2px solid #E5E7EB;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.agent-checkbox.checked .checkbox-indicator {
  background: #10B981;
  border-color: #10B981;
  color: #FFFFFF;
}

.checkbox-indicator svg {
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.2s ease;
}

.agent-checkbox.checked .checkbox-indicator svg {
  opacity: 1;
  transform: scale(1);
}

.selection-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.action-link {
  font-size: 12px;
  color: #6B7280;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.action-link:hover {
  color: #1F2937;
  text-decoration: underline;
}

.action-divider {
  color: #E5E7EB;
}

/* Survey Input */
.survey-input {
  width: 100%;
  padding: 14px 16px;
  font-size: 14px;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  resize: none;
  font-family: inherit;
  line-height: 1.5;
  transition: border-color 0.2s ease;
}

.survey-input:focus {
  outline: none;
  border-color: #1F2937;
}

.survey-action-row {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.survey-submit-btn {
  flex: 1;
  padding: 14px 24px;
  font-size: 14px;
  font-weight: 600;
  color: #FFFFFF;
  background: #1F2937;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.survey-submit-btn:hover:not(:disabled) {
  background: #374151;
}

.survey-submit-btn:disabled {
  background: #E5E7EB;
  color: #9CA3AF;
  cursor: not-allowed;
}

.survey-cancel-btn {
  padding: 14px 24px;
  font-size: 14px;
  font-weight: 600;
  color: #6B7280;
  background: #F3F4F6;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.survey-cancel-btn:hover {
  background: #E5E7EB;
  color: #374151;
}

.loading-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #FFFFFF;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Survey Results */
.survey-results {
  flex: 1;
  overflow-y: auto;
  padding: 0 0 24px;
}

.results-header {
  display: flex;
  align-items: center;
  gap: 8px;
  position: sticky;
  top: 0;
  background: #FFFFFF;
  padding: 8px 24px;
  margin-top: 16px;
  margin-bottom: 8px;
  z-index: 5;
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease;
}

.results-header.is-stuck {
  border-bottom-color: #E5E7EB;
}

.results-title {
  font-size: 14px;
  font-weight: 600;
  color: #1F2937;
}

.results-count {
  font-size: 12px;
  color: #9CA3AF;
  margin-right: auto;
}

.new-survey-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 500;
  color: #047857;
  background: #ECFDF5;
  border: 1px solid transparent;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.new-survey-btn svg {
  flex-shrink: 0;
  opacity: 0.7;
}

.new-survey-btn:hover {
  background: #D1FAE5;
  color: #065F46;
}

.new-survey-btn:hover svg {
  opacity: 1;
}

.results-footer {
  display: flex;
  justify-content: center;
  margin: 20px 24px 0;
  padding-top: 16px;
  border-top: 1px solid #F3F4F6;
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0 24px;
}

.result-card {
  background: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 20px;
}

.result-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.result-avatar {
  width: 36px;
  height: 36px;
  min-width: 36px;
  min-height: 36px;
  background: #1F2937;
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.result-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.result-name {
  font-size: 14px;
  font-weight: 600;
  color: #1F2937;
}

.result-role {
  font-size: 12px;
  color: #9CA3AF;
}

.result-question {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px;
  background: #FFFFFF;
  border-radius: 8px;
  margin-bottom: 12px;
  font-size: 13px;
  color: #6B7280;
}

.result-question svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.result-answer {
  font-size: 14px;
  line-height: 1.7;
  color: #374151;
}

/* Markdown Styles */
:deep(.md-p) {
  margin: 0 0 12px 0;
}

:deep(.md-h2) {
  font-size: 20px;
  font-weight: 700;
  color: #1F2937;
  margin: 24px 0 12px 0;
}

:deep(.md-h3) {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin: 20px 0 10px 0;
}

:deep(.md-h4) {
  font-size: 14px;
  font-weight: 600;
  color: #4B5563;
  margin: 16px 0 8px 0;
}

:deep(.md-h5) {
  font-size: 13px;
  font-weight: 600;
  color: #6B7280;
  margin: 12px 0 6px 0;
}

:deep(.md-ul), :deep(.md-ol) {
  margin: 12px 0;
  padding-left: 24px;
}

:deep(.md-li), :deep(.md-oli) {
  margin: 6px 0;
}

/* 聊天/问卷区域的引用样式 */
.chat-messages :deep(.md-quote),
.result-answer :deep(.md-quote) {
  margin: 12px 0;
  padding: 12px 16px;
  background: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  color: #4B5563;
}

:deep(.code-block) {
  margin: 12px 0;
  padding: 12px 16px;
  background: #1F2937;
  border-radius: 6px;
  overflow-x: auto;
}

:deep(.code-block code) {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: #E5E7EB;
}

:deep(.inline-code) {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  background: #F3F4F6;
  padding: 2px 6px;
  border-radius: 4px;
  color: #1F2937;
}

:deep(.md-hr) {
  border: none;
  border-top: 1px solid #E5E7EB;
  margin: 24px 0;
}

.interaction-panel, .right-panel { container-type: inline-size; }
.main-split-layout, .chat-container, .chat-messages, .survey-container, .survey-setup { min-height: 0; }
.right-panel, .message-content, .chat-input, .result-card, .result-answer { min-width: 0; }
.chat-message.assistant .message-content { max-width: calc(100% - 48px); }
.chat-message { flex-shrink: 0; }
.message-text :deep(p + p), .result-answer :deep(p + p) { margin-top: .65em; }
.tab-pill:disabled { cursor: wait; opacity: .6; }
.agent-role { white-space: normal; font-size: 11px; }
.action-bar { flex-wrap: wrap; }
.survey-setup-body { overflow-y: auto; }
.setup-section:first-child { flex: 0 0 auto; overflow: visible; }
.agents-grid { max-height:clamp(155px,30dvh,340px); flex:0 1 auto; overflow-y:auto; overscroll-behavior:contain; }
.dropdown-menu { width:min(320px,calc(100cqw - 28px)); }
.dropdown-menu .dropdown-item { width:100%; text-align:left; border-left:none; }
.dropdown-menu .dropdown-header { position:sticky; background:#fff; top:0; z-index:1; }
.dropdown-header input,.survey-search { width:100%; padding:8px 10px; border:1px solid #dfe3e6; font-size:13px; font-weight:400; color:#20252a; border-radius:5px; background:#fff; }
.survey-search { margin-bottom:9px; }
.dropdown-header p { margin-top:5px; }
.agent-profile-card { max-height:34dvh; flex-shrink:0; overflow:auto; }
.profile-card-bio p + p { margin-top:5px; }
.survey-setup-body .setup-section { flex-shrink:0; }
@container (max-width: 970px) {
  .left-panel.report-style { display: none; }
  .reading-chapter .left-panel.report-style { display:block; width:100%; padding-inline:14px; }
  .reading-chapter .right-panel { display:none; }
  .return-chat { display:block; }
}
@container (max-width: 720px) {
  .action-bar { padding: 9px 10px; }
  .action-bar-header, .tab-divider { display: none; }
  .action-bar-tabs { min-width: 0; flex-wrap: wrap; justify-content: center; }
  .action-bar-tabs .tab-pill { padding: 8px 10px; min-width: 0; width: auto; }
  .agent-dropdown { min-width: 0; }
  .chat-messages, .survey-setup, .chat-input-area, .tools-card-header { padding: 12px; }
  .interaction-nav { padding: 9px 12px; }
  .message-text { padding: 10px; }
  .chat-input { padding: 8px; }
  .survey-setup-body .agents-grid { grid-template-columns: 1fr; }
  .survey-setup-body .setup-section { margin-bottom: 12px; }
  .dropdown-menu { max-width: calc(100cqw - 16px); max-height: 40dvh; }
  .results-list { padding: 10px; }
  .result-card { padding: 14px; }
}
@container (max-width: 480px) {
  .sample-question { padding:9px 11px; }
  .question-samples { gap:7px; }
  .message-text :deep(.md-table-scroll:has(td[data-column]) thead) {
    position:absolute; width:1px; height:1px; clip-path:inset(50%); overflow:hidden;
  }
  .message-text :deep(.md-table-scroll:has(td[data-column]) :is(table,tbody,tr,td)) {
    display:block; width:100%; min-width:0; border:0; padding:0; text-align:left;
  }
  .message-text :deep(.md-table-scroll:has(td[data-column]) tr+tr) {
    border-top:1px solid #dce3ea; margin-top:12px; padding-top:12px;
  }
  .message-text :deep(td[data-column]+td) { margin-top:7px; }
  .message-text :deep(td[data-column]::before) {
    content:attr(data-column); display:block; font-size:11px; font-weight:600; color:#607184; margin-bottom:2px;
  }
  .message-text :deep(td[data-column]:first-child) { font-weight:650; font-size:14px; }
  .action-bar-tabs .tab-pill { padding: 7px 8px; font-size: 12px; }
  .action-bar-tabs svg, .message-avatar { display: none; }
  .tab-pill span { max-width: 7em; overflow: hidden; text-overflow: ellipsis; }
  .chat-message.assistant .message-content { max-width: 100%; }
  .report-agent-tools-card { display: none; }
  .chat-message.user .message-content { max-width: 90%; }
  .interaction-nav { font-size: 12px; }
}
</style>
