// Spread both channels across each round while retaining their internal order.
export function interleaveRounds(actions) {
  const rounds = new Map()
  for (const action of actions) {
    const round = Number(action.round_num ?? action.round ?? 0)
    if (!rounds.has(round)) rounds.set(round, [[], []])
    rounds.get(round)[action.platform === 'twitter' ? 0 : 1].push(action)
  }

  const result = []
  for (const round of [...rounds.keys()].sort((a, b) => a - b)) {
    const [plaza, community] = rounds.get(round)
    let left = 0
    let right = 0
    while (left < plaza.length || right < community.length) {
      if (left < plaza.length && (right === community.length ||
          (left + 0.5) / plaza.length <= (right + 0.5) / community.length)) {
        result.push(plaza[left++])
      } else {
        result.push(community[right++])
      }
    }
  }
  return result
}

// Introduce a real article immediately before the first person to discuss it.
// A pair of similarly timed turns can introduce its two sources together.
export function discussionFeed(turns, publications) {
  const result = []
  const seen = new Set()
  const posts = new Map(publications.map(post => [post.evidence_id, post]))
  for (let i = 0; i < turns.length; i += 2) {
    const pair = turns.slice(i, i + 2)
    for (const turn of pair) {
      for (const key of turn.citations || []) {
        const post = posts.get(key)
        if (!post) continue
        const identity = post.url || post.title || key
        if (seen.has(identity)) continue
        seen.add(identity)
        result.push({
          ...post, id: 'source-' + key, action_type: 'SOURCE_ARTICLE',
          agent_id: post.publisher_id, agent_name: post.source, citations: [key],
          platform: post.platform || turn.platform, round: turn.round, quote: post.content,
          simulated_time: turn.simulated_time,
        })
      }
    }
    result.push(...pair)
  }
  return result
}
