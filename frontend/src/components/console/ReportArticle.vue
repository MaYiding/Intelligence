<template>
  <article ref="root" class="report-content-wrapper" @keydown.esc="closeMenu">
    <div class="reader-bar" ref="bar">
      <button type="button" ref="menuToggle" class="toc-toggle" :aria-expanded="menuOpen" @click="toggleMenu">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M1 3h2m2 0h10M1 8h2m2 0h10M1 13h2m2 0h10"/>
        </svg>目录
      </button>
      <span class="current-title">{{ current >= 0 ? number(current) + '　' + sections[current]?.title : '报告摘要' }}</span>
      <span v-if="finished" class="progress-value" aria-label="阅读进度">{{ percent }}%</span>
      <span v-else class="progress-value">{{ available }} / {{ sections.length }} 章</span>
      <button type="button" @click="top" title="返回摘要" aria-label="返回摘要" class="back-top">↑</button>
      <div class="progress-track" aria-hidden="true"><i :style="{width: (finished ? percent : available / sections.length * 100) + '%'}"></i></div>
      <nav v-if="menuOpen" class="report-directory" aria-label="报告目录" ref="menu">
        <button type="button" class="toc-summary" :aria-current="current<0?'location':null" @click="top">报告摘要</button>
        <div v-for="(s,i) in sections" :key="i" class="toc-row">
          <button type="button" class="toc-link" :aria-current="i===current?'location':null" :disabled="i>=available"
            @click="reveal(i)"><span>{{ number(i) }}</span>{{ s.title }}</button>
          <button v-if="chapters[i].headings.length" type="button" class="toc-fold"
            :aria-label="(openGroup===i?'收起':'展开')+'第'+(i+1)+'章小节'" :aria-expanded="openGroup===i"
            :disabled="i>=available" @click="openGroup=openGroup===i ? -1 : i">{{ openGroup===i?'−':'＋' }}</button>
          <div v-if="openGroup===i && i<available" class="toc-subsections">
            <button v-for="(h,j) in chapters[i].headings" :key="j" type="button"
              @click="reveal(i,j)">{{ h }}</button>
          </div>
        </div>
      </nav>
    </div>

    <header class="report-header-block">
      <div class="report-meta"><span class="report-tag">推演报告</span><span>企业情报 · 原文核查版</span></div>
      <h1 class="main-title">{{ report.outline.title }}</h1>
      <template v-if="finished">
        <p class="sub-title">{{ report.outline.summary }}</p>
        <EvidenceReferences v-if="report.outline.highlights?.length" reader inline-only :graph-id="graphId" :ids="citations">
          <div class="key-metrics" aria-label="关键数据">
            <button v-for="m in report.outline.highlights" :key="m.label" type="button" :data-citation="m.ref">
              <span>{{ m.label }}</span><b>{{ m.value }}</b><small>{{ m.caption }} <em>证据 {{ m.ref }}</em></small>
            </button>
          </div>
        </EvidenceReferences>
        <div class="report-stats" aria-label="报告概览">
          <span>{{ sections.length }} 章</span><span v-if="headingCount">{{ headingCount }} 节</span>
          <span>{{ length.toLocaleString('zh-CN') }} 字</span><span>{{ citations.length }} 条原文</span>
          <slot name="tools" />
        </div>
      </template>
      <p v-else class="sub-title">{{ question || '正在按提纲逐章核对报道与推演记录。' }}</p>
      <slot v-if="!finished" name="research" />
      <details v-if="sections.length>4" class="quick-index" :open="!finished" ref="outline">
        <summary>章节导览<span>{{ finished ? '按章跳转' : '随撰写进度开放' }}</span></summary>
        <div><button v-for="(s,i) in sections" :key="i" type="button" :disabled="i>=available"
          @click="reveal(i)"><span>{{ number(i) }}</span>{{ s.title }}</button></div>
      </details>
    </header>
    <div class="sections-list">
      <section v-for="(s,idx) in sections" :key="idx" :ref="el=>sectionNodes[idx]=el" class="report-section-item"
        v-show="idx<available || writing?.chapter===idx || (!complete && !replay && idx===available)"
        :class="idx<available ? 'is-completed' : idx===available ? 'is-active' : 'is-pending'">
        <h2><button type="button" class="section-header-row" :disabled="idx>=available"
          :aria-expanded="idx<available && !collapsed.has(idx)" @click="toggle(idx)">
          <span class="section-number">{{ number(idx) }}</span>
          <span class="section-title">{{ s.title }}</span>
          <span v-if="idx<available" class="collapse-icon" aria-hidden="true">{{ collapsed.has(idx) ? '＋' : '−' }}</span>
        </button></h2>
        <div v-show="!collapsed.has(idx)" class="section-body">
          <template v-if="idx<available">
            <div v-if="reviews?.has(idx)" class="chapter-record">
              <span>{{ chapters[idx].headings.length }} 节 · {{ chapters[idx].ids.length }} 条原文</span>
              <button type="button" @click="$emit('review',idx)">查看本章复核 ↗</button>
            </div>
            <p class="takeaway" v-if="s.takeaway">{{ s.takeaway }}</p>
            <EvidenceReferences v-memo="[s, citations, graphId]" reader :graph-id="graphId" :ids="chapters[idx].ids" :labels="chapters[idx].labels" :ordinals="chapters[idx].numbers">
              <figure v-if="s.figure" class="report-figure">
                <figcaption>{{ s.figure.title }}<span>{{ s.figure.unit }}</span></figcaption>
                <button v-for="item in s.figure.rows" :key="item.name" type="button" :data-citation="item.ref">
                  <span>{{ item.name }}</span>
                  <span class="bar-track"><i :style="{width: item.value / s.figure.max * 100 + '%'}"></i></span>
                  <b>{{ item.display }}</b><em>证据 {{ item.ref }}</em>
                </button>
                <p>{{ s.figure.note }}</p>
              </figure>
              <div class="generated-content" v-html="chapters[idx].html"></div>
            </EvidenceReferences>
            <div class="chapter-voices" v-if="chapterTurns[idx].length">
              <h3>回看模拟发言</h3>
              <details v-for="t in chapterTurns[idx]" :key="t.agent_id" v-memo="[t, graphId, citations]">
                <summary>{{ t.agent_name }} · {{ t.profession }}<span>第 {{ t.round }} 轮 · {{ t.platform==='twitter'?'资讯广场':'话题社区' }}</span></summary>
                <EvidenceReferences reader inline-only :graph-id="graphId" :ids="t.citations" :labels="turnLabels(t)">
                  <div class="generated-content" v-html="renderMarkdown(t.statement,{labels:turnLabels(t)})"></div>
                </EvidenceReferences>
              </details>
            </div>
          </template>
          <template v-else-if="writing?.chapter===idx">
            <div class="writing-status">
              <b>{{ writing.action==='review' ? '复核中' : '撰写中' }}</b>
              <span>{{ writing.note }}</span>
            </div>
            <EvidenceReferences reader inline-only :graph-id="graphId" :ids="chapters[idx].ids"
              :labels="chapters[idx].labels" :ordinals="chapters[idx].numbers">
              <div class="generated-content manuscript" v-html="draftExcerpt"></div>
            </EvidenceReferences>
          </template>
          <p v-else-if="idx===available" class="working">等待本章撰写与复核…</p>
        </div>
      </section>
    </div>
    <button v-if="finished" type="button" class="end-report" @click="top">全文完　↑ 返回摘要</button>
  </article>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import EvidenceReferences from './EvidenceReferences.vue'
import { bodyLength, chapterInfo, reportLabels } from '../../utils/reportReader'
import { renderMarkdown } from '../../utils/markdown'

defineEmits(['review'])
const props = defineProps({
  writing:Object, replay:Boolean, reviews:Set,
  report: { type:Object, required:true }, graphId:String, limit:{type:Number,default:Infinity},
  turns:{type:Array,default:()=>[]}, question:String, complete:{type:Boolean,default:true},
})
const root=ref(null), bar=ref(null), menu=ref(null), menuToggle=ref(null), outline=ref(null)
const collapsed=ref(new Set()), current=ref(-1), percent=ref(0), menuOpen=ref(false), openGroup=ref(-1)
const sectionNodes=[]
const number=i=>String(i+1).padStart(2,'0')
const sections=computed(()=>props.report.outline.sections)
const citations=computed(()=>props.report.payload?.citations || [])
const turnLabels=t=>reportLabels(t.citations,citations.value,'发言原文')
const available=computed(()=>Math.min(props.limit,sections.value.length))
const finished=computed(()=>props.complete && available.value===sections.value.length)
const length=computed(()=>bodyLength(sections.value))
const chapters=computed(()=>sections.value.map(s=>chapterInfo(s,citations.value)))
// Reveal the saved manuscript as it is written. A chapter only counts
// towards the completed manuscript after its review entry has passed.
const draftExcerpt=computed(()=>{
  const entry=props.writing
  const content=sections.value[entry?.chapter]?.content
  if (!content) return ''
  const blocks=content.split(/\n{2,}/).slice(0,entry.action==='review' ? 5 : 3)
  return renderMarkdown(blocks.join('\n\n'),{section:true,citationCount:citations.value.length})
})
const headingCount=computed(()=>chapters.value.reduce((n,c)=>n+c.headings.length,0))
const chapterTurns=computed(()=>{
  const byId=new Map(props.turns.map(t=>[t.agent_id,t]))
  return sections.value.map(s=>(s.turn_ids || []).map(id=>byId.get(id)).filter(Boolean))
})

let scroller, observer, frame
function updateReading() {
  if (frame) return
  frame=requestAnimationFrame(()=>{
    frame=null
    if (!scroller?.clientHeight || !bar.value) return
    const max=Math.max(0,scroller.scrollHeight-scroller.clientHeight)
    const position=Math.max(0,scroller.scrollTop)
    percent.value=max ? Math.min(100,Math.floor(100*(position+1)/max)) : 0
    const threshold=bar.value.getBoundingClientRect().bottom+32
    let idx=-1
    const count=available.value+Number(props.writing?.chapter===available.value)
    for (let i=0;i<count;i++) {
      if (sectionNodes[i]?.getBoundingClientRect().top>threshold) break
      idx=i
    }
    current.value=percent.value===100 ? count-1 : idx
  })
}
function closeMenu() {
  if (menuOpen.value) menuToggle.value?.focus({preventScroll:true})
  menuOpen.value=false
}
function outside(event) {
  if (menuOpen.value && !bar.value?.contains(event.target)) menuOpen.value=false
}
async function toggleMenu() {
  menuOpen.value=!menuOpen.value
  if (!menuOpen.value) return
  openGroup.value=current.value
  await nextTick()
  const active=menu.value?.querySelector('[aria-current]')
  if (active) menu.value.scrollTop=Math.max(0,active.offsetTop-42)
}
function toggle(i) {
  if (collapsed.value.has(i)) collapsed.value.delete(i)
  else collapsed.value.add(i)
  updateReading()
}
function top() {
  closeMenu()
  scroller?.scrollTo({top:0,behavior:'instant'})
}
async function reveal(i,subsection=-1) {
  if (i<0 || (i>=available.value && i!==props.writing?.chapter)) return
  closeMenu()
  collapsed.value.delete(i)
  await nextTick()
  const chapter=sectionNodes[i]
  if (!chapter || !scroller || !bar.value) return
  const target=subsection>=0 ? chapter.querySelectorAll('.generated-content h3')[subsection] || chapter : chapter
  const delta=target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - bar.value.offsetHeight - 14
  scroller.scrollTop+=delta
  updateReading()
}
function reset() {
  collapsed.value.clear()
  if (outline.value) outline.value.open=true
  root.value?.querySelectorAll('.chapter-voices details').forEach(el=>{el.open=false})
  top()
}
watch(available,(n,previous)=>{ if (n<previous) reset(); updateReading() })
onMounted(()=>{
  scroller=root.value.parentElement
  scroller.addEventListener('scroll',updateReading,{passive:true})
  observer=new ResizeObserver(updateReading)
  observer.observe(scroller)
  observer.observe(root.value)
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  updateReading()
})
onUnmounted(()=>{
  scroller?.removeEventListener('scroll',updateReading)
  observer?.disconnect()
  cancelAnimationFrame(frame)
  document.removeEventListener('pointerdown',outside)
  document.removeEventListener('focusin',outside)
})
defineExpose({ reveal, reset })
</script>
<style scoped>
.report-content-wrapper {
  width:100%; max-width:800px; min-width:0; flex:none; margin:0 auto;
  overflow-wrap:anywhere; color:#273240; container-type:inline-size;
  --book-font:'Songti SC','STSong','Times New Roman',serif;
  --digits:'JetBrains Mono',ui-monospace,monospace;
}
button,summary{cursor:pointer}
button:disabled{cursor:default;color:#a1a9b1}
button:focus-visible,summary:focus-visible{outline:2px solid #53718c;outline-offset:2px}
.reader-bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:14px;padding:10px 0;background:#fff;color:#455160;font-size:12px}
.toc-toggle,.back-top{display:inline-flex;align-items:center;gap:6px;flex:none;color:#17212b;font-weight:600;padding:4px 0}
.toc-toggle:hover,.back-top:hover,.toc-toggle[aria-expanded=true]{color:#ba461c}
.current-title{min-width:0;flex:1;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.progress-value{font:11px var(--digits);white-space:nowrap}
.back-top{font:17px/1 system-ui;padding-inline:6px}
.progress-track{position:absolute;left:0;right:0;bottom:0;height:2px;background:#edf0f2}
.progress-track i{display:block;height:100%;background:#ed6334}
.report-directory{position:absolute;inset:calc(100% + 3px) auto auto 0;max-height:min(57dvh,490px);width:min(440px,100%);border:1px solid #dde1e6;background:#fff;box-shadow:0 12px 34px #1324351a;border-radius:8px;padding:7px;overflow:auto;overscroll-behavior:contain}
.toc-row{display:grid;grid-template-columns:minmax(0,1fr) auto}
.report-directory button{padding:9px 11px;font-size:13px;line-height:1.45;text-align:left;border-radius:5px}
.toc-summary,.toc-subsections button{width:100%}
.toc-link{display:flex;gap:12px}
.report-directory .toc-fold{text-align:center;min-width:38px}
.report-directory button:not(:disabled):hover,.report-directory button[aria-current]{background:#f1f3f5;color:#121c25;font-weight:600}
.toc-subsections{grid-column:1/-1;padding-left:28px;border-bottom:1px solid #eef1f4}
.toc-subsections button{font-size:12px;color:#576473;padding-block:7px}
.report-header-block{margin:25px 0 28px}
.report-meta,.report-stats{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;color:#65717e;font-size:12px}
.report-tag{background:#13171c;color:white;font-size:11px;font-weight:700;padding:4px 8px;letter-spacing:.06em}
.main-title{margin:16px 0 13px;font:700 clamp(25px,5.3cqw,36px)/1.4 var(--book-font);color:#111827;text-wrap:balance}
.sub-title{font-size:15px;line-height:1.85;margin:0 0 20px;color:#364453}
.key-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:16px 0;border-block:1px solid #d8dfe4;margin:16px 0}
.key-metrics button{text-align:left;display:flex;flex-direction:column;gap:6px;color:#56616c;font-size:12px;line-height:1.45;padding:0 13px;border-left:1px solid #e4e8eb}
.key-metrics button:first-child{padding-left:0;border:0}
.key-metrics button:last-child{padding-right:0}
.key-metrics b{font-size:clamp(16px,3.6cqw,23px);line-height:1.35;color:#172330;font-weight:650;font-variant-numeric:tabular-nums}
.key-metrics small{font-size:11px;line-height:1.6}
em{white-space:nowrap;font-style:normal;font-size:11px;color:#275e81}
.key-metrics button:hover em,.report-figure button:hover em{text-decoration:underline}
.report-stats{font-size:12px;margin:15px 0 20px;font-variant-numeric:tabular-nums;gap:7px}
.report-stats span+span::before{content:'·';margin-right:7px}
.quick-index{border-block:1px solid #e4e8eb;font-size:13px}
.quick-index summary{padding:12px 0;font-weight:600}
.quick-index summary span{float:right;color:#757f88;font-size:11px;font-weight:400}
.quick-index>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px 18px;padding:6px 0 18px}
.quick-index button{display:flex;align-items:baseline;gap:9px;font-size:13px;line-height:1.55;text-align:left}
.quick-index button:not(:disabled):hover{text-decoration:underline;text-underline-offset:3px}
.quick-index button span,.toc-link span{font:11px var(--digits);color:#7c8692}
.sections-list{display:flex;flex-direction:column;gap:36px}
.section-header-row{display:flex;width:100%;align-items:baseline;text-align:left;gap:12px;color:#121c28;line-height:1.45}
.section-number{white-space:nowrap;flex:none;font:500 16px var(--digits);color:#778390}
.section-title{min-width:0;font:700 clamp(19px,4.4cqw,26px)/1.45 var(--book-font)}
.is-active:has(.manuscript){min-height:calc(100dvh - 235px)}
.is-active:has(.manuscript) .section-title{color:#172330}
.chapter-record,.writing-status{display:flex;align-items:center;flex-wrap:wrap;gap:6px 16px;margin:0 0 14px;color:#697582;font-size:12px}
.chapter-record button{color:#235776}
.chapter-record button:hover{text-decoration:underline}
.writing-status b{color:#b4491e;font-weight:600}
.writing-status b::before{content:'';display:inline-block;width:7px;height:7px;background:#ed6334;border-radius:50%;margin-right:6px}
.section-header-row:hover:not(:disabled) .section-title{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.collapse-icon{margin-left:auto;align-self:center;padding-inline:4px;color:#707d88}
.section-body{margin-top:15px;min-width:0}
.takeaway{font-size:15px;line-height:1.85;font-weight:600;color:#263442;margin-bottom:18px}
.generated-content{min-width:0;line-height:1.93;color:#303b48;font:15px/1.93 'Inter','PingFang SC',system-ui,sans-serif}
.generated-content :deep(p){margin:0 0 1.12em}
.generated-content :deep(strong){color:#14212e;font-weight:650}
.generated-content :deep(:is(h2,h3,h4)){font-family:var(--book-font);font-weight:700;line-height:1.55;color:#131d29;margin:1.6em 0 .7em}
.generated-content :deep(h3){font-size:19px}
.generated-content :deep(h4){font-size:17px}
.generated-content :deep(:is(ol,ul)){margin:14px 0}
.generated-content :deep(li){margin:.55em 0;padding-left:3px}
.generated-content :deep(.md-quote){padding:12px 16px;margin:1em 0;border:1px solid #e3e8ed;background:#f8fafb;line-height:1.8}
.generated-content :deep(.md-quote p:last-child){margin-bottom:0}
.generated-content :deep(.md-table-scroll){margin:18px 0 22px;overscroll-behavior-x:contain}
.generated-content :deep(table){font-size:13px;text-align:left;line-height:1.72}
.generated-content :deep(:is(th,td)){min-width:8.5em;padding:9px 11px;border:1px solid #e1e6ea}
.generated-content :deep(:is(th,td):first-child){min-width:6.3em;font-weight:600;color:#1b2936}
.generated-content :deep(th){background:#f0f3f5}
.report-figure{padding:14px 16px;background:#f6f8fa;border-radius:7px;font-size:12px;line-height:1.55;margin:16px 0 24px}
.report-figure figcaption{display:flex;flex-wrap:wrap;justify-content:space-between;gap:5px;font-size:13px;font-weight:650;margin-bottom:12px}
.report-figure figcaption span,.report-figure p{font-size:11px;font-weight:400;color:#586878}
.report-figure button{display:grid;grid-template-columns:minmax(84px,auto) 1fr 64px 47px;gap:9px;align-items:center;width:100%;font-size:12px;text-align:left;padding:6px 0;font-variant-numeric:tabular-nums}
.report-figure button b,.report-figure button em{text-align:right}
.report-figure p{margin-top:9px;line-height:1.75}
.bar-track{background:#e1e6eb;height:9px;border-radius:2px}
.bar-track i{display:block;height:100%;background:#46647e;border-radius:2px}
.report-figure button:hover i{background:#244967}
.chapter-voices{margin-top:18px}
.chapter-voices h3{font-size:13px;font-weight:650;margin:12px 0}
.chapter-voices details{border-block-start:1px solid #ebeff2;padding:10px 0;font-size:13px;line-height:1.65}
.chapter-voices summary span{float:right;color:#697886;font-size:12px}
.chapter-voices .generated-content{font-size:14px;margin-top:10px}
.working,.end-report{font-size:13px;color:#677483}
.end-report{display:block;margin:35px auto 0;padding:14px 24px}
.section-body :deep(.references){padding-top:14px;margin-top:24px;border-top:1px solid #eee}
@container (max-width:480px){
  .quick-index>div{grid-template-columns:1fr}
  .main-title{word-break:keep-all;overflow-wrap:anywhere}
  .key-metrics{grid-template-columns:1fr;padding-block:7px;margin:12px 0}
  .key-metrics button{display:grid;grid-template-columns:1fr auto;gap:2px 8px;align-items:center;border:none;padding:6px 0}
  .key-metrics button+button{border-top:1px solid #e5e9ed}
  .key-metrics small{grid-column:1/-1}
  .report-header-block{margin:18px 0 20px}
  .report-figure{padding:10px}
  .report-figure button{grid-template-columns:80px 1fr 55px 42px;gap:4px;font-size:11px}
  .chapter-voices summary span{display:block;float:none}
  .reader-bar{gap:9px}
  .section-header-row{gap:8px}
  .sections-list{gap:28px}
  .generated-content :deep(:is(th,td)){padding:8px;min-width:8em}
}
</style>
