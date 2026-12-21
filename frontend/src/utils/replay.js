import { computed, onUnmounted, ref } from 'vue'

// Each step owns its clock. Elapsed time only advances while its view is visible.
// Reading a finished report or a historical run must never alter the current replay.
const prefix = 'company-intelligence:replay:6:'
const fallback = new Map()
export function readState(key, initial = {}) {
  try { return JSON.parse(sessionStorage.getItem(prefix + key) || 'null') ?? initial }
  catch { return fallback.get(key) ?? initial }
}
export function writeState(key, data) {
  fallback.set(key, data)
  try { sessionStorage.setItem(prefix + key, JSON.stringify(data)) } catch { /* session data stays in memory */ }
}
export function resetReplay() {
  for (const key of ['process', 'prepare', 'simulation', 'report']) writeState(key, null)
}

export function useReplay(key, duration, enabled) {
  const initial = enabled ? readState(key) : { offset: duration }
  const elapsed = ref(Math.min(initial.offset || 0, duration))
  const paused = ref(Boolean(initial.paused))
  const done = computed(() => elapsed.value >= duration)
  const speed = ref(initial.speed || 1)
  let last, timer
  function save() {
    if (enabled) writeState(key, { offset: elapsed.value, paused: paused.value, speed: speed.value })
  }
  const tick = () => {
    const now = performance.now()
    if (!paused.value && !done.value && !document.hidden) {
      elapsed.value = Math.min(duration, elapsed.value + (now - last) * speed.value)
      save()
    }
    last = now
    if (done.value) stop()
  }
  function stop() { clearInterval(timer); timer = undefined }
  function play() {
    if (!enabled || timer || done.value) return
    last = performance.now()
    timer = setInterval(tick, 125)
  }
  function seek(offset) {
    if (!enabled) return
    elapsed.value = Math.max(0, Math.min(duration, offset))
    last = performance.now()
    if (done.value) { paused.value = false; stop() }
    else play()
    save()
  }
  function toggle() { paused.value = !paused.value; last = performance.now(); save(); play() }
  function restart() { paused.value = false; seek(0) }
  function faster() { speed.value = speed.value === 1 ? 2 : speed.value === 2 ? 4 : 1; save() }
  const resetClock = () => { last = performance.now() }
  if (enabled) document.addEventListener('visibilitychange', resetClock)
  onUnmounted(() => {
    stop()
    if (enabled) document.removeEventListener('visibilitychange', resetClock)
  })
  return { elapsed, done, paused, speed, play, seek, toggle, restart, faster, finish: () => seek(duration) }
}
