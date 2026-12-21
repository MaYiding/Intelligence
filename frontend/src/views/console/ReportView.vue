<template>
  <div v-if="error" class="notice" role="alert">
    <p>{{ error }}</p>
    <button type="button" @click="load">重新读取</button>
    <RouterLink to="/console">返回情报库</RouterLink>
  </div>
  <p v-else-if="!report" class="notice" role="status">正在读取报告…</p>
  <Step5Interaction v-else-if="interaction && report.status === 'completed'"
    :report="report" :simulation="sourceSimulation" :report-id="reportId" :simulation-id="report.simulation_id"
    :graph-id="graphId" @add-log="layout.addLog" />
  <Step4Report v-else :key="$route.query.replay" :report="report" :simulation="sourceSimulation" :graph-id="graphId" :retrying="retrying" @retry="retry" />
</template>

<script setup>
import { inject, onMounted, onUnmounted, ref } from 'vue'
import Step4Report from '../../components/console/Step4Report.vue'
import { apiMode } from '@/api'
import Step5Interaction from '../../components/console/Step5Interaction.vue'
import { getReport, getSimulation, generateReport } from '@/api'
import { usePolling } from '../../utils/usePolling'

const props = defineProps({ reportId: String, interaction: Boolean })
const layout = inject('consoleLayout')
const report = ref(null)
const sourceSimulation = ref(null)
const graphId = ref(null)
const error = ref('')
const retrying = ref(false)
const { start, stop } = usePolling(load, 1600)
let mounted = true

async function load() {
  error.value = ''
  try {
    const result = await getReport(props.reportId)
    if (!mounted) return
    if (!result.success) throw new Error(result.error || '报告读取失败')
    const data = result.data
    if (!graphId.value) {
      const simulation = await getSimulation(data.simulation_id, apiMode === 'mock')
      if (!mounted) return
      if (!simulation.success) throw new Error(simulation.error || '推演读取失败')
      sourceSimulation.value = simulation.data
      graphId.value = simulation.data.graph_id
      layout.loadGraph(graphId.value)
    }
    if (data.status === 'completed' && !data.outline?.sections?.length) {
      throw new Error('该报告缺少章节正文')
    }
    report.value = data
    layout.setFocus(data.payload?.citations)
    if (data.status === 'completed') {
      layout.setStatus('completed', props.interaction ? '就绪' : '已完成')
      stop()
    } else if (data.status === 'failed') {
      layout.setStatus('error', '生成失败')
      stop()
    } else {
      layout.setStatus('processing', '生成中')
      start()
    }
  } catch (err) {
    error.value = err.message
    layout.setStatus('error', '读取失败')
    stop()
  }
}

async function retry() {
  if (retrying.value) return
  retrying.value = true
  try {
    const result = await generateReport({ simulation_id: report.value.simulation_id, force_regenerate: true })
    if (!mounted) return
    if (!result.success) error.value = result.error || '报告生成重试失败'
    else await load()
  } finally {
    retrying.value = false
  }
}

onMounted(() => {
  layout.setStepInfo(props.interaction ? 5 : 4, props.interaction ? '深度互动' : '推演报告')
  layout.setCurrentPhase(props.interaction ? 5 : 4)
  layout.setStatus('processing', '读取中')
  layout.viewMode.value = 'workbench'
  load()
})
onUnmounted(() => { mounted = false })
</script>

<style scoped>
.notice { padding: 40px 20px; text-align: center; }
.notice :is(a, button) { display: inline-block; margin: 14px; color: #205378; text-decoration: underline; }
</style>
