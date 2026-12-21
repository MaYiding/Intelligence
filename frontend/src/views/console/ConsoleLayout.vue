<template>
  <div class="console-layout">
    <ConsoleHeader
      :currentStep="headerStep"
      :stepName="headerStepName"
      :statusClass="headerStatusClass"
      :statusText="headerStatusText"
      v-model:viewMode="viewMode"
      @back="goBackToList"
    />

    <main class="content-area" :class="{ split: viewMode === 'split' }">
      <div class="panel-wrapper left" :inert="viewMode === 'workbench'" :style="leftPanelStyle">
        <div id="process-inspector" v-show="showTrace"></div>
        <GraphPanel ref="graphPanel" v-show="!showTrace"
          :build-progress="graphProgress"
          :graphData="graphData"
          :focusIds="focusIds"
          :loading="graphLoading"
          :error="graphError"
          :currentPhase="currentPhase"
          :isSimulating="isSimulating"
          @refresh="refreshGraph"
          @toggle-maximize="toggleMaximize('graph')"
        />
      </div>

      <div class="panel-wrapper right" :inert="viewMode === 'graph'" :style="rightPanelStyle">
        <router-view :key="$route.path" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, shallowRef, computed, provide, readonly, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import ConsoleHeader from '../../components/console/ConsoleHeader.vue'
import GraphPanel from '../../components/console/GraphPanel.vue'
import { getGraphData, getSimulationGraphData } from '@/api'
import { getCachedGraphData, setCachedGraphData } from '../../store/graphCache'

defineOptions({ name: 'ConsoleLayout' })

const router = useRouter()

// --- Layout State ---
const viewMode = ref('split')

// --- Graph State ---
const graphData = shallowRef(null)
const graphPanel = ref(null)
const pendingEvidence = ref(null)
function locateEvidence(id) {
  pendingEvidence.value = id
}
watch([pendingEvidence, graphData, graphPanel, viewMode], async ([id, graph, panel, mode]) => {
  if (!id || !graph || !panel || mode === 'workbench') return
  await nextTick()
  if (pendingEvidence.value !== id) return
  pendingEvidence.value = null
  await panel.locateEvidence(id)
}, { flush: 'post' })
const showTrace = ref(false)
const graphProgress = ref(100)
const focusIds = ref([])
const setFocus = ids => { focusIds.value = [...new Set(ids || [])] }
const graphLoading = ref(false)
const graphError = ref('')
const currentGraphId = ref(null)
const pendingGraphId = ref(null)
const pendingForceRefresh = ref(false)

// --- Header State ---
const headerStep = ref(1)
const headerStepName = ref('情报入库')
const headerStatusClass = ref('processing')
const headerStatusText = ref('初始化中')

// --- GraphPanel Props ---
const currentPhase = ref(-1)
const isSimulating = ref(false)

// --- System Logs ---
const systemLogs = ref([])

// --- Computed Layout Styles ---
const leftPanelStyle = computed(() => {
  if (viewMode.value === 'graph') return { width: '100%', opacity: 1, transform: 'none' }
  if (viewMode.value === 'workbench') return { width: '0%', opacity: 0, transform: 'translateX(-20px)' }
  return { width: '50%', opacity: 1, transform: 'none' }
})

const rightPanelStyle = computed(() => {
  if (viewMode.value === 'workbench') return { width: '100%', opacity: 1, transform: 'none' }
  if (viewMode.value === 'graph') return { width: '0%', opacity: 0, transform: 'translateX(20px)' }
  return { width: '50%', opacity: 1, transform: 'none' }
})

// --- Methods ---
const goBackToList = () => {
  router.push({ name: 'Console' })
}

const toggleMaximize = (target) => {
  if (viewMode.value === target) {
    viewMode.value = 'split'
  } else {
    viewMode.value = target
  }
}

const addLog = (msg) => {
  const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.' + new Date().getMilliseconds().toString().padStart(3, '0')
  systemLogs.value.push({ time, msg })
  if (systemLogs.value.length > 200) {
    systemLogs.value.shift()
  }
}

let graphRequest = 0
const loadGraph = async (graphId, forceRefresh = false) => {
  const request = ++graphRequest
  graphError.value = ''
  if (graphId !== currentGraphId.value) {
    graphData.value = null
    currentGraphId.value = graphId
  }
  graphLoading.value = false
  // 图谱面板不可见时，延迟加载
  if (viewMode.value === 'workbench') {
    pendingGraphId.value = graphId
    pendingForceRefresh.value = forceRefresh
    return
  }
  pendingGraphId.value = null  // 清除待加载标记

  if (!forceRefresh && currentGraphId.value === graphId && graphData.value) return

  if (!forceRefresh) {
    const cached = getCachedGraphData(graphId)
    if (cached) {
      graphData.value = cached
      currentGraphId.value = graphId
      return
    }
  }

  if (!isSimulating.value) {
    graphLoading.value = true
  }

  try {
    const res = await getGraphData(graphId)
    if (request !== graphRequest) return
    if (res.success) {
      graphData.value = res.data
      currentGraphId.value = graphId
      setCachedGraphData(graphId, res.data)
    } else {
      graphError.value = res.error || '图谱加载失败'
    }
  } catch (e) {
    if (request === graphRequest) graphError.value = e.message || '图谱加载失败'
  } finally {
    if (request === graphRequest) graphLoading.value = false
  }
}

watch(viewMode, (newMode) => {
  if (newMode !== 'workbench' && pendingGraphId.value) {
    loadGraph(pendingGraphId.value, pendingForceRefresh.value)
  }
})

const refreshGraph = () => {
  if (currentGraphId.value) {
    loadGraph(currentGraphId.value, true)
  }
}

const loadSimulationGraph = async (progress = 100) => {
  try {
    const res = await getSimulationGraphData(progress)
    if (res.success) {
      graphData.value = res.data
      if (res.data.loading_completed && currentGraphId.value) {
        setCachedGraphData(currentGraphId.value, res.data)
      }
    }
    return res
  } catch (e) {
    console.error('loadSimulationGraph error:', e)
    return null
  }
}

const setStepInfo = (step, name) => {
  pendingEvidence.value = null
  if (step !== 1) { showTrace.value = false; graphProgress.value = 100 }
  setFocus([])
  headerStep.value = step
  headerStepName.value = name
}

const setStatus = (statusClass, statusText) => {
  headerStatusClass.value = statusClass
  headerStatusText.value = statusText
}

const setCurrentPhase = (phase) => {
  currentPhase.value = phase
}

const setIsSimulating = (val) => {
  isSimulating.value = val
}

// --- Provide to child views ---
provide('consoleLayout', {
  locateEvidence,
  graphData, showTrace, graphProgress,
  graphLoading: readonly(graphLoading),
  systemLogs: readonly(systemLogs),
  viewMode,

  loadGraph,
  loadSimulationGraph,
  refreshGraph,
  setStepInfo,
  setFocus,
  setStatus,
  setCurrentPhase,
  setIsSimulating,
  addLog,
  goBackToList,
})
</script>

<style scoped>
.console-layout {
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #FFF;
  overflow: hidden;
  font-family: 'Space Grotesk', 'Noto Sans SC', system-ui, sans-serif;
}

.content-area {
  flex: 1;
  display: flex;
  position: relative;
  overflow: hidden;
}

.panel-wrapper {
  height: 100%;
  overflow: hidden;
  transition: width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.3s ease, transform 0.3s ease;
}

#process-inspector { height: 100%; overflow: hidden; }
.panel-wrapper.left {
  border-right: 1px solid #EAEAEA;
}

@media (max-width: 720px) {
  .content-area.split { flex-direction: column; }
  .content-area.split .panel-wrapper { width: 100% !important; }
  .content-area.split .panel-wrapper.left {
    height: 42%;
    border-right: 0;
    border-bottom: 1px solid #EAEAEA;
  }
  .content-area.split .panel-wrapper.right { flex: 1; min-height: 0; }
}
</style>
