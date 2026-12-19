import { mockGraphProjectResponse, mockGraphDataResponse } from '../../mock/data/api-responses'
import zepGraph from '../../mock/data/zep-graph.json'
import afterGraph from '../../mock/data/zep-graph-after.json'
import { mockResponse, createProgressTracker } from '../../mock/utils'

// 每个 task 独立的进度追踪器
const taskTrackers = {}

// 构建进度（null = 无活跃构建，返回全量；0-99 = 构建中，按比例切片）
let activeBuildProgress = null

// 预计算 zep-graph 全量数据
const allNodes = zepGraph.data.nodes
const allEdges = zepGraph.data.edges

// 预计算模拟前后差异集合
const beforeUuids = new Set(allNodes.map(n => n.uuid))
const afterNodes = afterGraph.data.nodes
const afterEdges = afterGraph.data.edges
const existingNodesAfter = afterNodes.filter(n => beforeUuids.has(n.uuid))
const newNodesAfter = afterNodes.filter(n => !beforeUuids.has(n.uuid))

// 上次模拟图谱进度（用于防止回退）
let lastSimGraphProgress = 0

function mergeSimulationGraph(progress) {
  const ratio = Math.min(progress, 100) / 100
  const newCount = Math.ceil(newNodesAfter.length * ratio)
  const slicedNewNodes = newNodesAfter.slice(0, newCount)

  // 已有节点始终使用 after 版本 + 按进度截取新节点
  const mergedNodes = [...existingNodesAfter, ...slicedNewNodes]
  const nodeUuids = new Set(mergedNodes.map(n => n.uuid))

  // 只保留两端点都在当前节点集内的边
  const mergedEdges = afterEdges.filter(
    e => nodeUuids.has(e.source_node_uuid) && nodeUuids.has(e.target_node_uuid)
  )

  const completed = progress >= 100

  return {
    ...afterGraph.data,
    nodes: mergedNodes,
    edges: mergedEdges,
    node_count: mergedNodes.length,
    edge_count: mergedEdges.length,
    loading_progress: progress,
    loading_completed: completed,
  }
}

function sliceGraphByProgress(progress) {
  const ratio = Math.min(progress, 100) / 100
  const nodeCount = Math.max(1, Math.ceil(allNodes.length * ratio))
  const slicedNodes = allNodes.slice(0, nodeCount)

  const nodeUuids = new Set(slicedNodes.map(n => n.uuid))
  const slicedEdges = allEdges.filter(
    e => nodeUuids.has(e.source_node_uuid) && nodeUuids.has(e.target_node_uuid)
  )

  return {
    ...zepGraph.data,
    nodes: slicedNodes,
    edges: slicedEdges,
    node_count: slicedNodes.length,
    edge_count: slicedEdges.length,
  }
}

export function generateOntology() {
  return mockResponse({
    project_id: mockGraphProjectResponse.data.project_id,
    project_name: mockGraphProjectResponse.data.name,
    ontology: mockGraphProjectResponse.data.ontology,
    status: 'completed'
  }, 1000)
}

export function buildGraph() {
  const taskId = 'task_graph_' + Date.now()
  taskTrackers[taskId] = createProgressTracker()
  activeBuildProgress = 0
  return mockResponse({ task_id: taskId }, 500)
}

export function getTaskStatus(taskId) {
  if (!taskTrackers[taskId]) {
    taskTrackers[taskId] = createProgressTracker()
  }
  const tracker = taskTrackers[taskId]
  const status = tracker()

  // 同步构建进度；构建完成后清除，后续 getGraphData 返回全量
  activeBuildProgress = status.completed ? null : status.progress

  return mockResponse({
    task_id: taskId,
    status: status.status,
    progress: status.progress,
    result: status.completed ? {
      graph_id: zepGraph.data.graph_id || 'mirofish_64d5d5b9c6f94ec8'
    } : null
  }, 100)
}

export function getGraphData() {
  // 构建中按进度分批返回，无活跃构建时返回全量
  const data = activeBuildProgress != null
    ? sliceGraphByProgress(activeBuildProgress)
    : zepGraph.data
  return mockResponse(data, 200)
}

export function getSimulationGraphData(progress = 100) {
  // 只允许进度前进，不允许回退
  lastSimGraphProgress = Math.max(lastSimGraphProgress, Math.min(progress, 100))
  const data = mergeSimulationGraph(lastSimGraphProgress)

  // 加载完成后重置，以便下次模拟可用
  if (lastSimGraphProgress >= 100) {
    lastSimGraphProgress = 0
  }

  return mockResponse(data, 100)
}

export function getProject() {
  return mockResponse(mockGraphProjectResponse.data, 200)
}
