<template>
  <div v-if="$slots.default" class="cited-content" @click="selectInline">
    <slot />
  </div>
  <div v-if="graphId && ids?.length && (!inlineOnly || (!reader && selectedId))" class="references">
    <template v-if="!inlineOnly">
      <span>引用原文</span>
      <button v-for="(id, index) in ids.slice(0, limit)" :key="id" type="button"
        :aria-pressed="selectedId === id" :aria-haspopup="reader ? 'dialog' : null"
        @click="select(id, $event.currentTarget)">{{ labels?.[index] || '证据 ' + (index + 1) }}</button>
      <button v-if="ids.length > limit" type="button" @click="limit += 10">再显示 {{ Math.min(10, ids.length - limit) }} 条</button>
    </template>
    <template v-if="!reader">
      <p v-if="notice" role="status">{{ notice }}</p>
      <div v-if="evidence" class="quotation" ref="quotation" tabindex="-1">
        <button class="close-source" type="button" aria-label="收起原文" @click="close">×</button>
        <EvidenceExcerpt :evidence="evidence" />
      </div>
    </template>
  </div>
  <dialog v-if="reader && selectedId" ref="dialog" aria-label="引用原文" class="source-dialog"
    @cancel.prevent="close" @click.self="close">
    <div class="quotation">
      <header>
        <span>{{ referenceName }} · 原文摘录</span>
        <button class="close-source" type="button" autofocus aria-label="收起原文" @click="close">收起原文　×</button>
      </header>
      <p v-if="notice" role="status">{{ notice }}</p>
      <EvidenceExcerpt v-if="evidence" :evidence="evidence" />
    </div>
  </dialog>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { getEvidence } from '@/api'
import EvidenceExcerpt from './EvidenceExcerpt.vue'

const props = defineProps({
  graphId:String, ids:Array, labels:Array, inlineOnly:Boolean, ordinals:Array, reader:Boolean,
})
const quotation = ref(null), dialog = ref(null)
const limit = ref(10)
const selectedId = ref(null)
const evidence = ref(null)
const notice = ref('')
const referenceName = computed(() => {
  const index = props.ids.indexOf(selectedId.value)
  return props.labels?.[index] || '证据 ' + (index + 1)
})
let requestNumber = 0
let trigger = null

function close() {
  requestNumber++
  dialog.value?.close()
  selectedId.value = null
  evidence.value = null
  notice.value = ''
  if (trigger?.isConnected) trigger.focus({ preventScroll:true })
  trigger = null
}
watch([() => props.graphId, () => props.ids?.join(',')], () => {
  limit.value = 10
  close()
})
onBeforeUnmount(() => { requestNumber++; dialog.value?.close() })

async function selectInline(event) {
  const button = event.target.closest('button[data-citation]')
  if (!button || !props.graphId) return
  const number = Number(button.dataset.citation)
  const index = props.ordinals ? props.ordinals.indexOf(number) : number - 1
  const id = props.ids?.[index]
  if (!id) return
  if (!props.reader) limit.value = Math.max(index + 1, limit.value)
  await select(id, button)
  await nextTick()
  if (!props.reader && id === selectedId.value && quotation.value) {
    quotation.value.focus({ preventScroll: true })
    quotation.value.scrollIntoView({ block: 'nearest' })
  }
}

async function select(id, button) {
  if (id === selectedId.value) { close(); return }
  const request = ++requestNumber
  trigger = button
  selectedId.value = id
  evidence.value = null
  notice.value = '正在读取原文…'
  if (props.reader) {
    await nextTick()
    if (request !== requestNumber) return
    dialog.value?.showModal()
  }
  try {
    const result = await getEvidence(props.graphId, id)
    if (request !== requestNumber) return
    evidence.value = result.success ? result.data : null
    notice.value = evidence.value ? '' : result.error || '无法读取原文'
  } catch {
    if (request === requestNumber) notice.value = '无法读取原文，请收起后重试。'
  }
}
</script>

<style scoped>
.cited-content { min-width:0 }
.cited-content :deep(.inline-reference) {
  margin-inline:.18em; padding:0 .38em; border-radius:4px; color:#205378; background:#e2edf5;
  font-size:.79em; line-height:1.65; white-space:nowrap; vertical-align:.08em; cursor:pointer;
}
.cited-content :deep(.inline-reference:hover) { text-decoration:underline }
.references { margin-top:12px; overflow-wrap:anywhere; color:#4f565c; font-size:12px }
.references button { margin:0 0 6px 6px; padding:3px 8px; border:1px solid #dce0e5; border-radius:5px; background:#fff; cursor:pointer }
.references button[aria-pressed="true"] { color:#fff; background:#303842 }
.quotation { margin-top:4px; padding:10px 12px; border:1px solid #dce4e9; border-radius:6px; background:#f5f7f9 }
.close-source { float:right; font-size:16px; line-height:1.1; cursor:pointer }
.source-dialog {
  position:fixed; inset:0; margin:auto; width:min(600px,calc(100vw - 30px)); max-width:none;
  max-height:min(80dvh,720px); padding:0; background:white; color:#253341; border:0;
  border-radius:10px; box-shadow:0 20px 64px #182a4038; overscroll-behavior:contain; overflow:auto;
  text-align:left; font:14px/1.75 'Inter','PingFang SC',system-ui,sans-serif;
}
.source-dialog::backdrop { background:#111c2c54 }
.source-dialog .quotation { margin:0; border:0; background:white; padding:0 clamp(16px,3vw,28px) 22px }
.source-dialog header { position:sticky; top:0; display:flex; align-items:center; justify-content:space-between;
  gap:12px; padding:15px 0; margin-bottom:15px; background:white; border-bottom:1px solid #e7eaf0;
  color:#5e6d7b; font-size:12px }
.source-dialog .close-source { float:none; flex:none; color:#213345; font-size:13px; padding:6px 0 }
.source-dialog .close-source:focus-visible { outline:2px solid #47698a; outline-offset:2px }
.source-dialog :deep(.source-title) { font-size:18px }
.source-dialog :deep(.source-text) { font-size:15px; line-height:1.95; margin:14px 0 }
</style>
