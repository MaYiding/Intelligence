<template>
  <Step5Interaction
    :reportId="currentReportId"
    :simulationId="simulationId"
    :systemLogs="systemLogs"
    @add-log="layout.addLog"
    @update-status="updateStatus"
  />
</template>

<script setup>
import { ref, computed, onMounted, watch, watchEffect, inject } from 'vue'
import { useRoute } from 'vue-router'
import Step5Interaction from '../../components/console/Step5Interaction.vue'
import { getProject, getSimulation, getReport } from '@/api'

defineOptions({ name: 'InteractionView' })

const layout = inject('consoleLayout')

const route = useRoute()

const props = defineProps({
  reportId: String
})

// Data State
const currentReportId = ref(route.params.reportId)
const simulationId = ref(null)
const currentStatus = ref('ready')

// Computed from layout
const systemLogs = computed(() => layout.systemLogs.value)

// --- Status sync to layout ---
watchEffect(() => {
  const cls = currentStatus.value
  let text = '就绪'
  if (currentStatus.value === 'error') text = '错误'
  else if (currentStatus.value === 'completed') text = '已完成'
  else if (currentStatus.value === 'processing') text = '处理中'
  layout.setStatus(cls, text)
})

const updateStatus = (status) => {
  currentStatus.value = status
}

// --- Data Logic ---
const loadReportData = async () => {
  try {
    layout.addLog(`加载报告数据: ${currentReportId.value}`)

    const reportRes = await getReport(currentReportId.value)
    if (reportRes.success && reportRes.data) {
      const reportData = reportRes.data
      simulationId.value = reportData.simulation_id

      if (simulationId.value) {
        const simRes = await getSimulation(simulationId.value)
        if (simRes.success && simRes.data) {
          const simData = simRes.data

          if (simData.project_id) {
            const projRes = await getProject(simData.project_id)
            if (projRes.success && projRes.data) {
              layout.addLog(`项目加载成功: ${projRes.data.project_id}`)

              if (projRes.data.graph_id) {
                await layout.loadGraph(projRes.data.graph_id)
                layout.addLog('✓ 图谱数据加载成功')
              }
            }
          }
        }
      }
    } else {
      layout.addLog(`获取报告信息失败: ${reportRes.error || '未知错误'}`)
    }
  } catch (err) {
    layout.addLog(`加载异常: ${err.message}`)
  }
}

watch(() => route.params.reportId, (newId) => {
  if (newId && newId !== currentReportId.value) {
    currentReportId.value = newId
    loadReportData()
  }
}, { immediate: true })

onMounted(() => {
  layout.addLog('InteractionView 初始化')
  layout.setStepInfo(5, '深度互动')
  layout.setCurrentPhase(5)
  layout.viewMode.value = 'workbench'

  loadReportData()
})
</script>
