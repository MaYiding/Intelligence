import MarkdownIt from 'markdown-it'

const markdown = new MarkdownIt({ html: false, linkify: true, breaks: true })
const renderToken = markdown.renderer.renderToken.bind(markdown.renderer)

const classes = {
  p: 'md-p', h1: 'md-h2', h2: 'md-h3', h3: 'md-h4', h4: 'md-h5',
  ul: 'md-ul', ol: 'md-ol', blockquote: 'md-quote', hr: 'md-hr',
}

for (const type of ['paragraph_open', 'heading_open', 'bullet_list_open', 'ordered_list_open', 'blockquote_open', 'hr']) {
  markdown.renderer.rules[type] = (tokens, index, options) => {
    const token = tokens[index]
    if (classes[token.tag]) token.attrJoin('class', classes[token.tag])
    return renderToken(tokens, index, options)
  }
}
markdown.renderer.rules.list_item_open = (tokens, index, options) => {
  const token = tokens[index]
  token.attrJoin('class', 'md-li')
  return renderToken(tokens, index, options)
}
markdown.renderer.rules.link_open = (tokens, index, options) => {
  tokens[index].attrSet('rel', 'noopener noreferrer')
  tokens[index].attrSet('target', '_blank')
  return renderToken(tokens, index, options)
}
// Generated Markdown cannot load image resources on a reader's behalf.
markdown.renderer.rules.image = (tokens, index) => markdown.utils.escapeHtml(tokens[index].content)
const renderFence = markdown.renderer.rules.fence
markdown.renderer.rules.fence = (tokens, index, options, env, self) =>
  renderFence(tokens, index, options, env, self).replace('<pre>', '<pre class="code-block">')
// Retain the column names for narrow screens where answer rows are
// displayed vertically. Markdown-it escapes all attributes on render.
markdown.core.ruler.after('inline', 'table_column_names', state => {
  let headers = [], column = 0
  const tokens = state.tokens
  for (let i=0; i<tokens.length; i++) {
    const token = tokens[i]
    if (token.type === 'table_open') headers = []
    if (token.type === 'th_open') headers.push(tokens[i+1]?.content || '')
    if (token.type === 'tr_open') column = 0
    if (token.type === 'td_open') {
      const name = headers[column++]
      if (name) token.attrSet('data-column', name)
    }
  }
})
const renderTable = markdown.renderer.rules.table_open || renderToken
markdown.renderer.rules.table_open = (tokens, index, options, env, self) =>
  '<div class="md-table-scroll">' + renderTable(tokens, index, options, env, self)
markdown.renderer.rules.table_close = () => '</table></div>\n'

const renderText = markdown.renderer.rules.text
markdown.renderer.rules.text = (tokens, index, options, env, self) => {
  const text = renderText(tokens, index, options, env, self)
  if (!env.citationCount) return text
  return text.replace(/〔证据 (\d+)〕/g, (label, number) => {
    if (Number(number) < 1 || Number(number) > env.citationCount) return label
    const name = markdown.utils.escapeHtml(env.labels?.[number - 1] || '证据 ' + number)
    return '<button type="button" class="inline-reference" data-citation="' + number +
      '" aria-label="查看' + name + '">' + name + '</button>'
  })
}

export function renderMarkdown(content, { section = false, labels, citationCount = labels?.length || 0 } = {}) {
  if (typeof content !== 'string') return ''
  const input = section ? content.replace(/^## [^\n]+\n+/, '') : content
  return markdown.render(input, { citationCount, labels })
}
