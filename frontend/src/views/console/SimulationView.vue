<template>
  <Step2EnvSetup
    :simulationId="currentSimulationId"
    :projectData="projectData"
    :graphData="graphData"
    :systemLogs="systemLogs"
    :hasSimulationRun="hasSimulationRun"
    :existingReportId="existingReportId"
    :isSimulationRunning="isSimulationRunning"
    @go-back="handleGoBack"
    @next-step="handleNextStep"
    @add-log="layout.addLog"
    @update-status="updateStatus"
  />
</template>

<script setup>
import { ref, computed, onMounted, watchEffect, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Step2EnvSetup from '../../components/console/Step2EnvSetup.vue'
import { getProject, getSimulation, stopSimulation, getEnvStatus, closeSimulationEnv, getRunStatus, getSimulationHistory } from '@/api'

defineOptions({ name: 'SimulationView' })

const layout = inject('consoleLayout')

const route = useRoute()
const router = useRouter()

const props = defineProps({
  simulationId: String
})

// Data State
const currentSimulationId = ref(route.params.simulationId)
const projectData = ref(null)
const currentStatus = ref('processing')
const hasSimulationRun = ref(false)
const existingReportId = ref(null)
const isSimulationRunning = ref(false)

// Computed from layout
const graphData = computed(() => layout.graphData.value)
const systemLogs = computed(() => layout.systemLogs.value)

// --- Status sync to layout ---
watchEffect(() => {
  const cls = currentStatus.value
  let text = '准备中'
  if (currentStatus.value === 'error') text = '错误'
  else if (currentStatus.value === 'completed') text = '就绪'
  layout.setStatus(cls, text)
})

const updateStatus = (status) => {
  currentStatus.value = status
}

const handleGoBack = () => {
  if (projectData.value?.project_id) {
    router.push({ name: 'Process', params: { projectId: projectData.value.project_id } })
  } else {
    router.push('/console')
  }
}

const handleNextStep = (params = {}) => {
  layout.addLog('进入 Step 3: 开始模拟')

  if (params.maxRounds) {
    layout.addLog(`自定义模拟轮数: ${params.maxRounds} 轮`)
  } else {
    layout.addLog('使用自动配置的模拟轮数')
  }

  const routeParams = {
    name: 'SimulationRun',
    params: { simulationId: currentSimulationId.value },
    query: {
      action: 'start',
      ...(params.maxRounds ? { maxRounds: params.maxRounds } : {})
    }
  }

  router.push(routeParams)
}

// --- Data Logic ---

const checkAndStopRunningSimulation = async () => {
  if (!currentSimulationId.value) return

  try {
    const envStatusRes = await getEnvStatus({ simulation_id: currentSimulationId.value })

    if (envStatusRes.success && envStatusRes.data?.env_alive) {
      layout.addLog('检测到模拟环境正在运行，正在关闭...')

      try {
        const closeRes = await closeSimulationEnv({
          simulation_id: currentSimulationId.value,
          timeout: 10
        })

        if (closeRes.success) {
          layout.addLog('✓ 模拟环境已关闭')
        } else {
          layout.addLog(`关闭模拟环境失败: ${closeRes.error || '未知错误'}`)
          await forceStopSimulation()
        }
      } catch (closeErr) {
        layout.addLog(`关闭模拟环境异常: ${closeErr.message}`)
        await forceStopSimulation()
      }
    } else {
      const simRes = await getSimulation(currentSimulationId.value)
      if (simRes.success && simRes.data?.status === 'running') {
        layout.addLog('检测到模拟状态为运行中，正在停止...')
        await forceStopSimulation()
      }
    }
  } catch (err) {
    console.warn('检查模拟状态失败:', err)
  }
}

const forceStopSimulation = async () => {
  try {
    const stopRes = await stopSimulation({ simulation_id: currentSimulationId.value })
    if (stopRes.success) {
      layout.addLog('✓ 模拟已强制停止')
    } else {
      layout.addLog(`强制停止模拟失败: ${stopRes.error || '未知错误'}`)
    }
  } catch (err) {
    layout.addLog(`强制停止模拟异常: ${err.message}`)
  }
}

const loadSimulationData = async () => {
  try {
    layout.addLog(`加载模拟数据: ${currentSimulationId.value}`)

    await checkSimulationRunStatus()
    await checkExistingReport()

    const simRes = await getSimulation(currentSimulationId.value)
    if (simRes.success && simRes.data) {
      const simData = simRes.data

      if (simData.project_id) {
        const projRes = await getProject(simData.project_id)
        if (projRes.success && projRes.data) {
          projectData.value = projRes.data
          layout.addLog(`项目加载成功: ${projRes.data.project_id}`)

          if (projRes.data.graph_id) {
            await layout.loadGraph(projRes.data.graph_id)
            layout.addLog('图谱数据加载成功')
          }
        }
      }
    } else {
      layout.addLog(`加载模拟数据失败: ${simRes.error || '未知错误'}`)
    }
  } catch (err) {
    layout.addLog(`加载异常: ${err.message}`)
  }
}

const checkSimulationRunStatus = async () => {
  try {
    const res = await getRunStatus(currentSimulationId.value)
    if (res.success && res.data) {
      const runData = res.data
      isSimulationRunning.value = runData.runner_status === 'running'
      if (
        (runData.twitter_current_round && runData.twitter_current_round > 0) ||
        (runData.reddit_current_round && runData.reddit_current_round > 0) ||
        runData.twitter_completed ||
        runData.reddit_completed
      ) {
        hasSimulationRun.value = true
        layout.addLog('检测到已有模拟运行结果')
      }
    }
  } catch (err) {
    console.warn('Check simulation run status failed:', err)
  }
}

const checkExistingReport = async () => {
  try {
    const res = await getSimulationHistory(50)
    if (res.success && res.data) {
      const matchingSimulation = res.data.find(
        sim => sim.simulation_id === currentSimulationId.value
      )
      if (matchingSimulation && matchingSimulation.report_id) {
        existingReportId.value = matchingSimulation.report_id
        layout.addLog(`检测到已有报告: ${matchingSimulation.report_id}`)
      }
    }
  } catch (err) {
    console.warn('Check existing report failed:', err)
  }
}

onMounted(async () => {
  layout.addLog('SimulationView 初始化')
  layout.setStepInfo(2, '环境搭建')
  layout.setCurrentPhase(2)
  layout.viewMode.value = 'split'

  await checkAndStopRunningSimulation()
  loadSimulationData()
})

</script>
