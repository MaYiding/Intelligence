<template>
  <Step3Simulation
    :simulationId="currentSimulationId"
    :action="action"
    :maxRounds="maxRounds"
    :minutesPerRound="minutesPerRound"
    :projectData="projectData"
    :graphData="graphData"
    :systemLogs="systemLogs"
    :existingReportId="existingReportId"
    @focus-evidence="layout.setFocus"
    @add-log="layout.addLog"
    @update-status="updateStatus"
  />
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watchEffect, inject } from 'vue'
import { useRoute } from 'vue-router'
import Step3Simulation from '../../components/console/Step3Simulation.vue'
import { apiMode, getSimulation } from '@/api'

defineOptions({ name: 'SimulationRunView' })

const layout = inject('consoleLayout')

const route = useRoute()
const live = apiMode === 'live'

// Data State
const currentSimulationId = ref(route.params.simulationId)
const maxRounds = ref(route.query.maxRounds ? parseInt(route.query.maxRounds) : null)
const action = ref(route.query.action || 'view')
const minutesPerRound = ref(30)
const projectData = ref(null)
const currentStatus = ref('loading')
const existingReportId = ref(null)

// Computed from layout
const graphData = computed(() => layout.graphData.value || (projectData.value?.graph_id
  ? { graph_id: projectData.value.graph_id } : null))
const systemLogs = computed(() => layout.systemLogs.value)

const isSimulating = computed(() => currentStatus.value === 'processing')

// --- Status sync to layout ---
const statusText = { loading: '读取中', processing: live ? '运行中' : '回放中', stopping: live ? '正在停止' : '正在暂停',
  stopped: live ? '已停止' : '已暂停', idle: '等待开始', error: '模拟失败', completed: '已完成' }
watchEffect(() => {
  layout.setStatus(currentStatus.value, statusText[currentStatus.value])
  layout.setIsSimulating(isSimulating.value)
})

const updateStatus = (status) => {
  currentStatus.value = status
}

// --- Data Logic ---
const loadSimulationData = async () => {
  try {
    layout.addLog('读取角色与报道…')

    const simRes = await getSimulation(currentSimulationId.value, action.value === 'archive')
    if (simRes.success && simRes.data) {
      const simData = simRes.data

      if ((live || action.value === 'archive') && simData.report_id && simData.report?.status === 'completed') {
        existingReportId.value = simData.report_id
        layout.addLog('本轮报告已就绪')
      }

      projectData.value = simData
      if (simData.preparation?.payload?.schedule === 'one-turn-per-person') {
        minutesPerRound.value = 960 / (maxRounds.value || simData.rounds)
      }
      layout.setFocus([
        ...(simData.preparation?.payload?.citations || []),
        ...simData.turns.flatMap(turn => turn.citations || []),
      ])
      if (simData.graph_id) await layout.loadGraph(simData.graph_id)
    } else {
      layout.addLog(`加载模拟数据失败: ${simRes.error || '未知错误'}`)
    }
  } catch (err) {
    layout.addLog(`加载异常: ${err.message}`)
  }
}

onMounted(() => {
  layout.addLog('模拟运行页面初始化')
  layout.setStepInfo(3, '角色推演')
  layout.setCurrentPhase(3)
  layout.viewMode.value = matchMedia('(max-width: 720px)').matches ? 'workbench' : 'split'

  if (maxRounds.value) {
    layout.addLog(`自定义模拟轮数: ${maxRounds.value} 轮`)
  }

  loadSimulationData()
})

onUnmounted(() => layout.setIsSimulating(false))
</script>
