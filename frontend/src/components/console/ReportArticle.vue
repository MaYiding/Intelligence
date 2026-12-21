<template>
  <article class="report-content-wrapper">
    <div class="report-header-block">
      <div class="report-meta"><span class="report-tag">推演报告</span><span class="report-id">企业情报 · 原文核查版</span></div>
      <h1 class="main-title">{{ report.outline.title }}</h1>
      <p class="sub-title">{{ report.outline.summary }}</p>
      <div class="header-divider"></div>
    </div>
    <nav v-if="report.outline.sections.length > 4" class="report-directory" aria-label="报告目录">
      <button v-for="(section,i) in report.outline.sections" :key="section.title" type="button"
        :disabled="i>=limit" @click="reveal(i)"><span>{{ String(i+1).padStart(2,'0') }}</span>{{ section.title }}</button>
    </nav>
      <div class="sections-list">
        <div v-for="(section,idx) in report.outline.sections" :key="idx" ref="sections"
          class="report-section-item" :class="idx < limit ? 'is-completed' : idx === limit ? 'is-active' : 'is-pending'">
          <button type="button" class="section-header-row" :class="{ clickable:idx < limit }" :disabled="idx>=limit"
            :aria-expanded="idx < limit && !collapsed.has(idx)" @click="toggle(idx)">
            <span class="section-number">{{ String(idx + 1).padStart(2,'0') }}</span>
            <span class="section-title">{{ section.title }}</span>
            <span v-if="idx<limit" class="collapse-icon">{{ collapsed.has(idx) ? '＋' : '⌄' }}</span>
          </button>
          <div v-show="!collapsed.has(idx)" class="section-body">
            <EvidenceReferences v-if="idx<limit" :graph-id="graphId" :ids="chapterRefs[idx].ids"
              :labels="chapterRefs[idx].labels" :ordinals="chapterRefs[idx].numbers">
              <div class="generated-content" v-html="renderMarkdown(section.content, {section:true, citationCount:report.payload.citations.length})"></div>
            </EvidenceReferences>
            <p v-else-if="idx===limit" class="working">{{ report.status==='running' ? '正在整理本章依据…' : '等待本章撰写与复核…' }}</p>
          </div>
        </div>
      </div>
  </article>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import EvidenceReferences from './EvidenceReferences.vue'
import { renderMarkdown } from '../../utils/markdown'

const props = defineProps({ report: { type:Object, required:true }, graphId:String, limit:{type:Number,default:Infinity} })
const collapsed = ref(new Set())
const sections = ref([])
const chapterRefs = computed(() => props.report.outline.sections.map(section => {
  const numbers = [...new Set([...(section.content || '').matchAll(/〔证据 (\d+)〕/g)].map(match => Number(match[1])))]
  return { numbers, ids:numbers.map(n => props.report.payload.citations[n - 1]), labels:numbers.map(n => '证据 ' + n) }
}))
function toggle(i) { if (collapsed.value.has(i)) collapsed.value.delete(i); else collapsed.value.add(i) }
async function reveal(i) {
  collapsed.value.delete(i)
  await nextTick()
  sections.value[i]?.scrollIntoView({ block:'start', behavior:'smooth' })
}
defineExpose({ reveal })
</script>
<style scoped>
.report-directory { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,195px),1fr)); gap:10px 14px; margin:-6px 0 34px; }
.report-directory button { font-size:12px; line-height:1.5; color:#354554; cursor:pointer; text-align:left; display:flex; gap:7px; }
.report-directory span { color:#888; font:11px/1.7 var(--font-mono); }
.report-directory button:disabled { color:#9fa6ac; cursor:default; }
.report-directory button:not(:disabled):hover { text-decoration:underline; }
.report-section-item { scroll-margin-top:18px; }
.report-content-wrapper { overflow-wrap:anywhere; }
.section-header-row { text-align:left; }

.report-content-wrapper {
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

.report-header-block {
  margin-bottom: 30px;
}

.report-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.report-tag {
  background: #000000;
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 8px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.report-id {
  font-size: 11px;
  color: #9CA3AF;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.main-title {
  font-family: 'Times New Roman', Times, serif;
  font-size: 36px;
  font-weight: 700;
  color: #111827;
  line-height: 1.2;
  margin: 0 0 16px 0;
  letter-spacing: -0.02em;
}

.sub-title {
  font-family: 'Times New Roman', Times, serif;
  font-size: 16px;
  color: #6B7280;
  font-style: italic;
  line-height: 1.6;
  margin: 0 0 30px 0;
  font-weight: 400;
}

.header-divider {
  height: 1px;
  background: #E5E7EB;
  width: 100%;
}

/* Sections List */
.sections-list {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.report-section-item {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-header-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  transition: background-color 0.2s ease;
  padding: 8px 12px;
  margin: -8px -12px;
  border-radius: 8px;
}

.section-header-row.clickable {
  cursor: pointer;
}

.section-header-row.clickable:hover {
  background-color: #F9FAFB;
}

.collapse-icon {
  margin-left: auto;
  color: #9CA3AF;
  transition: transform 0.3s ease;
  flex-shrink: 0;
  align-self: center;
}

.collapse-icon.is-collapsed {
  transform: rotate(-90deg);
}

.section-number {
  font-family: 'JetBrains Mono', monospace;
  font-size: 16px;
  color: #9CA3AF; /* 深灰色，不随状态变化 */
  font-weight: 500;
}

.section-title {
  font-family: 'Times New Roman', Times, serif;
  font-size: 24px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  transition: color 0.3s ease;
}

/* States */
.report-section-item.is-pending .section-title {
  color: #D1D5DB;
}

.report-section-item.is-active .section-title,
.report-section-item.is-completed .section-title {
  color: #111827;
}

.section-body {
  padding-left: 28px;
  overflow: hidden;
}

/* Generated Content */
.generated-content {
  font-family: 'Inter', 'Noto Sans SC', system-ui, sans-serif;
  font-size: 14px;
  line-height: 1.8;
  color: #374151;
}

.generated-content :deep(p) {
  margin-bottom: 1em;
}

.generated-content :deep(.md-h2),
.generated-content :deep(.md-h3),
.generated-content :deep(.md-h4) {
  font-family: 'Times New Roman', Times, serif;
  color: #111827;
  margin-top: 1.5em;
  margin-bottom: 0.8em;
  font-weight: 700;
}

.generated-content :deep(.md-h2) { font-size: 20px; border-bottom: 1px solid #F3F4F6; padding-bottom: 8px; }
.generated-content :deep(.md-h3) { font-size: 18px; }
.generated-content :deep(.md-h4) { font-size: 16px; }

.generated-content :deep(.md-ul),
.generated-content :deep(.md-ol) {
  padding-left: 24px;
  margin: 12px 0;
}

.generated-content :deep(.md-li),
.generated-content :deep(.md-oli) {
  margin: 6px 0;
}

.generated-content :deep(.md-quote) {
  border: 1px solid #E5E7EB;
  padding: 12px 16px;
  margin: 1.5em 0;
  color: #6B7280;
  font-style: italic;
  font-family: 'Times New Roman', Times, serif;
  background: #FAFAFA;
}


.report-content-wrapper { overflow-wrap:anywhere; min-width:0; }
.section-header-row { text-align:left; }
.section-title { font-size:clamp(19px,1.7vw,24px); line-height:1.45; }
.main-title { font-size:clamp(25px,2.5vw,36px); line-height:1.35; }
.working { font-size:13px; color:#888; }
:deep(.references) { padding-top:14px; margin-top:24px; border-top:1px solid #eee; }
@media(max-width:650px){.sections-list{gap:20px}.section-body{padding-left:0}.report-header-block{margin-bottom:20px}.report-meta{margin-bottom:15px}.section-header-row{margin:0;padding:0;gap:8px}.sub-title{font-size:14px;margin-bottom:18px}}
</style>
