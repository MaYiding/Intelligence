// Only fall back for actual console URLs. A missing asset or API must stay a 404.
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const consoleRoute = url.pathname === '/console' || url.pathname.startsWith('/console/')
    if (consoleRoute && ['GET', 'HEAD'].includes(request.method)) {
      return env.ASSETS.fetch(new Request(new URL('/', url), request))
    }
    return new Response('Not found', { status: 404 })
  }
}
