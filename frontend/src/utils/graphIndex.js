// One index per immutable graph. D3 only receives the selected local neighbourhood.
export function indexGraph(graph) {
  const nodes = new Map()
  const adjacent = new Map()
  const events = new Map()
  const companies = []
  const other = []
  for (const node of graph.nodes) {
    nodes.set(node.uuid, node)
    adjacent.set(node.uuid, [])
    ;(node.labels.includes('企业') ? companies : other).push(node)
  }
  for (const edge of graph.edges) {
    const { source_node_uuid: a, target_node_uuid: b } = edge
    adjacent.get(a)?.push(edge)
    if (a !== b) adjacent.get(b)?.push(edge)
    if (edge.name === '报道来源') {
      for (const id of edge.evidence_ids) events.set(id, a)
    }
  }
  const degree = node => adjacent.get(node.uuid).length
  companies.sort((a, b) => degree(b) - degree(a))
  const rank = id => {
    const node = nodes.get(id)
    if (node?.labels.includes('企业')) return 10000
    if (node?.labels.includes('事件')) return 100 + Math.min(40, degree(node))
    if (node?.labels.includes('资料')) return 20
    return node?.labels.includes('人物') ? 10 : 0
  }
  for (const node of companies) {
    const list = adjacent.get(node.uuid)
    const scores = new Map(list.map(e => [e, rank(neighbour(e, node.uuid))]))
    list.sort((a, b) => scores.get(b) - scores.get(a))
  }
  return { nodes, adjacent, events, companies, ordered: [...companies, ...other] }
}

export function neighbour(edge, id) {
  return edge.source_node_uuid === id ? edge.target_node_uuid : edge.source_node_uuid
}

export function browseGraph(index, roots, maxNodes = 80, maxEdges = 140) {
  const visible = new Set([...roots].filter(id => index.nodes.has(id)).slice(0, maxNodes))
  if (!visible.size) return { nodes: [], edges: [] }
  const chosen = new Set()
  const pairs = new Set()
  function add(edge) {
    if (chosen.size >= maxEdges || chosen.has(edge)) return
    const a = edge.source_node_uuid, b = edge.target_node_uuid
    const pair = a < b ? a + b : b + a
    if (pairs.has(pair) || !index.nodes.has(a) || !index.nodes.has(b)) return
    if (visible.size + Number(!visible.has(a)) + Number(a !== b && !visible.has(b)) > maxNodes) return
    visible.add(a)
    visible.add(b)
    pairs.add(pair)
    chosen.add(edge)
  }
  // Alternate between roots and expand outwards in waves. This retains a mix of
  // companies, events, documents and related people instead of a single giant star.
  const visited = new Set()
  const offsets = new Map()
  let frontier = [...visible]
  while (visible.size < maxNodes && chosen.size < maxEdges && frontier.length) {
    const next = new Set()
    const queues = frontier.map(id => ({ id, edges:index.adjacent.get(id) || [], at:offsets.get(id) || 0 }))
    for (const { id } of queues) visited.add(id)
    for (let pass = 0; pass < 7 && visible.size < maxNodes; pass++) {
      for (const q of queues) {
        while (q.at < q.edges.length) {
          const edge = q.edges[q.at++]
          const target = neighbour(edge, q.id)
          if (visible.has(target)) continue
          add(edge)
          if (visible.has(target)) next.add(target)
          break
        }
        if (visible.size >= maxNodes) break
      }
    }
    for (const q of queues) {
      offsets.set(q.id, q.at)
      if (q.at < q.edges.length) next.add(q.id)
    }
    if (!next.size || [...next].every(id => visited.has(id))) {
      const rest = index.ordered.find(node => !visible.has(node.uuid))
      if (!rest) break
      visible.add(rest.uuid)
      next.clear()
      next.add(rest.uuid)
    }
    frontier = [...next]
  }
  // Keep cross-links between already visible nodes.
  for (const id of visible) {
    if (chosen.size >= maxEdges) break
    for (const edge of index.adjacent.get(id) || []) {
      if (visible.has(neighbour(edge, id))) add(edge)
      if (chosen.size >= maxEdges) break
    }
  }
  return { nodes: [...visible].map(id => index.nodes.get(id)).filter(Boolean), edges: [...chosen] }
}
