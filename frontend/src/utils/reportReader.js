import { renderMarkdown } from './markdown.js'

const citation = /〔证据 (\d+)〕/g

// Count original prose only. Tables, headings, quoted passages, citation buttons,
// and duplicated paragraphs must not inflate the length of the report.
export function bodyLength(sections) {
  const seen = new Set()
  let total = 0
  for (const { content = '' } of sections) {
    for (const line of content.split('\n')) {
      if (/^\s*[#|>]/.test(line)) continue
      const prose = line.replace(citation, '').replace(/[^\p{Script=Han}]/gu, '')
      if (!prose || seen.has(prose)) continue
      seen.add(prose)
      total += Array.from(prose).length
    }
  }
  return total
}

// Statements and chat replies number their sources locally. Use the same
// report-wide label everywhere, while keeping the original source IDs for lookup.
export function reportLabels(ids, citations = [], other = '补充原文') {
  let extra = 0
  return (ids || []).map(id => {
    const index = citations.indexOf(id)
    return index < 0 ? other + ' ' + (++extra) : '报告证据 ' + (index + 1)
  })
}

// Offer direct links only to chapters that use the answer's exact sources.
export function relatedChapters(entries, ids) {
  if (!ids?.length) return []
  const sources = new Set(ids)
  return (entries || []).filter(e => e.action === 'chapter')
    .map(e => ({ index:e.chapter, matches:e.ids?.filter(id => sources.has(id)).length || 0 }))
    .filter(e => e.matches)
    .sort((a,b) => b.matches - a.matches)
    .slice(0,2).map(e => e.index)
}

export function chapterInfo(section, citations, available = true) {
  const content = section.content || ''
  const numbers = [...new Set(Array.from(content.matchAll(citation), m => Number(m[1])))]
  const headings = Array.from(content.matchAll(/^###\s+(.+)$/gm), m => m[1].trim())
  return {
    numbers, headings,
    labels: numbers.map(n => '证据 ' + n),
    ids: numbers.map(n => citations[n - 1]),
    html: available ? renderMarkdown(content, { section: true, citationCount: citations.length }) : '',
  }
}
