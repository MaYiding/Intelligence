// Compile the offline edition from the same records the reader displays.
// Keep local anchors and excerpts so the file is useful without the app.
const escapeText = value => String(value ?? '').replace(/[\\*_[\]<>#|]/g, '\\$&')
const number = n => String(n).padStart(2, '0')
const reference = n => '[证据 ' + n + '](#source-' + n + ')'
const anchor = id => '<a id="' + id + '"></a>'

export function reportMarkdown(report, turns, evidence) {
  const { title, summary, highlights, sections } = report.outline
  const { citations } = report.payload
  const positions = new Map(citations.map((id, i) => [id, i + 1]))
  const people = new Map(turns.map(t => [t.agent_id, t]))
  const cited = (text, ids = citations) => text.replace(/〔证据 (\d+)〕/g, (_, n) => {
    const position = positions.get(ids[Number(n) - 1])
    if (!position) throw new Error('未找到对应的报告引文')
    return reference(position)
  })
  const parts = ['# ' + title, summary]
  if (highlights?.length) {
    parts.push(highlights.map(m =>
      '- **' + m.label + '　' + m.value + '**　' + m.caption + '　' + reference(m.ref)
    ).join('\n'))
  }
  parts.push(anchor('contents'), '## 目录',
    sections.map((s,i) => (i+1) + '. [' + s.title + '](#chapter-' + (i+1) + ')').join('\n'),
    '[原文与出处](#sources) · ' + citations.length + ' 条摘录')
  sections.forEach((s, i) => {
    parts.push(anchor('chapter-' + (i+1)), '## ' + number(i+1) + '　' + s.title)
    if (s.takeaway) parts.push('**' + s.takeaway + '**')
    if (s.figure) {
      const { title, unit, rows, note } = s.figure
      parts.push('**' + title + '**　' + unit, [
        '| 项目 | 数值 | 出处 |', '| --- | ---: | --- |',
        ...rows.map(r => '| ' + r.name + ' | ' + r.display + ' | ' + reference(r.ref) + ' |'),
      ].join('\n'), note)
    }
    parts.push(cited(s.content))
    if (s.turn_ids?.length) {
      parts.push('### 回看模拟发言')
      for (const id of s.turn_ids) {
        const t = people.get(id)
        if (!t) throw new Error('未找到对应的模拟发言')
        const platform = t.platform === 'twitter' ? '资讯广场' : '话题社区'
        parts.push('**' + t.agent_name + ' · ' + t.profession + '**　' + platform + ' · 第 ' + t.round + ' 轮',
          cited(t.statement, t.citations))
      }
    }
    parts.push('[返回目录](#contents)')
  })
  parts.push(anchor('sources'), '## 原文与出处',
    '以下为本次研究采用的报道片段。报告中的角色发言来自模拟讨论，供对照不同观点。')
  citations.forEach((id, i) => {
    const source = evidence[id]
    if (!source?.quote || !source.title) throw new Error('未找到对应的报道')
    const url = /^https?:\/\/[^\s<>]+$/i.test(source.url) ? '　[原始报道](<' + source.url + '>)' : ''
    parts.push(anchor('source-' + (i+1)), '### 证据 ' + (i+1) + ' · ' + escapeText(source.title),
      [escapeText(source.source), source.published_at?.slice(0,10)].filter(Boolean).join('　') + url,
      escapeText(source.quote).replace(/\r?\n/g, '  \n'))
  })
  return parts.join('\n\n') + '\n'
}
