<template>
  <div class="graph-panel" :class="{ 'browsing-graph': useGraphBrowser }">
    <div class="panel-header">
      <span class="panel-title">情报网络图</span>
      <!-- 顶部工具栏 (Internal Top Right) -->
      <div class="header-tools">
        <button v-if="useGraphBrowser && focusNodes.length" class="tool-btn" :aria-pressed="focusOnly && !graphQuery"
          @click="toggleFocus">{{ focusOnly && !graphQuery ? '查看全图' : '本轮引用' }}</button>
        <div v-if="useGraphBrowser" class="zoom-tools">
          <button type="button" class="tool-btn" aria-label="缩小图谱" title="缩小图谱" @click="zoomBy(1/1.4)">−</button>
          <button type="button" class="tool-btn" aria-label="放大图谱" title="放大图谱" @click="zoomBy(1.4)">＋</button>
        </div>
        <button v-if="useGraphBrowser" class="tool-btn" aria-label="适应画布" @click="userZoomed = false; fitGraph()">适应</button>
        <button class="tool-btn" @click="$emit('refresh')" :disabled="loading" title="刷新图谱">
          <span class="icon-refresh" :class="{ 'spinning': loading }">↻</span>
          <span class="btn-text">刷新</span>
        </button>
        <button class="tool-btn" @click="$emit('toggle-maximize')" title="最大化/还原">
          <span class="icon-maximize">⛶</span>
        </button>
      </div>
    </div>
    <div v-if="useGraphBrowser" class="graph-browser">
      <div v-if="centerNode" class="graph-path">
        <button @click="goUp">← 上一层</button>
        <strong>{{ centerNode.name }}</strong><span>第 {{ path.length }} 跳</span>
        <button @click="path = []; graphPage = 0">回到总览</button>
      </div>
      <input v-model.trim="graphQuery" type="search" aria-label="搜索情报图谱" placeholder="搜索企业、事件或资料">
      <div class="graph-scope-switch" role="group" aria-label="图谱显示范围">
        <button v-for="option in scopeOptions" :key="option.key" type="button" :class="{ active: currentScope.key===option.key }" :aria-pressed="currentScope.key===option.key" @click="changeScope(option.key)">
          {{ option.label }} <small>{{ option.nodes.toLocaleString() }}</small>
        </button>
      </div>
      <div class="graph-paging">
        <span v-if="rootNodes.length">
          {{ pageStart + 1 }}–{{ Math.min(pageStart + GRAPH_PAGE_SIZE, rootNodes.length) }} / {{ rootNodes.length.toLocaleString() }} 个{{ centerNode ? '相邻' : graphQuery ? '匹配' : focused ? '引用' : '' }}节点
        </span>
        <span v-else>没有匹配的节点</span>
        <button v-if="pageNodes.length" type="button" :aria-expanded="showResults"
          @click="showResults = !showResults">{{ showResults ? '收起列表' : '节点列表' }}</button>
        <button type="button" :disabled="graphPage === 0" @click="graphPage--" aria-label="上一组节点">‹</button>
        <button type="button" :disabled="pageStart + GRAPH_PAGE_SIZE >= rootNodes.length"
          @click="graphPage++" aria-label="下一组节点">›</button>
      </div>
    </div>
    
    <div class="graph-container" ref="graphContainer">
      <div v-if="useGraphBrowser && showResults && pageNodes.length" class="node-results">
        <button v-for="node in pageNodes" :key="node.uuid" type="button" @click="openNode(node)">
          <span>{{ node.labels?.find(label => label !== 'Entity') || '实体' }}</span>{{ node.name }}
        </button>
      </div>
      <div v-if="useGraphBrowser && !pageNodes.length" class="no-matches">没有匹配结果，请换一个关键词</div>
      <div v-else-if="useGraphBrowser && !selectedItem && !showResults" class="graph-scope">
        {{ currentScopeLabel }} · {{ renderData.nodes.length.toLocaleString() }} 个节点 · {{ renderData.edges.length.toLocaleString() }} 条关系
        <button v-if="overviewMode && currentScope.key==='full'" type="button" class="detail-zoom"
          @click="toggleDetails">{{ detailScale ? '恢复全景' : '放大细节' }}</button>
      </div>
      <!-- 图谱可视化 -->
      <div v-if="graphData" class="graph-view">
        <template v-if="overviewMode">
          <svg ref="overviewSvg" class="graph-svg graph-overview" role="img"
            :aria-label="currentScopeLabel + '，' + renderData.nodes.length + ' 个节点，' + renderData.edges.length + ' 条关系'"
            :data-nodes="renderData.nodes.length" :data-edges="renderData.edges.length" />
          <div ref="graphLabels" class="graph-labels" aria-label="图中可见标签"></div>
        </template>
        <svg v-else ref="graphSvg" class="graph-svg"></svg>
        
        <!-- 构建中/模拟中提示 -->
        <div v-if="!selectedItem && !showResults && ((currentPhase === 1 && buildProgress < 100) || isSimulating)" class="graph-building-hint" role="status">
          <div class="memory-icon-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="memory-icon">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-4.04z" />
              <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-4.04z" />
            </svg>
          </div>
          {{ isSimulating ? '跟随发言更新引用' : '正在构建情报网络图' }}
        </div>
        
        <!-- 节点/边详情面板 -->
        <div v-if="selectedItem" class="detail-panel">
          <div class="detail-panel-header">
            <span class="detail-title">{{ selectedItem.type === 'node' ? '节点详情' : '关系详情' }}</span>
            <span v-if="selectedItem.type === 'node'" class="detail-type-badge" :style="{ background: selectedItem.color, color: '#fff' }">
              {{ selectedItem.entityType }}
            </span>
            <button class="detail-close" aria-label="关闭详情" @click="closeDetailPanel">×</button>
          </div>
          
          <!-- 节点详情 -->
          <div v-if="selectedItem.type === 'node'" class="detail-content">
            <div class="detail-row">
              <span class="detail-label">名称：</span>
              <span class="detail-value">{{ selectedItem.data.name }}</span>
            </div>
            <div class="detail-row" v-if="selectedItem.data.created_at">
              <span class="detail-label">创建时间：</span>
              <span class="detail-value">{{ formatDateTime(selectedItem.data.created_at) }}</span>
            </div>
            
            <button v-if="useGraphBrowser && index.adjacent.get(selectedItem.data.uuid)?.length" type="button"
              class="expand-node" @click="explore(selectedItem.data)">展开相邻节点 →</button>
            <EvidenceReferences :graph-id="graphData.graph_id" :ids="nodeEvidence" />
            <!-- Properties -->
            <div class="detail-section" v-if="selectedItem.data.attributes && Object.keys(selectedItem.data.attributes).length > 0">
              <div class="section-title">属性：</div>
              <div class="properties-list">
                <div v-for="(value, key) in selectedItem.data.attributes" :key="key" class="property-item">
                  <span class="property-key">{{ key }}:</span>
                  <a v-if="key === '链接' && /^https?:\/\//i.test(value)" :href="value"
                    class="property-value source-link" target="_blank" rel="noopener noreferrer">打开原始报道</a>
                  <span v-else class="property-value">{{ value ?? '无' }}</span>
                </div>
              </div>
            </div>
            
            <!-- Summary -->
            <div class="detail-section" v-if="selectedItem.data.summary">
              <div class="section-title">摘要：</div>
              <div class="summary-text">{{ selectedItem.data.summary }}</div>
            </div>
            
            <!-- Labels -->
            <div class="detail-section" v-if="selectedItem.data.labels && selectedItem.data.labels.length > 0">
              <div class="section-title">标签：</div>
              <div class="labels-list">
                <span v-for="label in selectedItem.data.labels.filter(label => label !== 'Entity')" :key="label" class="label-tag">
                  {{ label }}
                </span>
              </div>
            </div>
          </div>
          
          <!-- 边详情 -->
          <div v-else class="detail-content">
            <!-- 自环组详情 -->
            <template v-if="selectedItem.data.isSelfLoopGroup">
              <div class="edge-relation-header self-loop-header">
                {{ selectedItem.data.source_name }} - 自关联
                <span class="self-loop-count">{{ selectedItem.data.selfLoopCount }} 条</span>
              </div>
              
              <div class="self-loop-list">
                <div 
                  v-for="(loop, idx) in selectedItem.data.selfLoopEdges" 
                  :key="loop.uuid || idx" 
                  class="self-loop-item"
                  :class="{ expanded: expandedSelfLoops.has(loop.uuid || idx) }"
                >
                  <div 
                    class="self-loop-item-header"
                    @click="toggleSelfLoop(loop.uuid || idx)"
                  >
                    <span class="self-loop-index">#{{ idx + 1 }}</span>
                    <span class="self-loop-name">{{ loop.name || loop.fact_type || '相关' }}</span>
                    <span class="self-loop-toggle">{{ expandedSelfLoops.has(loop.uuid || idx) ? '−' : '+' }}</span>
                  </div>
                  
                  <div class="self-loop-item-content" v-show="expandedSelfLoops.has(loop.uuid || idx)">
                    <div class="detail-row" v-if="loop.fact">
                      <span class="detail-label">事实：</span>
                      <span class="detail-value fact-text">{{ loop.fact }}</span>
                    </div>
                    <div class="detail-row" v-if="loop.fact_type">
                      <span class="detail-label">类型：</span>
                      <span class="detail-value">{{ loop.fact_type }}</span>
                    </div>
                    <div class="detail-row" v-if="loop.created_at">
                      <span class="detail-label">创建时间：</span>
                      <span class="detail-value">{{ formatDateTime(loop.created_at) }}</span>
                    </div>
                    <div v-if="loop.episodes && loop.episodes.length > 0" class="self-loop-episodes">
                      <span class="detail-label">证据段：</span>
                      <div class="episodes-list compact">
                        <span v-for="(ep, index) in loop.episodes" :key="ep" class="episode-tag small">{{ episodeLabel(ep, index) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            
            <!-- 普通边详情 -->
            <template v-else>
              <div class="edge-relation-header">
                {{ selectedItem.data.source_name }} → {{ selectedItem.data.name || '相关' }} → {{ selectedItem.data.target_name }}
              </div>
              
              <div class="detail-row">
                <span class="detail-label">关系：</span>
                <span class="detail-value">{{ selectedItem.data.name || '相关' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">类型：</span>
                <span class="detail-value">{{ selectedItem.data.fact_type || '未知' }}</span>
              </div>
              <div class="detail-row" v-if="selectedItem.data.fact">
                <span class="detail-label">事实：</span>
                <span class="detail-value fact-text">{{ selectedItem.data.fact }}</span>
              </div>

              <EvidenceReferences :graph-id="graphData.graph_id" :ids="selectedItem.data.evidence_ids" />

              <!-- Episodes -->
              <div class="detail-section" v-if="selectedItem.data.episodes && selectedItem.data.episodes.length > 0">
                <div class="section-title">证据段：</div>
                <div class="episodes-list">
                  <span v-for="(ep, index) in selectedItem.data.episodes" :key="ep" class="episode-tag">
                    {{ episodeLabel(ep, index) }}
                  </span>
                </div>
              </div>
              
              <div class="detail-row" v-if="selectedItem.data.created_at">
                <span class="detail-label">创建时间：</span>
                <span class="detail-value">{{ formatDateTime(selectedItem.data.created_at) }}</span>
              </div>
              <div class="detail-row" v-if="selectedItem.data.valid_at">
                <span class="detail-label">生效时间：</span>
                <span class="detail-value">{{ formatDateTime(selectedItem.data.valid_at) }}</span>
              </div>
            </template>
          </div>
        </div>
      </div>
      
      <!-- 加载状态 -->
      <div v-else-if="loading" class="graph-state">
        <div class="loading-spinner"></div>
        <p>图谱数据加载中...</p>
      </div>
      
      <!-- 等待/空状态 -->
      <div v-else class="graph-state">
        <div class="empty-icon">❖</div>
        <p class="empty-text">{{ error || '等待情报入库…' }}</p>
        <button v-if="error" type="button" @click="$emit('refresh')">重新加载图谱</button>
      </div>
    </div>

    <!-- 底部图例 (Bottom Left) -->
    <div v-if="graphData && entityTypes.length" class="graph-legend">
      <span class="legend-title">实体类型</span>
      <div class="legend-items">
        <div class="legend-item" v-for="type in entityTypes" :key="type.name">
          <span class="legend-dot" :style="{ background: type.color }"></span>
          <span class="legend-label">{{ type.name }}</span>
        </div>
      </div>
    </div>
    
    <!-- 显示边标签开关 -->
    <div v-if="graphData && !showResults && !selectedItem" class="edge-labels-toggle">
      <label class="toggle-switch">
        <input type="checkbox" v-model="showEdgeLabels" />
        <span class="slider"></span>
      </label>
      <span class="toggle-label">显示关系标签</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick, computed } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import * as d3 from 'd3'
import { browseGraph, indexGraph, neighbour } from '../../utils/graphIndex'
import { attachOverview, overviewFrame, overviewLayout } from '../../utils/graphOverview'
import EvidenceReferences from './EvidenceReferences.vue'

// 模块级节点位置缓存 - 跨组件实例共享，页面切换时新 GraphPanel 继承上一个实例的布局
const _nodePositionCache = {}

const props = defineProps({
  graphData: Object,
  buildProgress: { type: Number, default: 100 },
  focusIds: Array,
  loading: Boolean,
  error: String,
  currentPhase: Number,
  isSimulating: Boolean
})

const emit = defineEmits(['refresh', 'toggle-maximize'])

const graphContainer = ref(null)
const graphSvg = ref(null)
const overviewSvg = ref(null)
const graphLabels = ref(null)
function zoomBy(scale) {
  if (overview) overview.zoomBy(scale)
  else if (svgSelection && zoomControl) {
    userZoomed = true
    svgSelection.call(zoomControl.scaleBy, scale)
  }
}
const detailScale = ref(false)
function toggleDetails() {
  if (detailScale.value) overview?.fit()
  else overview?.zoomToDetails()
}
let overview = null
let overviewData = null
const selectedItem = ref(null)
const showResults = ref(false)
const GRAPH_PAGE_SIZE = 12
const GRAPH_NODE_LIMIT = 84
const GRAPH_EDGE_LIMIT = 156
const scopeOptions = computed(() => {
  const total = props.graphData?.nodes?.length || 0
  return [
    { key:'core', label:'核心', nodes:84, edges:156 },
    { key:'focus', label:'重点', nodes:420, edges:950 },
    { key:'expanded', label:'扩展', nodes:1200, edges:2800 },
    { key:'full', label:'全量', nodes:total, edges:props.graphData?.edges?.length || 0 },
  ].filter(item => item.key === 'full' || item.nodes < total)
})
const graphScope = ref('expanded')
const currentScope = computed(() => scopeOptions.value.find(item => item.key === graphScope.value) || scopeOptions.value.at(-1))
const currentScopeLabel = computed(() => currentScope.value.label + '视图')
function changeScope(key) {
  graphScope.value = key
  selectedItem.value = null
  showResults.value = false
  if (key === 'full') { focusOnly.value = false; path.value = [] }
}
const graphQuery = ref('')
const graphPage = ref(0)
const pageStart = computed(() => graphPage.value * GRAPH_PAGE_SIZE)
const index = computed(() => props.graphData?.nodes ? indexGraph(props.graphData) : null)
const useGraphBrowser = computed(() => props.graphData?.nodes &&
  (props.graphData.nodes.length > GRAPH_NODE_LIMIT || props.graphData.edges.length > GRAPH_EDGE_LIMIT))
const focusOnly = ref(false)
const focusNodes = computed(() => {
  if (!useGraphBrowser.value || !props.focusIds?.length) return []
  return [...new Set(props.focusIds.map(id => index.value.events.get(id) || id))]
    .map(id => index.value.nodes.get(id)).filter(Boolean)
})
const path = ref([])
const centerNode = computed(() => index.value?.nodes.get(path.value.at(-1)))
function explore(node) {
  if (currentScope.value.key === 'full') graphScope.value = 'expanded'
  path.value.push(node.uuid)
  graphPage.value = 0
  showResults.value = false
  selectedItem.value = null
}
function goUp() { path.value.pop(); graphPage.value = 0; selectedItem.value = null }
const focused = computed(() => focusOnly.value && !graphQuery.value && focusNodes.value.length > 0)
function toggleFocus() {
  path.value = []
  if (!focused.value && currentScope.value.key === 'full') graphScope.value = 'expanded'
  focusOnly.value = !focused.value
  graphQuery.value = ''
  graphPage.value = 0
  showResults.value = false
}
const rootNodes = computed(() => {
  if (!useGraphBrowser.value) return []
  if (centerNode.value) {
    const id = centerNode.value.uuid
    const ids = new Set(index.value.adjacent.get(id).map(edge => neighbour(edge, id)))
    return [...ids].map(key => index.value.nodes.get(key)).filter(Boolean)
  }
  const query = graphQuery.value.toLocaleLowerCase()
  if (!query) return focused.value ? focusNodes.value : index.value.ordered
  const exact = []
  const byName = []
  const bySummary = []
  for (const node of props.graphData.nodes) {
    const name = (node.name || '').toLocaleLowerCase()
    if (name === query) exact.push(node)
    else if (name.includes(query)) byName.push(node)
    else if (node.summary?.toLocaleLowerCase().includes(query)) bySummary.push(node)
  }
  return [...exact, ...byName, ...bySummary]
})
const pageNodes = computed(() => rootNodes.value.slice(pageStart.value, pageStart.value + GRAPH_PAGE_SIZE))
const pageIds = computed(() => {
  const ids = !centerNode.value && !focused.value && !graphQuery.value && !graphPage.value && index.value.companies.length
    ? index.value.companies.map(node => node.uuid) : pageNodes.value.map(node => node.uuid)
  if (centerNode.value) ids.unshift(centerNode.value.uuid)
  return new Set(ids.slice(0, Math.max(1, Math.ceil(ids.length * props.buildProgress / 100))))
})
const nodeEvidence = computed(() => {
  const id = selectedItem.value?.data.uuid
  if (!id) return []
  const keys = new Set()
  for (const edge of index.value?.adjacent.get(id) || []) {
    for (const key of edge.evidence_ids || []) keys.add(key)
  }
  const preferred = new Set(props.focusIds)
  return [...keys].sort((a, b) => Number(preferred.has(b)) - Number(preferred.has(a)))
})

const renderData = computed(() => {
  const graph = props.graphData
  if (!useGraphBrowser.value) return graph
  if (!pageNodes.value.length) return { nodes:[], edges:[] }
  if (currentScope.value.key === 'full' && props.buildProgress >= 100) return graph
  const maxNodes = Math.max(8, Math.ceil(currentScope.value.nodes * props.buildProgress / 100))
  return browseGraph(index.value, pageIds.value, maxNodes, currentScope.value.edges)
})

const overviewMode = computed(() => (renderData.value?.nodes?.length || 0) > 160)
const highlightIds = computed(() => graphQuery.value || graphPage.value || centerNode.value
  ? [...pageIds.value] : focusNodes.value.map(n => n.uuid))
watch(highlightIds, ids => overview?.highlight(ids))
watch([graphQuery, focusOnly, graphScope, () => props.graphData?.graph_id], () => { graphPage.value = 0 }, { flush: 'sync' })

watch(graphQuery, value => { path.value = []; showResults.value = Boolean(value) })
// Incoming statements add citations while a reader may be searching the graph.
watch([() => props.graphData?.graph_id, () => props.currentPhase], () => {
  selectedItem.value = null
  focusOnly.value = false
  if (props.graphData?.nodes?.length) {
    graphScope.value = scopeOptions.value.find(item => item.key === 'expanded')?.key || scopeOptions.value.at(-1).key
  }
  path.value = []
  graphPage.value = 0
  graphQuery.value = ''
  showResults.value = false
})

watch([graphQuery, graphPage, focusOnly], () => { selectedItem.value = null })
watch(() => rootNodes.value.length, count => {
  if (pageStart.value >= count) graphPage.value = 0
})

function openNode(node) {
  overview?.select(node.uuid, showResults.value)
  showResults.value = false
  const type = node.labels?.find(label => label !== 'Entity') || 'Entity'
  selectedItem.value = { type: 'node', data: node, entityType: TYPE_LABELS[type] || type, color: getColor(type) }
  nodeSel?.attr('stroke', d => d.id === node.uuid ? '#1a698f' : '#fff')
    .attr('stroke-width', d => d.id === node.uuid ? 4 : 2.5)
  linkSel?.attr('stroke', d => d.source.id === node.uuid || d.target.id === node.uuid ? '#1a698f' : '#c0c0c0')
}
async function locateEvidence(id) {
  if (!index.value) return
  const node = index.value.nodes.get(index.value.events.get(id) || id)
  if (!node) return
  graphQuery.value = ''
  path.value = []
  focusOnly.value = true
  if (currentScope.value.key === 'full') graphScope.value = 'expanded'
  await nextTick()
  await nextTick()
  openNode(node)
}
defineExpose({ locateEvidence })
const showEdgeLabels = ref(false)
const expandedSelfLoops = ref(new Set()) // 展开的自环项
let lastNodeFingerprint = ''
let lastEdgeFingerprint = ''

// 切换自环项展开/折叠状态
const toggleSelfLoop = (id) => {
  const newSet = new Set(expandedSelfLoops.value)
  if (newSet.has(id)) {
    newSet.delete(id)
  } else {
    newSet.add(id)
  }
  expandedSelfLoops.value = newSet
}

// 计算实体类型用于图例
const TYPE_LABELS = { Entity: '实体', Organization: '组织', Person: '人物', MediaOutlet: '媒体', GovernmentAgency: '政府机构' }

// 图谱内部使用的片段键只用于回查，不在界面显示。证据入口会保留原文标题和原文。
const episodeLabel = (value, index) => {
  if (typeof value === 'string' && /^seg_[0-9a-f]+$/i.test(value)) return `原文片段 ${index + 1}`
  return value || `原文片段 ${index + 1}`
}

const entityTypes = computed(() => {
  if (!props.graphData?.nodes) return []
  const typeMap = {}
  // 美观的颜色调色板
  const colors = ['#FF6B35', '#004E89', '#7B2D8E', '#1A936F', '#C5283D', '#E9724C', '#3498db', '#9b59b6', '#27ae60', '#f39c12']
  
  props.graphData.nodes.forEach(node => {
    const type = node.labels?.find(l => l !== 'Entity') || 'Entity'
    if (!typeMap[type]) {
      typeMap[type] = { name: TYPE_LABELS[type] || type, count: 0, color: colors[Object.keys(typeMap).length % colors.length] }
    }
    typeMap[type].count++
  })
  return Object.values(typeMap)
})

// 格式化时间
const formatDateTime = (dateStr) => {
  if (!dateStr) return ''
  try {
    const date = new Date(dateStr)
    return date.toLocaleString('zh-CN', {
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: false
    })
  } catch {
    return dateStr
  }
}

const closeDetailPanel = () => {
  overview?.select(null)
  selectedItem.value = null
  expandedSelfLoops.value = new Set() // 重置展开状态
}

// 持久状态 - 组件级变量（Step 5: 增量更新）
let svgSelection = null
let gSelection = null
let simulation = null
let linkGroupSel = null
let nodeGroupSel = null
let textGroupSel = null
let linkSel = null
let linkLabelBgSel = null
let linkLabelsSel = null
let nodeSel = null
let nodeLabelsSel = null
let currentNodes = []
let currentEdges = []
let isFirstRender = true
let userZoomed = false
let zoomControl
function fitGraph() {
  if (overviewMode.value) { overview?.fit(); return }
  if (!currentNodes.length || !graphContainer.value || !svgSelection || !zoomControl) return
  const { clientWidth: w, clientHeight: h } = graphContainer.value
  if (!w || !h) return
  const [left, right] = d3.extent(currentNodes, n => n.x)
  const [top, bottom] = d3.extent(currentNodes, n => n.y)
  const frame = overviewFrame(w, h)
  const scale = Math.max(.1, Math.min(1.25, (frame.innerWidth - 18) / (right - left + 30), (frame.innerHeight - 24) / (bottom - top + 30)))
  const x = w / 2 - (left + right) * scale / 2
  const y = frame.header + frame.innerHeight / 2 - (top + bottom) * scale / 2
  svgSelection.call(zoomControl.transform, d3.zoomIdentity.translate(x, y).scale(scale))
}

// The path and its label must follow the same quadratic Bézier curve.
function linkControl({ source, target, curvature, pairTotal = 1 }) {
  const dx = target.x - source.x, dy = target.y - source.y
  const dist = Math.hypot(dx, dy) || 1
  const offset = curvature * Math.max(35, dist * (.25 + pairTotal * .05)) / dist
  return { x:(source.x + target.x) / 2 - dy * offset, y:(source.y + target.y) / 2 + dx * offset }
}

const getLinkPath = (d) => {
  const sx = d.source.x, sy = d.source.y
  const tx = d.target.x, ty = d.target.y

  if (d.isSelfLoop) {
    const loopRadius = 30
    const x1 = sx + 8, y1 = sy - 4
    const x2 = sx + 8, y2 = sy + 4
    return `M${x1},${y1} A${loopRadius},${loopRadius} 0 1,1 ${x2},${y2}`
  }

  if (d.curvature === 0) {
    return `M${sx},${sy} L${tx},${ty}`
  }

  const { x:cx, y:cy } = linkControl(d)
  return `M${sx},${sy} Q${cx},${cy} ${tx},${ty}`
}

function linkPoint(edge, t) {
  const { source:a, target:b } = edge
  if (edge.isSelfLoop) return { x:a.x + 68, y:a.y }
  const u = 1 - t
  if (!edge.curvature) return { x:u*a.x + t*b.x, y:u*a.y + t*b.y }
  const c = linkControl(edge)
  return { x:u*u*a.x + 2*u*t*c.x + t*t*b.x, y:u*u*a.y + 2*u*t*c.y + t*t*b.y }
}

// 颜色查找
const getColor = (type) => {
  const colorMap = {}
  entityTypes.value.forEach(t => colorMap[t.name] = t.color)
  return colorMap[TYPE_LABELS[type] || type] || '#999'
}

// 边的 click 处理
const handleEdgeClick = (event, d) => {
  event.stopPropagation()
  linkGroupSel.selectAll('path').attr('stroke', '#C0C0C0').attr('stroke-width', 1.5)
  linkLabelBgSel.attr('fill', 'rgba(255,255,255,0.95)')
  linkLabelsSel.attr('fill', '#666')
  d3.select(event.target).attr('stroke', '#3498db').attr('stroke-width', 3)
  selectedItem.value = { type: 'edge', data: d.rawData }
}

const handleEdgeLabelBgClick = (event, d) => {
  event.stopPropagation()
  linkGroupSel.selectAll('path').attr('stroke', '#C0C0C0').attr('stroke-width', 1.5)
  linkLabelBgSel.attr('fill', 'rgba(255,255,255,0.95)')
  linkLabelsSel.attr('fill', '#666')
  linkSel.filter(l => l === d).attr('stroke', '#3498db').attr('stroke-width', 3)
  d3.select(event.target).attr('fill', 'rgba(52, 152, 219, 0.1)')
  selectedItem.value = { type: 'edge', data: d.rawData }
}

const handleEdgeLabelClick = (event, d) => {
  event.stopPropagation()
  linkGroupSel.selectAll('path').attr('stroke', '#C0C0C0').attr('stroke-width', 1.5)
  linkLabelBgSel.attr('fill', 'rgba(255,255,255,0.95)')
  linkLabelsSel.attr('fill', '#666')
  linkSel.filter(l => l === d).attr('stroke', '#3498db').attr('stroke-width', 3)
  d3.select(event.target).attr('fill', '#3498db')
  selectedItem.value = { type: 'edge', data: d.rawData }
}

// 边的 key function
const edgeKey = d => d.rawData.uuid || `${typeof d.source === 'object' ? d.source.id : d.source}_${typeof d.target === 'object' ? d.target.id : d.target}_${d.name}`

// Keep labels in the SVG viewport's own coordinate system. The force layout can
// shrink to fit without reducing 12px Chinese text to a few device pixels.
function positionLabels(view = d3.zoomTransform(graphSvg.value)) {
  if (!nodeLabelsSel || !graphSvg.value) return
  const { width, height } = graphSvg.value.viewBox.baseVal
  const bounds = overviewFrame(width, height)
  const boxes = []
  const dpi = window.devicePixelRatio || 1
  const snap = n => Math.round(n * dpi) / dpi
  const screen = p => [view.applyX(p.x), view.applyY(p.y)]
  const centers = currentNodes.map(p => [...screen(p), p.radius * view.k + 1])
  const place = (x, y, w) => {
    const l = x - w/2, r = x + w/2, t = y - 9, b = y + 9
    if (l < 1 || r > width - 1 || t < 1 || b > height - bounds.footer) return false
    if (t < 33 && l < 245 && useGraphBrowser.value) return false
    if (boxes.some(box => l < box[2] && r > box[0] && t < box[3] && b > box[1])) return false
    if (centers.some(([cx,cy,radius]) => cx > l - radius && cx < r + radius && cy > t - radius && cy < b + radius)) return false
    boxes.push([l,t,r,b])
    return true
  }
  nodeLabelsSel.each(function(p) {
    const [x,y] = screen(p)
    const width = this.textContent.length * 12 + 6
    const gap = Math.max(p.radius * view.k, 4) + 11
    const side = width / 2 + gap - 8
    for (const [dx,dy] of [[0,gap],[0,-gap],[side,0],[-side,0]]) {
      if (!place(x+dx, y+dy, width)) continue
      d3.select(this).attr('x', snap(x+dx)).attr('y', snap(y+dy)).attr('display',null)
      return
    }
    this.setAttribute('display','none')
  })
  if (!showEdgeLabels.value) return
  const backgrounds = linkLabelBgSel.nodes()
  linkLabelsSel.each(function(edge, i) {
    const w = this.textContent.length * 11 + 8
    for (const t of edge.isSelfLoop ? [.5] : [.5, .35, .65, .22, .78]) {
      const [x,y] = screen(linkPoint(edge, t)).map(snap)
      if (!place(x,y,w)) continue
      d3.select(this).attr('x',x).attr('y',y).attr('display',null)
      d3.select(backgrounds[i]).attr('x',x-w/2).attr('y',y-8)
        .attr('width',w).attr('height',16).attr('display',null)
      return
    }
    this.setAttribute('display','none')
    backgrounds[i].setAttribute('display','none')
  })
}

// 初始化 SVG 结构（仅首次渲染和 resize 时调用）
const initializeGraph = () => {
  if (!graphSvg.value) return

  if (simulation) simulation.stop()

  const container = graphContainer.value
  const width = container.clientWidth
  const height = container.clientHeight

  svgSelection = d3.select(graphSvg.value)
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', `0 0 ${width} ${height}`)

  svgSelection.selectAll('*').remove()

  gSelection = svgSelection.append('g')
  textGroupSel = svgSelection.append('g').attr('class','graph-text')
    .attr('text-anchor','middle').attr('dominant-baseline','central')

  // Zoom
  userZoomed = false
  zoomControl = d3.zoom().extent([[0, 0], [width, height]]).scaleExtent([0.1, 5]).on('zoom', (event) => {
    if (event.sourceEvent) userZoomed = true
    gSelection.attr('transform', event.transform)
    positionLabels(event.transform)
  })
  svgSelection.property('__zoom', d3.zoomIdentity).call(zoomControl)

  // 点击空白处关闭详情面板
  svgSelection.on('click', () => {
    selectedItem.value = null
    if (nodeSel) nodeSel.attr('stroke', '#fff').attr('stroke-width', 2.5)
    if (linkGroupSel) linkGroupSel.selectAll('path').attr('stroke', '#C0C0C0').attr('stroke-width', 1.5)
    if (linkLabelBgSel) linkLabelBgSel.attr('fill', 'rgba(255,255,255,0.95)')
    if (linkLabelsSel) linkLabelsSel.attr('fill', '#666')
  })

  // 创建 groups
  linkGroupSel = gSelection.append('g').attr('class', 'links')
  nodeGroupSel = gSelection.append('g').attr('class', 'nodes')

  // Keep loosely connected components in frame. Distant repulsion used to
  // push small islands far away and shrink the entire core to fit them.
  const compactGraph = useGraphBrowser.value
  simulation = d3.forceSimulation([])
    .alphaDecay(0.03)
    .alphaMin(0.01)
    .velocityDecay(0.4)
    .force('link', d3.forceLink([]).id(d => d.id).distance(d => {
      const baseDistance = useGraphBrowser.value ? 62 : Math.max(66, Math.min(138, width / 6, height / 4))
      const edgeCount = d.pairTotal || 1
      return baseDistance + (edgeCount - 1) * 50
    }))
    .force('charge', d3.forceManyBody().strength(-110).theta(1.2).distanceMax(compactGraph ? 180 : Infinity))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collide', d3.forceCollide(compactGraph ? 27 : Math.max(16, Math.min(35, width / 22, height / 15))))
    .force('x', d3.forceX(width / 2).strength(compactGraph ? .06 : .04))
    .force('y', d3.forceY(height / 2).strength(compactGraph ? .14 : .04))

  // tick 回调
  simulation.on('tick', () => {
    if (!userZoomed && useGraphBrowser.value) fitGraph()
    if (linkSel) linkSel.attr('d', d => getLinkPath(d))

    if (nodeSel) nodeSel.attr('cx', d => d.x).attr('cy', d => d.y)
    if (userZoomed || !useGraphBrowser.value) positionLabels()

    // 持续写入位置缓存，供跨实例继承
    currentNodes.forEach(n => {
      _nodePositionCache[n.id] = { x: n.x, y: n.y }
    })
  })

  // 重置持久数据
  currentNodes = []
  currentEdges = []
  linkSel = null
  linkLabelBgSel = null
  linkLabelsSel = null
  nodeSel = null
  nodeLabelsSel = null
  isFirstRender = true
}

// 数据预处理：从原始 graphData 生成 nodes 和 edges
const processGraphData = (graphData) => {
  const nodesData = graphData.nodes || []
  const edgesData = graphData.edges || []

  if (nodesData.length === 0) return { nodes: [], edges: [] }

  const nodeMap = {}
  nodesData.forEach(n => nodeMap[n.uuid] = n)

  // 继承旧节点位置（Step 5.3: 节点位置继承）
  const oldNodeMap = new Map(currentNodes.map(n => [n.id, n]))

  const nodes = nodesData.map(n => {
    const existing = oldNodeMap.get(n.uuid)
    const cached = _nodePositionCache[n.uuid]
    return {
      id: n.uuid,
      radius: !useGraphBrowser.value || pageIds.value.has(n.uuid) ? 9 : 5,
      name: n.name || 'Unnamed',
      type: n.labels?.find(l => l !== 'Entity') || 'Entity',
      rawData: n,
      x: existing?.x ?? cached?.x,
      y: existing?.y ?? cached?.y,
      vx: existing?.vx ?? 0,
      vy: existing?.vy ?? 0,
      fx: existing?.fx ?? null,
      fy: existing?.fy ?? null
    }
  })

  const nodeIds = new Set(nodes.map(n => n.id))

  const edgePairCount = {}
  const selfLoopEdgesMap = {}
  const tempEdges = edgesData
    .filter(e => nodeIds.has(e.source_node_uuid) && nodeIds.has(e.target_node_uuid))

  tempEdges.forEach(e => {
    if (e.source_node_uuid === e.target_node_uuid) {
      if (!selfLoopEdgesMap[e.source_node_uuid]) {
        selfLoopEdgesMap[e.source_node_uuid] = []
      }
      selfLoopEdgesMap[e.source_node_uuid].push({
        ...e,
        source_name: nodeMap[e.source_node_uuid]?.name,
        target_name: nodeMap[e.target_node_uuid]?.name
      })
    } else {
      const pairKey = [e.source_node_uuid, e.target_node_uuid].sort().join('_')
      edgePairCount[pairKey] = (edgePairCount[pairKey] || 0) + 1
    }
  })

  const edgePairIndex = {}
  const processedSelfLoopNodes = new Set()
  const edges = []

  tempEdges.forEach(e => {
    const isSelfLoop = e.source_node_uuid === e.target_node_uuid

    if (isSelfLoop) {
      if (processedSelfLoopNodes.has(e.source_node_uuid)) return
      processedSelfLoopNodes.add(e.source_node_uuid)

      const allSelfLoops = selfLoopEdgesMap[e.source_node_uuid]
      const nodeName = nodeMap[e.source_node_uuid]?.name || 'Unknown'

      edges.push({
        source: e.source_node_uuid,
        target: e.target_node_uuid,
        type: 'SELF_LOOP',
        name: `自关联 (${allSelfLoops.length})`,
        curvature: 0,
        isSelfLoop: true,
        rawData: {
          isSelfLoopGroup: true,
          source_name: nodeName,
          target_name: nodeName,
          selfLoopCount: allSelfLoops.length,
          selfLoopEdges: allSelfLoops
        }
      })
      return
    }

    const pairKey = [e.source_node_uuid, e.target_node_uuid].sort().join('_')
    const totalCount = edgePairCount[pairKey]
    const currentIndex = edgePairIndex[pairKey] || 0
    edgePairIndex[pairKey] = currentIndex + 1

    const isReversed = e.source_node_uuid > e.target_node_uuid

    let curvature = 0
    if (totalCount > 1) {
      const curvatureRange = Math.min(1.2, 0.6 + totalCount * 0.15)
      curvature = ((currentIndex / (totalCount - 1)) - 0.5) * curvatureRange * 2
      if (isReversed) curvature = -curvature
    }

    edges.push({
      source: e.source_node_uuid,
      target: e.target_node_uuid,
      type: e.fact_type || e.name || 'RELATED',
      name: e.name || e.fact_type || 'RELATED',
      curvature,
      isSelfLoop: false,
      pairIndex: currentIndex,
      pairTotal: totalCount,
      rawData: {
        ...e,
        source_name: nodeMap[e.source_node_uuid]?.name,
        target_name: nodeMap[e.target_node_uuid]?.name
      }
    })
  })

  return { nodes, edges }
}

// 增量更新图谱数据（Step 5: D3 enter/update/exit）
const updateGraph = (graphData) => {
  if (!graphData || !simulation || !linkGroupSel || !nodeGroupSel) return

  const { nodes, edges } = processGraphData(graphData)

  if (nodes.length === 0) {
    // 清空所有元素
    linkGroupSel.selectAll('*').remove()
    nodeGroupSel.selectAll('*').remove()
    textGroupSel.selectAll('*').remove()
    linkSel = null
    linkLabelBgSel = null
    linkLabelsSel = null
    nodeSel = null
    nodeLabelsSel = null
    currentNodes = []
    currentEdges = []
    simulation.nodes([])
    simulation.force('link').links([])
    simulation.stop()
    return
  }

  // 大图降级策略（Step 6）
  if (nodes.length > 150) {
    simulation.alphaDecay(0.05)
  }

  currentNodes = nodes
  currentEdges = edges

  // --- 边的 enter/update/exit ---
  // path
  const linkJoin = linkGroupSel.selectAll('path').data(edges, edgeKey)
  linkJoin.exit().remove()
  const linkEnter = linkJoin.enter().append('path')
    .attr('stroke', '#C0C0C0')
    .attr('stroke-width', 1.5)
    .attr('fill', 'none')
    .style('cursor', 'pointer')
    .on('click', handleEdgeClick)
  linkSel = linkEnter.merge(linkJoin)

  // rect (label bg)
  const bgJoin = textGroupSel.selectAll('rect').data(edges, edgeKey)
  bgJoin.exit().remove()
  const bgEnter = bgJoin.enter().append('rect')
    .attr('fill', 'rgba(255,255,255,0.95)')
    .attr('rx', 3)
    .attr('ry', 3)
    .style('cursor', 'pointer')
    .style('pointer-events', 'all')
    .on('click', handleEdgeLabelBgClick)
  linkLabelBgSel = bgEnter.merge(bgJoin)
  linkLabelBgSel.attr('display', 'none')

  // text (labels)
  const textJoin = textGroupSel.selectAll('text.edge-label').data(edges, edgeKey)
  textJoin.exit().remove()
  const textEnter = textJoin.enter().append('text')
    .attr('class','edge-label')
    .attr('font-size', '11px')
    .attr('fill', '#666')
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .style('cursor', 'pointer')
    .style('pointer-events', 'all')
    .style('font-family', 'system-ui, sans-serif')
    .on('click', handleEdgeLabelClick)
  linkLabelsSel = textEnter.merge(textJoin)
  linkLabelsSel.text(d => d.name)
  linkLabelsSel.attr('display', 'none')

  // --- 节点的 enter/update/exit ---
  const dragBehavior = d3.drag()
    .on('start', (event, d) => {
      d.fx = d.x
      d.fy = d.y
      d._dragStartX = event.x
      d._dragStartY = event.y
      d._isDragging = false
    })
    .on('drag', (event, d) => {
      const dx = event.x - d._dragStartX
      const dy = event.y - d._dragStartY
      const distance = Math.sqrt(dx * dx + dy * dy)
      if (!d._isDragging && distance > 3) {
        d._isDragging = true
        simulation.alphaTarget(0.3).restart()
      }
      if (d._isDragging) {
        d.fx = event.x
        d.fy = event.y
      }
    })
    .on('end', (event, d) => {
      if (d._isDragging) simulation.alphaTarget(0)
      d.fx = null
      d.fy = null
      d._isDragging = false
    })

  const nodeJoin = nodeGroupSel.selectAll('circle').data(nodes, d => d.id)
  nodeJoin.exit().remove()
  const nodeEnter = nodeJoin.enter().append('circle')
    .attr('r', 10)
    .attr('stroke', '#fff')
    .attr('stroke-width', 2.5)
    .style('cursor', 'pointer')
    .call(dragBehavior)
    .on('click', (event, d) => {
      event.stopPropagation()
      openNode(d.rawData)
    })
    .on('mouseenter', (event, d) => {
      if (!selectedItem.value || selectedItem.value.data?.uuid !== d.rawData.uuid) {
        d3.select(event.target).attr('stroke', '#333').attr('stroke-width', 3)
      }
    })
    .on('mouseleave', (event, d) => {
      if (!selectedItem.value || selectedItem.value.data?.uuid !== d.rawData.uuid) {
        d3.select(event.target).attr('stroke', '#fff').attr('stroke-width', 2.5)
      }
    })
  nodeSel = nodeEnter.merge(nodeJoin)
  nodeSel.attr('fill', d => getColor(d.type))
    .attr('r', d => d.radius)
    .attr('aria-label', d => d.name)
  nodeSel.selectAll('title').data(d => [d]).join('title').text(d => d.name)

  // Node labels
  const labeled = useGraphBrowser.value ? nodes.filter(d => pageIds.value.has(d.id)) : nodes
  const nlJoin = textGroupSel.selectAll('text.node-label').data(labeled, d => d.id)
  nlJoin.exit().remove()
  const nlEnter = nlJoin.enter().append('text')
    .attr('class','node-label')
    .attr('font-size', '12px')
    .attr('fill', '#192734')
    .attr('font-weight', '600')
    .style('cursor','pointer')
    .on('click', (event, d) => { event.stopPropagation(); openNode(d.rawData) })
    .style('font-family', 'system-ui, sans-serif')
  nodeLabelsSel = nlEnter.merge(nlJoin)
  nodeLabelsSel.attr('paint-order', 'stroke').attr('stroke', '#fff').attr('stroke-width', 4)
    .attr('display','none')
  nodeLabelsSel.text(d => d.name.length > 8 ? d.name.substring(0, 8) + '…' : d.name)

  // 在 simulation.nodes() 之前判断，因为 D3 会给无坐标的节点自动分配位置
  const allHaveCachedPositions = isFirstRender && nodes.every(n => _nodePositionCache[n.id])

  // 更新拓扑前清除旧边对已移除节点的引用。
  simulation.force('link').links([])
  simulation.nodes(nodes)
  userZoomed = false
  simulation.force('link').links(edges)

  if (isFirstRender) {
    if (allHaveCachedPositions && !useGraphBrowser.value) {
      // 有缓存位置：极小 alpha，触发一次 tick 事件定位 SVG 后立即停止
      simulation.alpha(0.001).restart()
    } else {
      simulation.alpha(1).restart()
    }
    isFirstRender = false
  } else {
    simulation.alpha(0.3).restart()
  }
}

// renderGraph 入口
function clearOverview() {
  overview?.destroy()
  overview = null
  overviewData = null
}

const renderGraph = () => {
  if (!renderData.value || !graphContainer.value?.clientWidth || !graphContainer.value.clientHeight) return
  if (overviewMode.value && overviewSvg.value) {
    simulation?.stop()
    const viewport = overviewFrame(overviewSvg.value.clientWidth, overviewSvg.value.clientHeight)
    const previous = overview?.viewport
    if (overviewData !== renderData.value || previous?.innerWidth !== viewport.innerWidth ||
        previous?.innerHeight !== viewport.innerHeight) {
      clearOverview()
      const palette = Object.fromEntries(entityTypes.value.map(t => [t.name, t.color]))
      overviewData = renderData.value
      overview = attachOverview(overviewSvg.value, overviewLayout(overviewData, palette, viewport), {
        open: openNode, dismiss: closeDetailPanel, edgeLabels: () => showEdgeLabels.value,
        labelLayer: graphLabels.value,
        onZoom: scale => { detailScale.value = scale >= 2.5 },
        openRelation: data => { selectedItem.value = { type:'edge', data } },
      })
      overview.highlight(highlightIds.value)
      if (selectedItem.value?.type === 'node') overview.select(selectedItem.value.data.uuid)
    } else overview?.fit()
    return
  }
  clearOverview()
  if (!graphSvg.value) return
  if (svgSelection?.node() !== graphSvg.value) initializeGraph()
  updateGraph(renderData.value)
}

watch(renderData, (newData) => {
  if (!newData) {
    simulation?.stop()
    clearOverview()
    lastNodeFingerprint = ''
    lastEdgeFingerprint = ''
    closeDetailPanel()
    return
  }
  const isFull = newData === props.graphData
  const nodeIds = isFull ? newData.graph_id : newData.nodes.map(n => n.uuid).join(',')
  const edgeIds = isFull ? newData.edges.length : newData.edges.map(e => e.uuid || [e.source_node_uuid,e.target_node_uuid,e.name].join('/')).join(',')
  if (nodeIds === lastNodeFingerprint && edgeIds === lastEdgeFingerprint && (!isFull || overviewData === newData)) return
  lastNodeFingerprint = nodeIds
  lastEdgeFingerprint = edgeIds
  closeDetailPanel()
  nextTick(renderGraph)
})

// 监听边标签显示开关
watch(showEdgeLabels, (newVal) => {
  if (overviewMode.value) { overview?.render(); return }
  if (newVal && graphSvg.value) positionLabels()
  else {
    linkLabelsSel?.attr('display','none')
    linkLabelBgSel?.attr('display','none')
  }
})

// Step 7: resize 防抖（用 ResizeObserver 替代 window resize，感知 viewMode 切换导致的容器尺寸变化）
const handleResize = useDebounceFn(() => {
  if (!graphContainer.value) return
  const { clientWidth, clientHeight } = graphContainer.value
  if (clientWidth === 0 || clientHeight === 0) { simulation?.stop(); return }
  if (!overviewMode.value && graphSvg.value) initializeGraph()
  nextTick(renderGraph)
}, 300)

let resizeObserver = null

onMounted(() => {
  resizeObserver = new ResizeObserver(handleResize)
  if (graphContainer.value) {
    resizeObserver.observe(graphContainer.value)
  }
})

onUnmounted(() => {
  clearOverview()
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  if (simulation) {
    simulation.stop()
  }
})
</script>

<style scoped>
.graph-browser .graph-path { width:100%; justify-content:flex-start; }
.graph-path strong { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.graph-path span { white-space:nowrap; }
.graph-scope { position:absolute; left:14px; top:10px; background:#ffffffdc; color:#666; font-size:11px; padding:3px 6px; pointer-events:none; z-index:2; }
.no-matches { position:absolute; inset:42% 0 auto; text-align:center; color:#666; font-size:13px; }
.expand-node { border:1px solid #ddd; padding:6px 10px; border-radius:4px; font-size:12px; margin:10px 0; cursor:pointer; }
.source-link { text-decoration: underline; color: #205378; }
.graph-browser {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  padding: 8px 14px;
  border-bottom: 1px solid #ececec;
  color: #535353;
  font-size: 12px;
  background: #fff;
}

.graph-browser input,
.graph-browser button {
  border: 1px solid #d7d7d7;
  border-radius: 5px;
  padding: 4px 8px;
  background: white;
}

.graph-overview { cursor:grab; touch-action:none; }
.graph-scope .detail-zoom {
  pointer-events:auto; cursor:pointer; margin-left:7px; padding:2px 5px; color:#234662;
  border:1px solid #dce2e7; background:#fff; border-radius:4px; font-size:11px;
}
.graph-scope .detail-zoom:hover { background:#eef4f8; }
.graph-browser input { min-width:115px; flex:1; }
.graph-browser .graph-scope-switch { flex:none; display:flex; flex-wrap:nowrap; gap:3px; }
.graph-browser .graph-scope-switch button { margin:0; white-space:nowrap; }
.graph-browser .graph-paging { width:100%; justify-content:flex-end; }
.graph-paging span { margin-right:auto; font-variant-numeric:tabular-nums; }
.graph-scope-switch button { margin-left:0; padding:5px 8px; color:#666; background:#fafafa; }
.graph-scope-switch button.active { color:#fff; background:#111; border-color:#111; }
.graph-scope-switch small { font:10px 'JetBrains Mono',monospace; opacity:.75; }

.graph-browser button { margin-left: 6px; }
.graph-browser button:disabled { opacity: 0.45; }

.graph-panel { container-type: size; }
.node-results {
  position: absolute; top: 8px; left: 10px; z-index: 14;
  width: min(340px, calc(100% - 20px)); max-height: calc(100% - 16px);
  overflow: auto; border-radius: 8px; background: white; border: 1px solid #dce4e9;
  box-shadow: 0 6px 22px #193a5014;
}
.node-results button { width: 100%; padding: 10px 14px; display: block; text-align: left;
  line-height: 1.55; color: #263d4d; font-size: 13px; border-bottom: 1px solid #eef2f4; }
.node-results button:hover { background: #eff6fa; }
.node-results span { margin-right: 10px; font-weight: 650; color: #315f7c; }
.graph-browser > div { display: flex; gap: 6px; align-items: center; }
.detail-panel { width: min(350px, calc(100% - 16px)); right: 8px; overflow-wrap: anywhere; }
.browsing-graph .detail-panel { top: 8px; max-height: calc(100% - 16px); }
@container (max-width: 600px) or (max-height: 350px) {
  .graph-legend { display: none; }
  .graph-browser { padding: 6px 8px; gap: 4px; }
  .panel-header { padding: 6px 10px; }
  .header-tools { gap: 5px; }
  .tool-btn { padding: 0 7px; }
  .graph-browser input { width: 100%; }
  .graph-browser .graph-scope-switch { width:auto; }
  .graph-browser > div { width: 100%; justify-content: flex-end; }
  .graph-browser > div > span { margin-right: auto; }
  .edge-labels-toggle, .browsing-graph > .edge-labels-toggle { bottom: 6px; right: 6px; }
  .detail-panel-header, .detail-content { padding: 8px 12px; }
}
@container (max-width: 490px) {
  .graph-browser input { flex-basis:100%; }
  .graph-browser .graph-scope-switch { width:100%; justify-content:space-between; }
  .graph-browser .graph-scope-switch button { padding:4px; flex:1; }
  .graph-browser .graph-paging { font-size:11px; gap:2px; }
  .graph-browser .graph-paging button { margin-left:2px; padding:3px 6px; }
}
@container (max-height: 370px) {
  .browsing-graph .graph-browser input, .browsing-graph .graph-browser .graph-paging,
  .browsing-graph .graph-scope, .browsing-graph > .edge-labels-toggle { display:none; }
  .browsing-graph .graph-browser { padding-block:4px; }
  .browsing-graph .graph-browser .graph-scope-switch { width:100%; }
  .browsing-graph .graph-browser .graph-scope-switch button { flex:1; }
}
</style>

<style scoped>
.graph-panel {
  position: relative;
  width: 100%;
  height: 100%;
  background-color: #FAFAFA;
  background-image: radial-gradient(#D0D0D0 1.5px, transparent 1.5px);
  background-size: 24px 24px;
  overflow: hidden;
}

.panel-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 16px 20px;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(255,255,255,0));
  pointer-events: none;
}

.panel-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  pointer-events: auto;
}

.header-tools {
  pointer-events: auto;
  display: flex;
  gap: 10px;
  align-items: center;
}

.tool-btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid #E0E0E0;
  background: #FFF;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  color: #666;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
  font-size: 13px;
}

.tool-btn:hover {
  background: #F5F5F5;
  color: #000;
  border-color: #CCC;
}

.tool-btn .btn-text {
  font-size: 12px;
}

.icon-refresh.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.graph-container {
  width: 100%;
  height: 100%;
}

.browsing-graph {
  display: flex;
  flex-direction: column;
}

.browsing-graph > .panel-header {
  position: static;
  flex-shrink: 0;
  background: #fff;
}

.browsing-graph > .graph-browser { flex-shrink: 0; }
.browsing-graph > .graph-container { flex: 1; height: auto; min-height: 0; position: relative; }
.browsing-graph > .edge-labels-toggle { top: auto; bottom: 24px; }

.graph-view, .graph-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.graph-state {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #999;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.2;
}

/* Entity Types Legend - Bottom Left */
.graph-legend {
  position: absolute;
  bottom: 24px;
  left: 24px;
  background: rgba(255,255,255,0.95);
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #EAEAEA;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  z-index: 10;
}

.legend-title {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: #E91E63;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.legend-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  max-width: 320px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #555;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  white-space: nowrap;
}

/* Edge Labels Toggle - Top Right */
.edge-labels-toggle {
  position: absolute;
  top: 60px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #FFF;
  padding: 8px 14px;
  border-radius: 20px;
  border: 1px solid #E0E0E0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  z-index: 10;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 22px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #E0E0E0;
  border-radius: 22px;
  transition: 0.3s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  border-radius: 50%;
  transition: 0.3s;
}

input:checked + .slider {
  background-color: #7B2D8E;
}

input:checked + .slider:before {
  transform: translateX(18px);
}

.toggle-label {
  font-size: 12px;
  color: #666;
}

/* Detail Panel - Right Side */
.detail-panel {
  position: absolute;
  top: 60px;
  right: 20px;
  width: 320px;
  max-height: calc(100% - 100px);
  background: #FFF;
  border: 1px solid #EAEAEA;
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  overflow: hidden;
  font-family: 'Noto Sans SC', system-ui, sans-serif;
  font-size: 13px;
  z-index: 20;
  display: flex;
  flex-direction: column;
}

.detail-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  background: #FAFAFA;
  border-bottom: 1px solid #EEE;
  flex-shrink: 0;
}

.detail-title {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.detail-type-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  margin-left: auto;
  margin-right: 12px;
}

.detail-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
  line-height: 1;
  padding: 0;
  transition: color 0.2s;
}

.detail-close:hover {
  color: #333;
}

.detail-content {
  padding: 16px;
  overflow-y: auto;
  flex: 1;
}

.detail-row {
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.detail-label {
  color: #888;
  font-size: 12px;
  font-weight: 500;
  min-width: 80px;
}

.detail-value {
  color: #333;
  flex: 1;
  word-break: break-word;
}

.detail-value.uuid-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: #666;
}

.detail-value.fact-text {
  line-height: 1.5;
  color: #444;
}

.detail-section {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid #F0F0F0;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #666;
  margin-bottom: 10px;
}

.properties-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.property-item {
  display: flex;
  gap: 8px;
}

.property-key {
  color: #888;
  font-weight: 500;
  min-width: 90px;
}

.property-value {
  color: #333;
  flex: 1;
}

.summary-text {
  line-height: 1.6;
  color: #444;
  font-size: 12px;
}

.labels-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.label-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #F5F5F5;
  border: 1px solid #E0E0E0;
  border-radius: 16px;
  font-size: 11px;
  color: #555;
}

.episodes-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.episode-tag {
  display: inline-block;
  padding: 6px 10px;
  background: #F8F8F8;
  border: 1px solid #E8E8E8;
  border-radius: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #666;
  word-break: break-all;
}

/* Edge relation header */
.edge-relation-header {
  background: #F8F8F8;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 13px;
  font-weight: 500;
  color: #333;
  line-height: 1.5;
  word-break: break-word;
}

/* Building hint */
.graph-building-hint {
  position: absolute;
  top: 10px;
  right: 12px;
  background: #fff;
  color: #364353;
  padding: 3px 7px;
  border-radius: 4px;
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
  font-weight: 500;
  z-index: 2;
}
.graph-panel:not(.browsing-graph) .graph-building-hint { top: 65px; left: 12px; right: auto; }
@container (max-width: 430px) {
  .graph-container:has(.graph-building-hint) .graph-scope { display:none; }
  .browsing-graph .graph-building-hint { top:2px; left:3px; right:auto; }
}

.memory-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: breathe 2s ease-in-out infinite;
}

.memory-icon {
  width: 15px;
  height: 15px;
  color: #4CAF50;
}

@keyframes breathe {
  0%, 100% { opacity: 0.7; transform: scale(1); filter: drop-shadow(0 0 2px rgba(76, 175, 80, 0.3)); }
  50% { opacity: 1; transform: scale(1.15); filter: drop-shadow(0 0 8px rgba(76, 175, 80, 0.6)); }
}

/* Loading spinner */
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #E0E0E0;
  border-top-color: #7B2D8E;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

/* Self-loop styles */
.self-loop-header {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%);
  border: 1px solid #C8E6C9;
}

.self-loop-count {
  margin-left: auto;
  font-size: 11px;
  color: #666;
  background: rgba(255,255,255,0.8);
  padding: 2px 8px;
  border-radius: 10px;
}

.self-loop-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.self-loop-item {
  background: #FAFAFA;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
}

.self-loop-item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: #F5F5F5;
  cursor: pointer;
  transition: background 0.2s;
}

.self-loop-item-header:hover {
  background: #EEEEEE;
}

.self-loop-item.expanded .self-loop-item-header {
  background: #E8E8E8;
}

.self-loop-index {
  font-size: 10px;
  font-weight: 600;
  color: #888;
  background: #E0E0E0;
  padding: 2px 6px;
  border-radius: 4px;
}

.self-loop-name {
  font-size: 12px;
  font-weight: 500;
  color: #333;
  flex: 1;
}

.self-loop-toggle {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #888;
  background: #E0E0E0;
  border-radius: 4px;
  transition: all 0.2s;
}

.self-loop-item.expanded .self-loop-toggle {
  background: #D0D0D0;
  color: #666;
}

.self-loop-item-content {
  padding: 12px;
  border-top: 1px solid #EAEAEA;
}

.self-loop-item-content .detail-row {
  margin-bottom: 8px;
}

.self-loop-item-content .detail-label {
  font-size: 11px;
  min-width: 60px;
}

.self-loop-item-content .detail-value {
  font-size: 12px;
}

.self-loop-episodes {
  margin-top: 8px;
}

.episodes-list.compact {
  flex-direction: row;
  flex-wrap: wrap;
  gap: 4px;
}

.episode-tag.small {
  padding: 3px 6px;
  font-size: 9px;
}


.graph-labels { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
.graph-labels :deep(button) {
  position:absolute; display:block; margin:0; padding:0 3px; white-space:nowrap; overflow:hidden;
  border:0; line-height:1.4; border-radius:3px; background:rgba(255,255,255,.94);
  color:#3c4c5d; font:500 12px system-ui,sans-serif; pointer-events:auto; cursor:pointer;
}
.graph-labels :deep(button[hidden]) { display:none; }
.graph-labels :deep(.company-tag) { font-weight:650; color:#131e29; background:#fff; }
.graph-labels :deep(.relation-tag) { color:#80592b; background:#fffbf1; }
.graph-labels :deep(button:hover), .graph-labels :deep(button:focus-visible) {
  color:#111; box-shadow:0 0 0 1px #ff693d; z-index:2;
}
.zoom-tools { display:flex; }
.zoom-tools .tool-btn { width:31px; padding:0; font-size:16px; }
.zoom-tools .tool-btn:first-child { border-radius:5px 0 0 5px; }
.zoom-tools .tool-btn:last-child { border-radius:0 5px 5px 0; margin-left:-1px; }
.browsing-graph .graph-legend { left:12px; bottom:12px; padding:9px 12px; pointer-events:none; }
.browsing-graph .graph-legend .legend-title { display:none; }
.browsing-graph > .edge-labels-toggle { bottom:12px; right:12px; box-shadow:0 2px 7px #0000000b; }
.graph-panel { background-image:radial-gradient(#d7dade 1px, transparent 1.2px); }
@container (max-width: 600px) or (max-height: 350px) {
  .graph-legend { display:none; }
  .browsing-graph > .panel-header { padding:6px 9px; }
  .header-tools { gap:4px; }
  .tool-btn { padding:0 6px; font-size:12px; height:28px; }
  .zoom-tools .tool-btn { width:27px; }
  .browsing-graph > .edge-labels-toggle { bottom:5px; right:5px; padding:5px 8px; }
}
@container (max-width: 430px) {
  .tool-btn .btn-text { display:none; }
  .panel-title { font-size:12px; }
  .graph-scope { top:2px; left:3px; }
  .header-tools { gap:3px; }
  .tool-btn { padding:0 5px; }
}
@container (max-width: 350px) {
  .zoom-tools .tool-btn { width:24px; }
  .header-tools { gap:2px; }
  .panel-title { font-size:11px; }
  .graph-browser .graph-scope-switch button { padding-inline:2px; font-size:11px; }
  .graph-scope-switch small { font-size:9px; }
  .tool-btn { padding:0 4px; }
}
</style>
