<template>
  <section class="inspector" @pointerdown="$emit('inspect')" @keydown="$emit('inspect')">
    <header>
      <strong>{{ title }}</strong>
      <span>{{ subtitle }}</span>
      <button v-if="canGraph" @click="$emit('graph')">返回图谱</button>
      <button class="expand" aria-label="最大化或还原处理明细" @click="$emit('expand')">⛶</button>
    </header>
    <div v-if="!trace || (stage === 'review' && !review)" class="waiting">
      <p>{{ error || '正在读取本批次处理记录…' }}</p>
      <button v-if="error" @click="$emit('retry')">重新读取</button>
    </div>
    <template v-else>
      <div class="filters">
        <input v-model.trim="query" type="search" aria-label="搜索处理记录" placeholder="搜索标题、原文或来源" />
        <select v-if="stage !== 'review'" v-model="company" aria-label="资料范围">
          <option value="">全部资料</option>
          <option value="_upload">专题资料（{{ trace.totals.supplements }}）</option>
          <option v-for="c in trace.companies" :key="c.slug" :value="c.slug">{{ c.name }}（{{ c.article_count }}）</option>
        </select>
        <select v-else v-model="history" aria-label="历史状态">
          <option value="">全部历史提及</option><option value="valid">历史有效</option><option value="invalid">历史作废</option>
        </select>
        <select v-if="filters[stage]" v-model="filter" aria-label="筛选判定结果">
          <option value="">全部结果</option>
          <option v-for="(label,key) in filters[stage]" :key="key" :value="key">{{ label }}</option>
        </select>
      </div>
      <div class="pager">
        <button :disabled="!rows.length" @click="listed = !listed">{{ listed ? '查看详情' : '记录列表' }}</button>
        <span>{{ rows.length ? (index + 1).toLocaleString() + ' / ' : '' }}{{ rows.length.toLocaleString() }} {{ unit }}</span>
        <button :disabled="index === 0" @click="move(-stride)">上一{{ listed ? '页' : '条' }}</button>
        <button :disabled="index + stride >= rows.length" @click="move(stride)">下一{{ listed ? '页' : '条' }}</button>
      </div>
      <div ref="scroller" class="body">
        <p v-if="!rows.length" class="empty">没有匹配记录。<button @click="clearFilters">清除筛选</button></p>
        <div v-else-if="listed" class="record-list">
          <button v-for="(row, i) in rows.slice(index, index + stride)" :key="row.key" @click="select(index + i)">
            <small>{{ (index + i + 1).toLocaleString() }} · {{ row.doc?.source || row.review?.source_name }} · {{ date(row.doc?.date || row.review?.published_at) }}</small>
            <strong>{{ row.doc?.title || row.review?.title }}</strong>
            <span>{{ (row.part?.text || row.review?.frame || row.doc?.content || '').slice(0, 88) }}</span>
          </button>
        </div>
        <article v-else-if="current?.review" :key="current.key">
          <small>{{ item.source_name }} · {{ date(item.published_at) }} · {{ item.historical_status === 'valid' ? '历史有效' : '历史作废' }}</small>
          <h2>{{ item.title }}</h2>
          <h3>历史事件提及</h3>
          <p>{{ formatFrame(item.frame) }}</p>
          <p v-if="item.historical_invalid_reason">原作废原因 · {{ item.historical_invalid_reason }}</p>
          <h3>历史引文</h3>
          <blockquote v-for="(quote,i) in item.quotes" :key="i">{{ quote }}</blockquote>
          <p v-if="!item.quotes?.length">没有保存可定位的原始引文。</p>
          <h3>历史复审 · {{ filters.review[item.verdict] }}</h3>
          <p>{{ linkages[item.linkage] }}。历史有效性和本次复审结论分开保留。</p>
          <div class="tags"><span v-if="item.event_probability != null">事件支持度 {{ pct(item.event_probability) }}</span>
            <span v-if="item.claims_probability != null">陈述支持度 {{ pct(item.claims_probability) }}</span></div>
          <EvidenceReferences :graph-id="trace.graph_id" :ids="item.evidence_ids" />
          <button v-if="item.evidence_ids?.length" class="primary" @click="$emit('graph', item.evidence_ids)">在图谱中定位</button>
          <a v-if="external(item.url)" :href="item.url" target="_blank" rel="noopener noreferrer">打开原始报道 ↗</a>
        </article>
        <article v-else-if="doc" :key="current.key">
          <small>{{ companyName(doc) }} · {{ doc.source || '专题资料' }} · {{ date(doc.date) }}</small>
          <h2>{{ doc.title }}</h2>
          <template v-if="stage === 'ingest'">
            <div class="tags"><span>{{ doc.origin === 'upload' ? '专题资料' : '企业新闻' }}</span><span>{{ doc.content.length.toLocaleString() }} 字符</span></div>
            <a v-if="external(doc.url)" :href="doc.url" target="_blank" rel="noopener noreferrer">打开原始报道 ↗</a>
            <p class="raw">{{ doc.content }}</p>
          </template>
          <template v-else-if="stage === 'segment'">
            <p class="note">清理无关行后，逐句判断事件边界。首段从文章开头开始，后续切分点达到 {{ pct(trace.params.seg_cut_threshold) }} 且句长至少 {{ trace.params.seg_min_chars }} 字符。</p>
            <details><summary>查看切分前全文</summary><p class="raw">{{ doc.content }}</p></details>
            <h3>切分结果 · {{ doc.ids.length }} 个片段</h3>
            <div v-for="(sid, i) in doc.ids" :key="sid" class="segment" :class="{ chosen: sid === selected }">
              <small>片段 {{ i + 1 }}　{{ range(parts[sid]) }}　{{ i ? '边界概率 ' + pct(parts[sid].cut_prob) : '正文起点' }}</small>
              <p class="raw">{{ parts[sid].text }}</p>
              <button class="link" @click="$emit('jump', 'merge', sid)">查看该片段的合并判定 →</button>
            </div>
          </template>
          <template v-else-if="part">
            <small>原文片段 · {{ range(part) }}</small>
            <blockquote>{{ part.text }}</blockquote>
            <template v-if="stage === 'merge'">
              <h3>{{ part.id === part.leader ? '独立建立事件' : '归入已有事件' }} · {{ part.reason }}</h3>
            <p class="note">先按文本相似度和报道时间召回候选，再核对是否属于同一事件。合并阈值须达到 {{ pct(trace.params.merge_threshold) }}，并高于新建事件的概率。相似度仅用于召回。</p>
              <div v-if="part.id !== part.leader" class="match">
                <small>归并至 · {{ docFor(part.leader)?.source }} · {{ date(docFor(part.leader)?.date) }}</small>
                <strong>{{ docFor(part.leader)?.title }}</strong>
                <p>{{ parts[part.leader]?.text }}</p>
              </div>
              <details :open="!!candidates.length">
                <summary>候选比较（{{ candidates.length }}）</summary>
                <div v-for="[sid,prob,sim] in candidates" :key="sid" class="candidate">
                  <b>{{ sid === part.leader ? '已合并 · ' : '' }}同一事件 {{ pct(prob) }}</b>　相似度 {{ pct(sim) }}
                  <p>{{ docFor(sid)?.title }}</p>
                  <details v-if="parts[sid]"><summary>对照原文</summary><p>{{ parts[sid].text }}</p></details>
                </div>
                <p v-if="!candidates.length">没有可比较的候选，该片段成为新的事件起点。</p>
              </details>
              <details><summary>同组 {{ group.ids.length }} 个片段 · {{ groupDocuments }} 篇资料</summary>
                <div v-for="sid in group.ids" :key="sid" class="candidate">
                  <small>{{ docFor(sid)?.source }} · {{ range(parts[sid]) }}</small><p>{{ parts[sid].text }}</p>
                </div>
              </details>
            </template>
            <template v-else-if="stage === 'extract'">
              <template v-if="part.facts">
                <h3>实体 · {{ facts.entities.length }}</h3>
                <div class="tags"><span v-for="(e,i) in facts.entities" :key="i">{{ e.type }} · {{ e.name }}{{ e.name !== e.evidence ? '（' + e.evidence + '）' : '' }}</span></div>
                <p v-if="!facts.entities.length">未识别出企业或人物。</p>
                <h3>通过原文核验的关系 · {{ facts.relations.length }}</h3>
                <div v-for="(rel,i) in facts.relations" :key="i" class="match">
                  <strong>{{ rel.subject }}　→　{{ rel.relation }}　→　{{ rel.object }}</strong>
                  <p>原文依据　{{ rel.evidence }}</p>
                </div>
                <p v-if="!facts.relations.length">该片段没有保留关系。</p>
                <h3>时间与指标</h3>
                <div class="tags"><span v-for="(d,i) in facts.dates" :key="'d'+i">{{ d.surface }} · {{ d.lower }} 至 {{ d.upper }}</span>
                  <span v-for="(m,i) in facts.metrics" :key="'m'+i">{{ m.surface }} · {{ m.value.toLocaleString() }}{{ m.unit }}</span></div>
                <p v-if="!facts.dates.length && !facts.metrics.length">没有明确的时间或数值指标。</p>
              </template>
              <p v-else>该版本没有可回查的结构化抽取记录。</p>
            </template>
            <template v-else-if="stage === 'gate'">
              <h3>{{ part.admitted ? '通过入库' : '未通过入库' }} · 综合分 {{ pct(part.score) }}</h3>
              <p class="note">{{ trace.requirement }}</p>
              <div v-for="(label, key) in criteria" :key="key" class="score">
                <span>{{ label }} <small>× {{ pct(trace.params.gate_weights[key]) }}</small></span>
                <meter min="0" max="1" :value="part.criteria[key]"></meter><b>{{ pct(part.criteria[key]) }}</b>
              </div>
              <p>综合加权分须达到 {{ pct(trace.params.gate_threshold) }}，关注度须达到 {{ pct(trace.params.gate_min_focus) }}。{{ reason }}</p>
              <p>本组 {{ group.ids.length }} 个片段中有 {{ group.ids.filter(id => parts[id].admitted).length }} 个通过。{{ group.admitted ? '事件已入图。' : '整组未入图。' }}</p>
              <button v-if="part.admitted" class="primary" @click="$emit('graph', [part.id])">定位图谱证据 →</button>
            </template>
            <div class="links"><button v-for="(name,key) in steps" :key="key" :class="{ active: stage === key }" @click="$emit('jump',key,part.id)">{{ name }}</button></div>
            <details><summary>回看整篇资料</summary><p class="raw">{{ doc.content }}</p></details>
          </template>
        </article>
      </div>
    </template>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import EvidenceReferences from './EvidenceReferences.vue'

const props = defineProps({ stage: String, trace: Object, review: Array, error: String, selected: String, canGraph: Boolean })
defineEmits(['inspect','jump','graph','expand','retry'])
const steps = { ingest:'资料原文', segment:'事件抽取', merge:'事件合并', extract:'信息抽取', gate:'入库判定' }
const filters = {
  merge: { same:'归入已有事件', separate:'独立建立事件', multi:'跨资料事件组' },
  extract: { relations:'有关系', people:'有人物', dates:'有时间', metrics:'有指标' },
  gate: { yes:'通过入库', no:'未通过入库' },
  review: { support:'原文支持', review:'待复核', unsupported:'未获支持', missing_anchor:'缺少定位' },
}
const criteria = { focus:'关注度', impact:'影响度', evidence:'证据强度', novelty:'新颖性', actionable:'可行动性' }
const linkages = { same_quotation:'已定位到图谱中的同一引文', article_in_graph:'来源资料已入图，未匹配到相同引文', article_processed:'来源资料已处理，未在图中定位到引文' }
const title = computed(() => props.stage === 'review' ? '历史事件提及复审' : steps[props.stage])
const isDoc = computed(() => ['ingest','segment'].includes(props.stage))
const unit = computed(() => props.stage === 'review' ? '条提及' : isDoc.value ? '篇资料' : '个片段')
const subtitle = computed(() => ({ ingest:'原始语料', segment:'事件边界', merge:'事件合并',
  extract:'结构化记录', gate:'入库判定', review:'历史复审' })[props.stage])
const query = ref(''), company = ref(''), filter = ref(''), history = ref('')
const index = ref(0), listed = ref(false), scroller = ref(null)
const stride = computed(() => listed.value ? 12 : 1)
const parts = computed(() => props.trace?.segments || {})
const documents = computed(() => new Map(props.trace?.docs.map(d => [d.doc_id, d]) || []))
const names = computed(() => new Map(props.trace?.companies.map(c => [c.slug, c.name]) || []))
const companyName = doc => names.value.get(doc.slug) || '专题资料'
const docFor = sid => documents.value.get(parts.value[sid]?.doc_id)
const date = value => value?.slice(0,10) || '日期未标注'
const external = url => /^https?:\/\//i.test(url || '')
const frameLabels = { 类型:'类型', 阶段:'阶段', 主体:'主体', 对象:'对象', 动作:'动作', 范围:'范围', 时间:'时间' }
const typeLabels = {
  legal_action:'法律行动', financial_report:'财务披露', sales_report:'销售披露', product_launch:'产品发布',
  cooperation:'合作签约', investment:'投资', expansion:'业务扩张', market_entry:'市场进入', policy_change:'政策变化',
  personnel_change:'人事变动', award:'获奖', price_adjustment:'价格调整', incident:'事件', merger:'并购交易', other:'其他'
}
const phaseLabels = { announced:'已宣布', planned:'计划中', effective:'已生效', completed:'已完成', rumored:'传闻', unknown:'未知' }
const rangeLabels = { market:'市场', channel:'渠道', location:'地点', sku:'产品', business_no:'业务编号' }
function formatFrame(frame) {
  if (!frame) return '没有保存结构化事件摘要。'
  const keys = Object.keys(frameLabels).join('|')
  const parts = [...String(frame).matchAll(new RegExp(`(?:^|\\s)(${keys}):([^\\s].*?)(?=\\s(?:${keys}):|$)`, 'g'))]
  if (!parts.length) return frame
  return parts.map(([, key, raw]) => {
    let value = raw.trim()
    if (key === '类型') value = typeLabels[value] || value
    if (key === '阶段') value = phaseLabels[value] || value
    if (key === '范围') value = value.split('、').map(item => {
      const [name, data] = item.split('=')
      return data == null ? item : `${rangeLabels[name] || name}=${data}`
    }).join('、')
    return `${frameLabels[key]}：${value}`
  }).join('　')
}
const pct = n => (n * 100).toLocaleString('zh-CN', { maximumFractionDigits: 2 }) + '%'
const range = p => p.start === p.end ? '第 ' + p.start + ' 句' : '第 ' + p.start + '–' + p.end + ' 句'
const records = computed(() => {
  if (!props.trace) return []
  if (props.stage === 'review') return (props.review || []).map(review => ({ key: review.mention_id, review }))
  if (isDoc.value) return props.trace.docs.map(doc => ({ key: doc.doc_id, doc }))
  return props.trace.docs.flatMap(doc => doc.ids.map(key => ({ key, doc, part: parts.value[key] })))
})
const rows = computed(() => {
  const q = query.value.toLowerCase()
  const f = filter.value
  const filtered = records.value.filter(({ doc, part, review }) => {
    if (review) return (!history.value || review.historical_status === history.value) && (!f || review.verdict === f)
      && (!q || [review.frame, review.title, review.source_name, ...(review.quotes || [])].some(x => x?.toLowerCase().includes(q)))
    if (company.value && !(company.value === '_upload' ? doc.origin === 'upload' : company.value === doc.slug)) return false
    if (q && ![doc.title,doc.source,part?.text ?? doc.content].some(x => x?.toLowerCase().includes(q))) return false
    if (!f) return true
    if (props.stage === 'merge') {
      if (f === 'multi') return props.trace.groups[part.event].ids.some(id => parts.value[id].doc_id !== part.doc_id)
      return f === 'same' ? part.leader !== part.id : part.leader === part.id
    }
    if (props.stage === 'extract') return f === 'people' ? part.facts?.entities.some(x => x.type === '人物') : part.facts?.[f]?.length
    if (props.stage === 'gate') return (f === 'yes') === part.admitted
    return true
  })
  // Keep the case citation first so the same source can be followed through each model.
  if (props.selected && !q && !company.value && !f && props.stage !== 'review') {
    const i = filtered.findIndex(x => x.key === props.selected || (isDoc.value && x.doc.ids.includes(props.selected)))
    if (i > 0) filtered.unshift(...filtered.splice(i, 1))
  }
  return filtered
})
const current = computed(() => rows.value[index.value])
const item = computed(() => current.value?.review)
const doc = computed(() => current.value?.doc)
const part = computed(() => current.value?.part)
const facts = computed(() => part.value?.facts)
const group = computed(() => props.trace.groups[part.value.event])
const groupDocuments = computed(() => new Set(group.value.ids.map(sid => parts.value[sid].doc_id)).size)
const candidates = computed(() => [...part.value.candidates].sort((a,b) => b[1] - a[1] || b[2] - a[2]))
const reason = computed(() => {
  if (part.value.admitted) return '两项均达标，保留本条证据。'
  const misses = []
  if (part.value.score < props.trace.params.gate_threshold) misses.push('综合分')
  if (part.value.criteria.focus < props.trace.params.gate_min_focus) misses.push('关注度')
  return misses.join('和') + '未达标。'
})
function reset() { index.value = 0; listed.value = false; if (scroller.value) scroller.value.scrollTop = 0 }
function clearFilters() { query.value = company.value = filter.value = history.value = ''; reset() }
function select(i) { index.value = i; listed.value = false }
function move(n) { index.value = Math.max(0, Math.min(rows.value.length - 1,index.value+n)) }
watch([() => props.stage, () => props.selected], clearFilters)
watch([query,company,filter,history], () => { reset(); listed.value = true })
watch([index,listed], () => { if (scroller.value) scroller.value.scrollTop = 0 })
</script>

<style scoped>
.inspector { height:100%; display:flex; flex-direction:column; color:#262626; font-size:13px; background:#fff; }
header,.filters,.pager,.links,.tags,.score { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
header { padding:16px 20px; border-bottom:1px solid #eaeaea; }
header strong { font-size:14px; } header span { margin-right:auto; color:#888; font:11px monospace; }
.filters { padding:12px 18px 8px; }
button,input,select { font:inherit; font-size:12px; border:1px solid #ddd; border-radius:4px; background:#fff; padding:6px 10px; color:#333; min-width:0; }
button,select,summary { cursor:pointer; } button:disabled { opacity:.45; cursor:default; }
button:hover:not(:disabled),.links button.active { border-color:#ff5722; color:#c23a0d; }
input { flex:1 1 150px; } select { max-width:100%; flex:0 1 auto; }
.pager { padding:0 18px 12px; color:#777; font:12px monospace; border-bottom:1px solid #eee; }
.pager span { margin-right:auto; }
.body { flex:1; min-height:0; overflow:auto; padding:20px 24px 50px; line-height:1.8; overflow-wrap:anywhere; }
.waiting,.empty { margin:auto; padding:30px; text-align:center; color:#666; }
small { font-size:11px; color:#777; } h2 { font-size:18px; line-height:1.55; margin:5px 0 12px; font-weight:650; }
h3 { font-size:14px; font-weight:650; margin:18px 0 8px; }
p { margin:7px 0; } .raw,blockquote { white-space:pre-wrap; } .raw { line-height:1.95; font-size:14px; }
.note { color:#666; } .segment,.match,.candidate { padding:12px 14px; margin:10px 0; border:1px solid #eaeaea; border-radius:6px; }
.segment.chosen { border-color:#ff5722; }
blockquote { margin:8px 0; padding:12px 15px; background:#fafafa; border:1px solid #ececec; border-radius:6px; }
.tags span { border:1px solid #eee; background:#f8f8f8; border-radius:4px; padding:3px 8px; font-size:12px; }
.links { margin:20px 0; } .match strong,.record-list strong { display:block; font-weight:600; }
.score { margin:12px 0; } .score > span { width:120px; } .score meter { flex:1; min-width:40px; accent-color:#ff5722; } .score b { width:56px; text-align:right; }
details { border-top:1px solid #eee; margin-top:12px; padding:10px 0; } summary { font-weight:550; }
.primary { margin-top:12px; padding:8px 12px; color:#fff; background:#111; border-color:#111; }
a,.link { display:inline-block; color:#555; text-decoration:underline; text-underline-offset:3px; border:0; padding:6px 0; margin-right:10px; }
.record-list button { display:block; width:100%; text-align:left; border:0; border-bottom:1px solid #eee; padding:12px 0; line-height:1.75; }
.record-list strong { font-size:14px; } .record-list span { color:#666; }
@media(max-width:720px) { header,.filters,.pager,.body { padding:7px 10px; } .filters,.pager { gap:4px; } input,select,button { padding:4px 6px; } .body { padding-bottom:24px; } h2 { font-size:16px; } }
</style>
