/**
 * 真实模拟运行数据 - 来自生产环境 sim_3600015d7ca4
 * 包含 732 个动作 (276 twitter + 456 reddit)，40 轮已完成
 */

import statusJson from './simulation-status.json'
import detailJson from './simulation-detail.json'

export const realRunStatus = statusJson.data
export const realRunStatusDetail = detailJson.data

export const realSimulationHistory = [
  {
    "simulation_id": "sim_3600015d7ca4",
    "project_id": "proj_f95898d38529",
    "project_name": null,
    "simulation_requirement": "如果武汉大学发布了对肖某某处分的撤销公告，大众舆情走向会怎么样",
    "status": "completed",
    "entities_count": 90,
    "profiles_count": 90,
    "entity_types": [
      "University",
      "MediaOutlet",
      "Person",
      "Alumni",
      "Organization",
      "Professor",
      "GovernmentAgency",
      "Student"
    ],
    "created_at": "2026-02-11T06:54:14.963672",
    "updated_at": "2026-02-11T09:19:38.159251",
    "total_rounds": 40,
    "current_round": 40,
    "report_id": "report_3ba957447046",
    "version": "v1.0.2",
    "files": [
      {
        "filename": "武汉大学品牌声誉深度分析报告.pdf"
      }
    ]
  }
]
