<template>
  <div v-if="$slots.default" class="cited-content" @click="selectInline">
    <slot />
  </div>
  <div v-if="graphId && ids?.length && (!inlineOnly || notice || evidence)" class="references">
    <template v-if="!inlineOnly">
    <span>引用原文</span>
    <button v-for="(id, index) in ids.slice(0, limit)" :key="id" type="button"
      :aria-pressed="selectedId === id" @click="select(id)">{{ labels?.[index] || '证据 ' + (index + 1) }}</button>
    <button v-if="ids.length > limit" type="button" @click="limit += 10">再显示 {{ Math.min(10, ids.length - limit) }} 条</button>
    </template>
    <p v-if="notice" role="status">{{ notice }}</p>
    <div v-if="evidence" class="quotation" ref="quotation" tabindex="-1">
      <button class="close-source" type="button" aria-label="收起原文" @click="select(selectedId)">×</button>
      <strong>{{ evidence.title }}</strong>
      <span>{{ evidence.source }} {{ evidence.published_at?.slice(0, 10) }}</span>
      <p>{{ evidence.quote }}</p>
      <a v-if="/^https?:\/\//i.test(evidence.url || '')" :href="evidence.url" target="_blank"
        rel="noopener noreferrer">打开原始报道</a>
    </div>
  </div>
</template>

<script setup>
import { nextTick, ref, watch } from 'vue'
import { getEvidence } from '@/api'

const props = defineProps({ graphId: String, ids: Array, labels: Array, inlineOnly:Boolean, ordinals:Array })
const quotation = ref(null)
const limit = ref(10)
const selectedId = ref(null)
const evidence = ref(null)
const notice = ref('')
let requestNumber = 0

watch([() => props.graphId, () => props.ids?.join(',')], () => {
  limit.value = 10
  requestNumber++
  selectedId.value = null
  evidence.value = null
  notice.value = ''
})

async function selectInline(event) {
  const button = event.target.closest('button[data-citation]')
  if (!button || !props.graphId) return
  const number = Number(button.dataset.citation)
  const id = props.ids?.[props.ordinals ? props.ordinals.indexOf(number) : number - 1]
  if (!id) return
  limit.value = Math.max(number, limit.value)
  if (id === selectedId.value && evidence.value) { await select(id); return }
  await select(id, true)
  await nextTick()
  if (id === selectedId.value && quotation.value) {
    quotation.value.focus({ preventScroll: true })
    quotation.value.scrollIntoView({ block: 'nearest' })
  }
}

async function select(id, open = false) {
  const request = ++requestNumber
  selectedId.value = !open && selectedId.value === id ? null : id
  evidence.value = null
  notice.value = ''
  if (!selectedId.value) return
  notice.value = '正在读取原文…'
  const result = await getEvidence(props.graphId, id)
  if (request !== requestNumber) return
  evidence.value = result.success ? result.data : null
  notice.value = result.success ? '' : result.error || '无法读取原文'
}
</script>

<style scoped>
.cited-content { min-width: 0; }
.cited-content :deep(.inline-reference) {
  margin-inline: .18em;
  padding: 0 .38em;
  border-radius: 4px;
  color: #205378;
  background: #e2edf5;
  font-size: .79em;
  line-height: 1.65;
  white-space: nowrap;
  vertical-align: .08em;
  cursor: pointer;
}
.cited-content :deep(.inline-reference:hover) { text-decoration: underline; }
.references {
  margin-top: 12px;
  overflow-wrap: anywhere;
  color: #4f565c;
  font-size: 12px;
}

.references button {
  margin: 0 0 6px 6px;
  padding: 3px 8px;
  border: 1px solid #dce0e5;
  border-radius: 5px;
  background: #fff;
}

.references button[aria-pressed="true"] {
  color: #fff;
  background: #303842;
}

.quotation {
  margin-top: 4px;
  padding: 10px 12px;
  border: 1px solid #dce4e9;
  border-radius: 6px;
  background: #f5f7f9;
}

.quotation .close-source { float:right; font-size:16px; line-height:1.1; cursor:pointer; }
.quotation strong { font-size:13px; color:#1e2c35; line-height:1.6; }
.quotation p { line-height:1.75; font-size:13px; }
.quotation span { display: block; margin-top: 4px; }
.quotation p { margin: 8px 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.quotation a { text-decoration: underline; }
</style>
