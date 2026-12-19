/**
 * live 模式的 HTTP 封装。
 *
 * 后端统一返回 { code, success, data, error, msg }。这里负责拼地址、超时，
 * 并把网络层错误也整理成同样的结构——组件只需要判断 success、读取 error。
 * 接口地址来自仓库根目录 .env 的 VITE_API_BASE_URL（与前端同域部署时是相对路径）。
 */
const BASE = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/+$/, '')

export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

/** 失败响应：与后端的失败结构一致 */
export function failure(error, code = -1) {
  return { code, success: false, data: null, msg: error || '未知错误', error: error || '未知错误' }
}

function describeDetail(payload, status, path) {
  const detail = payload?.error || payload?.detail || payload?.msg
  if (typeof detail === 'string' && detail) return detail
  // FastAPI 的参数校验错误是对象数组
  if (Array.isArray(detail)) {
    return detail.map(d => d?.msg).filter(Boolean).join('；') || `请求参数不合法：${path}`
  }
  if (detail && typeof detail === 'object' && detail.message) return String(detail.message)
  return `请求失败（HTTP ${status}）：${path}`
}

/**
 * 发请求并整理响应。永不抛错：成功返回后端原样，失败返回 failure(...)。
 * body 为 FormData 时按 multipart 发送，否则按 JSON。
 */
export async function request(path, { method = 'GET', body, query, timeoutMs = 60000 } = {}) {
  let url = `${BASE}${path}`
  if (query) {
    const qs = new URLSearchParams()
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v))
    })
    const s = qs.toString()
    if (s) url += `?${s}`
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  let res
  try {
    res = await fetch(url, {
      method,
      body: body instanceof FormData ? body : (body === undefined ? undefined : JSON.stringify(body)),
      headers: body === undefined || body instanceof FormData ? undefined : { 'Content-Type': 'application/json' },
      signal: controller.signal,
    })
  } catch (err) {
    const reason = err?.name === 'AbortError' ? '请求超时' : (err?.message || String(err))
    return failure(`无法连接后端服务（${BASE}）：${reason}`)
  } finally {
    clearTimeout(timer)
  }

  let payload = null
  try { payload = await res.json() } catch { /* 非 JSON 响应，按失败处理 */ }

  if (!res.ok || !payload || payload.success !== true) {
    return failure(describeDetail(payload, res.status, path), payload?.code ?? res.status)
  }
  return payload
}
