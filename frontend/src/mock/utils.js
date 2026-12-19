/**
 * Mock 工具函数
 */

/**
 * 模拟异步延迟
 */
export const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * 创建模拟进度递增器
 * 用于模拟 getTaskStatus / getPrepareStatus 等轮询接口
 */
export function createProgressTracker() {
  let progress = 0
  let callCount = 0

  return () => {
    callCount++
    if (callCount <= 2) {
      progress = Math.min(30, progress + 15)
    } else if (callCount <= 5) {
      progress = Math.min(70, progress + 15)
    } else {
      progress = Math.min(100, progress + 10)
    }

    const completed = progress >= 100
    return {
      progress: Math.min(progress, 100),
      status: completed ? 'completed' : 'processing',
      completed
    }
  }
}

/**
 * 包装 mock 数据为标准 API 响应格式
 * 格式: { code: 0, data: {...}, success: true, msg: null }
 */
export const mockResponse = (data, delayMs = 200) => {
  return delay(delayMs).then(() => ({
    code: 0,
    success: true,
    data,
    msg: null
  }))
}

/**
 * 包装 mock 数据为成功响应（无延迟版本）
 */
export const mockResponseSync = (data) => ({
  code: 0,
  success: true,
  data,
  msg: null
})
