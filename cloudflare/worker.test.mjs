import test from 'node:test'
import assert from 'node:assert/strict'
import live from './live.mjs'
import demo from './demo.mjs'
const app = 'https://live.example.org'
const auth = 'Basic ' + btoa('test:fixture')
const req = (path, args = {}) => new Request(app + path, args)
const fake = () => {
  const calls = []
  return { calls, GATEWAY: { async fetch(request) {
    calls.push(request)
    if (request.headers.get('authorization') !== auth) return new Response(null, { status: 401 })
    if (new URL(request.url).pathname === '/__access') return new Response(null, { status: 204 })
    return Response.json({ method: request.method, path: new URL(request.url).pathname })
  } }, ASSETS: { async fetch(request) {
    assert.equal(request.headers.has('authorization'), false)
    return new Response(new URL(request.url).pathname)
  } } }
}
test('Live guards every asset, page and API. No VPC call until credentials are provided.', async () => {
  const env = fake()
  for (const path of ['/', '/assets/index.js', '/console/report/example', '/api/v1/health']) {
    const r = await live.fetch(req(path), env)
    assert.equal(r.status, 401)
    assert.match(r.headers.get('www-authenticate'), /^Basic /)
    assert.match(r.headers.get('cache-control'), /no-store/)
  }
  assert.equal(env.calls.length, 0)
  const response = await live.fetch(req('/console', {headers:{authorization:'Basic Zm9v'}}), env)
  assert.equal(response.status,401)
})
test('Canonical HTTPS, deep links, same-origin posts and private API routing', async () => {
  const env = fake()
  const redirect = await live.fetch(new Request('https://www.live.example.org/console?view=graph'), env)
  assert.equal(redirect.headers.get('location'), app + '/console?view=graph')
  const headers = {authorization:auth}
  const home = await live.fetch(req('/console/process/abc', {headers}), env)
  assert.equal(await home.text(), '/')
  assert.match(home.headers.get('content-security-policy'), /script-src 'self'; connect-src 'self'/)
  assert.match(home.headers.get('cache-control'), /no-transform/)
  assert.equal(new URL(env.calls.at(-1).url).pathname, '/__access')
  const cross = await live.fetch(req('/api/v1/report/chat', {method:'POST',headers:{...headers,origin:'https://example.org'}}), env)
  assert.equal(cross.status,403)
  const request = req('/api/v1/report/chat', {method:'POST',body:'{}',headers:{...headers,origin:app,cookie:'discard=1'}})
  const result = await live.fetch(request,env)
  assert.deepEqual(await result.json(),{method:'POST',path:'/api/v1/report/chat'})
  assert.equal(env.calls.at(-1).headers.get('cookie'),null)
  assert.equal(await env.calls.at(-1).text(),'{}')
})
test('Offline connector fails closed, demo needs no auth or gateway', async()=>{
  const env=fake()
  env.GATEWAY.fetch=async()=>{throw new Error('unreachable')}
  const headers={authorization:auth}
  assert.equal((await live.fetch(req('/console',{headers}),env)).status,503)
  const response=await demo.fetch(req('/console/report/example'),env)
  assert.equal(await response.text(),'/')
  assert.equal((await demo.fetch(req('/api/v1/health'),env)).status,404)
})

test('Optional host restriction and missing VPC binding both fail closed', async () => {
  const env = { ...fake(), CANONICAL_HOST: 'live.example.org' }
  const headers = { authorization: auth }
  const other = new Request('https://other.example.org/console', { headers })
  assert.equal((await live.fetch(other, env)).status, 404)
  delete env.GATEWAY
  assert.equal((await live.fetch(req('/console', { headers }), env)).status, 503)
  assert.equal(env.calls.length, 0)
})
