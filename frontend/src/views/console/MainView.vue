<template>
  <!-- Step 1: 情报入库 -->
  <Step1GraphBuild
    v-if="currentStep === 1"
    :currentPhase="currentPhase"
    :projectData="projectData"
    :ontologyProgress="ontologyProgress"
    :buildProgress="buildProgress"
    :graphData="graphData"
    :systemLogs="systemLogs"
    :existingSimulationId="existingSimulationId"
    @next-step="handleNextStep"
  />
  <!-- Step 2: 环境搭建 -->
  <Step2EnvSetup
    v-else-if="currentStep === 2"
    :projectData="projectData"
    :graphData="graphData"
    :systemLogs="systemLogs"
    @go-back="handleGoBack"
    @next-step="handleNextStep"
    @add-log="layout.addLog"
  />
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watchEffect, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Step1GraphBuild from '../../components/console/Step1GraphBuild.vue'
import Step2EnvSetup from '../../components/console/Step2EnvSetup.vue'
import { generateOntology, getProject, buildGraph, getTaskStatus, getGraphData, listSimulations } from '@/api'
import { getPendingUpload, clearPendingUpload } from '../../store/pendingUpload'
import { setCachedGraphData } from '../../store/graphCache'
import { usePolling } from '../../utils/usePolling'

defineOptions({ name: 'ProcessView' })

const layout = inject('consoleLayout')

const route = useRoute()
const router = useRouter()

// Step State
const currentStep = ref(1)
const stepNames = ['情报入库', '环境搭建', '开始模拟', '报告生成', '深度互动']

// Data State
const currentProjectId = ref(route.params.projectId)
const loading = ref(false)
const error = ref('')
const projectData = ref(null)
// currentPhase: -1 初始化 / 0 情报处理中 / 1 情报网络构建中 / 2 完成
const currentPhase = ref(-1)
const ontologyProgress = ref(null)
const buildProgress = ref(null)
const existingSimulationId = ref(null)

// Computed from layout
const graphData = computed(() => layout.graphData.value)
const systemLogs = computed(() => layout.systemLogs.value)

// Polling (sequential: waits for previous request before scheduling next)
let currentTaskId = null
const { start: startTaskPoll, stop: stopPolling } = usePolling(() => pollTaskStatus(currentTaskId), 2000, { immediate: true })
const startPollingTask = (taskId) => { stopPolling(); currentTaskId = taskId; startTaskPoll() }

// 情报处理任务的等待（刷新页面后任务仍在后端运行时用）
let intelTimer = null
const stopIntelPolling = () => { if (intelTimer) { clearTimeout(intelTimer); intelTimer = null } }

// --- Status sync to layout ---
watchEffect(() => {
  const cls = error.value ? 'error' : (currentPhase.value >= 2 ? 'completed' : 'processing')
  let text = '初始化中'
  if (error.value) text = '错误'
  else if (currentPhase.value >= 2) text = '就绪'
  else if (currentPhase.value === 1) text = '情报网络构建中'
  else if (currentPhase.value === 0) text = '情报处理中'
  layout.setStatus(cls, text)
})

watchEffect(() => {
  layout.setCurrentPhase(currentPhase.value)
})

const handleNextStep = (params = {}) => {
  if (currentStep.value < 5) {
    currentStep.value++
    layout.addLog(`进入 Step ${currentStep.value}: ${stepNames[currentStep.value - 1]}`)
    layout.setStepInfo(currentStep.value, stepNames[currentStep.value - 1])

    if (currentStep.value === 3 && params.maxRounds) {
      layout.addLog(`自定义模拟轮数: ${params.maxRounds} 轮`)
    }
  }
}

const handleGoBack = () => {
  if (currentStep.value > 1) {
    currentStep.value--
    layout.addLog(`返回 Step ${currentStep.value}: ${stepNames[currentStep.value - 1]}`)
    layout.setStepInfo(currentStep.value, stepNames[currentStep.value - 1])
  }
}

// --- Data Logic ---
const initProject = async () => {
  layout.addLog('项目视图已初始化')
  layout.setStepInfo(currentStep.value, stepNames[currentStep.value - 1])
  layout.viewMode.value = 'split'

  if (currentProjectId.value === 'new') {
    await handleNewProject()
  } else {
    await loadProject()
  }
}

const handleNewProject = async () => {
  const pending = getPendingUpload()
  const companies = pending.options?.companies || []
  if (!pending.isPending || (pending.files.length === 0 && companies.length === 0 && !pending.simulationRequirement)) {
    error.value = '未找到企业语料、上传文件或情报需求'
    layout.addLog('错误: 新项目缺少输入')
    return
  }

  try {
    loading.value = true
    currentPhase.value = 0
    ontologyProgress.value = { message: '正在提交输入...', stages: null }
    layout.addLog('开始情报处理: 正在提交输入...')

    const formData = new FormData()
    pending.files.forEach(f => formData.append('files', f))
    formData.append('simulation_requirement', pending.simulationRequirement)
    companies.forEach(slug => formData.append('companies', slug))

    // 情报处理是后端的一段较长任务，处理期间由 onProgress 回传各子步的状态
    const res = await generateOntology(formData, ({ message, stages }) => {
      ontologyProgress.value = { message: message || '处理中...', stages: stages || null }
    })
    if (res.success) {
      clearPendingUpload()
      currentProjectId.value = res.data.project_id
      projectData.value = res.data

      router.replace({ name: 'Process', params: { projectId: res.data.project_id } })
      // 各子步的最终结果留在 projectData.intel 里，供 Step 1 面板展示
      ontologyProgress.value = null
      layout.addLog(`✓ 情报处理完成，项目ID: ${res.data.project_id}`)
      await startBuildGraph()
    } else {
      error.value = res.error || '情报处理失败'
      layout.addLog(`情报处理错误: ${error.value}`)
    }
  } catch (err) {
    error.value = err.message
    layout.addLog(`新建项目异常: ${err.message}`)
  } finally {
    loading.value = false
  }
}

const loadProject = async () => {
  try {
    loading.value = true
    layout.addLog(`加载项目 ${currentProjectId.value}...`)
    const res = await getProject(currentProjectId.value)
    if (res.success) {
      projectData.value = res.data
      updatePhaseByStatus(res.data.status)
      layout.addLog(`项目已加载，状态: ${res.data.status}`)

      await checkExistingSimulation()

      if (res.data.status === 'created' || res.data.status === 'intel_running') {
        // 情报处理还在后端进行：接着等
        await waitForIntel()
      } else if (res.data.status === 'intel_completed' && !res.data.graph_id) {
        await startBuildGraph()
      } else if (res.data.status === 'graph_building' && res.data.graph_build_task_id) {
        currentPhase.value = 1
        startPollingTask(res.data.graph_build_task_id)
      } else if (res.data.status === 'graph_completed' && res.data.graph_id) {
        currentPhase.value = 2
        await layout.loadGraph(res.data.graph_id)
        layout.addLog('✓ 情报网络加载成功')
      }
    } else {
      error.value = res.error
      layout.addLog(`加载项目错误: ${res.error}`)
    }
  } catch (err) {
    error.value = err.message
    layout.addLog(`加载项目异常: ${err.message}`)
  } finally {
    loading.value = false
  }
}

// 轮询项目状态直到情报处理结束，再按结果进入建图或加载
const waitForIntel = async () => {
  currentPhase.value = 0
  stopIntelPolling()

  const tick = async () => {
    const res = await getProject(currentProjectId.value)
    if (!res.success) {
      error.value = res.error
      return
    }
    const project = res.data
    projectData.value = project
    ontologyProgress.value = {
      message: project.intel?.current_message || '情报处理中...',
      stages: project.intel?.stages || null,
    }

    if (project.status === 'failed') {
      error.value = project.error || '情报处理失败'
      layout.addLog(`情报处理失败: ${error.value}`)
      return
    }
    if (project.status === 'created' || project.status === 'intel_running') {
      intelTimer = setTimeout(tick, 1500)
      return
    }

    ontologyProgress.value = null
    layout.addLog(`✓ 情报处理完成，项目ID: ${project.project_id}`)
    if (!project.graph_id) {
      await startBuildGraph()
    } else if (project.status === 'graph_building' && project.graph_build_task_id) {
      currentPhase.value = 1
      startPollingTask(project.graph_build_task_id)
    } else {
      currentPhase.value = 2
      await layout.loadGraph(project.graph_id)
      layout.addLog('✓ 情报网络加载成功')
    }
  }

  await tick()
}

const checkExistingSimulation = async () => {
  try {
    const res = await listSimulations(currentProjectId.value)
    if (res.success && res.data && res.data.length > 0) {
      existingSimulationId.value = res.data[0].simulation_id
      layout.addLog(`检测到已有模拟: ${existingSimulationId.value}`)
    }
  } catch (err) {
    console.warn('Check existing simulation failed:', err)
  }
}

const updatePhaseByStatus = (status) => {
  switch (status) {
    case 'created':
    case 'intel_running':
    case 'intel_completed': currentPhase.value = 0; break
    case 'graph_building': currentPhase.value = 1; break
    case 'graph_completed': currentPhase.value = 2; break
    case 'failed': error.value = '项目处理失败'; break
  }
}

const startBuildGraph = async () => {
  try {
    currentPhase.value = 1
    buildProgress.value = { progress: 0, message: '正在启动构建...' }
    layout.addLog('开始情报网络构建...')

    const res = await buildGraph({ project_id: currentProjectId.value })
    if (res.success) {
      layout.addLog(`情报网络构建任务已启动，任务ID: ${res.data.task_id}`)
      startPollingTask(res.data.task_id)
    } else {
      error.value = res.error
      layout.addLog(`启动构建错误: ${res.error}`)
    }
  } catch (err) {
    error.value = err.message
    layout.addLog(`启动构建异常: ${err.message}`)
  }
}

const syncGraphData = async () => {
  try {
    const projRes = await getProject(currentProjectId.value)
    if (projRes.success && projRes.data.graph_id) {
      const gRes = await getGraphData(projRes.data.graph_id)
      if (gRes.success) {
        setCachedGraphData(projRes.data.graph_id, gRes.data)
        await layout.loadGraph(projRes.data.graph_id, true)
        const nodeCount = gRes.data.node_count || gRes.data.nodes?.length || 0
        const edgeCount = gRes.data.edge_count || gRes.data.edges?.length || 0
        layout.addLog(`情报网络已刷新，节点: ${nodeCount}，边: ${edgeCount}`)
      }
    }
  } catch (err) {
    console.warn('Graph sync error:', err)
  }
}

const pollTaskStatus = async (taskId) => {
  try {
    const res = await getTaskStatus(taskId)
    if (res.success) {
      const task = res.data

      if (task.message && task.message !== buildProgress.value?.message) {
        layout.addLog(task.message)
      }

      buildProgress.value = { progress: task.progress || 0, message: task.message }

      // 构建中：每次进度更新后同步图谱数据
      if (task.status === 'processing') {
        await syncGraphData()
      }

      if (task.status === 'completed') {
        layout.addLog('✓ 情报网络构建完成')
        stopPolling()
        currentPhase.value = 2

        const projRes = await getProject(currentProjectId.value)
        if (projRes.success && projRes.data.graph_id) {
          projectData.value = projRes.data
          await layout.loadGraph(projRes.data.graph_id, true)
          layout.addLog('✓ 情报网络加载成功')
        }
      } else if (task.status === 'failed') {
        stopPolling()
        error.value = task.error
        layout.addLog(`情报网络构建失败: ${task.error}`)
      }
    }
  } catch (e) {
    console.error(e)
    throw e
  }
}

onMounted(() => {
  initProject()
})

onUnmounted(() => {
  stopPolling()
  stopIntelPolling()
})
</script>
