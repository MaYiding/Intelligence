<template>
  <details :open="initial" class="corpus-picker">
    <summary>{{ initial ? '创建首个图谱' : '新建图谱' }}</summary>
    <p v-if="loading">正在读取企业资料…</p>
    <p v-else-if="error" role="alert">{{ error }} <button type="button" @click="load">重试</button></p>
    <p v-else-if="!companies.length">资料目录为空，请检查语料清单。</p>
    <form v-else @submit.prevent="create">
      <div class="selection">
        <span aria-live="polite">已选 {{ selected.length }} 家企业 · {{ count }} 篇资料</span>
        <button type="button" :disabled="busy" @click="selected = all ? [] : companies.map(c => c.slug)">
          {{ all ? '清空' : '全选' }}
        </button>
      </div>
      <div class="options">
        <label v-for="company in companies" :key="company.slug">
          <input type="checkbox" v-model="selected" :value="company.slug" :disabled="busy">
          {{ company.name }} <small>{{ company.article_count }}</small>
        </label>
      </div>
      <p v-if="!ready">请先在后端配置资料审核服务并重启，然后刷新页面。</p>
      <p v-else>建议选择多家有 AI 业务报道的企业。建图会把所选资料提交给配置的模型服务，可能产生费用。</p>
      <p v-if="submitError" role="alert">{{ submitError }}</p>
      <button class="submit" :disabled="!ready || !count || busy">{{ busy ? '正在创建…' : '调用模型并建图 →' }}</button>
    </form>
  </details>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { createIntelligenceProject, getCorpusCompanies } from '@/api'

const props = defineProps({ initial: Boolean, ready: Boolean })
const router = useRouter()
const loading = ref(true)
const busy = ref(false)
const companies = ref([])
const selected = ref([])
const error = ref('')
const submitError = ref('')
const all = computed(() => selected.value.length === companies.value.length)
const chosen = computed(() => companies.value.filter(item => selected.value.includes(item.slug)))
const count = computed(() => chosen.value.reduce((sum, company) => sum + company.article_count, 0))

async function load() {
  loading.value = true
  error.value = ''
  const result = await getCorpusCompanies()
  loading.value = false
  if (result.success) companies.value = result.data.companies
  else error.value = result.error || '无法读取企业资料'
}

async function create() {
  if (busy.value || !props.ready || !count.value) return
  busy.value = true
  submitError.value = ''
  const body = new FormData()
  const names = chosen.value.map(c => c.name)
  body.append('simulation_requirement', names.slice(0, 3).join('、') +
    (names.length > 3 ? '等 ' + names.length + ' 家企业' : '') + ' · AI 投入与业务价值')
  for (const item of chosen.value) body.append('companies', item.slug)
  try {
    const result = await createIntelligenceProject(body)
    if (!result.success) {
      submitError.value = result.error || '创建失败，请检查后端配置。'
      return
    }
    await router.push({ name: 'Process', params: { projectId: result.data.project_id } })
  } finally {
    busy.value = false
  }
}
onMounted(load)
</script>

<style scoped>
.corpus-picker { margin-top: 20px; padding-top: 16px; border-top: 1px solid #ddd; font-size: .88rem; }
summary { font-weight: 600; cursor: pointer; }
.selection { display: flex; justify-content: space-between; margin: 16px 0 10px; }
.options { display: grid; grid-template-columns: repeat(auto-fit, minmax(126px, 1fr)); max-height: 230px; overflow: auto; border: 1px solid #ddd; padding: 8px; }
label { display: flex; align-items: center; gap: 6px; padding: 8px; cursor: pointer; }
label:hover, label:has(:checked) { background: #fff4f0; }
input { accent-color: #ff5722; }
p, small { color: #666; line-height: 1.6; }
p { margin: 12px 0; }
[role=alert] { color: #a42d26; }
button { background: none; border: 0; cursor: pointer; text-decoration: underline; color: inherit; }
.submit { width: 100%; background: black; color: white; text-decoration: none; padding: 14px; font-weight: 600; }
.submit:hover:enabled { background: #ff5722; }
button:disabled { opacity: .45; cursor: not-allowed; }
</style>
