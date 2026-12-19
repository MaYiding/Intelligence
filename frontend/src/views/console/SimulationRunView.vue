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
    @go-back="handleGoBack"
    @next-step="handleNextStep"
    @add-log="layout.addLog"
    @update-status="updateStatus"
    @sim-progress="onSimProgress"
  />
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, watchEffect, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Step3Simulation from '../../components/console/Step3Simulation.vue'
import { getProject, getSimulation, getSimulationConfig, stopSimulation, closeSimulationEnv, getEnvStatus, getSimulationHistory } from '@/api'

defineOptions({ name: 'SimulationRunView' })

const layout = inject('consoleLayout')

const route = useRoute()
const router = useRouter()

const props = defineProps({
  simulationId: String
})

// Data State
const currentSimulationId = ref(route.params.simulationId)
const maxRounds = ref(route.query.maxRounds ? parseInt(route.query.maxRounds) : null)
const action = ref(route.query.action || 'start')
const minutesPerRound = ref(30)
const projectData = ref(null)
const currentStatus = ref(action.value === 'view' ? 'completed' : 'processing')
const existingReportId = ref(null)

// Computed from layout
const graphData = computed(() => layout.graphData.value)
const systemLogs = computed(() => layout.systemLogs.value)

const isSimulating = computed(() => currentStatus.value === 'processing')

// --- 图谱随模拟进度同步更新 ---
let lastGraphSyncProgress = -1

const syncGraphWithSimulation = async (simProgress) => {
  // 进度无变化时跳过
  if (simProgress <= lastGraphSyncProgress) return
  lastGraphSyncProgress = simProgress

  const res = await layout.loadSimulationGraph(simProgress)
  if (res?.success && res.data) {
    const { node_count, edge_count, loading_progress } = res.data
    layout.addLog(`图谱同步更新，节点: ${node_count}，边: ${edge_count}，模拟进度: ${loading_progress}%`)
  }
}

// --- Status sync to layout ---
watchEffect(() => {
  const cls = currentStatus.value
  let text = '运行中'
  if (currentStatus.value === 'error') text = '错误'
  else if (currentStatus.value === 'completed') text = '已完成'
  layout.setStatus(cls, text)
})

// Sync isSimulating to layout
watch(isSimulating, (newValue, oldValue) => {
  layout.setIsSimulating(newValue)
  if (!newValue && oldValue === true) {
    // 模拟完成，加载最终完整图谱
    syncGraphWithSimulation(100)
  }
}, { immediate: true })

const onSimProgress = (progress) => {
  if (isSimulating.value) {
    syncGraphWithSimulation(progress)
  }
}

const updateStatus = (status) => {
  currentStatus.value = status
}

const handleGoBack = async () => {
  layout.addLog('准备返回 Step 2，正在关闭模拟...')

  try {
    const envStatusRes = await getEnvStatus({ simulation_id: currentSimulationId.value })

    if (envStatusRes.success && envStatusRes.data?.env_alive) {
      layout.addLog('正在关闭模拟环境...')
      try {
        await closeSimulationEnv({
          simulation_id: currentSimulationId.value,
          timeout: 10
        })
        layout.addLog('✓ 模拟环境已关闭')
      } catch (closeErr) {
        layout.addLog('关闭模拟环境失败，尝试强制停止...')
        try {
          await stopSimulation({ simulation_id: currentSimulationId.value })
          layout.addLog('✓ 模拟已强制停止')
        } catch (stopErr) {
          layout.addLog(`强制停止失败: ${stopErr.message}`)
        }
      }
    } else {
      if (isSimulating.value) {
        layout.addLog('正在停止模拟进程...')
        try {
          await stopSimulation({ simulation_id: currentSimulationId.value })
          layout.addLog('✓ 模拟已停止')
        } catch (err) {
          layout.addLog(`停止模拟失败: ${err.message}`)
        }
      }
    }
  } catch (err) {
    layout.addLog(`检查模拟状态失败: ${err.message}`)
  }

  router.push({ name: 'Simulation', params: { simulationId: currentSimulationId.value } })
}

const handleNextStep = () => {
  layout.addLog('进入 Step 4: 报告生成')
}

// --- Data Logic ---
const loadSimulationData = async () => {
  try {
    layout.addLog(`加载模拟数据: ${currentSimulationId.value}`)

    await checkExistingReport()

    const simRes = await getSimulation(currentSimulationId.value)
    if (simRes.success && simRes.data) {
      const simData = simRes.data

      if (simData.report_id) {
        existingReportId.value = simData.report_id
        layout.addLog(`检测到已有报告: ${simData.report_id}`)
      }

      try {
        const configRes = await getSimulationConfig(currentSimulationId.value)
        if (configRes.success && configRes.data?.time_config?.minutes_per_round) {
          minutesPerRound.value = configRes.data.time_config.minutes_per_round
          layout.addLog(`时间配置: 每轮 ${minutesPerRound.value} 分钟`)
        }
      } catch (configErr) {
        layout.addLog(`获取时间配置失败，使用默认值: ${minutesPerRound.value}分钟/轮`)
      }

      if (simData.project_id) {
        const projRes = await getProject(simData.project_id)
        if (projRes.success && projRes.data) {
          projectData.value = projRes.data
          layout.addLog(`项目加载成功: ${projRes.data.project_id}`)

          if (projRes.data.graph_id) {
            await layout.loadGraph(projRes.data.graph_id)
            if (!isSimulating.value) {
              layout.addLog('✓ 图谱数据加载成功')
            }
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

onMounted(() => {
  layout.addLog('SimulationRunView 初始化')
  layout.setStepInfo(3, '开始模拟')
  layout.setCurrentPhase(3)
  layout.viewMode.value = 'split'

  if (maxRounds.value) {
    layout.addLog(`自定义模拟轮数: ${maxRounds.value} 轮`)
  }

  loadSimulationData()
})

onUnmounted(() => {
  layout.setIsSimulating(false)
})
</script>
