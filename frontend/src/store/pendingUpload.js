/**
 * 临时存储待提交的输入：文件、情报需求、选定的企业语料
 * 首页点击启动引擎后立即跳转，在 Process 页面再发起请求
 */
import { reactive } from 'vue'

const state = reactive({
  files: [],
  simulationRequirement: '',
  // 选定的企业语料：{ companies: [slug, ...] }
  options: { companies: [] },
  isPending: false
})

export function setPendingUpload(files, requirement, options = {}) {
  state.files = files
  state.simulationRequirement = requirement
  state.options = { companies: [...(options.companies || [])].sort() }
  state.isPending = true
}

export function getPendingUpload() {
  return {
    files: state.files,
    simulationRequirement: state.simulationRequirement,
    options: state.options,
    isPending: state.isPending
  }
}

export function clearPendingUpload() {
  state.files = []
  state.simulationRequirement = ''
  state.options = { companies: [] }
  state.isPending = false
}

export default state
