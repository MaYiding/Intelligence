import { ref, watch, onUnmounted } from 'vue'

/**
 * 自动平滑滚动 composable
 * 当容器内容增长时自动滚动到底部，用户手动向上滚动时暂停自动滚动
 *
 * 用法：
 *   const { containerRef, scrollToBottom, forceScrollToBottom, forceScrollToTop } = useAutoScroll()
 *   // template: <div ref="containerRef">...</div>
 *   // 数据更新后: nextTick(() => scrollToBottom())
 */
export function useAutoScroll() {
  const containerRef = ref(null)
  const isUserScrolled = ref(false)

  const onScroll = () => {
    const el = containerRef.value
    if (!el) return
    isUserScrolled.value = el.scrollHeight - el.scrollTop - el.clientHeight > 100
  }

  // 自动绑定/解绑 scroll 事件
  let prevEl = null
  watch(containerRef, (el) => {
    if (prevEl) {
      prevEl.removeEventListener('scroll', onScroll)
    }
    if (el) {
      el.addEventListener('scroll', onScroll, { passive: true })
    }
    prevEl = el
  }, { flush: 'post' })

  onUnmounted(() => {
    if (prevEl) {
      prevEl.removeEventListener('scroll', onScroll)
      prevEl = null
    }
  })

  const scrollToBottom = () => {
    if (!containerRef.value || isUserScrolled.value) return
    containerRef.value.scrollTo({
      top: containerRef.value.scrollHeight,
      behavior: 'instant'
    })
  }

  const forceScrollToBottom = () => {
    if (!containerRef.value) return
    isUserScrolled.value = false
    containerRef.value.scrollTo({
      top: containerRef.value.scrollHeight,
      behavior: 'instant'
    })
  }

  const forceScrollToTop = () => {
    if (!containerRef.value) return
    isUserScrolled.value = false
    containerRef.value.scrollTo({
      top: 0,
      behavior: 'instant'
    })
  }

  return {
    containerRef,
    scrollToBottom,
    forceScrollToBottom,
    forceScrollToTop,
    isUserScrolled
  }
}
