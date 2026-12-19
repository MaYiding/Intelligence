/**
 * 运行时生成的 Mock 响应
 * 这些数据在前端运行时动态生成
 */

import { mockAgentProfilesResponse } from './agent-profiles-real'
import { realSimulationConfig, realConfigSummary } from './simulation-config-real'

// ============ 模拟配置 ============
export function getMockSimulationResponse() {
  return {
    code: 0,
    msg: null,
    data: {
      simulation_id: 'sim_3b1c86fb56b0',
      project_id: 'proj_f95898d38529',
      graph_id: 'mirofish_64d5d5b9c6f94ec8',
      status: 'completed',
      entities_count: 55,
      profiles_count: 55,
      entity_types: [
        'University',
        'MediaOutlet',
        'Person',
        'Alumni',
        'Organization',
        'Professor',
        'GovernmentAgency',
        'Student'
      ],
      config_generated: true,
      error: null
    }
  }
}

// ============ Profiles 响应 ============
export function getMockProfilesResponse() {
  // 使用真实的 Agent 人设数据
  return {
    code: 0,
    msg: null,
    data: {
      ...mockAgentProfilesResponse.data,
      total: mockAgentProfilesResponse.data.count,
      expected_total: mockAgentProfilesResponse.data.count,
      platform: 'reddit'
    }
  }
}

// ============ 配置响应 ============
export function getMockConfigResponse() {
  return {
    code: 0,
    msg: null,
    data: {
      simulation_id: 'sim_3b1c86fb56b0',
      file_exists: true,
      file_modified_at: '2026-02-09T08:00:12.043233',
      is_generating: false,
      generation_stage: null,
      config_generated: true,
      config: realSimulationConfig,
      summary: realConfigSummary
    }
  }
}

// ============ 帖子响应 ============
export function getMockPostsResponse() {
  const posts = Array.from({ length: 20 }, (_, i) => ({
    post_id: `post_${i + 1}`,
    platform: i % 2 === 0 ? 'reddit' : 'twitter',
    author_id: `agent_${(i % 55) + 1}`,
    content: `Mock post content ${i + 1}. This is a sample post from the simulation demonstrating public opinion generation about Wuhan University.`,
    timestamp: new Date(Date.now() - (20 - i) * 60000).toISOString(),
    likes: Math.floor(Math.random() * 1000),
    comments: Math.floor(Math.random() * 500),
    reposts: Math.floor(Math.random() * 200)
  }))

  return {
    code: 0,
    msg: null,
    data: {
      posts,
      total: 200,
      platform: 'reddit'
    }
  }
}

// ============ 时间线响应 ============
export function getMockTimelineResponse() {
  const rounds = Array.from({ length: 10 }, (_, i) => ({
    round: i + 1,
    posts_count: 20 + (i * 2),
    interactions_count: 50 + (i * 5),
    started_at: new Date(Date.now() - (10 - i) * 5 * 60000).toISOString(),
    completed_at: new Date(Date.now() - (10 - i) * 5 * 60000 + 4 * 60000).toISOString()
  }))

  return {
    code: 0,
    msg: null,
    data: {
      rounds,
      total_rounds: 10
    }
  }
}

// ============ 历史响应 ============
export function getMockHistoryResponse() {
  const simulations = Array.from({ length: 5 }, (_, i) => ({
    simulation_id: `sim_history_${i + 1}`,
    project_id: 'proj_f95898d38529',
    name: `Simulation ${i + 1}`,
    status: i === 0 ? 'running' : 'completed',
    entities_count: 55,
    profiles_count: 55,
    rounds_completed: i === 0 ? 5 : 10,
    total_rounds: 10,
    created_at: new Date(Date.now() - i * 86400000).toISOString(),
    updated_at: new Date(Date.now() - i * 86400000 + 3600000).toISOString()
  }))

  return {
    code: 0,
    msg: null,
    data: {
      simulations,
      total: 5
    }
  }
}

// ============ Agent 统计 ============
export function getMockAgentStatsResponse() {
  const agents = Array.from({ length: 55 }, (_, i) => ({
    agent_id: `agent_${i + 1}`,
    name: `Agent ${i + 1}`,
    posts_count: Math.floor(Math.random() * 50) + 10,
    interactions_count: Math.floor(Math.random() * 200) + 50,
    sentiment_avg: (Math.random() * 2 - 1).toFixed(2),
    influence_score: (Math.random() * 100).toFixed(1)
  }))

  return {
    code: 0,
    msg: null,
    data: {
      agents,
      total: 55
    }
  }
}

// ============ 动作响应 ============
export function getMockActionsResponse() {
  const actions = Array.from({ length: 100 }, (_, i) => ({
    action_id: `action_${i + 1}`,
    agent_id: `agent_${(i % 55) + 1}`,
    action_type: ['post', 'comment', 'repost', 'like'][i % 4],
    timestamp: new Date(Date.now() - (100 - i) * 60000).toISOString(),
    platform: i % 2 === 0 ? 'reddit' : 'twitter',
    target_post_id: i > 10 ? `post_${(i % 20) + 1}` : null,
    description: `Action: ${['post', 'comment', 'repost', 'like'][i % 4]} by agent ${(i % 55) + 1}`
  }))

  return {
    code: 0,
    msg: null,
    data: {
      actions,
      total: 200
    }
  }
}

// ============ 报告响应 ============
export function getMockReportResponse() {
  return {
    code: 0,
    msg: null,
    data: {
      report_id: 'rpt_demo_001',
      simulation_id: 'sim_3b1c86fb56b0',
      project_id: 'proj_f95898d38529',
      title: 'Wuhan University Brand Reputation Analysis Report',
      description: 'Comprehensive analysis of public opinion dynamics across social media platforms.',
      created_at: new Date().toISOString(),
      status: 'completed',
      sections: [
        {
          title: 'Executive Summary',
          content: 'This report provides a detailed analysis of the simulated public opinion landscape around Wuhan University.'
        },
        {
          title: 'Key Findings',
          content: 'The simulation demonstrated various sentiment trends and influence patterns among different stakeholder groups.'
        },
        {
          title: 'Agent Analysis',
          content: 'Individual agents exhibited diverse behaviors and influence levels throughout the simulation.'
        },
        {
          title: 'Sentiment Trends',
          content: 'Overall sentiment showed positive trajectory with occasional negative spikes correlated with specific events.'
        }
      ],
      metrics: {
        total_posts: 200,
        total_interactions: 500,
        average_sentiment: 0.62,
        top_agents: 5,
        platforms_analyzed: 2
      }
    }
  }
}
