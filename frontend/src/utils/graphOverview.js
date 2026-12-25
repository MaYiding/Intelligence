import { packSiblings, pointer, quadtree, randomLcg, select, shuffler, zoom, zoomIdentity } from 'd3'

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

// Reserve room for the scope and legend. Only spread coordinates: a circle
// must stay a circle when switching between portrait, split and wide layouts.
export function overviewFrame(width, height) {
  const header = height > 300 ? 22 : 6
  const footer = height > 350 && width > 600 ? 53 : 13
  const innerWidth = Math.max(1, width - 22)
  const innerHeight = Math.max(1, height - header - footer)
  const aspect = Math.max(.62, Math.min(1.55, Math.round(innerWidth / innerHeight * 20) / 20))
  return { innerWidth, innerHeight, header, aspect, footer }
}

// Multi-source breadth-first assignment keeps every node in one neighbourhood.
// The overview uses only stored edges. No pairwise forces on tens of thousands of nodes.
export function overviewLayout(graph, colors, frame) {
  const aspect = frame?.aspect || 1
  const points = graph.nodes.map((node, i) => {
    const type = node.labels.find(t => t !== 'Entity') || '实体'
    return { node, i, type, color: colors[type] || '#8491a5', adjacent: [], group: -1, level: 0 }
  })
  const byId = new Map(points.map(p => [p.node.uuid, p]))
  const links = []
  for (const edge of graph.edges) {
    const a = byId.get(edge.source_node_uuid), b = byId.get(edge.target_node_uuid)
    if (!a || !b) continue
    const link = { a, b, edge }
    a.adjacent.push(link)
    if (a !== b) b.adjacent.push(link)
    links.push(link)
  }
  const ordered = [...points].sort((a, b) => b.adjacent.length - a.adjacent.length)
  const hubs = ordered.filter(p => p.type === '企业')
  const minGroups = Math.min(12, Math.ceil(points.length / 38))
  for (const p of ordered) {
    if (hubs.length >= minGroups) break
    if (!hubs.includes(p)) hubs.push(p)
  }
  const clusters = hubs.map((p, i) => {
    p.group = i
    return { center:p, members:[p] }
  })
  const queue = [...hubs]
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i]
    for (const link of p.adjacent) {
      const next = link.a === p ? link.b : link.a
      if (next.group >= 0) continue
      next.group = p.group
      next.level = p.level + 1
      clusters[p.group].members.push(next)
      queue.push(next)
    }
  }
  const disconnected = points.filter(p => p.group < 0)
  if (disconnected.length) {
    for (const p of disconnected) p.group = clusters.length
    clusters.push({ members:disconnected, center:null })
  }
  const dense = points.length > 2500
  for (const cluster of clusters) cluster.r = Math.hypot(Math.sqrt(cluster.members.length) * 9, dense ? 48 : 0) + 13
  clusters.sort((a, b) => b.r - a.r)
  packSiblings(clusters)
  const random = randomLcg(.4086)
  const sx = Math.max(1, aspect), sy = Math.max(1, 1 / aspect)
  for (const c of clusters) {
    c.members.forEach((p, i) => {
      const theta = i * GOLDEN_ANGLE + p.group * .72
      const distance = i === 0 ? 0 : Math.sqrt(i + (dense ? 1 : 3)) * 8.6
      const jitter = dense ? 7 : 2.25
      p.x = (c.x + Math.cos(theta) * distance + (random() - .5) * jitter) * sx
      p.y = (c.y + Math.sin(theta) * distance + (random() - .5) * jitter) * sy
      p.hub = p === c.center
      p.size = p.hub ? (dense ? 9 : 7) : p.type === '事件' ? 3.1 : p.type === '资料' ? 2.5 : 2.15
    })
  }
  const bounds = {
    left: Math.min(...clusters.map(c => c.x - c.r)) * sx, right: Math.max(...clusters.map(c => c.x + c.r)) * sx,
    top: Math.min(...clusters.map(c => c.y - c.r)) * sy, bottom: Math.max(...clusters.map(c => c.y + c.r)) * sy
  }
  const spacing = 8.1 * Math.sqrt(sx * sy)
  if (dense) {
    // Keep shared events between their neighbours and gather leaf entities around
    // the event they actually describe. A seeded layout stays stable on redraw.
    for (const p of points) {
      if (p.hub) continue
      const neighbours = p.adjacent.map(link => link.a === p ? link.b : link.a)
      const companies = neighbours.filter(q => q.type === '企业')
      if (companies.length > 1) {
        const mx = companies.reduce((sum, q) => sum + q.x, 0) / companies.length
        const my = companies.reduce((sum, q) => sum + q.y, 0) / companies.length
        const weight = .12 + random() * .43
        p.x += weight * (mx - p.x)
        p.y += weight * (my - p.y)
      }
    }
    for (const p of points) {
      if (p.hub || p.type === '事件' || p.adjacent.length > 5) continue
      const event = p.adjacent.map(link => link.a === p ? link.b : link.a).find(q => q.type === '事件')
      if (!event) continue
      const weight = .03 + random() * .41
      p.x += weight * (event.x - p.x)
      p.y += weight * (event.y - p.y)
    }
    const fitScale = frame ? fitToBounds(frame, bounds) : 1
    const hubGap = Math.min(100, Math.max(53, 7 / fitScale))
    separatePoints(points, bounds, spacing, hubGap, random)
  }
  const tree = quadtree(points, p => p.x, p => p.y)
  return { points, links, byId, hubs, tree, dense, frame, spacing, ...bounds }
}

function fitToBounds({ innerWidth, innerHeight }, { left, right, top, bottom }) {
  return Math.min(innerWidth / (right - left), innerHeight / (bottom - top))
}

// Dense event neighbourhoods collapse onto the same pixels. Assign each record
// its nearest unoccupied position on a sunflower spiral before building paths
// and the hit index. A seeded shuffle avoids giving the first entity type all
// the central positions and keeps the layout stable across reloads.
function separatePoints(points, { left, right, top, bottom }, spacing, hubGap, random) {
  const slots = []
  const cx = (left + right) / 2, cy = (top + bottom) / 2
  const max = Math.hypot(right - cx, bottom - cy)
  for (let i = 0; i < (max / spacing)**2; i++) {
    const radius = Math.sqrt(i + .5) * spacing
    const theta = i * GOLDEN_ANGLE
    const x = cx + Math.cos(theta) * radius + (random() - .5) * 1.9
    const y = cy + Math.sin(theta) * radius + (random() - .5) * 1.9
    if (x > left + 7 && x < right - 7 && y > top + 7 && y < bottom - 7) slots.push([x,y])
  }
  const free = quadtree(slots)
  for (const p of points) {
    if (!p.hub) continue
    let spot
    while ((spot = free.find(p.x, p.y, hubGap))) free.remove(spot)
  }
  for (const p of shuffler(random)([...points])) {
    if (p.hub) continue
    const spot = free.find(p.x, p.y)
    if (!spot) break
    free.remove(spot)
    p.x = spot[0]
    p.y = spot[1]
  }
}

// Resolve an individual record even when many relations share one SVG path.
export function nearestLink(links, x, y, tolerance) {
  let closest, best = tolerance * tolerance
  for (const link of links) {
    const { a, b } = link
    if (x < Math.min(a.x,b.x) - tolerance || x > Math.max(a.x,b.x) + tolerance ||
        y < Math.min(a.y,b.y) - tolerance || y > Math.max(a.y,b.y) + tolerance) continue
    const dx = b.x - a.x, dy = b.y - a.y
    const t = ((x-a.x)*dx + (y-a.y)*dy) / (dx*dx + dy*dy)
    if (!(t > 0 && t < 1)) continue
    const d2 = (x-a.x-dx*t)**2 + (y-a.y-dy*t)**2
    if (d2 <= best) { best = d2; closest = link }
  }
  return closest
}

const coordinate = n => Math.round(n * 100) / 100
const location = p => coordinate(p.x) + ',' + coordinate(p.y)
const segment = ({ a, b }) => 'M' + location(a) + 'L' + location(b)

// The initial radius respects the space available on a small screen. In graph
// units it stays constant through the main zoom range, so native SVG magnifies
// the markers without rewriting tens of thousands of attributes while panning.
export function markerRadius(size, { dense, spacing }, fitScale, zoomScale) {
  const radius = dense
    ? Math.max(.48, Math.min(size >= 3 ? .83 : .74, spacing * .69 * fitScale))
    : Math.max(1.55, (1.25 + size * .45) * Math.min(1, fitScale / .53))
  const world = Math.max(size, radius / fitScale * (dense ? .75 : 1))
  return Math.min(7 / zoomScale, Math.max(radius / zoomScale, world))
}

// Batch geometry, never data. Dense views retain one vector subpath per record.
export function vectorGeometry(layout) {
  const { links, points } = layout
  const edges = [[], []]
  for (const link of links) edges[Number(link.a.group === link.b.group)].push(segment(link))
  const groups = new Map()
  for (const p of points) {
    if (p.hub) continue
    const key = p.type + '|' + p.size
    if (!groups.has(key)) groups.set(key, { color:p.color, size:p.size, items:[] })
    groups.get(key).items.push(p)
  }
  return { edges, nodes:[...groups.values()] }
}

export function attachOverview(svg, layout, { open, openRelation, dismiss, edgeLabels, labelLayer, onZoom }) {
  const { points, links, dense, tree, hubs, byId } = layout
  const el = select(svg)
  const labelElements = []
  let activeLink
  const scene = el.append('g').attr('class', 'network').attr('pointer-events','none')
    .attr('shape-rendering','geometricPrecision')
  const geometry = vectorGeometry(layout)
  const strokes = []
  for (const [local, commands] of geometry.edges.entries()) {
    const color = local ? '#607f9c' : '#7790aa'
    const group = scene.append('g').attr('class',local ? 'local-links' : 'shared-links')
      .attr('stroke',color).attr('opacity',local ? (dense ? .22 : .48) : (dense ? .075 : .18)).attr('fill','none')
    for (let offset=0; offset<commands.length; offset+=4000) {
      const batch = commands.slice(offset,offset+4000)
      group.append('path').attr('d',batch.join('')).attr('data-relations',batch.length)
    }
    strokes.push(group)
  }
  const chosen = scene.append('path').attr('fill','none').attr('class','linked')
  const symbols = []
  for (const { color, size, items } of geometry.nodes) {
    const group = scene.append('g').attr('class','nodes').attr('fill',color)
    if (!dense) group.attr('stroke','#fff').attr('paint-order','stroke fill')
    const circles = group
      .selectAll('circle').data(items).join('circle')
      .attr('cx',p=>p.x).attr('cy',p=>p.y)
    symbols.push({ group, circles, size })
  }
  const companies = scene.append('g').attr('class','hubs').attr('stroke','#fff')
  companies.selectAll('circle').data(hubs).join('circle').attr('cx',p=>p.x).attr('cy',p=>p.y)
    .attr('fill',p=>p.color)
  const selections = scene.append('g').attr('class','selected')
  let previousScale, previousFocus, previousLink
  function measure() {
    const rect = svg.getBoundingClientRect()
    w = rect.width
    h = rect.height
    return w > 0 && h > 0
  }
  let w, h, view, hover, active, highlighted = new Set(), frame, fitScale
  const behavior = zoom().extent(() => [[0,0],[w,h]]).clickDistance(4).on('zoom', event => {
    view = event.transform
    onZoom?.(view.k / fitScale)
    hover = null
    render()
  })
  function fit() {
    if (!measure()) return
    const { left, right, top, bottom } = layout
    const viewport = overviewFrame(w,h)
    fitScale = fitToBounds(viewport, layout)
    const v = zoomIdentity.translate(w / 2, viewport.header + viewport.innerHeight / 2)
      .scale(fitScale).translate(-(left + right) / 2, -(top + bottom) / 2)
    behavior.scaleExtent([fitScale * .45, Math.max(7, fitScale * 12)])
    el.call(behavior.transform, v)
  }

  function render() {
    if (!frame) frame = requestAnimationFrame(paint)
  }
  function paint() {
    frame = null
    if (!view || !svg.isConnected || !w || !h) return
    const { k, x, y } = view
    const focus = hover || active
    const minX = -x / k - 10, maxX = (w - x) / k + 10
    const minY = -y / k - 10, maxY = (h - y) / k + 10
    const visible = p => p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY
    scene.attr('transform', view.toString())
    if (previousScale !== k) {
      previousScale = k
      for (const group of strokes) group.attr('stroke-width', (dense ? .48 : .92) / k)
      for (const layer of symbols) {
        // Let the SVG transform enlarge the actual circles, including small
        // nodes in the full graph. Only rewrite geometry at the size limits.
        const r = markerRadius(layer.size, layout, fitScale, k)
        if (layer.radius !== r) {
          layer.circles.attr('r', r)
          layer.radius = r
        }
        if (!dense) layer.group.attr('stroke-width', 1.25/k)
      }
      companies.attr('stroke-width',1.5/k).selectAll('circle')
        .attr('r',p => Math.min(12, Math.max(5.4,p.size*k))/k)
    }
    if (focus !== previousFocus || activeLink !== previousLink) {
      chosen.attr('d',activeLink ? segment(activeLink) : focus ? focus.adjacent.map(segment).join('') : null)
        .attr('stroke',activeLink ? '#176fa4' : '#344861').attr('opacity',activeLink ? 1 : .62)
      previousFocus = focus
      previousLink = activeLink
    }
    chosen.attr('stroke-width',(activeLink ? 2.5 : 1.25)/k)
    const markedNodes = new Set([...highlighted].map(id => byId.get(id)).filter(Boolean))
    if (focus) markedNodes.add(focus)
    if (activeLink) { markedNodes.add(activeLink.a); markedNodes.add(activeLink.b) }
    selections.selectAll('circle').data([...markedNodes],p=>p.node.uuid).join('circle')
      .attr('cx',p=>p.x).attr('cy',p=>p.y).attr('fill',p=>p.color)
      .attr('stroke','#182c41').attr('stroke-width',1.7/k)
      .attr('r',p => Math.min(p.hub ? 12 : 8, Math.max(p.hub ? 5.4 : 4,p.size*k))/k)
    const labels = []
    const localZoom = k / fitScale
    const pool = localZoom < 1.45 ? new Set([...hubs,...markedNodes]) : points
    for (const p of pool) {
      if (!visible(p)) continue
      if (p.hub || markedNodes.has(p) || k > 1.85 ||
          (dense ? p.adjacent.length >= (localZoom < 2.7 ? 18 : 9) : p.adjacent.length > 5)) labels.push(p)
    }
    // Native HTML labels stay at a readable size regardless of the SVG zoom.
    const dpi = window.devicePixelRatio || 1
    const boxes = []
    // Keep text off the scope readout, the legend and the relationship switch.
    const reserved = [[0, 0, Math.min(w, dense ? 323 : 255), w < 430 ? 32 : 40]]
    if (w > 600 && h > 350) reserved.push([0, h - 55, 306, h])
    reserved.push([w - 165, h - (w > 600 ? 55 : 38), w, h])
    const compact = w < 480 || h < 320
    // In a single company neighbourhood, keep enough space between the
    // longer article labels to read them without hiding adjacent points.
    const detail = dense && localZoom >= 2.5
    const minLabels = compact ? (h < 245 ? 4 : 8) : Math.min(hubs.length, detail ? 12 : 30)
    const labelArea = detail ? 17500 : dense ? 13400 : 9000
    const budget = Math.min(94, Math.max(minLabels, Math.floor(w * h / labelArea)))
    function label(text, cx, cy, strong, subject, relation = false) {
      if (!text || boxes.length >= budget || cx < 0 || cx > w) return
      const size = strong ? (compact ? 12 : 13) : (compact ? 11 : 12)
      const max = strong ? 17 : k > 1.8 ? 18 : 10
      const title = text.length > max ? text.slice(0, max) + '…' : text
      const units = Array.from(title).reduce((n,c) => n + (/^[\x20-\x7e]$/.test(c) ? .71 : 1), 0)
      const width = Math.ceil(units * size) + 10, height = size + 6
      const left = Math.round(Math.min(w - width - 2, Math.max(2, cx - width / 2)) * dpi) / dpi
      const offsets = relation ? [0] : strong ? [17,-17] : [12]
      const top = offsets.map(offset => Math.round((cy + offset - height / 2) * dpi) / dpi)
        .find(y => y >= 0 && y <= h - height &&
          !reserved.some(b => left < b[2] && left+width > b[0] && y < b[3] && y+height > b[1]) &&
          !boxes.some(b => left < b[2] && left+width > b[0] && y < b[3] && y+height > b[1]))
      if (top === undefined) return
      let el = labelElements[boxes.length]
      if (!el) {
        el = document.createElement('button')
        el.type = 'button'
        el.onpointerdown = event => event.stopPropagation()
        el.onclick = () => el.link ? showRelation(el.link) : open(el.point.node)
        labelElements.push(el)
        labelLayer.appendChild(el)
      }
      el.hidden = false
      el.point = relation ? null : subject
      el.link = relation ? subject : null
      el.className = relation ? 'relation-tag' : strong ? 'company-tag' : 'node-tag'
      el.title = text
      if (el.textContent !== title) el.textContent = title
      el.style.cssText = 'left:' + left + 'px;top:' + top + 'px;width:' + width +
        'px;height:' + height + 'px;font-size:' + size + 'px'
      boxes.push(detail ? [left-10, top-7, left+width+10, top+height+7]
        : [left-2, top-1, left+width+2, top+height+1])
    }
    const priority = p => p === focus ? 5 : p.hub && compact && localZoom < 1.5 ? 4.5 : highlighted.has(p.node.uuid) ? 4 : p.hub ? 3 : 1
    labels.sort((a, b) => priority(b) - priority(a) || b.adjacent.length - a.adjacent.length)
    const labelLimit = Math.floor(budget * (edgeLabels() ? .65 : 1))
    for (const p of labels) {
      const strong = priority(p) > 1
      if (!strong && k <= 1.85 && (p.adjacent.length < 8 ||
          /^.{1}$|^\d+年?$|^(公司|企业|日前|收入|销量|我国|今年|去年|上期末|集团|市场|行业|业绩|中国|营业收入)$/.test(p.node.name))) continue
      label(p.node.name, x + p.x*k, y + p.y*k, strong, p)
      if (boxes.length >= labelLimit) break
    }
    if (edgeLabels()) {
      let tested = 0
      for (const link of (focus ? focus.adjacent : links)) {
        const { a, b, edge } = link
        if (!visible(a) || !visible(b)) continue
        if (++tested > 800) break
        label(edge.name, x+(a.x+b.x)*k/2, y+(a.y+b.y)*k/2, false, link, true)
        if (boxes.length >= budget) break
      }
    }
    for (let i = boxes.length; i < labelElements.length; i++) labelElements[i].hidden = true
  }
  function showRelation(link) {
    active = hover = null
    activeLink = link
    openRelation({ ...link.edge, source_name:link.a.node.name, target_name:link.b.node.name })
    render()
  }
  function pick(event) {
    if (!view) return null
    const [x, y] = view.invert(pointer(event, svg))
    const point = tree.find(x, y, 12 / view.k)
    if (!point) return
    const radius = point.hub ? Math.min(12, Math.max(5.4, point.size * view.k))
      : markerRadius(point.size, layout, fitScale, view.k) * view.k
    if (Math.hypot(x - point.x, y - point.y) * view.k <= Math.max(dense ? 5 : 7, radius)) return point
  }
  // Labels sit above the drawing. Zoom around the cursor even when it is
  // directly over a company name, with the same wheel scale as the SVG.
  function zoomLabel(event) {
    if (!view || !behavior.filter().call(svg, event)) return
    event.preventDefault()
    const factor = 2 ** behavior.wheelDelta().call(svg, event)
    el.call(behavior.scaleBy, factor, pointer(event, svg))
  }
  labelLayer.addEventListener('wheel', zoomLabel, { passive:false })
  el.call(behavior).on('mousemove.pick', event => {
    if (event.buttons) return
    const point = pick(event)
    if (hover === point) return
    hover = point
    svg.style.cursor = point ? 'pointer' : 'grab'
    render()
  }).on('mouseleave.pick', event => {
    if (labelLayer.contains(event.relatedTarget)) return
    hover = null
    render()
  })
    .on('click.pick', event => {
      if (event.defaultPrevented) return
      const p = pick(event)
      if (p) { open(p.node); return }
      const [x,y] = view.invert(pointer(event, svg))
      const link = nearestLink(links,x,y,(dense ? 2 : 3.5) / view.k)
      if (link) showRelation(link)
      else dismiss()
    })
  fit()
  return {
    fit, render, viewport: layout.frame,
    zoomBy(scale) { el.call(behavior.scaleBy, scale) },
    zoomToDetails() {
      // Centre on the nearest company in the current view, even after panning.
      const [x,y] = view.invert([w/2,h/2])
      const distance = p => (p.x - x) ** 2 + (p.y - y) ** 2
      const target = hubs.reduce((near,p) => !near || distance(p) < distance(near) ? p : near, null)
      // Use a relative zoom. A fixed world scale under a small viewport
      // can leave only the space reserved for the central hub in view.
      const scale = Math.min(behavior.scaleExtent()[1], fitScale * 6)
      el.call(behavior.transform, zoomIdentity.translate(w/2,h/2).scale(scale).translate(-(target?.x ?? x),-(target?.y ?? y)))
    },
    highlight(ids) { highlighted = new Set(ids); render() },
    select(id, move = false) {
      activeLink = null
      active = byId.get(id)
      if (move && active) {
        const k = Math.max(view.k, Math.min(3.5, fitScale * 6))
        el.call(behavior.transform, zoomIdentity.translate(w * .34, h / 2).scale(k).translate(-active.x, -active.y))
      }
      render()
    },
    destroy() {
      labelLayer.removeEventListener('wheel', zoomLabel)
      scene.remove()
      cancelAnimationFrame(frame)
      el.on('.zoom', null).on('.pick', null)
      labelLayer.replaceChildren()
    },
  }
}
