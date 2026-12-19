// 图谱数据缓存 - 跨路由共享，避免页面切换时重新加载
const cache = {}

export function getCachedGraphData(graphId) {
  return cache[graphId] || null
}

export function setCachedGraphData(graphId, data) {
  cache[graphId] = data
}

export function clearGraphDataCache() {
  Object.keys(cache).forEach(k => delete cache[k])
}
