import { onUnmounted } from 'vue'

const MAX_BACKOFF = 30000

export function usePolling(fn, interval, { immediate = false } = {}) {
  let timer = null
  let stopped = true
  let failures = 0

  const getDelay = () =>
    failures === 0 ? interval : Math.min(interval * 2 ** failures, MAX_BACKOFF)

  const schedule = () => {
    if (stopped) return
    timer = setTimeout(async () => {
      try {
        await fn()
        failures = 0
      } catch {
        failures++
      }
      schedule()
    }, getDelay())
  }

  const start = () => {
    if (!stopped) return
    stopped = false
    failures = 0
    if (immediate) {
      Promise.resolve()
        .then(() => fn())
        .then(() => { failures = 0 })
        .catch(() => { failures++ })
        .finally(() => schedule())
    } else {
      schedule()
    }
  }

  const stop = () => {
    stopped = true
    if (timer) { clearTimeout(timer); timer = null }
  }

  onUnmounted(stop)
  return { start, stop }
}
