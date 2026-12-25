// No public origin hostname. Only the private, authenticated gateway is bound to this Worker.
const challenge = { 'WWW-Authenticate': 'Basic realm="Intelligence", charset="UTF-8"' }
const privateHeaders = {
  'Cache-Control': 'private, no-store, no-transform',
  'Content-Security-Policy': "script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Strict-Transport-Security': 'max-age=31536000',
}
function fail(status, error, api, headers = {}) {
  const options = { status, headers: { ...privateHeaders, ...headers } }
  return api ? Response.json({ success: false, code: status, error }, options) : new Response(error, options)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    // Only the custom domains assigned to this Worker are routed here.
    // An optional explicit host narrows that set when sharing a zone.
    const canonical = env.CANONICAL_HOST || url.hostname.replace(/^www\./, '')
    const api = url.pathname.startsWith('/api/v1/')
    if (![canonical, 'www.' + canonical].includes(url.hostname)) return new Response(null, {status: 404})
    if (url.protocol !== 'https:' || url.hostname !== canonical) {
      url.protocol = 'https:'
      url.hostname = canonical
      url.port = ''
      return Response.redirect(url, 308)
    }
    const auth = request.headers.get('Authorization')
    if (!auth || !/^Basic [A-Za-z0-9+/=]{4,1024}$/i.test(auth)) return fail(401, '请使用浏览器登录。', api, challenge)
    const method = request.method
    if (method !== 'GET' && method !== 'HEAD' && !(api && method === 'POST')) return fail(405, '不支持该操作。', api)
    if (method === 'POST' && request.headers.get('Origin') !== url.origin) return fail(403, '请在本站提交。', api)
    if (api && request.headers.get('Sec-Fetch-Site') === 'cross-site') return fail(403, '请从工作台访问。', api)
    const headers = new Headers({ Authorization: auth, 'X-Visitor-IP': request.headers.get('CF-Connecting-IP') || 'unknown' })
    if (api && request.headers.has('Content-Type')) headers.set('Content-Type', request.headers.get('Content-Type'))
    const path = api ? url.pathname + url.search : '/__access'
    let response
    try {
      response = await env.GATEWAY.fetch(new Request('http://127.0.0.1:18600' + path, {
        method: api ? method : 'GET', headers, redirect: 'manual', body: api ? request.body : null, duplex: 'half',
      }))
    } catch {
      return fail(503, '真实服务暂未连接。请启动本机服务后刷新，演示版仍可独立访问。', api)
    }
    if (response.status === 401) return fail(401, '用户名或密码不正确。', api, challenge)
    if (response.status === 429) return fail(429, '登录尝试过多，请稍后再试。', api, {'Retry-After':'60'})
    if (response.status >= 500) return fail(503, '真实服务暂不可用，请稍后重试。', api)
    if (api) {
      const result = new Response(response.body, response)
      for (const [key, value] of Object.entries(privateHeaders)) result.headers.set(key, value)
      return result
    }
    if (response.status !== 204) return fail(503, '暂时无法验证登录。', false)
    const consoleRoute = url.pathname === '/console' || url.pathname.startsWith('/console/')
    const asset = new URL(consoleRoute ? '/' : url.pathname, 'https://' + canonical)
    if (asset.hostname !== canonical) return fail(404, '未找到该页面。', false)
    const page = await env.ASSETS.fetch(new Request(asset, {method}))
    const result = new Response(page.body, page)
    for (const [key, value] of Object.entries(privateHeaders)) result.headers.set(key, value)
    return result
  }
}
