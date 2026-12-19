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

    <main class="content-area">
      <div class="panel-wrapper left" :style="leftPanelStyle">
        <GraphPanel
          :graphData="graphData"
          :loading="graphLoading"
          :currentPhase="currentPhase"
          :isSimulating="isSimulating"
          @refresh="refreshGraph"
          @toggle-maximize="toggleMaximize('graph')"
        />
      </div>

      <div class="panel-wrapper right" :style="rightPanelStyle">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, provide, readonly, watch } from 'vue'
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
const graphData = ref(null)
const graphLoading = ref(false)
const currentGraphId = ref(null)
const pendingGraphId = ref(null)
const pendingForceRefresh = ref(false)

// --- Header State ---
const headerStep = ref(1)
const headerStepName = ref('情报入库')
const headerStatusClass = ref('processing')
const headerStatusText = ref('Initializing')

// --- GraphPanel Props ---
const currentPhase = ref(-1)
const isSimulating = ref(false)

// --- System Logs ---
const systemLogs = ref([])

// --- Computed Layout Styles ---
const leftPanelStyle = computed(() => {
  if (viewMode.value === 'graph') return { width: '100%', opacity: 1, transform: 'translateX(0)' }
  if (viewMode.value === 'workbench') return { width: '0%', opacity: 0, transform: 'translateX(-20px)' }
  return { width: '50%', opacity: 1, transform: 'translateX(0)' }
})

const rightPanelStyle = computed(() => {
  if (viewMode.value === 'workbench') return { width: '100%', opacity: 1, transform: 'translateX(0)' }
  if (viewMode.value === 'graph') return { width: '0%', opacity: 0, transform: 'translateX(20px)' }
  return { width: '50%', opacity: 1, transform: 'translateX(0)' }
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

const loadGraph = async (graphId, forceRefresh = false) => {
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
    if (res.success) {
      graphData.value = res.data
      currentGraphId.value = graphId
      setCachedGraphData(graphId, res.data)
    }
  } catch (e) {
    console.error('loadGraph error:', e)
  } finally {
    graphLoading.value = false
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
  graphData: readonly(graphData),
  graphLoading: readonly(graphLoading),
  systemLogs: readonly(systemLogs),
  viewMode,

  loadGraph,
  loadSimulationGraph,
  refreshGraph,
  setStepInfo,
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
  will-change: width, opacity, transform;
}

.panel-wrapper.left {
  border-right: 1px solid #EAEAEA;
}
</style>
