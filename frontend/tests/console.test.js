import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { browseGraph, indexGraph } from '../src/utils/graphIndex.js'
import { markerRadius, overviewFrame, overviewLayout, nearestLink, vectorGeometry } from '../src/utils/graphOverview.js'
import { renderMarkdown } from '../src/utils/markdown.js'
import { reportMarkdown } from '../src/utils/reportExport.js'
import { bodyLength, chapterInfo, relatedChapters, reportLabels } from '../src/utils/reportReader.js'
import { discussionFeed, interleaveRounds } from '../src/utils/timeline.js'

const fixture = file => readFileSync(new URL('../src/mock/data/' + file, import.meta.url))
const snapshot = JSON.parse(fixture('company-ai.json'))
const full = JSON.parse(gunzipSync(fixture('graph.json.gz')))
const index = indexGraph(full)
const companies = index.companies.map(c => c.uuid)

test('all four views use real records and every SVG subpath maps back to an edge', () => {
  for (const [size, limit] of [[84, 156], [420, 950], [1200, 2800], [40051, 117924]]) {
    const graph = size === full.nodes.length ? full : browseGraph(index, companies, size, limit)
    const ids = new Set(graph.nodes.map(n => n.uuid))
    assert.equal(ids.size, size)
    assert.ok(companies.every(id => ids.has(id)))
    assert.ok(graph.edges.length <= limit)
    assert.ok(graph.edges.every(e => ids.has(e.source_node_uuid) && ids.has(e.target_node_uuid)))
    const layout = overviewLayout(graph, {})
    const geometry = vectorGeometry(layout)
    assert.equal(geometry.edges.reduce((n, edges) => n + edges.length, 0), graph.edges.length)
    assert.equal(geometry.nodes.reduce((n, layer) => n + layer.items.length, layout.hubs.length), size)
    assert.ok(layout.points.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)))
    assert.ok(geometry.edges.every(group => group.every(path => /^M[-.\d]+,[-.\d]+L[-.\d]+,[-.\d]+$/.test(path))))
    if (size === 1200) assert.equal(graph.edges.length, 2578)
    if (size === 40051) assert.equal(graph.edges.length, 117924)
  }
})

test('dense SVG markers have distinct positions and magnify with the graph', () => {
  for (const [width, height] of [[719,610], [599,565], [319,517]]) {
    const frame = overviewFrame(width, height)
    const layout = overviewLayout(full, {}, frame)
    const { left, right, top, bottom, points, tree } = layout
    const k = Math.min(frame.innerWidth / (right - left), frame.innerHeight / (bottom - top))
    const radius = p => p.hub ? 5.4 : k * markerRadius(p.size, layout, k, k)
    assert.equal(tree.size(), full.nodes.length)
    for (const p of points) {
      assert.ok(p.x >= left && p.x <= right && p.y >= top && p.y <= bottom)
      const r = radius(p)
      // Check each pair from the larger end, including the space around hubs.
      // Prune distant cells instead of testing all 800 million pairs.
      const reach = 2 * r / k
      tree.visit((quad, x0, y0, x1, y1) => {
        if (x1 < p.x - reach || x0 > p.x + reach || y1 < p.y - reach || y0 > p.y + reach) return true
        if (quad.length) return false
        const q = quad.data
        assert.ok(!quad.next)
        if (p !== q && r >= radius(q)) {
          assert.ok(Math.hypot(q.x - p.x, q.y - p.y) * k >= r + radius(q))
        }
        return true
      })
    }
    for (const size of new Set(points.filter(p => !p.hub).map(p => p.size))) {
      const fitRadius = markerRadius(size, layout, k, k) * k
      const zoomRadius = markerRadius(size, layout, k, 4 * k) * 4 * k
      assert.ok(zoomRadius > fitRadius * 2 && zoomRadius <= 7)
    }
  }
})

test('select the closest visible relation, ignoring loops, endpoints and empty space', () => {
  const a = {x:0,y:0}, b = {x:10,y:0}, c = {x:10,y:10}
  const horizontal = {a,b}, diagonal = {a,b:c}, loop = {a,b:a}
  const links = [horizontal, diagonal, loop]
  assert.equal(nearestLink(links, 5, .3, 1), horizontal)
  assert.equal(nearestLink(links, 5, 5, .1), diagonal)
  assert.equal(nearestLink(links, 10.5, 0, 1), undefined)
  assert.equal(nearestLink(links, 2, 8, 1), undefined)
  assert.equal(nearestLink([loop], 0, 0, 1), undefined)
})

test('336 messages alternate channels, each source appears once before its discussion', () => {
  const sim = snapshot.simulation
  const feed = discussionFeed(sim.turns, sim.preparation.payload.initial_posts)
  assert.equal(feed.length, 336)
  const sources = new Set(), speakers = new Set()
  for (const [i, row] of feed.entries()) {
    assert.equal(row.platform, i % 2 ? 'reddit' : 'twitter')
    if (row.action_type === 'SOURCE_ARTICLE') {
      assert.ok(!sources.has(row.evidence_id))
      assert.equal(row.quote, snapshot.evidence[row.evidence_id].quote)
      sources.add(row.evidence_id)
    } else {
      assert.ok(sources.has(row.citations[0]))
      if (row.reply_to) assert.ok(speakers.has(row.reply_to))
      speakers.add(row.agent_id)
    }
  }
  assert.equal(sources.size, 96)
  assert.equal(speakers.size, 240)
  assert.deepEqual(interleaveRounds(sim.turns), sim.turns)
})

test('Markdown renders tables, ordered lists and citations without loading embedded HTML or images', () => {
  const questions = snapshot.questions.report.map(q => q.replies.report)
  const render = reply => renderMarkdown(reply.answer, {citationCount:reply.citations.length})
  const table = render(questions[1]), list = render(questions[2])
  assert.equal((table.match(/<tr>/g) || []).length, 4)
  assert.match(table, /md-table-scroll/)
  assert.match(list, /<ol class="md-ol">/)
  assert.equal((list.match(/<li /g) || []).length, 2)
  const hostile = renderMarkdown('<script>hidden()</script> ![alt](https://example.org/a.png) 〔证据 1〕〔证据 2〕',
    {labels:['<img src=x>']})
  assert.doesNotMatch(hostile, /<script|<img|data-citation="2"/)
  assert.match(hostile, /data-citation="1"/)
  assert.match(hostile, /&lt;img src=x&gt;/)
  assert.match(hostile, /〔证据 2〕/)
})

test('report counts only unique Han prose and maps sparse citations by global position', () => {
  const section = { content: [
    '### 小节名称', '正文 **分析** ABC 12 〔证据 3〕', '正文分析〔证据 1〕', '进展〔证据 3〕',
    '|表头|', '  |表内文字|', '> 摘录原文', '## 章名',
  ].join('\n') }
  assert.equal(bodyLength([section, section]), 6)
  const chapter = chapterInfo(section, ['first', 'second', 'third'])
  assert.deepEqual(chapter.numbers, [3, 1])
  assert.deepEqual(chapter.headings, ['小节名称'])
  assert.deepEqual(chapter.ids, ['third', 'first'])
  assert.deepEqual(chapter.labels, ['证据 3', '证据 1'])
  assert.match(chapter.html, /data-citation="3"/)
  const sourceLabels = reportLabels(['second', 'extra', 'first'], ['first', 'second'])
  assert.deepEqual(sourceLabels, ['报告证据 2', '补充原文 1', '报告证据 1'])
  assert.match(renderMarkdown('正文〔证据 1〕', { labels: sourceLabels }), /data-citation="1" aria-label="查看报告证据 2"/)
})

test('long report, review records, figures, voices and follow-ups share a single reference index', () => {
  const { sections, citations, entries } = snapshot.report.payload
  const info = sections.map(s => chapterInfo(s, citations))
  const final = entries.at(-1)
  assert.equal(bodyLength(sections), final.characters)
  assert.ok(final.characters >= 30000)
  assert.equal(info.flatMap(c => c.headings).length, final.subsections)
  assert.deepEqual([...new Set(info.flatMap(c => c.ids))], citations)
  assert.deepEqual(entries.filter(e => e.action === 'chapter').map(e => e.ids), info.map(c => c.ids))
  assert.equal(entries.filter(e => e.action === 'review').length, sections.length)
  const people = new Map(snapshot.simulation.turns.map(t => [t.agent_id, t]))
  for (const [i, chapter] of sections.entries()) {
    for (const row of chapter.figure?.rows || []) assert.ok(info[i].numbers.includes(row.ref))
    for (const id of chapter.turn_ids) {
      const voice = people.get(id)
      const labels = reportLabels(voice.citations, citations)
      assert.ok(voice.citations.every(k => info[i].ids.includes(k)))
      assert.match(renderMarkdown(voice.statement, {labels}), /查看报告证据 \d+/)
    }
  }
  for (const { replies: { report: reply } } of snapshot.questions.report) {
    const labels = reportLabels(reply.citations, citations)
    assert.ok(labels.length && labels.every(label => label.startsWith('报告证据 ')))
    const html = renderMarkdown(reply.answer, {labels})
    assert.doesNotMatch(html, /〔证据 /)
    for (const label of labels) assert.ok(html.includes('查看' + label))
  }
})

test('answer links only open chapters with shared sources; export retains chapter and evidence anchors', () => {
  const { report, simulation, evidence, questions } = snapshot
  const { entries, citations, sections } = report.payload
  for (const item of questions.report) {
    const ids = item.replies.report.citations
    const links = relatedChapters(entries, ids)
    assert.ok(links.length && links.length <= 2)
    for (const i of links) {
      const record = entries.find(e => e.action === 'chapter' && e.chapter === i)
      assert.ok(record.ids.some(id => ids.includes(id)))
    }
  }
  const text = reportMarkdown(report, simulation.turns, evidence)
  assert.equal((text.match(/<a id="chapter-/g) || []).length, sections.length)
  assert.equal((text.match(/<a id="source-/g) || []).length, citations.length)
  assert.doesNotMatch(text, /seg_[a-f0-9]+|〔证据 |undefined/)
  for (const [,id] of text.matchAll(/\]\(#([^)]+)\)/g)) assert.ok(text.includes('<a id="' + id + '">'))
  for (const id of citations) assert.ok(text.includes(evidence[id].url))
  assert.throws(() => reportMarkdown(report, simulation.turns, {}), /报道/)
  const table = renderMarkdown('| 项目 | 内容 |\n| --- | --- |\n| 一 | 收入 |')
  assert.match(table, /<td data-column="项目">一<\/td>/)
})
