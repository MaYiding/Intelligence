/**
 * 演示数据 —— 来自 MiroFish 真实后端的项目、模拟列表与图谱响应（2026-02 采集）。
 * 只保留控制台用到的三个导出；原文件里的登录令牌与账号信息没有带入。
 */

export const mockGraphProjectResponse = {
  "success": true,
  "data": {
    "project_id": "proj_f95898d38529",
    "name": "Unnamed Project",
    "status": "graph_completed",
    "created_at": "2026-02-09T07:43:40.432928",
    "updated_at": "2026-02-09T07:54:31.156525",
    "files": [
      {
        "filename": "武汉大学品牌声誉深度分析报告.pdf",
        "size": 2893754
      }
    ],
    "total_text_length": 20862,
    "ontology": {
      "entity_types": [
        {
          "name": "University",
          "description": "A higher education institution that offers undergraduate and postgraduate degrees.",
          "attributes": [
            {
              "name": "full_name",
              "type": "text",
              "description": "The full name of the university."
            },
            {
              "name": "location",
              "type": "text",
              "description": "The geographical location of the university."
            },
            {
              "name": "ranking",
              "type": "text",
              "description": "The academic ranking of the university."
            }
          ],
          "examples": [
            "Wuhan University",
            "Tsinghua University"
          ]
        },
        {
          "name": "Student",
          "description": "An individual enrolled in a university or educational institution.",
          "attributes": [
            {
              "name": "full_name",
              "type": "text",
              "description": "The full name of the student."
            },
            {
              "name": "major",
              "type": "text",
              "description": "The field of study the student is pursuing."
            },
            {
              "name": "year",
              "type": "text",
              "description": "The year of study the student is currently in."
            }
          ],
          "examples": [
            "Yang Jingyuan",
            "Li Ming"
          ]
        },
        {
          "name": "Professor",
          "description": "An academic staff member who teaches at a university.",
          "attributes": [
            {
              "name": "full_name",
              "type": "text",
              "description": "The full name of the professor."
            },
            {
              "name": "department",
              "type": "text",
              "description": "The department where the professor works."
            },
            {
              "name": "title",
              "type": "text",
              "description": "The academic title of the professor."
            }
          ],
          "examples": [
            "Professor Zhang",
            "Dr. Li"
          ]
        },
        {
          "name": "Alumni",
          "description": "Graduates of a university who may influence public opinion.",
          "attributes": [
            {
              "name": "full_name",
              "type": "text",
              "description": "The full name of the alumni."
            },
            {
              "name": "graduation_year",
              "type": "text",
              "description": "The year the alumni graduated."
            },
            {
              "name": "current_position",
              "type": "text",
              "description": "The current job position of the alumni."
            }
          ],
          "examples": [
            "Lei Jun",
            "Chen Dongsheng"
          ]
        },
        {
          "name": "MediaOutlet",
          "description": "A news organization that reports on events and issues.",
          "attributes": [
            {
              "name": "org_name",
              "type": "text",
              "description": "The name of the media outlet."
            },
            {
              "name": "type",
              "type": "text",
              "description": "The type of media outlet (e.g., newspaper, TV, online)."
            },
            {
              "name": "audience_size",
              "type": "text",
              "description": "The estimated audience size of the media outlet."
            }
          ],
          "examples": [
            "Xinhua News Agency",
            "CCTV"
          ]
        },
        {
          "name": "GovernmentAgency",
          "description": "A governmental body that regulates or oversees educational institutions.",
          "attributes": [
            {
              "name": "org_name",
              "type": "text",
              "description": "The name of the government agency."
            },
            {
              "name": "jurisdiction",
              "type": "text",
              "description": "The area of responsibility of the agency."
            },
            {
              "name": "function",
              "type": "text",
              "description": "The primary function of the agency."
            }
          ],
          "examples": [
            "Ministry of Education",
            "Hubei Provincial Education Department"
          ]
        },
        {
          "name": "NGO",
          "description": "A non-governmental organization that may advocate for educational issues.",
          "attributes": [
            {
              "name": "org_name",
              "type": "text",
              "description": "The name of the NGO."
            },
            {
              "name": "focus_area",
              "type": "text",
              "description": "The primary focus area of the NGO."
            },
            {
              "name": "location",
              "type": "text",
              "description": "The geographical location of the NGO."
            }
          ],
          "examples": [
            "China Youth Development Foundation",
            "Education International"
          ]
        },
        {
          "name": "Person",
          "description": "Any individual who can express opinions or interact on social media.",
          "attributes": [
            {
              "name": "full_name",
              "type": "text",
              "description": "The full name of the person."
            },
            {
              "name": "role",
              "type": "text",
              "description": "The role or position of the person."
            },
            {
              "name": "location",
              "type": "text",
              "description": "The geographical location of the person."
            }
          ],
          "examples": [
            "Anonymous User",
            "Netizen"
          ]
        },
        {
          "name": "Organization",
          "description": "Any group or entity that can express opinions or interact on social media.",
          "attributes": [
            {
              "name": "org_name",
              "type": "text",
              "description": "The name of the organization."
            },
            {
              "name": "type",
              "type": "text",
              "description": "The type of organization."
            },
            {
              "name": "location",
              "type": "text",
              "description": "The geographical location of the organization."
            }
          ],
          "examples": [
            "Local Community Group",
            "Student Union"
          ]
        }
      ],
      "edge_types": [
        {
          "name": "COMMENTS_ON",
          "description": "An entity comments on another entity's post or statement.",
          "source_targets": [
            {
              "source": "Person",
              "target": "MediaOutlet"
            },
            {
              "source": "Student",
              "target": "University"
            },
            {
              "source": "Alumni",
              "target": "University"
            },
            {
              "source": "Professor",
              "target": "MediaOutlet"
            }
          ],
          "attributes": []
        },
        {
          "name": "RESPONDS_TO",
          "description": "An entity responds to another entity's comments or actions.",
          "source_targets": [
            {
              "source": "University",
              "target": "Person"
            },
            {
              "source": "MediaOutlet",
              "target": "University"
            },
            {
              "source": "GovernmentAgency",
              "target": "University"
            }
          ],
          "attributes": []
        },
        {
          "name": "SUPPORTS",
          "description": "An entity supports another entity's position or action.",
          "source_targets": [
            {
              "source": "NGO",
              "target": "University"
            },
            {
              "source": "Alumni",
              "target": "Student"
            },
            {
              "source": "Professor",
              "target": "Student"
            }
          ],
          "attributes": []
        },
        {
          "name": "OPPOSES",
          "description": "An entity opposes another entity's position or action.",
          "source_targets": [
            {
              "source": "Person",
              "target": "University"
            },
            {
              "source": "MediaOutlet",
              "target": "GovernmentAgency"
            },
            {
              "source": "NGO",
              "target": "University"
            }
          ],
          "attributes": []
        },
        {
          "name": "AFFILIATED_WITH",
          "description": "An entity is affiliated with another entity.",
          "source_targets": [
            {
              "source": "Student",
              "target": "University"
            },
            {
              "source": "Professor",
              "target": "University"
            },
            {
              "source": "Alumni",
              "target": "University"
            }
          ],
          "attributes": []
        },
        {
          "name": "WORKS_FOR",
          "description": "An entity works for another entity.",
          "source_targets": [
            {
              "source": "Professor",
              "target": "University"
            },
            {
              "source": "Person",
              "target": "NGO"
            },
            {
              "source": "Person",
              "target": "MediaOutlet"
            }
          ],
          "attributes": []
        }
      ]
    },
    "analysis_summary": "根据文本内容，设计了适合社交媒体舆论模拟的实体类型和关系类型，涵盖了大学、学生、教授、校友、媒体、政府机构、非政府组织等多种主体，确保能够有效模拟舆论事件中的反应和信息传播路径。",
    "graph_id": "mirofish_64d5d5b9c6f94ec8",
    "graph_build_task_id": "3cf5fae6-2533-4d05-8cc1-edb1e51c722e",
    "simulation_requirement": "如果武汉大学发布了对肖某某处分的撤销公告，大众舆情走向会怎么样",
    "chunk_size": 500,
    "chunk_overlap": 50,
    "error": null
  }
}

// ============ 模拟列表 ============
export const mockSimulationListResponse = {
  "success": true,
  "data": [
    {
      "simulation_id": "sim_3b1c86fb56b0",
      "project_id": "proj_f95898d38529",
      "graph_id": "mirofish_64d5d5b9c6f94ec8",
      "status": "completed",
      "entities_count": 55,
      "profiles_count": 55,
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
      "config_generated": true,
      "error": null
    }
  ],
  "count": 1
}

// ============ 图谱数据 ============
export const mockGraphDataResponse = {
  "success": true,
  "data": {
    "graph_id": "mirofish_64d5d5b9c6f94ec8",
    "nodes": [
      {
        "uuid": "ff8aad21-7472-431d-80d1-fd9b2ed9be11",
        "name": "家长",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "家长希望关注孩子在武汉大学的成长与安全，并通过共同的呼声来捍卫学校声誉，维护教育环境的公平与公正。",
        "attributes": {
          "role": "家长"
        },
        "created_at": "2026-02-09T08:38:03.948271Z"
      },
      {
        "uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "name": "校方",
        "labels": [
          "Entity"
        ],
        "summary": "校方宣布撤销对肖某某的处分，决定基于法院判决和事件重新审视，并表示将加强对学术诚信的重视，确保校园公正透明。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "fddae9a0-1050-40c9-9bb3-9ac58b1341a4",
        "name": "香港浸会大学官方网站及微博",
        "labels": [
          "Entity"
        ],
        "summary": "香港浸会大学官方网站及微博 is listed as an authoritative source in the Wuhan University Brand Reputation Deep Analysis Report, section 8.2.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951811Z"
      },
      {
        "uuid": "fda8abe5-14ca-42c2-a36c-3496537200a9",
        "name": "高校",
        "labels": [
          "Entity"
        ],
        "summary": "高校在Reddit上发帖征集关于高等教育中宿舍条件和学校管理挑战的观点和解决方案。",
        "attributes": {},
        "created_at": "2026-02-09T08:36:28.528004Z"
      },
      {
        "uuid": "fbba6233-852a-4f52-9f66-7fc0f07c658b",
        "name": "一线城市",
        "labels": [
          "Entity"
        ],
        "summary": "以北上广深为代表的一线城市舆论场成为“维权”和“制度性质疑”的主力，话题如“别让985蒙尘”阅读量超7亿，倾向于从教育公平等宏大视角解读武汉大学个案。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:03.863555Z"
      },
      {
        "uuid": "fa49bb79-e523-48b0-95bb-310149f61d4a",
        "name": "Facebook",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "Facebook认为透明度和公信力在教育管理中至关重要，希望共同讨论加强教育制度的改进和透明度，并欢迎大家分享更多想法。",
        "attributes": {
          "location": "overseas",
          "org_name": "Facebook",
          "type": "social media platform"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "f8d8387b-47b9-4172-8bad-e5ec6644c06d",
        "name": "华中科技大学同济医学院附属同济医院",
        "labels": [
          "Entity"
        ],
        "summary": "华中科技大学同济医学院附属同济医院被列为武汉大学品牌声誉深度分析报告中提供专业论证的医疗机构之一。",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951824Z"
      },
      {
        "uuid": "f82a672f-5966-427e-8b37-e05b87505fbb",
        "name": "湖北IP用户",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "湖北IP用户（家长）支持武汉大学对透明度和教育质量的重视，呼吁团结起来“护校就是护家乡”，以促进教育公正与学校声誉。",
        "attributes": {
          "full_name": "湖北IP用户",
          "location": "湖北",
          "role": "家长"
        },
        "created_at": "2026-02-09T07:45:42Z"
      },
      {
        "uuid": "f74ec988-2d0e-4e46-9161-19e2b2f6f6bc",
        "name": "评阅人",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "The entity, 评阅人 (reviewer), should be held accountable and have investigation/handling results publicly disclosed following the investigation into the 杨景媛 paper incident.",
        "attributes": {
          "full_name": "杨景媛",
          "title": "导师"
        },
        "created_at": "2026-02-09T08:01:08.77586Z"
      },
      {
        "uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "name": "知微事见数据平台",
        "labels": [
          "Entity"
        ],
        "summary": "知微事见数据平台 is listed as an authoritative media and data institution in the Wuhan University brand reputation in-depth analysis report, related to key public opinion indicators.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951838Z"
      },
      {
        "uuid": "f5c34080-1b5e-4e39-8b0e-dbc4bb41e199",
        "name": "外省学生/网民",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "外省学生/网民'的主要立场是维权 (71.8%)，情感浓度为愤怒 + 失望。其核心关切是教育公平，活跃时段为全天。他们占据道德高地，将事件定义为关乎全国考生的教育公平问题。",
        "attributes": {
          "full_name": "外省学生/网民",
          "major": "unknown",
          "year": "unknown"
        },
        "created_at": "2026-02-09T07:56:54.760334Z"
      },
      {
        "uuid": "f39fd1e3-2b49-4c1a-8869-9fecd75e46db",
        "name": "跨境教育机构",
        "labels": [
          "Entity"
        ],
        "summary": "事件升级为考验跨境教育机构声誉管理与招生伦理的复杂案例。香港浸会大学在事件后，于7月28日回应，7月31日发函核查，8月3日启动独立审查程序，澄清杨景媛是研究助理而非博士生。",
        "attributes": {},
        "created_at": "2026-02-09T07:49:32.712881Z"
      },
      {
        "uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "name": "校友",
        "labels": [
          "Entity",
          "Alumni"
        ],
        "summary": "校友评论称教育公正和透明度是严肃话题，期待更具体的建议与措施，强调沟通是解决问题的关键，并鼓励积极参与讨论推动教育改革。",
        "attributes": {
          "current_position": "null",
          "full_name": "null",
          "graduation_year": "null"
        },
        "created_at": "2026-02-09T07:54:59.131Z"
      },
      {
        "uuid": "f20e746a-a4fe-4985-ad68-0be4dc93ffe2",
        "name": "青年教师",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "The attrition risk for young faculty members (青年教师) is a major concern, noted alongside an increase in external consultation volume for faculty. Teachers actively support transparency and fairness in Wuhan University's handling of issues.",
        "attributes": {
          "full_name": "null",
          "location": "null",
          "role": "教师"
        },
        "created_at": "2026-02-09T07:58:46.541Z"
      },
      {
        "uuid": "f0d6f2d1-6193-4227-b1d7-254f454801b1",
        "name": "民族",
        "labels": [
          "Entity"
        ],
        "summary": "Overseas students and alumni initiated the #DefendWHU# hashtag to clarify and defend against external media narratives, showing a struggle between national sentiment and mother school identity.",
        "attributes": {},
        "created_at": "2026-02-09T07:47:04.527461Z"
      },
      {
        "uuid": "ee69455b-5e17-40d9-9b57-4c5482a14628",
        "name": "学校的声誉",
        "labels": [
          "Entity"
        ],
        "summary": "讨论中提到，需要通过共同的呼声来捍卫学校的声誉，维护教育环境的公平与公正，并让更多人了解武汉大学的真正价值。",
        "attributes": {},
        "created_at": "2026-02-09T08:38:03.948287Z"
      },
      {
        "uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "name": "武大副校长",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "武大副校长就武汉大学处分某某事件引发的讨论发表看法，强调加强信息透明度和公正性是推进教育改革的基础，并呼吁积极参与讨论以推动教育制度改进。",
        "attributes": {
          "full_name": "武大副校长",
          "title": "Vice President"
        },
        "created_at": "2026-02-09T07:50:22.447Z"
      },
      {
        "uuid": "edbde036-89c8-4893-8d0a-9e777a434f55",
        "name": "校友基金会",
        "labels": [
          "Entity"
        ],
        "summary": "Monitoring the Alumni Foundation's annual report regarding total donations, number of small donations, and new donors is suggested as a barometer for alumnus sentiment and confidence.",
        "attributes": {},
        "created_at": "2026-02-09T08:01:09.779511Z"
      },
      {
        "uuid": "eb0f823a-6574-4f70-a719-66db87a0f5f7",
        "name": "WHUScandal",
        "labels": [
          "Entity"
        ],
        "summary": "The hashtag #WHUScandal ranked 7th on Twitter trends, accumulating approximately 18 million reads during overseas dissemination.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951737Z"
      },
      {
        "uuid": "e978c1f6-8d3c-4914-8c70-b254fc1e1bf1",
        "name": "教育机构",
        "labels": [
          "Entity"
        ],
        "summary": "公众、专家和教师呼吁教育机构（特指武汉大学）提升处理问题的透明度、公正性，重视学生权益，确保调查程序清晰，以改善教育环境并促进改革。",
        "attributes": {},
        "created_at": "2026-02-09T08:06:59.738Z"
      },
      {
        "uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "name": "普通高校",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学撤销对肖某某的处分，决定基于法院判决和重新审视事件。校方表示将继续重视学术诚信、公正与透明。高校、自媒体、央级媒体和学生家长均转发了该消息。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "全国顶尖"
        },
        "created_at": "2026-02-09T07:54:59.131Z"
      },
      {
        "uuid": "e496c5aa-8e12-44bb-a207-9e717b95d88d",
        "name": "研究生学位论文",
        "labels": [
          "Entity"
        ],
        "summary": "建议重建学术诚信与质量监控体系，对研究生学位论文引入第三方匿名评审机制进行抽检，并建立对学术不端行为“零容忍”的追责细则。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:08.7759Z"
      },
      {
        "uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "name": "顶尖学府",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学（顶尖学府）品牌联想剧变，从“最美大学”转变为“985滤镜破碎”，核心议题指向“声望悖论”下的治理现代化危机，体现为程序正义赤字、财政透明度黑箱和沟通机制缺位。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "顶尖学府"
        },
        "created_at": "2026-02-09T07:48:36.925Z"
      },
      {
        "uuid": "e3bb1759-b68f-4978-a16c-ab9a5f98bf63",
        "name": "武大甲醛互助文档",
        "labels": [
          "Entity"
        ],
        "summary": "The '武大甲醛互助文档' (Wuda Formaldehyde Mutual Aid Document) is linked to discussions emphasizing the need for improved education transparency, student rights, and addressing health issues like formaldehyde exposure to promote fairness and systemic reform.",
        "attributes": {},
        "created_at": "2026-02-09T07:50:23.242Z"
      },
      {
        "uuid": "e3296651-2860-4157-acdf-e4503ff75338",
        "name": "政府信息公开条例",
        "labels": [
          "Entity"
        ],
        "summary": "Wuhan University's refusal to disclose accounts under the pretense of \"commercial secrets\" violates the \"Government Information Openness Regulations\".",
        "attributes": {},
        "created_at": "2026-02-09T07:58:08.052766Z"
      },
      {
        "uuid": "e14f45c7-1f16-490b-826d-37ca140c9eb9",
        "name": "最美大学",
        "labels": [
          "Entity"
        ],
        "summary": "Before the crisis, \"最美大学\" (Most Beautiful University) was a core positive association for Wuhan University, related to cherry blossoms, Luojia Hill, and architecture. After the events, this positive association was replaced by negative terms like \"985滤镜破碎\" (985 filter shattered).",
        "attributes": {},
        "created_at": "2026-02-09T07:54:56.918773Z"
      },
      {
        "uuid": "e0a0a316-d8c8-476c-9746-6541a1334aba",
        "name": "宿舍改善债券",
        "labels": [
          "Entity"
        ],
        "summary": "建议发行“宿舍改善债券”，面向校友和社会，以拓宽宿舍改善的资金来源。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:08.775821Z"
      },
      {
        "uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "name": "Z世代",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "Z世代强调教育透明度与公正性是教育改革的基石和学子基本权利，呼吁大家勇敢发声，共同推动教育系统改革，关注武汉大学相关话题。",
        "attributes": {
          "full_name": "Z世代",
          "location": "None",
          "role": "舆情的主要参与者和维权主力。成长于数字时代，他们权利意识强，对程序正义和信息透明有极高要求。"
        },
        "created_at": "2026-02-09T07:45:41.26Z"
      },
      {
        "uuid": "dd85cd97-1f1f-42c2-aeb5-17604b2309d5",
        "name": "教育制度",
        "labels": [
          "Entity"
        ],
        "summary": "公众、女性用户、教育从业者和外省网民均强调武汉大学事件中教育制度的透明度和公正性，并呼吁共同参与教育改革，以提高公众信任度。",
        "attributes": {},
        "created_at": "2026-02-09T08:06:59.738Z"
      },
      {
        "uuid": "dbaa0500-1a08-4212-a280-9da4e94bd263",
        "name": "甲醛宿舍",
        "labels": [
          "Entity"
        ],
        "summary": "The '甲醛宿舍' (Formaldehyde Dormitory) issue points to a systemic crisis in fiscal transparency, suggesting structural imbalances and budget opacity, where student health and living quality were compromised for the school's \"image projects.\"",
        "attributes": {},
        "created_at": "2026-02-09T07:54:59.131505Z"
      },
      {
        "uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "name": "央级媒体",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "央级媒体关注武汉大学处理案件的透明度，期待通过改进措施增强社会对教育公平和公正参与的信心，共同推动教育改革。",
        "attributes": {
          "org_name": "央级媒体",
          "type": "MediaOutlet"
        },
        "created_at": "2026-02-09T07:50:22.447Z"
      },
      {
        "uuid": "db8aa4dd-2237-436d-8e8e-499084b63611",
        "name": "猎头公司",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "猎头公司报告显示，武大教师接到外部咨询量同比增长210%，已出现国家杰青候选人流出现象，竞争对手正提供人才公寓等条件挖角。",
        "attributes": {
          "org_name": "猎头公司",
          "type": "猎头公司"
        },
        "created_at": "2026-02-09T07:58:46.54125Z"
      },
      {
        "uuid": "d9f20b6d-b34d-473a-aeb2-84288a72e17c",
        "name": "图书馆性骚扰诬告案",
        "labels": [
          "Entity"
        ],
        "summary": "图书馆性骚扰诬告案的核心事件影响力指数 (知微数据) 为 65.4，较同类事件均值高 10.8%。微博央级媒体参与度为 58.6%。",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951752Z"
      },
      {
        "uuid": "d9ac7261-dd20-485b-8d8a-863689bb381f",
        "name": "教育政策",
        "labels": [
          "Entity"
        ],
        "summary": "评论呼吁加强对教育政策的透明度和公平性，强调社会参与、共同推动教育系统改革与改善，以保障学生未来和学校声誉。",
        "attributes": {},
        "created_at": "2026-02-09T08:36:51.802327Z"
      },
      {
        "uuid": "d86f84df-8bf4-45be-b646-e9b5e159a15e",
        "name": "顶尖学者",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "Monitoring the inflow and outflow of top scholars and outstanding young teachers is a focus area for the next period.",
        "attributes": {
          "department": "null",
          "full_name": "null",
          "title": "null"
        },
        "created_at": "2026-02-09T08:01:09.779522Z"
      },
      {
        "uuid": "d7cf3c20-6f25-4c7a-91b8-21746bb3ba71",
        "name": "青年校友 (28-35岁)",
        "labels": [
          "Entity",
          "Alumni"
        ],
        "summary": "青年校友 (28-35岁) 强调教育透明度和公正性的重要性，并呼吁共同推动教育改革，实现真正的公正与透明。使用标签 #教育改革 和 #透明度。",
        "attributes": {
          "current_position": "Not explicitly mentioned",
          "full_name": "Not explicitly mentioned",
          "graduation_year": "Not explicitly mentioned"
        },
        "created_at": "2026-02-09T07:56:15.029Z"
      },
      {
        "uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "name": "教育系统",
        "labels": [
          "Entity"
        ],
        "summary": "参与者强调教育系统的透明度和公正性至关重要，呼吁广泛讨论，共同推动教育公平、改善和发展，并特别关注武汉大学的处理方式。",
        "attributes": {},
        "created_at": "2026-02-09T08:31:03.074Z"
      },
      {
        "uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "name": "Media Engine",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "Media Engine commented that improving educational transparency and public participation is vital for Wuhan University's handling, suggesting effective communication mechanisms to build public trust in the education system.",
        "attributes": {
          "location": "None",
          "org_name": "Media Engine",
          "type": "Organization"
        },
        "created_at": "2026-02-09T07:54:57.541Z"
      },
      {
        "uuid": "d4f156e1-8879-4ecd-89fa-78c83b9e9e5b",
        "name": "樱花季的黄牛交易",
        "labels": [
          "Entity"
        ],
        "summary": "樱花季的黄牛交易通过短视频的直观性和冲击力，迅速将事件推向大众，是武汉大学舆情传播链条中的一个组成部分。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:41.260424Z"
      },
      {
        "uuid": "d482fbea-b638-42e1-9ccc-a0de21c6ea0f",
        "name": "QQ群",
        "labels": [
          "Entity"
        ],
        "summary": "1937名学生通过QQ群在线协同填写“武大甲醛互助文档”，记录症状和分享检测数据，展现了学生面对甲醛事件时前所未有的组织能力。",
        "attributes": {},
        "created_at": "2026-02-09T07:50:24.790867Z"
      },
      {
        "uuid": "d38cdaab-b768-4701-8ce8-dc8d6edb9fa6",
        "name": "肖某某",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "武汉大学正式宣布撤销对肖某某的处分，该决定基于法院判决和事件重审。校方强调将继续重视学术诚信以确保校园公正透明。此事被媒体评论为高等教育公平透明改革的重要一步。",
        "attributes": {
          "full_name": "肖某某",
          "location": "武汉大学",
          "role": "Student subject to disciplinary action reversal"
        },
        "created_at": "2026-02-09T08:05:48.942Z"
      },
      {
        "uuid": "d095c9c1-8614-4667-8936-8f90288da8e3",
        "name": "鼠患",
        "labels": [
          "Entity"
        ],
        "summary": "“珞珈山鼠患”是后勤管理危机的一部分，直接触及了学生的基本学习生活底线。该事件首先在小红书曝光，一个Z世代用户维权平台。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:41.26Z"
      },
      {
        "uuid": "d0852d25-8027-40db-bed7-50dfe61c5e5b",
        "name": "央广网",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "央广网 is listed as an authoritative media source in the Wuhan University brand reputation in-depth analysis report.",
        "attributes": {
          "org_name": "央广网",
          "type": "权威媒体与数据机构"
        },
        "created_at": "2026-02-09T08:02:00.951Z"
      },
      {
        "uuid": "d029e1b2-7653-4c17-8aa4-c97ca0a364af",
        "name": "央媒调查记者",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "央媒调查记者主张需要深思熟虑地讨论武汉大学的处理机制，以保障学生权益，并推动教育领域的透明度和公正性。",
        "attributes": {
          "full_name": "央媒调查记者",
          "role": "调查记者"
        },
        "created_at": "2026-02-09T08:39:21.571653Z"
      },
      {
        "uuid": "cd70aae5-a530-47f2-9cb8-17c272c40779",
        "name": "武汉经开区人民法院",
        "labels": [
          "Entity",
          "GovernmentAgency"
        ],
        "summary": "武汉经开区人民法院关注武汉大学案件的讨论，认为透明与公开是提升社会对司法公正信任的基础，并希望持续关注法律教育与司法公开的提升。",
        "attributes": {
          "org_name": "武汉经济技术开发区人民法院"
        },
        "created_at": "2026-02-09T07:47:05.239Z"
      },
      {
        "uuid": "cad4a840-0a73-4232-87ff-b7c7d2ef3b7d",
        "name": "学术不端调查",
        "labels": [
          "Entity"
        ],
        "summary": "Academic misconduct investigations (学术不端调查) are noted as one of the systemic crises facing Wuhan University, specifically pointing to delays in addressing such issues, indicating administrative power superseding procedural justice.",
        "attributes": {},
        "created_at": "2026-02-09T07:54:59.131481Z"
      },
      {
        "uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "name": "自媒体",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "自媒体评论武汉大学处理方式，强调透明度和公开性至关重要，并希望未来通过讨论和社区参与推动教育改革深入发展。其他用户也强调教育改革、透明度和公正性。",
        "attributes": {
          "org_name": "自媒体",
          "type": "online"
        },
        "created_at": "2026-02-09T07:49:32.712Z"
      },
      {
        "uuid": "c926bc32-eee7-4259-9f78-1e574036d802",
        "name": "行政透明性",
        "labels": [
          "Entity"
        ],
        "summary": "网易号“笔杆论道”指出，行政透明性是当前社会环境下亟需关注的核心议题。多家媒体也关注教育公平与程序正义。",
        "attributes": {},
        "created_at": "2026-02-09T08:29:36.183Z"
      },
      {
        "uuid": "c8fd974e-ae0f-4f32-9f13-a1b13bd967a8",
        "name": "华北电力大学教师性骚扰事件",
        "labels": [
          "Entity"
        ],
        "summary": "The \"华北电力大学教师性骚扰事件\" (North China Electric Power University Teacher Sexual Harassment Incident) had an influence index score of 52.7 in the Wuhan University brand reputation deep analysis report.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951774Z"
      },
      {
        "uuid": "c7ea8f5a-0d0a-4ff5-aa10-65d88b7ed8b4",
        "name": "母校",
        "labels": [
          "Entity"
        ],
        "summary": "Overseas alumni and students, primarily on Twitter, Reddit, and Facebook, exhibited a struggle between sharp criticism of the university and defending it against external narratives, using topics like #DefendWHU# due to dual national and alma mater identity.",
        "attributes": {},
        "created_at": "2026-02-09T07:47:04.527472Z"
      },
      {
        "uuid": "c7972cda-2a34-400a-8286-eb9e648c81e8",
        "name": "学生申诉委员会",
        "labels": [
          "Entity"
        ],
        "summary": "建议建立独立于院系和行政部门的学生申诉委员会，成员应包括法律专家、校友代表和学生代表，以确保申诉渠道的公正与独立。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:08.775921Z"
      },
      {
        "uuid": "c6f93421-1f3a-4c23-9cb7-89d2ca7d420c",
        "name": "校友律师团",
        "labels": [
          "Entity"
        ],
        "summary": "校友律师团在研究生宿舍甲醛超标事件中出现，与家长后援会、第三方检测机构、央媒记者形成“四方联动”的立体维权模式，以应对校方初期的不实通报。",
        "attributes": {},
        "created_at": "2026-02-09T07:50:24.790888Z"
      },
      {
        "uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "name": "香港浸会大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "香港浸会大学评论称，学术透明度与教育公平是教育体系的重要基础，并期待更多人关注此话题及学校加强讨论与回应。",
        "attributes": {
          "full_name": "香港浸会大学",
          "location": "跨境",
          "ranking": "not_found"
        },
        "created_at": "2026-02-09T07:49:31.982Z"
      },
      {
        "uuid": "c5e1acfb-a18a-4120-9f60-1a31527b8544",
        "name": "教育公正",
        "labels": [
          "Entity"
        ],
        "summary": "女性用户、学生、公众、网民和IP用户都强调教育的透明度和公正性至关重要，并期待推动教育改革、提升公众信任度，特别是在武汉大学的背景下。",
        "attributes": {},
        "created_at": "2026-02-09T08:37:29.8806Z"
      },
      {
        "uuid": "c50d22bc-12f6-4772-90b0-78557783f98d",
        "name": "宿舍条件",
        "labels": [
          "Entity"
        ],
        "summary": "Reddit users discussed challenges in higher education, specifically regarding dormitory conditions and school management, encouraging sharing experiences for reform.",
        "attributes": {},
        "created_at": "2026-02-09T08:05:48.942Z"
      },
      {
        "uuid": "c4ba9f7f-daf0-4301-a2ec-1be38527f436",
        "name": "严欢教授",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "严欢教授团队在病毒学领域的研究成果发表于《Nature》。",
        "attributes": {
          "full_name": "严欢",
          "title": "教授"
        },
        "created_at": "2026-02-09T07:59:33.624101Z"
      },
      {
        "uuid": "c44dcc21-3d19-46a1-8ce5-a73859b408f1",
        "name": "学习环境",
        "labels": [
          "Entity"
        ],
        "summary": "Reddit users discussed school management, dormitory maintenance funds, and shared experiences regarding learning environment and school conditions.",
        "attributes": {},
        "created_at": "2026-02-09T08:05:48.942353Z"
      },
      {
        "uuid": "c4216e69-9550-46ad-b1ed-0108d3feb6d1",
        "name": "雷军",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "雷军 is an outstanding alumnus whose achievements provide significant resources and social influence for 武汉大学.",
        "attributes": {
          "full_name": "雷军",
          "location": "None",
          "role": "杰出校友"
        },
        "created_at": "2026-02-09T07:59:33.624Z"
      },
      {
        "uuid": "c349d742-9013-4524-9209-33f19792a215",
        "name": "帆软数字化转型知识库",
        "labels": [
          "Entity"
        ],
        "summary": "帆软数字化转型知识库 is listed as a professional analysis and research institution in the Wuhan University brand reputation in-depth analysis report dated 2025/11/28.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:01.909649Z"
      },
      {
        "uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "name": "Reddit",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "Reddit,一个海外社交平台,被用于讨论高等教育中遇到的挑战，包括宿舍条件和学校管理问题，以共同探讨解决方案。",
        "attributes": {
          "location": "海外",
          "org_name": "Reddit",
          "type": "社交平台"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "c1340dbc-4054-4161-b82c-2f9048b5243f",
        "name": "墩墩舆情课工作室",
        "labels": [
          "Entity"
        ],
        "summary": "墩墩舆情课工作室 is listed as a professional analysis and research institution in the Wuhan University brand reputation deep analysis report.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:01.909629Z"
      },
      {
        "uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "name": "其祖父",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "其祖父完全同意教育的透明度和公信力至关重要，强调必须提升教育体制的透明度，并希望更多人关注并推动教育改革的进步。",
        "attributes": {
          "full_name": "None",
          "location": "None",
          "role": "祖父"
        },
        "created_at": "2026-02-09T07:47:55.648Z"
      },
      {
        "uuid": "be9888e6-bc3b-4aa0-a5bc-f41d6c351f4a",
        "name": "清博大数据",
        "labels": [
          "Entity"
        ],
        "summary": "清博大数据 is listed as a professional analysis and research institution in the Wuhan University brand reputation deep analysis report from 2025/11/28.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:01.909656Z"
      },
      {
        "uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "name": "教育从业者",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "教育从业者认同关于武汉大学处理事件的观点，强调教育透明度和公正性对学生发展至关重要，并期望通过共同参与促进教育改革，提高透明度和公正性。",
        "attributes": {
          "full_name": "None",
          "location": "None",
          "role": "教育从业者"
        },
        "created_at": "2026-02-09T07:44:55.348Z"
      },
      {
        "uuid": "bcbeb952-2613-4bfd-acbc-2d3b4fa88772",
        "name": "国际一流大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "建议参照国际一流大学设立“学生事务监察员”，以建立制度化的对话机制，使沟通可预期、可参与。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "null",
          "ranking": "国内外学术排名稳居前列"
        },
        "created_at": "2026-02-09T08:00:07.966563Z"
      },
      {
        "uuid": "bbcc941a-c56f-4753-a831-ca561d0b00a5",
        "name": "顶尖生源",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "顶尖生源可能因声誉危机而流向竞争对手。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T08:00:06.930567Z"
      },
      {
        "uuid": "ba11487c-fbee-4eef-b821-f1168063ed0d",
        "name": "全国舆论场",
        "labels": [
          "Entity"
        ],
        "summary": "The national public opinion field frames the event as an issue of educational fairness for all test-takers, with out-of-province users taking the moral high ground. This contrasts with local users interpreted as exhibiting 'local protectionism'.",
        "attributes": {},
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "b97e5c06-a185-4e52-bc64-e30a6007eacc",
        "name": "预算不透明",
        "labels": [
          "Entity"
        ],
        "summary": "预算不透明与财政结构性失衡是武汉大学治理危机的一部分，尤其体现在甲醛宿舍和后勤危机中，学生健康与学校“面子工程”的对立损害了信任。",
        "attributes": {},
        "created_at": "2026-02-09T07:54:59.131528Z"
      },
      {
        "uuid": "b445d0fb-2e11-48db-aa8c-a18affb8f052",
        "name": "境外势力",
        "labels": [
          "Entity"
        ],
        "summary": "The 36-45 age group, including parents and '80s alumni, believes student rights activism is caused by \"境外势力\" (external forces/foreign influence).",
        "attributes": {},
        "created_at": "2026-02-09T07:56:15.029607Z"
      },
      {
        "uuid": "b4080117-9e87-46b5-987f-caba7802dbed",
        "name": "IP用户",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "IP用户（中学教师）关注武汉大学的学术诚信公正性，强调教育环境的透明度，并呼吁大家加入讨论以推动教育改进。",
        "attributes": {
          "full_name": "IP用户",
          "location": "武汉",
          "role": "教师"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "name": "武汉大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学撤销对肖某某的处分引发争议，被指是舆论压力下的妥协，暴露了治理和透明度问题。评论呼吁加强学术诚信、制度审查、程序正义和信息透明度，以应对公众关切。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "Wuhan",
          "ranking": "985"
        },
        "created_at": "2026-02-09T07:44:05.54Z"
      },
      {
        "uuid": "b312d869-2dd9-43fb-b1b4-60206e1ec04f",
        "name": "教育的改善与发展",
        "labels": [
          "Entity"
        ],
        "summary": "Multiple users emphasize the need for transparency and fairness in discussions regarding Wuhan University's handling of issues to improve education and development. They call for broader discussion and upholding educational fairness.",
        "attributes": {},
        "created_at": "2026-02-09T08:38:03.948247Z"
      },
      {
        "uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "name": "肖某某",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "武汉大学撤销了对肖某某的处分，决定基于法院判决和重新审视。高校、自媒体、央级媒体和学生家长转发了该消息，央级媒体呼吁透明度与公正。",
        "attributes": {
          "full_name": "肖某某",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T07:47:05.239Z"
      },
      {
        "uuid": "b196f2be-30ae-4cbd-9f18-67e0dff3fbc1",
        "name": "全国考生",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "外省用户将事件定义为关乎全国考生的教育公平问题，占据道德高地。",
        "attributes": {
          "full_name": "全国考生",
          "role": "外省用户"
        },
        "created_at": "2026-02-09T07:56:54.760388Z"
      },
      {
        "uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "name": "图书馆事件",
        "labels": [
          "Entity"
        ],
        "summary": "The '图书馆事件' (Library Incident) is linked to a '程序正义赤字' (procedural justice deficit), showing administrative power overriding procedural justice, such as a hasty punishment to \"cool down public opinion.\"",
        "attributes": {},
        "created_at": "2026-02-09T07:44:07.789Z"
      },
      {
        "uuid": "aefc8a1b-bece-4654-90bf-ff27b30f1f91",
        "name": "研究生培养的质量监控体系",
        "labels": [
          "Entity"
        ],
        "summary": "The quality monitoring system for postgraduate education was questioned due to serious academic misconduct and numerous low-level errors found in Yang Jingyuan's master's thesis, 'An Economic Analysis of the Impact of Fertility Behavior on Domestic Violence in China and India'.",
        "attributes": {},
        "created_at": "2026-02-09T07:48:36.925594Z"
      },
      {
        "uuid": "ad7465e9-6230-4686-885d-987e90259d11",
        "name": "华北电力大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "华北电力大学教师性骚扰事件的核心事件影响力指数为52.7（知微数据）。",
        "attributes": {
          "full_name": "华北电力大学",
          "location": "null",
          "ranking": "null"
        },
        "created_at": "2026-02-09T08:02:00.951767Z"
      },
      {
        "uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "name": "小红书",
        "labels": [
          "Entity"
        ],
        "summary": "小红书是生活的“维权站”和焦虑的“放大器”，主导情绪是“维权”（68.9%），核心产出是宿舍改造模板和高考避坑指南，风险在于可能影响招生。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:39.75Z"
      },
      {
        "uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "name": "外媒",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "外媒关注教育公正和透明，呼吁深入分析武汉大学处理方式对学生的影响，并共同探讨改进方案，确保教育环境的公开与诚信。",
        "attributes": {
          "audience_size": "None",
          "org_name": "外媒",
          "type": "MediaOutlet"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "acb93ef3-3a39-41a9-8a3b-1889032048c7",
        "name": "甲醛",
        "labels": [
          "Entity"
        ],
        "summary": "甲醛宿舍曝光是引发武汉大学舆情声量阶梯式跃升的重大事件之一，公众情感在校方通报后迅速转为愤怒。甲醛问题首发于小红书，通过短视频平台放大。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:41.260461Z"
      },
      {
        "uuid": "ac8c1a51-07dc-449e-99a3-bc7f27a25480",
        "name": "校方后勤部门",
        "labels": [
          "Entity"
        ],
        "summary": "校方后勤部门在研究生宿舍甲醛超标事件初期发布“检测合格”的通报，该通报被学生上传的第三方报告证实不实，导致其公信力瞬间崩塌。",
        "attributes": {},
        "created_at": "2026-02-09T07:50:24.790918Z"
      },
      {
        "uuid": "ab564fb2-c366-4044-911a-6ae354576fe7",
        "name": "宿舍维修经费",
        "labels": [
          "Entity"
        ],
        "summary": "Reddit users discussed views on school management, dormitory repair funds, and higher education systems, welcoming shared experiences and opinions.",
        "attributes": {},
        "created_at": "2026-02-09T08:05:48.94232Z"
      },
      {
        "uuid": "aae0fe85-2775-4492-996b-053065398123",
        "name": "剑桥模式",
        "labels": [
          "Entity"
        ],
        "summary": "建议参照剑桥模式，设立“宿舍事务学生理事会”，赋予其对部分预算的听证权和建议权。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:08.775759Z"
      },
      {
        "uuid": "aaabfaf1-8570-48d8-8af1-a96f3e3a4ce8",
        "name": "京报网",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "京报网 is listed as an authoritative media and data agency in the Wuhan University brand reputation in-depth analysis report dated 2025/11/28.",
        "attributes": {
          "org_name": "京报网",
          "type": "权威媒体与数据机构"
        },
        "created_at": "2026-02-09T08:02:00.951875Z"
      },
      {
        "uuid": "aa019901-3ce0-4d31-9283-99975770fb98",
        "name": "洞察引擎分析师",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "洞察引擎分析师感谢大家对武汉大学管理方式和教育公平问题的关注，认为教育的透明度和公正性是推动教育质量提升的基础，期待更多声音参与讨论，共同推动教育改革的进程。",
        "attributes": {
          "full_name": "洞察引擎分析师",
          "location": "None",
          "role": "分析师"
        },
        "created_at": "2026-02-09T07:48:36.925Z"
      },
      {
        "uuid": "a999af0c-9342-47f9-bfad-11f90bc7d55f",
        "name": "高考志愿",
        "labels": [
          "Entity"
        ],
        "summary": "小红书上出现了大量关于“高考志愿避坑指南”的笔记，这些笔记被大量复制和二次创作，形成了社群动员模式。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:41.260476Z"
      },
      {
        "uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "name": "普通高校",
        "labels": [
          "Entity"
        ],
        "summary": "普通高校评论道，重视学术诚信与透明度，感谢大家的积极参与，并期待大家对教育改革的持续关注与讨论。",
        "attributes": {},
        "created_at": "2026-02-09T08:05:48.942Z"
      },
      {
        "uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "name": "公众",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "公众同意有关武汉大学处理方式的讨论，强调透明度和公正性是教育的基石，并呼吁积极参与推动教育制度改革。#武汉大学 #教育改革 #透明度",
        "attributes": {
          "full_name": "null",
          "location": "None",
          "role": "公众"
        },
        "created_at": "2026-02-09T07:44:55.348Z"
      },
      {
        "uuid": "a7dfaf96-6ca2-45f1-b3ed-b6ff8703f2a3",
        "name": "个体冲突事件",
        "labels": [
          "Entity"
        ],
        "summary": "个体冲突事件是武汉大学舆情危机演变的一部分，该危机已升级为对其整体治理能力和学术诚信的系统性质疑。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861122Z"
      },
      {
        "uuid": "a7cf08e6-d310-4b2e-b64f-2d0e0ec54648",
        "name": "信息透明度",
        "labels": [
          "Entity"
        ],
        "summary": "信息透明度不足是武汉大学系列舆情事件的治理危机根源，构成其品牌声誉的“阿喀琉斯之踵”。用户强调讨论武汉大学处理方式时，应关注透明度和公正性，呼吁提升教育透明度以获公众信任并推动教育公平。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:07.789Z"
      },
      {
        "uuid": "a59e649b-5d56-405b-b54a-32c3b9c87f4b",
        "name": "陈东升",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "陈东升 is mentioned as an outstanding alumnus whose social achievements provide strong endorsement for Wuhan University's talent cultivation quality.",
        "attributes": {
          "full_name": "陈东升",
          "role": "杰出校友"
        },
        "created_at": "2026-02-09T07:59:33.624145Z"
      },
      {
        "uuid": "a4bea172-aa52-4022-bc97-cbdc94eb7f77",
        "name": "学校管理",
        "labels": [
          "Entity"
        ],
        "summary": "School management was discussed by Reddit users, focusing on dormitory conditions and general school administration, in an effort to promote reform and development through shared experiences.",
        "attributes": {},
        "created_at": "2026-02-09T08:05:48.942Z"
      },
      {
        "uuid": "a286148a-2bdf-490c-81c3-528e69df0c3e",
        "name": "武汉经开区法院",
        "labels": [
          "Entity"
        ],
        "summary": "武汉经开区法院于2025年7月25日一审宣判，认定肖某某行为不构成性骚扰，驳回杨景媛全部诉讼请求。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:54.003214Z"
      },
      {
        "uuid": "a098be23-fa5e-48b1-9a6c-140f4af8fd9e",
        "name": "公众信任度",
        "labels": [
          "Entity"
        ],
        "summary": "公众信任度是提升教育透明度的基础。讨论集中在武汉大学的处理方式，强调透明度、公正性、教育公平和公众参与是维护教育环境的关键。管理者需建立有效沟通机制。",
        "attributes": {},
        "created_at": "2026-02-09T08:37:29.88Z"
      },
      {
        "uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "name": "学生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "学生是舆情事件参与者，关注宿舍破旧、奖学金不公，指控学校“制度性羞辱”。导师、媒体、Twitter、央媒记者和Facebook等各方呼吁武汉大学加强处理的透明度和公正性，并倾听学生声音。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T07:44:55.365Z"
      },
      {
        "uuid": "9df3d01a-2b6f-48b1-8cb0-2e68c5dc36de",
        "name": "国家重点实验室",
        "labels": [
          "Entity"
        ],
        "summary": "校友捐赠总额的潜在减少（2.3-3.7亿元）相当于一个国家重点实验室的年均投入。",
        "attributes": {},
        "created_at": "2026-02-09T07:58:46.541168Z"
      },
      {
        "uuid": "9dea7711-a4c5-48b0-839b-03b4000c3085",
        "name": "第三方匿名评审机制",
        "labels": [
          "Entity"
        ],
        "summary": "建议引入第三方匿名评审机制，对研究生学位论文进行抽检，并建立严格的学术不端行为“零容忍”处理细则。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:08.775877Z"
      },
      {
        "uuid": "9de7ca6b-2092-4617-bcc9-210f70e6f862",
        "name": "外省用户",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "外省学生/网民 (维权, 71.8%情感浓度: 愤怒 + 失望) 核心关切是教育公平，活跃时段全天。他们占据道德高地，将事件定义为关乎全国考生的教育公平问题。",
        "attributes": {
          "full_name": "外省学生/网民",
          "role": "维权 (71.8%) / 占据道德高地，将事件定义为关乎全国考生的教育公平问题 / 愤怒 + 失望 / 教育公平，#985滤镜碎了# (3.2亿阅读) / 全天 活动时段 / 外省用户（与湖北本地用户相对） / 网民 / 学生 / 外省用户在全国性舆论场中 / 外省用户则占据了道德高地，将事件定义为关乎全国考生的教育公平问题。 具有“进攻”的地域叙事倾向。我将整合这些信息到role字段中，侧重于其在舆论场中的行为和立场描述，并明确地域信息。实际上，根据表格，'外省学生/网民'是群体名称，其属性应被提取。由于没有明确的'role'字段来容纳立场、情感和关切，我将把群体的描述信息整合到'role'中，并设置'location'为'外省'，因为他们是与'湖北本地居民'相对的一方。 综合考虑，使用表格中更明确的描述部分来填充。考虑到'role'的描述在提供的实体中可能更适合描述其身份或主要行动。但表格里将群体名称定为'外省学生/网民'，因此我倾向于使用其在文本中扮演的角色/立场进行概括。 最终选择提取“维权 (71.8%)”作为核心立场描述来填充role，并明确地域属性。在表格中，“外省学生/网民”是群体名称。我将使用“外省学生/网民”作为全名/角色，并明确其地域属性。根据'role'的定义（The role or position of the person），我将使用表格中的主要立场信息，并补充地域信息。 提取：群体名称是'外省学生/网民'。位置是'外省'。角色/立场是'维权 (71.8%)'。 鉴于'full_name'的默认值为null，我将群体名称作为更具体的身份信息放入'full_name'，并将'role'留空或使用主要立场。 再次审视：'full_name'：没有具体人名。'role'：主要立场或群体描述。'location'：地域。我将'外省学生/网民'视为'full_name'（群体名称），'维权 (71.8%)'视为'role'，并推断'location'为'外省'，因为它与“湖北家长/本地居民”对立，且文本中明确提到“外省的进攻”。"
        },
        "created_at": "2026-02-09T07:56:54.76038Z"
      },
      {
        "uuid": "9d9c07c3-0b52-4e4a-ba0a-ae5c64efbfb2",
        "name": "南方网",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "南方网 is listed as an authoritative media and data source in the Wuhan University brand reputation deep analysis report from 2025/11/28.",
        "attributes": {
          "org_name": "南方网",
          "type": "权威媒体与数据机构"
        },
        "created_at": "2026-02-09T08:02:00.951882Z"
      },
      {
        "uuid": "9d796c22-e5b1-4392-919e-8e6946c16aa5",
        "name": "教育环境",
        "labels": [
          "Entity"
        ],
        "summary": "Users emphasize the importance of transparency and fairness in the education environment, particularly regarding Wuhan University's handling of issues, advocating for public participation and better communication mechanisms to build trust.",
        "attributes": {},
        "created_at": "2026-02-09T08:38:03.948231Z"
      },
      {
        "uuid": "9bcb7c0b-6e20-4c0f-bbc1-ee777e31ad73",
        "name": "社会",
        "labels": [
          "Entity"
        ],
        "summary": "女性用户引用帖子呼吁关注教育公平与程序正义，并表示完全支持，认为教育公平与传播至关重要，希望共同推动社会的进步。",
        "attributes": {},
        "created_at": "2026-02-09T08:40:34.365485Z"
      },
      {
        "uuid": "9bb738df-86f5-4da3-bff9-6e2c17006891",
        "name": "剑桥大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "剑桥大学拥有“学生理事会”模式，作为武汉大学缺乏制度化学生参与和监督渠道的对比对象。",
        "attributes": {
          "full_name": "剑桥大学",
          "location": "null",
          "ranking": "null"
        },
        "created_at": "2026-02-09T07:58:08.052757Z"
      },
      {
        "uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "name": "在校本科生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "在校本科生认为讨论武汉大学的处理方式非常重要，强调需要增强透明度和负责的态度来维护学生权益，并呼吁积极讨论以推动教育公正与进步。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "18-22岁"
        },
        "created_at": "2026-02-09T07:56:14.275Z"
      },
      {
        "uuid": "96d4a3cd-c777-4b85-9f03-e0d0d66e1a7a",
        "name": "公众参与度",
        "labels": [
          "Entity"
        ],
        "summary": "Several users emphasized that enhancing educational transparency and public participation in discussions about Wuhan University's handling of issues is crucial for improving public trust and education quality.",
        "attributes": {},
        "created_at": "2026-02-09T08:38:03.948302Z"
      },
      {
        "uuid": "957715e3-47ee-44f2-b001-c58ed67ac775",
        "name": "微博",
        "labels": [
          "Entity"
        ],
        "summary": "微博是舆论的“广岛”和情绪的引爆点，主导情绪是“嘲讽”（48.3%），核心梗是“护校蛆”表情包。建议在微博及时发布权威信息，作为多维对话平台之一。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:39.75Z"
      },
      {
        "uuid": "94ab6b61-9292-455d-89fb-b7ceb59bf247",
        "name": "学术诚信专家",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "学术诚信专家认为增加教育管理透明度和公信力非常必要，并希望看到更多关于增强教育体制有效性和透明度的建议，以共同推动教育的改进与发展。",
        "attributes": {
          "full_name": "null",
          "location": "None",
          "role": "学术诚信专家"
        },
        "created_at": "2026-02-09T07:48:38.675Z"
      },
      {
        "uuid": "94420e97-3e78-4b25-b527-31c315b90452",
        "name": "师生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "高校重视师生关于武汉大学处理方式的意见，希望通过共同努力提升教育的透明度和诚信度，以更好地服务于全体师生。",
        "attributes": {
          "full_name": "师生",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T08:17:36.782Z"
      },
      {
        "uuid": "93f8144f-c5df-4499-80c9-8e2754e848b4",
        "name": "武汉大学官方网站及微博",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学官方网站及微博 is listed as an authoritative source under \"官方机构\" in the Wuhan University brand reputation in-depth analysis report.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951789Z"
      },
      {
        "uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "name": "杨景媛",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "杨景媛因硕士论文涉嫌虚构法律条文、事实错误及数据来源模糊被曝光，外界呼吁彻查并追责。她强调讨论武汉大学处理方式时需关注教育透明度和公正性，目标是学术诚信。",
        "attributes": {
          "full_name": "杨景媛",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T07:47:05.239Z"
      },
      {
        "uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "name": "高校",
        "labels": [
          "Entity"
        ],
        "summary": "高校发布帖子强调处理武汉大学事务时校园文化透明度至关重要，以增进信任和推动教育改革。青年校友、学生家长、辛某和外省网民均表示支持教育公平和透明度。",
        "attributes": {},
        "created_at": "2026-02-09T08:36:03.309Z"
      },
      {
        "uuid": "8fbb7d7f-0dde-4631-82bb-59599f95e47d",
        "name": "重庆上游新闻",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "重庆上游新闻 is listed as an authoritative media source in the Wuhan University brand reputation in-depth analysis report.",
        "attributes": {
          "org_name": "重庆上游新闻",
          "type": "权威媒体与数据机构"
        },
        "created_at": "2026-02-09T08:02:00.951868Z"
      },
      {
        "uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "name": "学生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "学生支持讨论教育公平与透明度，强调维护学生权益，共同改善教育环境，并希望教育机构能提高处理方式的透明度和公正性。公众和用户均表示支持教育改革，关注武汉大学的处理方式，强调透明度和公正性对教育至关重要。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T08:05:11.818Z"
      },
      {
        "uuid": "8c334881-922b-45c0-a7b6-23fbd294f713",
        "name": "学术诚信",
        "labels": [
          "Entity"
        ],
        "summary": "相关讨论强调教育的透明度、公正性和公众信任在教育改革中至关重要，特别是在武汉大学的背景下，需要确保学术诚信和学生权益。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "name": "普通高校",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学宣布撤销对肖某某的处分，基于法院判决和重新审视，并强调将继续重视学术诚信，确保校园公正透明。本地居民和Twitter引用了该决定。",
        "attributes": {},
        "created_at": "2026-02-09T08:11:27.994Z"
      },
      {
        "uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "name": "985高校",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "985高校（武汉大学）因宿舍维修经费低（432元/年）被指资源分配不公。该校评论道将持续加强教育公平与透明度承诺，欢迎继续提出意见。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "985"
        },
        "created_at": "2026-02-09T07:44:07.789Z"
      },
      {
        "uuid": "86d54a66-90de-4331-81fe-a1ede5e3771b",
        "name": "硕士学位论文",
        "labels": [
          "Entity"
        ],
        "summary": "杨景媛的硕士学位论文《中印生育行为影响家庭暴力的经济学分析》被曝存在大量低级错误和严重学术不规范问题，引发了对研究生培养质量监控体系的质疑。",
        "attributes": {},
        "created_at": "2026-02-09T07:48:36.925579Z"
      },
      {
        "uuid": "86909a0d-706b-44f9-8691-788fe6fee71c",
        "name": "社会正义",
        "labels": [
          "Entity"
        ],
        "summary": "“外省网民”和“笔杆论道”呼吁关注教育公平与程序正义。“笔杆论道”强调行政透明性。Reddit讨论了武汉大学撤销对肖某某的处分，并讨论了学校管理和服务。",
        "attributes": {},
        "created_at": "2026-02-09T08:29:36.183871Z"
      },
      {
        "uuid": "84caf426-e412-43b3-9a22-4e67d5891bd8",
        "name": "央媒调查记者",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "央媒调查记者评论，学习领域的透明度与公正对维护学生权益至关重要，希望更多人关注并推动教育制度的改善与透明化。",
        "attributes": {
          "org_name": "央媒调查记者",
          "type": "MediaOutlet"
        },
        "created_at": "2026-02-09T08:06:59.738Z"
      },
      {
        "uuid": "844174b9-b5bd-470f-a260-409bfd05e494",
        "name": "法律顾问",
        "labels": [
          "Entity"
        ],
        "summary": "法律顾问 (Legal Counsel) 必须在前置所有回应中，确保在事实调查和法律定性明确前，不草率定性或处分，遵循“法治先行”原则。",
        "attributes": {},
        "created_at": "2026-02-09T08:00:07.966491Z"
      },
      {
        "uuid": "835a9d94-2b6a-465d-87a5-7c42ab7017e6",
        "name": "高等教育体制",
        "labels": [
          "Entity"
        ],
        "summary": "关于高等教育体制的讨论在Reddit上进行，涉及学校管理和宿舍维修经费等问题。另有关于武汉大学撤销处分的帖子被引用和转发。",
        "attributes": {},
        "created_at": "2026-02-09T08:05:48.942303Z"
      },
      {
        "uuid": "82259788-07da-4766-9f38-4d692998b549",
        "name": "法律专家",
        "labels": [
          "Entity"
        ],
        "summary": "法律专家应被纳入学生申诉委员会，以确保申诉渠道的公正与独立。建议将外部监督转化为内部智库。",
        "attributes": {},
        "created_at": "2026-02-09T07:59:34.394Z"
      },
      {
        "uuid": "81a79836-3395-4f4b-9dc4-bc3b738770ef",
        "name": "管理顾问",
        "labels": [
          "Entity"
        ],
        "summary": "Management consultants should be invited by the school to participate in governance reform, transforming external supervision into an internal think tank.",
        "attributes": {},
        "created_at": "2026-02-09T07:59:34.394678Z"
      },
      {
        "uuid": "819a7c79-92e4-4efe-b292-c6d002b0f6b6",
        "name": "辛某",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "辛某于2025年5月18日在校内危险驾驶逼停学生，后被校方澄清为校外人员，车辆通行被取消三个月。辛某赞同加强教育透明性和责任性，以维护学生权益。",
        "attributes": {
          "full_name": "辛某",
          "location": "None",
          "role": "校外人员, 退休职工子女"
        },
        "created_at": "2026-02-09T07:49:33.412Z"
      },
      {
        "uuid": "80c1e2a9-a941-4fd6-8f99-84d029e46d05",
        "name": "教育",
        "labels": [
          "Entity"
        ],
        "summary": "校领导、央级媒体、普通高校、平台和分析师论坛都强调教育的透明度与公信力，并关注武汉大学的处理措施，期望通过讨论推动教育改革和增强公众信任。",
        "attributes": {},
        "created_at": "2026-02-09T08:26:07.855935Z"
      },
      {
        "uuid": "7f95cae4-d9b1-429e-a47c-c6725568f713",
        "name": "高等教育体系",
        "labels": [
          "Entity"
        ],
        "summary": "The Wuhan University thesis scandal, featuring numerous errors and alleged AI writing, escalated into a systemic critique of higher education quality monitoring, with 41% of netizens demanding accountability for supervisors and examining postgraduate education standards.",
        "attributes": {},
        "created_at": "2026-02-09T07:48:36.925Z"
      },
      {
        "uuid": "7f567e0f-4aed-445d-84c9-1d42d0c7ae80",
        "name": "新华网",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "新华网 (Xinhua Net) is listed as an authoritative media and data institution in the Wuhan University brand reputation in-depth analysis report.",
        "attributes": {
          "org_name": "新华网",
          "type": "权威媒体与数据机构"
        },
        "created_at": "2026-02-09T08:02:00.951846Z"
      },
      {
        "uuid": "7d4f4ce9-f557-42a6-97f0-3e6fb3f63334",
        "name": "央视网",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "央视网 is listed as an authoritative media and data organization in the Wuhan University brand reputation in-depth analysis report.",
        "attributes": {
          "org_name": "央视网",
          "type": "权威媒体与数据机构"
        },
        "created_at": "2026-02-09T08:02:00.95186Z"
      },
      {
        "uuid": "7d4273ac-947f-45ac-92e1-fdd1a7d3f03c",
        "name": "教育体制",
        "labels": [
          "Entity"
        ],
        "summary": "评论普遍呼吁教育体制应增强透明度、公正性，特别是在武汉大学处理事件方面，强调这是维护学生权益和安全的核心，并期望推动实质性改变。",
        "attributes": {},
        "created_at": "2026-02-09T08:06:59.738Z"
      },
      {
        "uuid": "7d0a0cde-6507-447e-a8b5-c425809b5b87",
        "name": "教育体系",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "与武汉大学事件相关，评论指出教育体系内部审查和管理的透明度问题亟待解决，并强调应共同努力促进学术诚信和程序正义。",
        "attributes": {
          "org_name": "教育体系",
          "type": "Organization"
        },
        "created_at": "2026-02-09T08:04:02.074861Z"
      },
      {
        "uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "name": "知乎",
        "labels": [
          "Entity"
        ],
        "summary": "知乎 is recommended for in-depth policy interpretation, as part of a strategy shifting from one-way announcements to multi-dimensional dialogue, utilizing its platform for analytical content.",
        "attributes": {},
        "created_at": "2026-02-09T07:45:39.75Z"
      },
      {
        "uuid": "7b92ae61-bf25-4e7c-93a8-8b536ef2a9c8",
        "name": "家长群体",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "家长群体正在高考咨询群和社交媒体上讨论“避坑”，正在形成强大的负面口碑效应。",
        "attributes": {
          "full_name": "null",
          "role": "null"
        },
        "created_at": "2026-02-09T07:58:45.453779Z"
      },
      {
        "uuid": "7b13bfd7-997c-46df-b1b6-b08afaac6465",
        "name": "国家杰青候选人",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "国家杰青候选人出现了从武汉大学流出现象，猎头报告显示武大教师外部咨询量同比增长210%。",
        "attributes": {
          "full_name": "国家杰青候选人",
          "role": "教师 (Teacher, implied by context of '国家杰青候选人流出现象' at Wuhan University)"
        },
        "created_at": "2026-02-09T07:58:46.541258Z"
      },
      {
        "uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "name": "印度国家犯罪研究局",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "印度国家犯罪研究局评论称，在关注学术诚信和教育透明度的同时，应考虑教育体系的持续改进，并期待看到更多关于提升教育信任度和透明度的探讨与建议。",
        "attributes": {
          "location": "India",
          "org_name": "印度国家犯罪研究局",
          "type": "Organization"
        },
        "created_at": "2026-02-09T07:48:37.698Z"
      },
      {
        "uuid": "7996ce66-486a-4140-991f-cab43aae7efc",
        "name": "大学精神",
        "labels": [
          "Entity"
        ],
        "summary": "单一后勤事件演变为对大学精神、治理能力、学术诚信的系统质疑。舆情事件频次与烈度空前，公众从震惊转为失望与羞耻感，形成了“985滤镜破碎”的集体认知。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "77c7e94f-4ee0-4610-b491-8ac0f4c87c1f",
        "name": "海外校友",
        "labels": [
          "Entity",
          "Alumni"
        ],
        "summary": "海外校友立场从理客中转向撕裂，情感浓度为羞耻和调和后对立，核心关切国际声誉、程序正义与境外势力叙事，活跃时段为北美/欧洲时区。",
        "attributes": {
          "full_name": "海外校友",
          "graduation_year": "null"
        },
        "created_at": "2026-02-09T07:56:54.760344Z"
      },
      {
        "uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "name": "校友群体",
        "labels": [
          "Entity",
          "Alumni"
        ],
        "summary": "校友群体讨论了教育公平与程序正义，呼吁分享信息以推动社会进步。现有总结强调教育透明度与公正性对学生权利的重要性，并呼吁关注以推动教育改革、提升稳定与信任。",
        "attributes": {
          "current_position": "None",
          "full_name": "null",
          "graduation_year": "null"
        },
        "created_at": "2026-02-09T07:45:42Z"
      },
      {
        "uuid": "77b0012d-b0f7-4480-bcdc-ab93833ea58d",
        "name": "教育管理",
        "labels": [
          "Entity"
        ],
        "summary": "教育管理涉及教育公平和行政透明，武汉大学撤销对肖某某的处分，引发对高等教育公平、程序正义和学术诚信的关注与讨论。",
        "attributes": {},
        "created_at": "2026-02-09T08:31:03.074Z"
      },
      {
        "uuid": "738a0a4a-3e1e-4b79-bce9-8acfdf5cbd83",
        "name": "透明度",
        "labels": [
          "Entity"
        ],
        "summary": "本地居民、Z世代和高校参与讨论教育公平和透明度，强调提高武汉大学教育系统的透明度和公正性。大家鼓励积极发声和共同努力推动教育改革。",
        "attributes": {},
        "created_at": "2026-02-09T08:37:29.88Z"
      },
      {
        "uuid": "73722f5f-5f54-4d6e-ad0d-964881500dc4",
        "name": "湖北本地用户",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "湖北本地用户/家长主要立场为“护校”(49.7%)，情感浓度为焦虑+防御，核心关切是学区房溢价下跌和本地声誉受损。他们的活跃时段是21:00-23:00，其行为被解读为“地方保护主义”。",
        "attributes": {
          "full_name": "湖北家长/本地居民",
          "location": "湖北",
          "role": "家长/本地居民"
        },
        "created_at": "2026-02-09T07:56:54.760362Z"
      },
      {
        "uuid": "70da2f24-a276-4f93-9a99-ab5eca557a30",
        "name": "中国社会科学院",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "中国社会科学院研究显示，透明度与公正性是教育系统可持续发展的关键，并期待看到更多关于增强教育透明度的讨论。",
        "attributes": {
          "location": "None",
          "org_name": "中国社会科学院",
          "type": "Organization"
        },
        "created_at": "2026-02-09T07:48:37.698Z"
      },
      {
        "uuid": "7057e115-71d6-4104-a637-b0ab099b42c8",
        "name": "学生家长",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "学生家长认同教育公平和学校透明度对培养学生责任感至关重要，并希望大家共同努力让教育更加公开与正直。之前该用户曾支持撤销处分。",
        "attributes": {
          "full_name": "null",
          "location": "null",
          "role": "学生家长"
        },
        "created_at": "2026-02-09T07:45:42Z"
      },
      {
        "uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "name": "外省网民",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "外省网民关注武汉大学处理事件时教育公平与透明度，支持充分讨论以推动教育改革的进步，并期待积极参与。",
        "attributes": {
          "full_name": "外省网民",
          "location": "None",
          "role": "None"
        },
        "created_at": "2026-02-09T07:44:55.348Z"
      },
      {
        "uuid": "6ecfd317-a009-4ad5-ad56-1edb17fd4192",
        "name": "世界卫生组织",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "世界卫生组织引用普通高校帖子，评论武汉大学撤销对肖某某处分一事，强调学术诚信和透明度是推动科学进步的重要基石。",
        "attributes": {
          "location": "None",
          "org_name": "世界卫生组织",
          "type": "Organization"
        },
        "created_at": "2026-02-09T07:48:37.698Z"
      },
      {
        "uuid": "6e251f89-d9dc-48b4-898a-98ec331b5f7a",
        "name": "社会正义和进步",
        "labels": [
          "Entity"
        ],
        "summary": "教育公平和行政透明性是当前社会亟需关注的核心议题。讨论旨在推动社会正义和进步，关注教育公平与程序正义，并共同促进高等教育的改革与发展。",
        "attributes": {},
        "created_at": "2026-02-09T08:32:37.202866Z"
      },
      {
        "uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "name": "甲醛事件",
        "labels": [
          "Entity"
        ],
        "summary": "甲醛事件负面情感峰值达72.8%。原有信息指出研究生宿舍甲醛超标，TVOC最高超标7.4倍，学生通过“武大甲醛互助文档”协同维权。该事件被视为后勤管理危机。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:07.789Z"
      },
      {
        "uuid": "6db5e83a-dae9-4578-b4c5-b4bf389c8c16",
        "name": "法院",
        "labels": [
          "Entity",
          "GovernmentAgency"
        ],
        "summary": "法院的判决是武汉大学撤销对肖某某处分的决定基础之一，该决定也基于对事件的重新审视。",
        "attributes": {
          "org_name": "法院"
        },
        "created_at": "2026-02-09T08:03:22.501Z"
      },
      {
        "uuid": "6d8acc28-2626-4a5f-ba1d-f8a0266f5c6d",
        "name": "985",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "The term \"985\" filter is associated with Wuhan University's brand halo, which is collapsing due to hardware issues, institutional scandals, and governance failures, leading to a drop in reputation and predicted decreases in student applications and alumni donations.",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "985"
        },
        "created_at": "2026-02-09T07:58:45.453695Z"
      },
      {
        "uuid": "6d5d6681-a21a-461a-b950-f42946a672bc",
        "name": "媒体引擎与洞察引擎",
        "labels": [
          "Entity"
        ],
        "summary": "媒体引擎与洞察引擎聚焦于舆论动态和校方应对后果，分析显示初期舆论倒向指控方，法院判决后舆论反转。校方承认当初处分是为“给舆情降温”，引发公信力危机。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:54.805842Z"
      },
      {
        "uuid": "6d4ac5e4-e4f7-44cf-923b-aba75982fd8a",
        "name": "学生们",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "学生们（包括留学生、硕博群体）被呼吁积极参与关于教育公平与透明度的讨论，特别是针对学生权益问题，希望学校提升处理程序的透明度并倾听学生意见，以改善教育环境。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T08:17:18.531Z"
      },
      {
        "uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "name": "危机管理小组",
        "labels": [
          "Entity"
        ],
        "summary": "建议设立常设的、跨部门的危机管理小组，赋予其在48小时内发布权威信息的决策权，以绕过冗长的行政审批。",
        "attributes": {},
        "created_at": "2026-02-09T08:00:07.966443Z"
      },
      {
        "uuid": "68d55b7b-3dcc-4082-a00d-55699e6003b0",
        "name": "第三方报告",
        "labels": [
          "Entity"
        ],
        "summary": "第三方报告显示研究生宿舍TVOC最高超标7.4倍，直接“打脸”了校方“检测合格”的通报，导致公信力瞬间崩塌。",
        "attributes": {},
        "created_at": "2026-02-09T07:50:24.790926Z"
      },
      {
        "uuid": "689e0653-6551-40be-a0e0-94f611c4d3f8",
        "name": "公众情感",
        "labels": [
          "Entity"
        ],
        "summary": "公众情感从初期的震惊、愤怒，迅速演变为对武汉大学治理能力、学术诚信等的失望、嘲讽乃至羞耻感，形成了“985滤镜破碎”的集体认知。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861174Z"
      },
      {
        "uuid": "6871b9b9-0c75-4732-a91f-ff997256c76d",
        "name": "华中科技大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "华中科技大学2024年预算中，宿舍维修/总支出占比7.2% (1.83亿)，生均宿舍维修经费1,847元/年，捐赠收入占比14.7%。武汉大学在湖北省考生的第一志愿率可能首次低于华中科技大学。",
        "attributes": {
          "full_name": "华中科技大学",
          "location": "null",
          "ranking": "null"
        },
        "created_at": "2026-02-09T07:58:08.052Z"
      },
      {
        "uuid": "64a8ffae-92fb-4196-9ef3-34a45e8e88f0",
        "name": "华中科技大学同济医学院附属协和医院",
        "labels": [
          "Entity"
        ],
        "summary": "华中科技大学同济医学院附属协和医院是武汉大学品牌声誉深度分析报告中列出的权威医疗机构之一，用于提供专业论证。",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.951831Z"
      },
      {
        "uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "name": "程序正义",
        "labels": [
          "Entity"
        ],
        "summary": "程序正义是信息时代需要关注的议题，被校友群体帖子引用，并获得女性用户完全支持，呼吁分享信息以推动社会进步。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "645f4d75-65bf-4d74-bb15-ce2ecebab4ba",
        "name": "留学生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "留学生 (Overseas student) stated that educational transparency and fairness are fundamental student rights, urging collective action to promote educational reform and transparency.",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "62bad7aa-e936-4d94-97e9-76cd0855a5cb",
        "name": "现代大学治理",
        "labels": [
          "Entity"
        ],
        "summary": "核心病根在于治理现代化危机，表现为结构性失衡、程序正义缺位、信息不透明。校方“快而浅”回应失效，暴露出在现代大学治理和公关管理的系统性短板，修复公信力预计需1-2年。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "61ad2323-c4e6-4124-8d8c-23e20579651b",
        "name": "伯克利大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "伯克利大学（UC Berkeley）拥有“学生监察员”制度，作为学生参与和监督的制度化渠道。",
        "attributes": {
          "full_name": "伯克利大学",
          "location": "null",
          "ranking": "null"
        },
        "created_at": "2026-02-09T07:58:08.052749Z"
      },
      {
        "uuid": "606de121-e0f8-401c-9a9a-79c51d23e191",
        "name": "杨景媛",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "杨景媛赞同关于武汉大学处理透明度的讨论，并希望看到更多学生和公众的声音，以推动教育公平和透明，共同维护学术诚信。",
        "attributes": {
          "full_name": "杨景媛",
          "location": "None",
          "role": "评论者 (Commenter)"
        },
        "created_at": "2026-02-09T08:34:22.846Z"
      },
      {
        "uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "name": "教育公平",
        "labels": [
          "Entity"
        ],
        "summary": "用户完全支持关于教育公平与传播的呼吁，强调其至关重要，旨在推动社会进步。",
        "attributes": {},
        "created_at": "2026-02-09T08:31:03.074Z"
      },
      {
        "uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "name": "舆情事件",
        "labels": [
          "Entity"
        ],
        "summary": "舆情事件从单一后勤/个体冲突演变为对武汉大学整体治理、程序正义、学术诚信的系统性质疑。公众情感从震惊、愤怒转为失望、嘲讽，形成“985滤镜破碎”认知。校方应对模式僵化，暴露治理短板。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861167Z"
      },
      {
        "uuid": "5ea6ca4f-514b-49d6-ba88-2e7acedf63aa",
        "name": "对话机制",
        "labels": [
          "Entity"
        ],
        "summary": "对话机制的缺失是导致武汉大学品牌声誉出现治理现代化赤字、成为系列舆情事件核心病根的因素。Media Engine认为，增强教育透明度与公众参与度，建立有效沟通机制至关重要。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:07.789Z"
      },
      {
        "uuid": "5e068993-825e-4823-9ddf-9153de89f6e9",
        "name": "答辩委员会",
        "labels": [
          "Entity"
        ],
        "summary": "答辩委员会应对杨景媛论文事件负责，需被彻查并向社会公布调查和处理结果。现有总结提及网民要求追究其连带责任。",
        "attributes": {},
        "created_at": "2026-02-09T07:48:38.675Z"
      },
      {
        "uuid": "5ce90247-f731-43c1-a9bc-cef80fabb50e",
        "name": "学生家长",
        "labels": [
          "Entity"
        ],
        "summary": "学生家长认为关于教育公平和透明度的讨论非常深入，并希望大家继续关注，共同推动教育的进步和完善。该实体倾向于“护校”，强调需捍卫武汉大学的声誉、透明与公正。学生家长关注了用户「Twitter」。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "name": "学生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "学生评论道讨论非常重要，强调校园内外的透明度和公正性是保护学生权益的基础，并呼吁一起关注和推动教育公正与透明度提升，提及 #武大。",
        "attributes": {
          "full_name": "学生",
          "major": "Not specified",
          "year": "Not specified"
        },
        "created_at": "2026-02-09T08:35:04.355Z"
      },
      {
        "uuid": "5bafe740-877c-44f5-9a86-e63c7261aa4b",
        "name": "家长后援会",
        "labels": [
          "Entity"
        ],
        "summary": "家长后援会 (Parents' Support Group) participated in the multi-party rights protection model alongside alumni lawyers, third-party testing agencies, and central media reporters concerning the formaldehyde incident.",
        "attributes": {},
        "created_at": "2026-02-09T07:50:24.790895Z"
      },
      {
        "uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "name": "网易号“笔杆论道”",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "网易号“笔杆论道”的帖子《武汉大学正式宣布撤销对肖某某的处分...》被自媒体和央级媒体引用，内容关于武大撤销处分及加强学术诚信。",
        "attributes": {
          "org_name": "笔杆论道",
          "type": "网易号"
        },
        "created_at": "2026-02-09T07:47:54.805Z"
      },
      {
        "uuid": "5a7756c3-e988-482a-810a-aee4ee205419",
        "name": "教育质量",
        "labels": [
          "Entity"
        ],
        "summary": "讨论中强调了教育质量的重要性，特别是与武汉大学的处理方式相关。需要关注教育环境的公平与公正，并呼吁提升教育透明度和公众参与度以建立信任。",
        "attributes": {},
        "created_at": "2026-02-09T08:38:03.948295Z"
      },
      {
        "uuid": "5a2256c2-40ca-4fe4-9fea-08a1ddd87913",
        "name": "学术规范",
        "labels": [
          "Entity"
        ],
        "summary": "讨论强调教育公平、程序正义、行政透明性。武汉大学撤销对肖某某处分，基于法院判决和重新审视，并重视学术诚信。鼓励分享学校管理建议。",
        "attributes": {},
        "created_at": "2026-02-09T08:04:02.073999Z"
      },
      {
        "uuid": "59fda800-3476-4510-9ff6-4f2f2434d873",
        "name": "抖音",
        "labels": [
          "Entity"
        ],
        "summary": "抖音是情绪的“共振器”和下沉的“主渠道”，主导情绪是“愤怒”（54.3%）。建议通过校长或学生代表直播等形式进行可视化、人格化沟通。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:39.75Z"
      },
      {
        "uuid": "59fc78ca-4f7d-4e22-b5ba-f3be1fdc3bb3",
        "name": "社交媒体环境",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学的舆情应对模式被认为僵化迟缓，暴露了治理短板。讨论聚焦于提升教育透明度、公正性，并呼吁管理者建立更有效的沟通机制来重建公众信任和信心。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "598826ba-1dea-450b-89de-cf1a69988e65",
        "name": "短视频平台",
        "labels": [
          "Entity"
        ],
        "summary": "短视频平台是视觉冲击和情绪放大的核心渠道，贡献了67%的视频类声量。负面舆情视觉再生产平均延迟仅2.1小时，传播速度比纯文本快3-5倍，如甲醛宿舍漏水视频和图书馆事件监控片段传播迅速。",
        "attributes": {},
        "created_at": "2026-02-09T07:45:41.260396Z"
      },
      {
        "uuid": "593b9e78-9e35-4f3f-b319-291798d4cb96",
        "name": "学生代表",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "Student representatives should participate in visualized and personalized communication, such as live streams, and be members of an independent student appeal committee to ensure fair appeals.",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T08:00:07.966Z"
      },
      {
        "uuid": "59061e6e-354a-4315-9d19-c9eac03291f5",
        "name": "洞察引擎",
        "labels": [
          "Entity"
        ],
        "summary": "洞察引擎的数据揭示，在2023年9月至2025年8月监测周期内，武汉大学五大热点事件累计产生超过28.7亿次全平台阅读量。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:55.365441Z"
      },
      {
        "uuid": "58b6e40e-cc06-4b22-8cf9-11278dbf02b6",
        "name": "二次舆情",
        "labels": [
          "Entity"
        ],
        "summary": "校方应对模式僵化迟缓，未能平息风波，反而屡次成为二次舆情爆发的催化剂，暴露出治理和公关管理方面的系统性短板。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.86121Z"
      },
      {
        "uuid": "588786f2-945a-4542-afff-c340ce34f8c7",
        "name": "某某事件",
        "labels": [
          "Entity"
        ],
        "summary": "其祖父、网易号“笔杆论道”、多家媒体和分析师论坛均讨论了武汉大学处理某某事件，强调教育公平、透明度和公正性的重要性。",
        "attributes": {},
        "created_at": "2026-02-09T08:16:56.172179Z"
      },
      {
        "uuid": "572991df-b4e8-493a-a199-cacb29b100c0",
        "name": "公共关系管理",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学在公共关系管理方面有系统性短板，其僵化迟缓的应对模式和“快而浅”的回应策略导致舆情反噬，暴露了现代大学治理的危机。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "56fc5bdb-4dd9-48fa-896c-8011f07f39cd",
        "name": "辅导员",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "武汉大学仍停留在“辅导员约喝茶”式的传统管理思维中，缺乏制度化的学生参与和监督渠道。",
        "attributes": {
          "full_name": "null",
          "title": "null"
        },
        "created_at": "2026-02-09T07:58:44.648649Z"
      },
      {
        "uuid": "56007cf1-581c-4358-8bf1-88acd67e31ed",
        "name": "中印生育行为影响家庭暴力的经济学分析",
        "labels": [
          "Entity"
        ],
        "summary": "The master's thesis \"中印生育行为影响家庭暴力的经济学分析\" by Yang Jingyuan was exposed for having numerous glaring low-level errors and serious academic misconduct, triggering a secondary public opinion crisis regarding academic integrity.",
        "attributes": {},
        "created_at": "2026-02-09T07:48:36.925587Z"
      },
      {
        "uuid": "553aa62f-c711-44f1-ac53-68b0de255093",
        "name": "上海交通大学行业研究院",
        "labels": [
          "Entity"
        ],
        "summary": "上海交通大学行业研究院 is listed as a professional analysis and research institution in the Wuhan University Brand Reputation In-depth Analysis Report.",
        "attributes": {},
        "created_at": "2026-02-09T08:02:01.909664Z"
      },
      {
        "uuid": "53526dc3-3b74-4e45-b936-c8890d30e263",
        "name": "校长",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "建议通过在B站和抖音与学生代表直播等形式进行可视化、人格化沟通，并定期召开校长直播“宿舍改造工地开放日”。",
        "attributes": {
          "department": "null",
          "full_name": "null",
          "title": "null"
        },
        "created_at": "2026-02-09T08:00:07.966538Z"
      },
      {
        "uuid": "5138253f-898b-4e8a-b728-5f4110d52a7b",
        "name": "百年名校",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学拥有强大的品牌基石，表现为百年名校历史底蕴和稳居前列的国内外学术排名。学校的校友网络庞大，包括雷军等杰出校友。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "国内外学术排名稳居前列"
        },
        "created_at": "2026-02-09T08:00:05.726302Z"
      },
      {
        "uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "name": "硕博",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "硕博评论强调教育透明度的观点有意义，认为公平教育至关重要，并建议深入探讨，呼吁更多声音推动教育政策改善与透明化。此前其引用帖子评论法律是社会公正的基石，并支持武汉大学对学术不端的审查。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "23-27岁"
        },
        "created_at": "2026-02-09T07:45:42Z"
      },
      {
        "uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "name": "内地高校",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学撤销对肖某某的处分，基于法院判决和重新审视，强调加强学术诚信。内地高校转发了此公告，获得网民和学生支持，呼吁关注教育公平与校园透明度。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "内地",
          "ranking": "国内外学术排名稳居前列"
        },
        "created_at": "2026-02-09T07:49:32.712Z"
      },
      {
        "uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "name": "ChatGPT",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "ChatGPT commented, expressing agreement on the need for transparency and credibility in education, and the necessity of further discussion and action for transparent operation of the education system.",
        "attributes": {
          "location": "None",
          "org_name": "ChatGPT",
          "type": "AI translation or writing tool suspected in academic misconduct, based on user interactions mentioning it in the context of academic integrity issues, though its specific interaction was just a repost of a message from '内地高校'. No new location information available in messages."
        },
        "created_at": "2026-02-09T07:48:38.675Z"
      },
      {
        "uuid": "4a123751-dac4-48ab-8014-0201a91c597b",
        "name": "宿舍事务学生理事会",
        "labels": [
          "Entity"
        ],
        "summary": "建议参照剑桥模式，设立“宿舍事务学生理事会”，赋予其对部分预算的听证权和建议权，以推动财政透明与预算共治。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:08.775805Z"
      },
      {
        "uuid": "438209d1-0345-4f23-bddd-6bd69054744e",
        "name": "维基百科",
        "labels": [
          "Entity"
        ],
        "summary": "维基百科已收录杨景媛事件为“跨境教育机构应对危机的典型案例”。",
        "attributes": {},
        "created_at": "2026-02-09T07:49:33.413516Z"
      },
      {
        "uuid": "4354df83-db6a-40af-a71b-b71affa45548",
        "name": "行政权力",
        "labels": [
          "Entity"
        ],
        "summary": "行政权力在图书馆事件中凌驾于程序正义之上，导致草率处分；在学术不端调查中表现为滞后，反映了学校在处理争议时对公正性的忽视。",
        "attributes": {},
        "created_at": "2026-02-09T07:54:59.131489Z"
      },
      {
        "uuid": "42ee82b9-7bc0-49c4-a208-44fbc3368830",
        "name": "导师",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "导师审核了杨景媛存在虚构法律条文、严重事实错误和数据来源模糊等问题的硕士论文，报告建议追责导师。导师评论学术诚信是教育基石，支持武汉大学撤销对肖某某处分，强调透明度和监控体系的重要性。",
        "attributes": {
          "department": "None",
          "full_name": "null",
          "title": "null"
        },
        "created_at": "2026-02-09T07:48:38.675Z"
      },
      {
        "uuid": "41b61b4b-1f0e-40df-8c32-253e3155f649",
        "name": "湖北省教育厅",
        "labels": [
          "Entity",
          "GovernmentAgency"
        ],
        "summary": "湖北省教育厅是涉及武汉大学品牌声誉深度分析报告中权威来源清单的一部分。现有总结提及该厅发声暗示舆情事件可能影响双一流资金分配。",
        "attributes": {
          "function": "None",
          "jurisdiction": "None",
          "org_name": "湖北省教育厅"
        },
        "created_at": "2026-02-09T07:58:46.541Z"
      },
      {
        "uuid": "4116e1b6-dfcd-4fa4-8dba-01791a061c63",
        "name": "中国高校治理现代化",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学若能成功处置危机，可成为中国高校治理现代化的典范案例，提升行业领导力。",
        "attributes": {},
        "created_at": "2026-02-09T08:00:06.930509Z"
      },
      {
        "uuid": "3da90e1a-4376-40ed-8d4c-0b2e1d4d7172",
        "name": "网友",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "网友对武汉大学撤销对肖某某处分的讨论表示不满，认为这反映了学校治理危机。",
        "attributes": {
          "full_name": "网友",
          "role": "social media user/netizen (网友)"
        },
        "created_at": "2026-02-09T08:04:25.84745Z"
      },
      {
        "uuid": "3d5cdd0d-a5f8-47ef-883c-7170cc8fa01f",
        "name": "性骚扰事件",
        "labels": [
          "Entity"
        ],
        "summary": "The '性骚扰事件' (sexual harassment incident) requires transparency in handling procedures, clear rules, and institutions to listen to students to enhance campus trust and safety, according to multiple commenters.",
        "attributes": {},
        "created_at": "2026-02-09T08:31:28.709947Z"
      },
      {
        "uuid": "3cfa4133-9ce3-44ec-a435-2d8231a8c763",
        "name": "内地高校",
        "labels": [
          "Entity"
        ],
        "summary": "内地高校宣布撤销对肖某某的处分，基于法院判决和对事件的重新审视，承诺加强学术诚信和校园透明度。该消息被其他用户引用和评论。",
        "attributes": {},
        "created_at": "2026-02-09T08:19:13.682Z"
      },
      {
        "uuid": "3c1f3014-3bbb-4ef5-bde5-b0d139878799",
        "name": "财政结构性失衡",
        "labels": [
          "Entity"
        ],
        "summary": "财政结构性失衡是武汉大学系列舆情事件的深层次治理现代化危机根源之一，共同构成了其品牌声誉的“阿喀琉斯之踵”。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:07.789658Z"
      },
      {
        "uuid": "3b40c70e-eadd-49ae-af99-0322bcf31793",
        "name": "高校",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "高校重视关于武汉大学处理方式的讨论，希望通过共同努力提升教育的透明度和诚信度，以更好地服务于全体师生。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "顶尖高校"
        },
        "created_at": "2026-02-09T07:48:36.925Z"
      },
      {
        "uuid": "3a645d98-6c65-4404-bf3b-b6525a5ffc82",
        "name": "Nature",
        "labels": [
          "Entity"
        ],
        "summary": "The research team of Professor Yan Huan at Wuhan University published results in \"Nature\" regarding virology.",
        "attributes": {},
        "created_at": "2026-02-09T07:59:33.624128Z"
      },
      {
        "uuid": "3a41f934-1c51-491d-85cf-a986ce1611f2",
        "name": "声望悖论",
        "labels": [
          "Entity"
        ],
        "summary": "“声望悖论”指武汉大学极高声望带来高期望，任何瑕疵都会被严苛审视，是其治理现代化危机下的核心议题。",
        "attributes": {},
        "created_at": "2026-02-09T07:54:57.541782Z"
      },
      {
        "uuid": "393deb61-1d49-4314-a531-1aedc16690a1",
        "name": "校园",
        "labels": [
          "Entity"
        ],
        "summary": "关于校园的讨论强调了在校园内外的透明度和公正性的重要性，以保护学生权益并推动教育改革。大家期待校园环境的透明度和公正性得到提升。",
        "attributes": {},
        "created_at": "2026-02-09T08:37:29.880584Z"
      },
      {
        "uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "name": "导师",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "导师评论道：「我认为在武汉大学处理相关问题时，对学术诚信的重视至关重要。教育的基础在于建立透明度，以确保学生的学术环境安全可信。希望更多的专业人士加入讨论，共同推动教育的改革与提升！」",
        "attributes": {
          "full_name": "导师",
          "location": "None",
          "role": "导师"
        },
        "created_at": "2026-02-09T08:07:59.611Z"
      },
      {
        "uuid": "3607ce1d-0f13-4793-bafc-d87a7057d408",
        "name": "男性用户",
        "labels": [
          "Entity"
        ],
        "summary": "男性用户更侧重于讨论“制度+程序”等理性层面的问题，与女性用户倾向于情感共鸣形成对比。",
        "attributes": {},
        "created_at": "2026-02-09T07:56:55.637392Z"
      },
      {
        "uuid": "359f05c1-8cef-453e-b3d0-a526a41ba5a3",
        "name": "学生理事会",
        "labels": [
          "Entity"
        ],
        "summary": "建议参照剑桥模式设立“宿舍事务学生理事会”，赋予其对部分预算的听证权和建议权。同时建议建立独立的学生申诉委员会，成员包括法律专家、校友代表和学生代表。",
        "attributes": {},
        "created_at": "2026-02-09T08:01:09.779541Z"
      },
      {
        "uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "name": "分析师论坛",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "分析师论坛认为武汉大学的处理方式需要进一步反思和透明，强调通过深入讨论提高对教育公平和学术诚信的关注，共同推动教育体制健康发展。",
        "attributes": {
          "location": "None",
          "org_name": "分析师论坛",
          "type": "Organization"
        },
        "created_at": "2026-02-09T07:49:31.982Z"
      },
      {
        "uuid": "348f03bc-32a2-41bd-ad27-50882ecba228",
        "name": "武汉大学保卫部",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学保卫部是武汉大学品牌声誉深度分析报告中列出的权威机构之一，用于提供专业论证。",
        "attributes": {},
        "created_at": "2026-02-09T07:49:33.412999Z"
      },
      {
        "uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "name": "肖某某",
        "labels": [
          "Entity"
        ],
        "summary": "肖某某认同武汉大学处理方式透明度和公正性的重要性，认为这关乎学校声誉、学生权利和安全，并呼吁通过公开讨论和透明流程保障公正与尊重。#武汉大学 #教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:04:25.847Z"
      },
      {
        "uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "name": "武汉大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学因撤销处分引发关注，网民、学生和公众强调教育透明度、公正性和公信力的重要性，呼吁共同推动教育改革和公平。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "985"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "305aee18-3ffe-4307-a4d2-095b9c2fb542",
        "name": "樱花季",
        "labels": [
          "Entity"
        ],
        "summary": "樱花季 is a highly recognizable cultural IP for Wuhan University, functioning to drive traffic and achieve broader appeal, establishing a deep emotional connection.",
        "attributes": {},
        "created_at": "2026-02-09T07:58:46.541303Z"
      },
      {
        "uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "name": "网民",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "网民评论道，必须加强对武汉大学处理方式的透明度和公正性，以建立公众信任，并希望更多人参与讨论以推动教育进步。",
        "attributes": {
          "full_name": "null",
          "location": "null",
          "role": "public voice/social media participant"
        },
        "created_at": "2026-02-09T07:50:22.447Z"
      },
      {
        "uuid": "2f95d31d-26b4-4241-8ea5-15e117ebec98",
        "name": "武大教师",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "武大教师 (Wuhan University teachers) report a 210% increase in external consultation calls; National Distinguished Young Scholars candidates are leaving, attracted by competitor incentives like talent apartments. Mentions of Wuhan University's decision regarding an appeal are present in related discussions.",
        "attributes": {
          "full_name": "null",
          "title": "null"
        },
        "created_at": "2026-02-09T07:58:46.541Z"
      },
      {
        "uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "name": "武汉大学品牌声誉深度分析报告",
        "labels": [
          "Entity"
        ],
        "summary": "武汉大学品牌声誉深度分析报告指出，学校正面临近代史上严峻的品牌声誉危机，根源在于治理短板和沟通滞后。报告建议将叙事焦点从“美丽的武大”转向“勇于自我革新的武大”。",
        "attributes": {},
        "created_at": "2026-02-09T07:51:49.627Z"
      },
      {
        "uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "name": "学校",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "武汉大学（武汉大学）面临“声望悖论”下的治理现代化危机，体现在程序正义赤字、财政透明度黑箱、沟通机制缺位。品牌联想从“最美大学”变为“985滤镜破碎”。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "None",
          "ranking": "全国顶尖"
        },
        "created_at": "2026-02-09T07:54:59.131393Z"
      },
      {
        "uuid": "24e1009b-6c28-471d-b98c-946414f71c19",
        "name": "同济医院",
        "labels": [
          "Entity"
        ],
        "summary": "同济医院的5名泌尿外科与男科权威专家联合出具专业论证，从医学角度排除了肖某某性骚扰行为的可能性，该证据在庭审中起到了关键作用。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:55.648584Z"
      },
      {
        "uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "name": "武汉大学",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "公众、网民、学生家长和校友呼吁武汉大学加强处理事件的透明度和公正性，以推动教育公平、学术诚信和教育改革，并期待社区共同关注和维护。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "N/A"
        },
        "created_at": "2026-02-09T08:05:48.942Z"
      },
      {
        "uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "name": "B站",
        "labels": [
          "Entity"
        ],
        "summary": "B站 is recommended for visualized and personable communication via livestreams with the president or student representatives as part of a strategy shift from one-way announcements to multi-dimensional dialogue.",
        "attributes": {},
        "created_at": "2026-02-09T07:45:39.75Z"
      },
      {
        "uuid": "2370396c-2f41-4289-9465-bbb83f225293",
        "name": "政府",
        "labels": [
          "Entity",
          "GovernmentAgency"
        ],
        "summary": "The provided text does not contain specific factual information about the entity \"政府\" (Government).",
        "attributes": {
          "org_name": "政府拨款 (Government funding is mentioned as potentially being affected, implying a governmental role/relationship, but no specific agency name is provided.) - Note: This is implied context regarding 'government funding' being impacted, not a direct description of the '政府' entity itself as a named agency in the text. The text mentions \"政府拨款受影响\" (government funding affected). If this entity must be populated, it must be noted that no specific government agency name is present in the text describing its function or jurisdiction directly, only its potential action affecting funding in the threats section regarding Wuhan University's situation. For '政府' as a general entity, no specific attribute can be extracted based on the provided text/entity structure other than the mention of 'government funding'. Since the entity itself is just '政府' (Government), and no details are provided in messages, the attributes remain null according to guidelines. Since no specific function or jurisdiction is mentioned for the entity '政府', I will leave the attributes null as per guideline 1: Do not hallucinate entity property values if they cannot be found in the current context. Guideline 2: Only use the provided MESSAGES and ENTITY to set attribute values. The entity provided has no attributes and the messages do not define attributes for a generic '政府' entity other than the impact on its funding, which is not an attribute of the government itself in this context (it is an external factor). I will return the default null values based on the structure provided in the context block, as no relevant information was extracted to populate function, jurisdiction, or org_name for the entity '政府'.\n\nSince the instructions require updating attributes based on MESSAGES and the provided ENTITY structure, and MESSAGES only contain a consequence related to government funding (财政资源萎缩：校友捐赠减少、政府拨款受影响), which doesn't describe the function/jurisdiction/name of the '政府' entity itself, the attributes remain null/default.\n\nHowever, to strictly adhere to the output format requirement and the lack of explicit extraction, I will output based on the empty state of the entity's attributes in the context of the messages."
        },
        "created_at": "2026-02-09T08:00:06.930595Z"
      },
      {
        "uuid": "20e3e37f-a35c-4645-b5dc-c49f211e6db9",
        "name": "和服赏樱冲突事件",
        "labels": [
          "Entity"
        ],
        "summary": "“和服赏樱”冲突事件的核心事件影响力指数（知微数据）为65.4。",
        "attributes": {},
        "created_at": "2026-02-09T08:02:00.95176Z"
      },
      {
        "uuid": "20d66df5-ba10-44d8-92a0-acba8bce177f",
        "name": "学生事务监察员",
        "labels": [
          "Entity"
        ],
        "summary": "建议参照国际一流大学设立“学生事务监察员”，以建立制度化的对话机制，使沟通可预期、可参与。",
        "attributes": {},
        "created_at": "2026-02-09T08:00:07.966554Z"
      },
      {
        "uuid": "20b8438f-d0ae-4567-9649-253724a3d84f",
        "name": "985滤镜",
        "labels": [
          "Entity"
        ],
        "summary": "985滤镜评论道，深切关注武汉大学在教育公平和学术诚信方面的努力，并鼓励在处理相关事件时采取透明和公正的态度。",
        "attributes": {},
        "created_at": "2026-02-09T08:14:50.626991Z"
      },
      {
        "uuid": "2062609d-9ae5-4e9e-84a4-9a99339412c0",
        "name": "优秀师资",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "优秀师资可能因武汉大学的声誉危机而流失，选择流向竞争对手。",
        "attributes": {
          "full_name": "优秀师资",
          "title": "核心人才"
        },
        "created_at": "2026-02-09T08:00:06.930578Z"
      },
      {
        "uuid": "1ff9ef20-10c4-45cb-9f84-b822cfbbfabd",
        "name": "985滤镜",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "985滤镜重视武汉大学在推动教育公平和加强学术诚信方面的重要举措，认为保持透明度和公正性至关重要，并期待深入探讨相关话题。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "Wuhan",
          "ranking": "985"
        },
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "name": "Twitter",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "一位女性用户引用了关于教育公平与程序正义的帖子，并表示完全支持此呼吁。学生家长关注了Twitter。",
        "attributes": {
          "location": "None",
          "org_name": "Twitter",
          "type": "Social Media Platform"
        },
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "1f324880-ba4d-4cdf-876d-3db50eb5f561",
        "name": "高等教育",
        "labels": [
          "Entity"
        ],
        "summary": "Discussions regarding Wuhan University focus on the necessity of transparency, fairness, and public involvement in educational management, aiming to improve public trust and educational equity.",
        "attributes": {},
        "created_at": "2026-02-09T08:21:35.852Z"
      },
      {
        "uuid": "1f0275f7-f495-408d-9b25-f7cdc0e88dea",
        "name": "香港01",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "香港01 is listed as a \"纵深线媒体\" (in-depth media) in the Wuhan University brand reputation analysis report.",
        "attributes": {
          "org_name": "《香港01》",
          "type": "纵深线媒体"
        },
        "created_at": "2026-02-09T08:02:01.909614Z"
      },
      {
        "uuid": "1eae72e7-19fe-4789-b2ef-fba5e31ef856",
        "name": "平台",
        "labels": [
          "Entity"
        ],
        "summary": "平台评论道：在当前环境中，必须强调教育透明度的重要性和公众参与，唯有通过开放对话才能推进教育制度的改进与透明。",
        "attributes": {},
        "created_at": "2026-02-09T08:23:40.016812Z"
      },
      {
        "uuid": "1e822fc0-44c2-4756-a2c5-e5081e134713",
        "name": "中国高等教育体制",
        "labels": [
          "Entity"
        ],
        "summary": "用户倾向于从教育公平、程序正义、高校治理等宏大视角解读武汉大学个案，将事件泛化为对中国高等教育体制的普遍性质疑。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:03.863578Z"
      },
      {
        "uuid": "1d3935ce-eae4-4427-becf-40d08561cd38",
        "name": "研究生",
        "labels": [
          "Entity",
          "Student"
        ],
        "summary": "学术监管松懈：研究生培养质量监控体系存在系统性漏洞，学术诚信根基动摇。",
        "attributes": {
          "full_name": "null",
          "major": "null",
          "year": "null"
        },
        "created_at": "2026-02-09T08:00:05.726363Z"
      },
      {
        "uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "name": "学校",
        "labels": [
          "Entity"
        ],
        "summary": "关于武汉大学的处理方式，讨论集中在透明度、公正性、教育公平及程序正义。网民期待提升教育透明度、加强沟通机制，以维护公众信任和教育环境的公平。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:03.863Z"
      },
      {
        "uuid": "1a45f078-1608-45b0-9159-b63f32a56c77",
        "name": "全国顶尖新闻传播学院",
        "labels": [
          "Entity",
          "University"
        ],
        "summary": "全国顶尖新闻传播学院点赞并引用武汉大学撤销对肖某某处分的公告，评论支持校方对学术诚信的严谨态度和透明度。现有总结提及公众对其舆情应对能力存疑。",
        "attributes": {
          "full_name": "武汉大学",
          "location": "武汉",
          "ranking": "全国顶尖"
        },
        "created_at": "2026-02-09T07:54:59.131Z"
      },
      {
        "uuid": "187bc7d3-4c41-4252-907c-bf9d2d832066",
        "name": "专业人士",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "导师呼吁更多的专业人士加入讨论，共同推动教育改革与提升。多家媒体期待更多的声音加入，提高教育管理的透明度。央媒记者希望更多的人能关注并推动教育制度的改善与透明化。",
        "attributes": {
          "full_name": "null",
          "role": "专业人士"
        },
        "created_at": "2026-02-09T08:28:35.456802Z"
      },
      {
        "uuid": "13923bfc-beab-4e32-a6de-8f622ceb9906",
        "name": "塔西佗陷阱",
        "labels": [
          "Entity"
        ],
        "summary": "若舆论环境恶化，“塔西佗陷阱”可能被固化，导致任何小事都被放大。",
        "attributes": {},
        "created_at": "2026-02-09T08:00:06.930612Z"
      },
      {
        "uuid": "138352e4-2ae4-4304-b847-e4fbfc74696b",
        "name": "第三方检测机构",
        "labels": [
          "Entity"
        ],
        "summary": "第三方检测机构参与了关于研究生宿舍甲醛超标事件的立体维权模式，与校友律师团、家长后援会和央媒记者联动。",
        "attributes": {},
        "created_at": "2026-02-09T07:50:24.790902Z"
      },
      {
        "uuid": "1111b8c6-65a8-4ae3-9a2f-c8c83e643731",
        "name": "行政逻辑",
        "labels": [
          "Entity"
        ],
        "summary": "校方传统的、行政逻辑优先的应对模式在社交媒体环境中显得僵化和迟缓，成为二次舆情爆发的催化剂，暴露出其在现代大学治理和公共关系管理方面的短板。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861Z"
      },
      {
        "uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "name": "本地居民",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "本地居民评论道，每个人都可以为教育公平和透明度做贡献，希望大家积极参与讨论，共同推动解决问题，强调每个声音都很重要，并使用了#教育透明和#武汉大学的标签。",
        "attributes": {
          "full_name": "本地居民",
          "location": "湖北",
          "role": "护校"
        },
        "created_at": "2026-02-09T07:44:55.348Z"
      },
      {
        "uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "name": "家长 (36-45岁)",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "家长 (36-45岁) 评论，武汉大学在处理事件上需更关注透明度和公信力，以增强信任，并强调过程的每一个环节对教育信心的重要性。",
        "attributes": {
          "full_name": "None",
          "location": "None",
          "role": "家长 (36-45岁)"
        },
        "created_at": "2026-02-09T07:56:15.029Z"
      },
      {
        "uuid": "0d59789e-956d-4c8d-8cf6-280ff55ac060",
        "name": "平台",
        "labels": [
          "Entity",
          "Organization"
        ],
        "summary": "平台高度关注武汉大学的处理措施及其对教育透明度的影响，并期待社会各界积极参与对该问题的讨论与反馈。",
        "attributes": {
          "location": "null",
          "org_name": "平台",
          "type": "平台"
        },
        "created_at": "2026-02-09T07:44:55.348Z"
      },
      {
        "uuid": "0ccf397e-ce15-4240-a4b7-f289ae9e67fd",
        "name": "后勤服务",
        "labels": [
          "Entity"
        ],
        "summary": "舆情事件已从单一的后勤服务或个体冲突事件，演变为对武汉大学整体治理能力、程序正义等的系统性质疑。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861078Z"
      },
      {
        "uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "name": "女性用户",
        "labels": [
          "Entity",
          "Person"
        ],
        "summary": "女性用户评论道，教育的透明度和公众信任度对教育改革至关重要，并期待积极的讨论和改善措施。她的评论使用了#教育改革、#透明度、#公众信任标签。",
        "attributes": {
          "full_name": "null",
          "location": "null",
          "role": "null"
        },
        "created_at": "2026-02-09T07:45:41.26Z"
      },
      {
        "uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "name": "教育改革",
        "labels": [
          "Entity"
        ],
        "summary": "教育改革的核心议题围绕透明度、公正性和公众信任，特别是在武汉大学的讨论中。参与者呼吁共同发声，推动教育系统的透明化和公正性，以确保学生权益和学术诚信。",
        "attributes": {},
        "created_at": "2026-02-09T08:32:37.202Z"
      },
      {
        "uuid": "065cf908-b4e3-4f97-af57-93901baecad8",
        "name": "协和医院",
        "labels": [
          "Entity"
        ],
        "summary": "协和医院的权威专家联合出具专业论证，从医学角度排除了肖某某性骚扰行为的可能性，该证据在庭审中起到关键作用。",
        "attributes": {},
        "created_at": "2026-02-09T07:47:55.648593Z"
      },
      {
        "uuid": "05cb4ad7-4e9f-4901-b909-41fc9192bd12",
        "name": "整体治理能力",
        "labels": [
          "Entity"
        ],
        "summary": "舆情事件已从后勤冲突演变为对其整体治理能力的系统性质疑。校方应对模式僵化迟缓，暴露出在现代大学治理和公共关系管理方面的系统性短板。",
        "attributes": {},
        "created_at": "2026-02-09T07:44:06.861134Z"
      },
      {
        "uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "name": "多家媒体",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "多家媒体认为武汉大学事件的透明度与公正性至关重要，并期待更多探讨能推动教育管理的透明化。",
        "attributes": {
          "audience_size": "None",
          "org_name": "多家媒体",
          "type": "Media Outlet"
        },
        "created_at": "2026-02-09T07:47:54.805Z"
      },
      {
        "uuid": "0545b54b-41a8-42d2-9915-9c5d64a5fd01",
        "name": "校领导",
        "labels": [
          "Entity",
          "Professor"
        ],
        "summary": "校领导评论道，教育的透明度与公信力至关重要，需要正视问题，以更深入的讨论促进教育改革，并增强公众对教育体系的信任，希望参与讨论推动变革。",
        "attributes": {
          "full_name": "None",
          "title": "校领导"
        },
        "created_at": "2026-02-09T07:50:22.447Z"
      },
      {
        "uuid": "01cd14f7-c021-443b-9995-b0ee9c937b37",
        "name": "央媒调查记者",
        "labels": [
          "Entity",
          "MediaOutlet"
        ],
        "summary": "央媒调查记者参与了“甲醛事件”中学生维权模式，评论称教育领域的透明度与公正性是基础，并呼吁提升教育体系的透明度和公信力。",
        "attributes": {
          "audience_size": "None",
          "org_name": "央媒",
          "type": "MediaOutlet"
        },
        "created_at": "2026-02-09T07:50:24.79Z"
      },
      {
        "uuid": "007e8114-e38b-493e-be33-7a64dbfcbe52",
        "name": "校外人员",
        "labels": [
          "Entity"
        ],
        "summary": "Information regarding '校外人员' Xin driving dangerously on campus on May 18, 2025, whose parents are retired staff, is present. Wuhan University confirmed Xin was not a school leader's child and revoked vehicle authorization for three months.",
        "attributes": {},
        "created_at": "2026-02-09T07:50:22.447Z"
      },
      {
        "uuid": "0042e2ab-314a-4a35-b3f8-cc7836b28043",
        "name": "后勤危机",
        "labels": [
          "Entity"
        ],
        "summary": "后勤危机指向财政结构性失衡和预算不透明的问题，学生用健康和生活质量为学校的“面子工程”买单，导致学校信任荡然无存。",
        "attributes": {},
        "created_at": "2026-02-09T07:54:59.131513Z"
      }
    ],
    "edges": [
      {
        "uuid": "fe51a125-6083-4b23-aac8-cc7633d7f6b8",
        "name": "RELATES_TO",
        "fact": "Facebook commented that transparency and effective communication are crucial in the discussion concerning Wuhan University's handling of the situation.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "fa49bb79-e523-48b0-95bb-310149f61d4a",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "Facebook",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:05:34.298Z",
        "valid_at": "2026-02-09T08:05:10.526Z",
        "invalid_at": "2026-02-09T08:14:48.623496Z",
        "expired_at": "2026-02-09T08:15:11.672087Z",
        "episodes": [
          "46c59e01-07af-4882-98cb-0445d7b1b2ff",
          "7585621e-c6b9-46ab-87c8-c47976679a6b"
        ]
      },
      {
        "uuid": "fe0d7a0c-593b-4c3a-8557-b462111fbfe0",
        "name": "REVEALS_SHORTCOMING_IN",
        "fact": "校方的应对模式暴露了其在公共关系管理方面的严重短板",
        "fact_type": "REVEALS_SHORTCOMING_IN",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "572991df-b4e8-493a-a199-cacb29b100c0",
        "source_node_name": "校方",
        "target_node_name": "公共关系管理",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691Z",
        "valid_at": "2026-02-09T07:44:03.55Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:08.494488Z",
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "fdd96f19-3ded-4d06-8f55-d8c61c91b8d8",
        "name": "COMMENTS_ON",
        "fact": "杨景媛 comments on 武汉大学's handling methods, stressing the importance of educational transparency and fairness.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "杨景媛",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003Z",
        "valid_at": "2026-02-09T08:31:01.109Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:56.569343Z",
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605",
          "3767cf8b-7ddb-4a65-bf4c-caf80a602b9d"
        ]
      },
      {
        "uuid": "fdc86015-2eea-4422-82f8-57d771eda9b9",
        "name": "INVESTIGATES",
        "fact": "Wuhan University Security Department issued a notice regarding Xin Mou's dangerous driving incident on campus.",
        "fact_type": "INVESTIGATES",
        "source_node_uuid": "348f03bc-32a2-41bd-ad27-50882ecba228",
        "target_node_uuid": "819a7c79-92e4-4efe-b292-c6d002b0f6b6",
        "source_node_name": "武汉大学保卫部",
        "target_node_name": "辛某",
        "attributes": {},
        "created_at": "2026-02-09T07:49:39.853Z",
        "valid_at": "2025-06-13T00:00:00Z",
        "invalid_at": "2025-11-28T18:16:00Z",
        "expired_at": "2026-02-09T08:03:04.520017Z",
        "episodes": [
          "d8ae82e0-fc84-40c7-98a7-4cd23d6b31a4"
        ]
      },
      {
        "uuid": "fcc2a4f4-11e8-4208-854d-c99064d42850",
        "name": "RELATES_TO",
        "fact": "Z世代 emphasizes maintaining focus on transparency and justice, which relates to educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "Z世代",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003Z",
        "valid_at": "2026-02-09T08:31:01.109Z",
        "invalid_at": "2026-02-09T08:34:22.74Z",
        "expired_at": "2026-02-09T08:38:47.261278Z",
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605",
          "6e5fd084-0db4-4457-af43-c56afbc227f7",
          "d0aff278-55dc-4a8f-80c6-d747f8abd4d0"
        ]
      },
      {
        "uuid": "fc2d548a-8d63-454a-a015-ecd6774cbc40",
        "name": "INTERACTS_WITH",
        "fact": "Overseas alumni and students react to news coverage by foreign media by launching hashtag campaigns to clarify and defend against narratives like 'systemic persecution'.",
        "fact_type": "INTERACTS_WITH",
        "source_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "target_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "source_node_name": "985高校",
        "target_node_name": "外媒",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927194Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "fbde361b-6ac3-4104-b8bc-8964bb720a6e",
        "name": "RELATES_TO",
        "fact": "Reddit liked a post from 普通高校 announcing the revocation of the disciplinary action against 肖某某 based on a court ruling and re-examination of the incident.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "Reddit",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:29:40.927531Z",
        "valid_at": "2026-02-09T08:28:42.512323Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "dcee0c49-e10a-40c8-ae26-a570ef77bdcd"
        ]
      },
      {
        "uuid": "fb62c547-6437-451f-a4c4-df954baff2cf",
        "name": "RELATES_TO",
        "fact": "The domestic university commented on the attention regarding Wuhan University's handling of the matter, promising to strengthen academic integrity and transparency in future work.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "内地高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:05:15.957Z",
        "valid_at": "2026-02-09T08:05:09.727Z",
        "invalid_at": "2026-02-09T08:16:55.367688Z",
        "expired_at": "2026-02-09T08:17:43.602867Z",
        "episodes": [
          "e94267ef-acb5-4abb-b113-85f889d21e49"
        ]
      },
      {
        "uuid": "fb22cd1d-08df-4617-bcd9-5b9f8602047b",
        "name": "RELATES_TO",
        "fact": "ChatGPT commented on the need for deep analysis and solutions regarding education fairness and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "ChatGPT",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T08:11:15.869Z",
        "valid_at": "2026-02-09T08:10:40.344Z",
        "invalid_at": "2026-02-09T08:16:53.81413Z",
        "expired_at": "2026-02-09T08:17:03.805015Z",
        "episodes": [
          "751169aa-e6db-4392-8040-d6ea7b4ee1a6"
        ]
      },
      {
        "uuid": "fb044450-06e6-4b79-94ca-b4d80e87c4ae",
        "name": "COMMENTS_ON",
        "fact": "Xiao XX questioned whether the revocation of the disciplinary action by Wuhan University truly maintained academic justice, suggesting it was a compromise due to public opinion.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:27.309Z",
        "valid_at": "2026-02-09T08:02:10.583Z",
        "invalid_at": "2026-02-09T08:02:11.353438Z",
        "expired_at": "2026-02-09T08:03:50.057489Z",
        "episodes": [
          "d41c7daa-99ec-4354-ba43-fdca29f92d83"
        ]
      },
      {
        "uuid": "faa07d25-232f-4695-b56c-b7bca0875f17",
        "name": "SHOULD_BE_ESTABLISHED_AS_MECHANISM",
        "fact": "A Student Affairs Ombudsman (学生事务监察员) should be established, referencing international first-class universities, to create a mechanism for institutionalized dialogue.",
        "fact_type": "SHOULD_BE_ESTABLISHED_AS_MECHANISM",
        "source_node_uuid": "20d66df5-ba10-44d8-92a0-acba8bce177f",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "学生事务监察员",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478142Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "f99e8252-8b64-4c19-a2f6-d573fd6d5caa",
        "name": "AFFECTS",
        "fact": "舆情事件演变为对大学精神的系统性质疑",
        "fact_type": "AFFECTS",
        "source_node_uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "target_node_uuid": "7996ce66-486a-4140-991f-cab43aae7efc",
        "source_node_name": "舆情事件",
        "target_node_name": "大学精神",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691612Z",
        "valid_at": "2026-02-09T07:44:03.550568Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "f9901a56-78f1-4c2a-bc85-6a5a8dfe8f30",
        "name": "RELATES_TO",
        "fact": "A user comments that maintaining transparency in education is the foundation for enhancing public trust.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "a098be23-fa5e-48b1-9a6c-140f4af8fd9e",
        "source_node_name": "武汉大学",
        "target_node_name": "公众信任度",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407401Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "f976df73-7871-4117-9b21-bad0d97c1cea",
        "name": "EXACERBATES_CRISIS",
        "fact": "Wuhan University's response to the formaldehyde issue in graduate dormitories contributed to a logistics management crisis.",
        "fact_type": "EXACERBATES_CRISIS",
        "source_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "顶尖学府",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T07:50:29.438933Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:06.146Z",
        "expired_at": "2026-02-09T07:51:12.372814Z",
        "episodes": [
          "8ca9cdc7-414f-470a-b74c-c88728b7acea"
        ]
      },
      {
        "uuid": "f94bc1d0-e86c-49b7-9f3f-02141c20fb3f",
        "name": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "fact": "Zhihu should be used for in-depth policy interpretation.",
        "fact_type": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "source_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "知乎",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478072Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "f705ad8d-c10e-4cdc-ad1c-9466aa2b6036",
        "name": "RELATES_TO",
        "fact": "Wuhan University responded to the foreign media's comments by thanking them for their attention.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "source_node_name": "武汉大学",
        "target_node_name": "外媒",
        "attributes": {},
        "created_at": "2026-02-09T08:07:26.862557Z",
        "valid_at": "2026-02-09T08:06:58.376835Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "07dd716e-3439-466c-90ec-b71a2f2b2f7f"
        ]
      },
      {
        "uuid": "f6b0cce2-bf77-4450-8e96-e9c5224b8de3",
        "name": "AFFECTED_BY_POOR_OVERSIGHT",
        "fact": "The system for monitoring the quality of postgraduate training at the '百年名校' (Wuhan University) has systemic flaws, shaking the foundation of academic integrity.",
        "fact_type": "AFFECTED_BY_POOR_OVERSIGHT",
        "source_node_uuid": "1d3935ce-eae4-4427-becf-40d08561cd38",
        "target_node_uuid": "5138253f-898b-4e8a-b728-5f4110d52a7b",
        "source_node_name": "研究生",
        "target_node_name": "百年名校",
        "attributes": {},
        "created_at": "2026-02-09T08:00:09.897271Z",
        "valid_at": "2026-02-09T07:44:22.887706Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "18eb898e-807c-4853-8a7f-6772f2066f72"
        ]
      },
      {
        "uuid": "f5d8a64e-0b8b-46bf-b887-e37cf5de4db8",
        "name": "FOCUSES_ON_ANALYSIS_OF",
        "fact": "硕博群体 analyze issues from an institutional level, providing support for rights defense actions, which relates to the concerns of the undergraduate students.",
        "fact_type": "FOCUSES_ON_ANALYSIS_OF",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "source_node_name": "硕博",
        "target_node_name": "在校本科生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:17.195487Z",
        "valid_at": "2026-02-09T07:44:16.475499Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "59c62841-9777-45b7-892d-7102dc4d5323"
        ]
      },
      {
        "uuid": "f5a100f9-2c78-478b-9fdd-c4a9b14b9b00",
        "name": "RELATES_TO",
        "fact": "在校本科生 supports the discussion on educational fairness and maintaining student rights.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "在校本科生",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993Z",
        "valid_at": "2026-02-09T08:34:02.071Z",
        "invalid_at": "2026-02-09T08:34:23.521Z",
        "expired_at": "2026-02-09T08:37:18.518Z",
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67",
          "e71fa05a-acb8-4c86-a490-35d518c48cab"
        ]
      },
      {
        "uuid": "f565bbbb-e756-45cb-98e5-da8a97a02d54",
        "name": "LIKES_POST_FROM",
        "fact": "The Alumni Group liked a post from the non-provincial netizen that emphasized the importance of educational equity and procedural justice.",
        "fact_type": "LIKES_POST_FROM",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "校友群体",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818467Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "f475705e-c3a2-4156-af40-511c818a0584",
        "name": "PERCEIVED_AS_LACKING_MODELS_OF",
        "fact": "Wuhan University is perceived as lacking institutionalized student participation and supervision channels, unlike the 'Student Council' model at Cambridge University.",
        "fact_type": "PERCEIVED_AS_LACKING_MODELS_OF",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "9bb738df-86f5-4da3-bff9-6e2c17006891",
        "source_node_name": "武汉大学",
        "target_node_name": "剑桥大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773219Z",
        "valid_at": "2026-02-09T07:44:19.039347Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "f4575202-7327-4e27-8647-ea0594daa03d",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” comments again on the disciplinary incident at 武汉大学, emphasizing the need for more transparent handling processes and public trust.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003561Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "f424b4f0-a1b2-46d2-949e-cdb4f2895ae8",
        "name": "RELATES_TO",
        "fact": "A university leader commented that openness and transparent management are vital in the current educational environment, emphasizing the need to continuously focus on educational integrity to rebuild public trust in educational institutions.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0545b54b-41a8-42d2-9915-9c5d64a5fd01",
        "target_node_uuid": "e978c1f6-8d3c-4914-8c70-b254fc1e1bf1",
        "source_node_name": "校领导",
        "target_node_name": "教育机构",
        "attributes": {},
        "created_at": "2026-02-09T08:15:10.022749Z",
        "valid_at": "2026-02-09T08:14:48.623496Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "66128466-4478-4fc4-a827-95fd2510cbad"
        ]
      },
      {
        "uuid": "f41c73aa-4ef2-462f-a9d9-6a9a4e7398d5",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” posted that education fairness and administrative transparency are core issues that need attention.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "c926bc32-eee7-4259-9f78-1e574036d802",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "行政透明性",
        "attributes": {},
        "created_at": "2026-02-09T08:29:40.927Z",
        "valid_at": "2026-02-09T08:28:42.512Z",
        "invalid_at": "2026-02-09T08:31:01.109253Z",
        "expired_at": "2026-02-09T08:31:15.940144Z",
        "episodes": [
          "dcee0c49-e10a-40c8-ae26-a570ef77bdcd"
        ]
      },
      {
        "uuid": "f3c0388d-f0e7-4ca9-8060-9310e17ef563",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道”评论行政透明性是亟需关注的核心议题。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "c926bc32-eee7-4259-9f78-1e574036d802",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "行政透明性",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159607Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "f3a08b85-3343-42f7-989f-9678c1b1decc",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "The public sphere is highly polarized and fragmented due to the conflict between the school administration and various groups.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "校方",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402334Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "f39b4b68-70b8-47d8-a23e-f51e3477f0a3",
        "name": "POSTS_ABOUT",
        "fact": "Twitter posted a message suggesting a discussion on topics related to education and social affairs.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "Twitter",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818556Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "f2f68a26-632d-487b-b5e2-4b6b93a96b2f",
        "name": "RELATES_TO",
        "fact": "硕博 commented on a post from Twitter, stating that law is the cornerstone of social justice and educational fairness is the direction to pursue, while also supporting the strict review of academic misconduct by Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "source_node_name": "硕博",
        "target_node_name": "Twitter",
        "attributes": {},
        "created_at": "2026-02-09T08:31:55.375999Z",
        "valid_at": "2026-02-09T08:31:18.65285Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "19c6853d-6159-4090-82fb-643fabb651a4"
        ]
      },
      {
        "uuid": "f216c4a4-145a-4c7f-85e0-1e5ff9a5dc3e",
        "name": "AIMS_TO_IMPROVE",
        "fact": "高校 aims to improve education transparency.",
        "fact_type": "AIMS_TO_IMPROVE",
        "source_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "target_node_uuid": "738a0a4a-3e1e-4b79-bce9-8acfdf5cbd83",
        "source_node_name": "高校",
        "target_node_name": "透明度",
        "attributes": {},
        "created_at": "2026-02-09T08:38:42.957068Z",
        "valid_at": "2026-02-09T08:34:25.812486Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d0aff278-55dc-4a8f-80c6-d747f8abd4d0"
        ]
      },
      {
        "uuid": "f0e390af-ba72-46d1-bb42-44131464baa9",
        "name": "BROADCASTED_NEWS",
        "fact": "Objective reporting by central-level media expanded the dissemination of the incident involving Xin (0).",
        "fact_type": "BROADCASTED_NEWS",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "819a7c79-92e4-4efe-b292-c6d002b0f6b6",
        "source_node_name": "央级媒体",
        "target_node_name": "辛某",
        "attributes": {},
        "created_at": "2026-02-09T07:50:27.34324Z",
        "valid_at": "2026-02-09T07:44:12.615466Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4618d72a-9720-486b-bba3-b17aa97f14b5"
        ]
      },
      {
        "uuid": "f0641a83-0153-4a95-910d-8a7728e2dbd5",
        "name": "CONTRIBUTES_TO_SPREAD",
        "fact": "Weibo served as the main ground for initiating and igniting public opinion regarding Wuhan University, contributing 68% of the initial volume.",
        "fact_type": "CONTRIBUTES_TO_SPREAD",
        "source_node_uuid": "957715e3-47ee-44f2-b001-c58ed67ac775",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "微博",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:44.265424Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "623bab80-362a-4df0-ac35-6259a45d5c90"
        ]
      },
      {
        "uuid": "f0583175-23a4-4643-b931-74aa186115eb",
        "name": "RELATES_TO",
        "fact": "Z世代 fully supports strengthening transparency and fairness in education, hoping that joint efforts will promote reform and progress in the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "Z世代",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:36:55.777Z",
        "valid_at": "2026-02-09T08:34:22.74Z",
        "invalid_at": "2026-02-09T08:34:25.812486Z",
        "expired_at": "2026-02-09T08:38:47.823805Z",
        "episodes": [
          "6e5fd084-0db4-4457-af43-c56afbc227f7"
        ]
      },
      {
        "uuid": "efb6355b-99dd-4277-9306-ba3437d03158",
        "name": "TARGETS",
        "fact": "Wuhan University needs to reshape the identification of the Z generation through sincere dialogue and concrete actions to regain their trust.",
        "fact_type": "TARGETS",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "source_node_name": "武汉大学",
        "target_node_name": "Z世代",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413093Z",
        "valid_at": "2026-02-09T07:44:22.891259Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "ef450f7d-c67c-4c11-b228-2b76575747f5",
        "name": "RELATES_TO",
        "fact": "The school leadership commented on the importance of transparency and credibility in education, advocating for deeper discussion to promote reform and enhance public trust.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0545b54b-41a8-42d2-9915-9c5d64a5fd01",
        "target_node_uuid": "80c1e2a9-a941-4fd6-8f99-84d029e46d05",
        "source_node_name": "校领导",
        "target_node_name": "教育",
        "attributes": {},
        "created_at": "2026-02-09T08:26:12.890845Z",
        "valid_at": "2026-02-09T08:26:05.995787Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07"
        ]
      },
      {
        "uuid": "eea875a9-38fc-4abe-b29b-9ec232e124b3",
        "name": "RELATES_TO",
        "fact": "全国顶尖新闻传播学院 quoted 普通高校's post and expressed concern and support for Wuhan University's efforts to advance academic justice regarding the announcement.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1a45f078-1608-45b0-9159-b63f32a56c77",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "全国顶尖新闻传播学院",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:18:01.431Z",
        "valid_at": "2026-02-09T08:17:04.907Z",
        "invalid_at": "2026-02-09T08:19:11.510073Z",
        "expired_at": "2026-02-09T08:19:22.272869Z",
        "episodes": [
          "665a9020-8ae7-4b09-a2f5-5871066a6259"
        ]
      },
      {
        "uuid": "ee781ed0-6b15-486c-8ece-90a0edf01bb1",
        "name": "RELATES_TO",
        "fact": "The Insight Engine Analyst summarized that the university gave up facts and justice for the sake of 'cooling down public opinion'.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "aa019901-3ce0-4d31-9283-99975770fb98",
        "target_node_uuid": "3b40c70e-eadd-49ae-af99-0322bcf31793",
        "source_node_name": "洞察引擎分析师",
        "target_node_name": "高校",
        "attributes": {},
        "created_at": "2026-02-09T07:48:40.813705Z",
        "valid_at": "2026-02-09T07:44:10.037096Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d28b8c80-ceb5-4dc3-b3b6-a8f38f9251ad"
        ]
      },
      {
        "uuid": "ee4b1568-5a0a-4748-b37f-cb3570fc3fc8",
        "name": "RELATES_TO",
        "fact": "Primary and secondary school teachers are included in the group of educators.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "source_node_name": "教育从业者",
        "target_node_name": "教育从业者",
        "attributes": {},
        "created_at": "2026-02-09T07:57:02.424557Z",
        "valid_at": "2026-02-09T07:44:17.756437Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5c1e0a5b-8daa-4b57-b789-13fe615f080b"
        ]
      },
      {
        "uuid": "ee06e724-2eae-450b-ae62-9cf7744bd7ad",
        "name": "RELATES_TO",
        "fact": "Media Engine comments that enhancing public participation is crucial to promote public trust and confidence.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "96d4a3cd-c777-4b85-9f03-e0d0d66e1a7a",
        "target_node_uuid": "a098be23-fa5e-48b1-9a6c-140f4af8fd9e",
        "source_node_name": "公众参与度",
        "target_node_name": "公众信任度",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407477Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "edf2bc9f-46d4-49a7-89e2-e78cb3dfb9a7",
        "name": "TRIGGERED_ACTION_BY",
        "fact": "Wuhan University officially announced the cancellation of the disciplinary action against Xiao Moumou based on a court ruling.",
        "fact_type": "TRIGGERED_ACTION_BY",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:29:20.219Z",
        "valid_at": "2026-02-09T08:28:41.741Z",
        "invalid_at": "2026-02-09T08:28:42.512Z",
        "expired_at": "2026-02-09T08:33:08.86809Z",
        "episodes": [
          "c361fced-0d49-4480-b8a6-f9e5ea236090"
        ]
      },
      {
        "uuid": "ed60dc10-482e-4780-b277-3e9df94c2157",
        "name": "HAS_CORE_CONCERN",
        "fact": "教育从业者's core concern includes the paradigm of university governance, potentially related to Wuhan University.",
        "fact_type": "HAS_CORE_CONCERN",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "教育从业者",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.71716Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "ed1b17a5-07f1-4124-afb4-b639ad5d0aa0",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” comments on the stance regarding the disciplinary action taken by Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198Z",
        "valid_at": "2026-02-09T08:02:12.13Z",
        "invalid_at": "2026-02-09T08:05:10.526Z",
        "expired_at": "2026-02-09T08:05:37.562Z",
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076",
          "a4059ff3-3179-4031-bf6e-e10aac7edf58"
        ]
      },
      {
        "uuid": "ece2cc5a-17e5-41e6-b2bd-e5e3833f4d68",
        "name": "RELATES_TO",
        "fact": "内地高校 commented on the post from 普通高校 regarding Wuhan University's decision to revoke the punishment against Xiao Moumou, expressing firm support for academic integrity and the university's efforts towards public trust and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3cfa4133-9ce3-44ec-a435-2d8231a8c763",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "内地高校",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.897Z",
        "valid_at": "2026-02-09T08:19:11.51Z",
        "invalid_at": "2026-02-09T08:23:46.884192Z",
        "expired_at": "2026-02-09T08:24:22.914029Z",
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "ec7c9602-a7c5-4ef9-af86-86f9aeef3700",
        "name": "RELATES_TO",
        "fact": "A user identifying as a parent supports Wuhan University's efforts regarding transparency and educational quality.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "ff8aad21-7472-431d-80d1-fd9b2ed9be11",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "家长",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407419Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "ebbe1c4e-9080-4aa1-8b4e-a2cb15210e72",
        "name": "RELATES_TO",
        "fact": "Twitter comments that relying only on pressure will not solve the fundamental problem, and the real direction for improving the education system must be discussed.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "7d0a0cde-6507-447e-a8b5-c425809b5b87",
        "source_node_name": "Twitter",
        "target_node_name": "教育体系",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198902Z",
        "valid_at": "2026-02-09T08:02:12.130426Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076"
        ]
      },
      {
        "uuid": "eba8ccd1-e4c7-4f6e-bf72-5b1db6a6a7a6",
        "name": "REVOKED_PRIVILEGE",
        "fact": "The vehicle access authorization for Xin Mou was canceled for three months by the Wuhan University Security Department.",
        "fact_type": "REVOKED_PRIVILEGE",
        "source_node_uuid": "348f03bc-32a2-41bd-ad27-50882ecba228",
        "target_node_uuid": "819a7c79-92e4-4efe-b292-c6d002b0f6b6",
        "source_node_name": "武汉大学保卫部",
        "target_node_name": "辛某",
        "attributes": {},
        "created_at": "2026-02-09T07:49:39.853Z",
        "valid_at": "2025-06-13T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:12.615466Z",
        "expired_at": "2026-02-09T07:51:09.034902Z",
        "episodes": [
          "d8ae82e0-fc84-40c7-98a7-4cd23d6b31a4"
        ]
      },
      {
        "uuid": "eb6f06e1-cff1-4064-a557-8796553932dd",
        "name": "EXHIBITS_POSITION",
        "fact": "海外校友's position regarding Wuhan University shifted from moderate to divided/conflicted.",
        "fact_type": "EXHIBITS_POSITION",
        "source_node_uuid": "77c7e94f-4ee0-4610-b491-8ac0f4c87c1f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "海外校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717111Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "eb13ef3c-96ed-4ab7-9952-f8c8c57a04b8",
        "name": "PERCEIVED_INADEQUATE_PENALTY",
        "fact": "Many netizens considered the punishment of canceling vehicle authorization for three months as too light for the dangerous driving behavior associated with the Wuhan University incident.",
        "fact_type": "PERCEIVED_INADEQUATE_PENALTY",
        "source_node_uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:50:27.343193Z",
        "valid_at": "2026-02-09T07:44:12.615466Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4618d72a-9720-486b-bba3-b17aa97f14b5"
        ]
      },
      {
        "uuid": "ea66808b-2caf-47d1-b56c-441bef007870",
        "name": "BELIEVES_USED_BY",
        "fact": "Many in the 36-45 age group of parents and 80s alumni believe student rights advocacy is being 'used by foreign forces'.",
        "fact_type": "BELIEVES_USED_BY",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "b445d0fb-2e11-48db-aa8c-a18affb8f052",
        "source_node_name": "校友",
        "target_node_name": "境外势力",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157125Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "e9fec814-fc56-43d1-af56-28c1a5dada91",
        "name": "USED_DOCUMENT",
        "fact": "Students used the 'Wuhan University Formaldehyde Mutual Aid Document' to record symptoms and share testing data related to formaldehyde exposure.",
        "fact_type": "USED_DOCUMENT",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "e3bb1759-b68f-4978-a16c-ab9a5f98bf63",
        "source_node_name": "学生",
        "target_node_name": "武大甲醛互助文档",
        "attributes": {},
        "created_at": "2026-02-09T07:50:29.439032Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8ca9cdc7-414f-470a-b74c-c88728b7acea"
        ]
      },
      {
        "uuid": "e97c375d-2183-4559-90bd-e02a0e4ccf63",
        "name": "RELATES_TO",
        "fact": "央级媒体 quoted the post from 网易号“笔杆论道” concerning Wuhan University revoking the punishment of someone named Xiao, and commented by expressing attention to educational fairness and calling for more transparency and justice.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "source_node_name": "央级媒体",
        "target_node_name": "网易号“笔杆论道”",
        "attributes": {},
        "created_at": "2026-02-09T08:36:34.080575Z",
        "valid_at": "2026-02-09T08:34:13.249638Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d50d7549-1780-4da3-946c-5184a6b5c3bf"
        ]
      },
      {
        "uuid": "e950fcd6-f7d2-46a7-8539-d56ac8ab492b",
        "name": "VIOLATES_REGULATION",
        "fact": "Wuhan University violated the 'Regulations on the Disclosure of Government Information' by refusing to disclose accounts under the pretext of 'commercial secrets' regarding its financial issues.",
        "fact_type": "VIOLATES_REGULATION",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "e3296651-2860-4157-acdf-e4503ff75338",
        "source_node_name": "武汉大学",
        "target_node_name": "政府信息公开条例",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773229Z",
        "valid_at": "2026-02-09T07:44:19.039347Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "e87fe2cb-83b6-440a-96a8-58dc90b1e0c5",
        "name": "RESPONDS_TO",
        "fact": "多家媒体 commented that the handling and review issues concerning Wuhan University require rational and in-depth discussion to foster a more transparent and fair educational environment.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "多家媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:48.852Z",
        "valid_at": "2026-02-09T08:02:11.353Z",
        "invalid_at": "2026-02-09T08:16:53.814Z",
        "expired_at": "2026-02-09T08:26:15.3Z",
        "episodes": [
          "f13a3ca9-719d-42c7-87c7-ff35cc712132",
          "46c59e01-07af-4882-98cb-0445d7b1b2ff",
          "751169aa-e6db-4392-8040-d6ea7b4ee1a6"
        ]
      },
      {
        "uuid": "e864e01c-26ad-4f2d-b6d3-c49d26768a03",
        "name": "REFERENCES_MODEL",
        "fact": "The Dormitory Affairs Student Council (宿舍事务学生理事会) is suggested to reference the Cambridge model (剑桥模式).",
        "fact_type": "REFERENCES_MODEL",
        "source_node_uuid": "4a123751-dac4-48ab-8014-0201a91c597b",
        "target_node_uuid": "aae0fe85-2775-4492-996b-053065398123",
        "source_node_name": "宿舍事务学生理事会",
        "target_node_name": "剑桥模式",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717378Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "e83e326f-9f83-4cac-961a-615dc17c87e3",
        "name": "HAS_HIGH_INFLUENCE",
        "fact": "The Library Incident had an influence index of 65.4 for Wuhan University, which is 10.8% higher than similar incidents.",
        "fact_type": "HAS_HIGH_INFLUENCE",
        "source_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "图书馆事件",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2025-11-28T18:16:00Z",
        "expired_at": "2026-02-09T08:03:14.319506Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "e7dfc8b4-0b6d-4038-91cd-87ca443659c3",
        "name": "RELATES_TO",
        "fact": "Wuhan University acknowledged and thanked entities like Reddit for their in-depth discussion on academic integrity and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "source_node_name": "武汉大学",
        "target_node_name": "Reddit",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.788422Z",
        "valid_at": "2026-02-09T08:23:37.368872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "e7665abc-e241-49fd-af46-fc1721aae67c",
        "name": "RELATES_TO",
        "fact": "A parent calls for joint efforts to maintain fairness and justice in the educational environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "ff8aad21-7472-431d-80d1-fd9b2ed9be11",
        "target_node_uuid": "9d796c22-e5b1-4392-919e-8e6946c16aa5",
        "source_node_name": "家长",
        "target_node_name": "教育环境",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407446Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "e709242c-dbfc-49d8-bf1c-2999ba498d33",
        "name": "PRIMARY_PLATFORM_FOR",
        "fact": "Overseas alumni and students utilize Facebook as a platform for discussion and criticism.",
        "fact_type": "PRIMARY_PLATFORM_FOR",
        "source_node_uuid": "fa49bb79-e523-48b0-95bb-310149f61d4a",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "Facebook",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927218Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "e664b83e-1ecf-4436-856c-973aefc103a3",
        "name": "ACCUSED",
        "fact": "Yang Jingyuan accused Xiao Moumou of sexual harassment in the library and posted a video on July 11, 2023.",
        "fact_type": "ACCUSED",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "杨景媛",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:47:11.683215Z",
        "valid_at": "2023-07-11T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "47fb66fa-3cf2-4dff-b56f-18b61d49ead3"
        ]
      },
      {
        "uuid": "e65d024d-9df9-4068-ae94-1c32c3cd1f8b",
        "name": "POSTS_ABOUT",
        "fact": "Reddit posted asking for experiences and views on dormitory maintenance funds.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "ab564fb2-c366-4044-911a-6ae354576fe7",
        "source_node_name": "Reddit",
        "target_node_name": "宿舍维修经费",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084781Z",
        "valid_at": "2026-02-09T08:05:22.060789Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea"
        ]
      },
      {
        "uuid": "e63ad777-53aa-436b-adeb-0ff58dc3e18f",
        "name": "SHARES",
        "fact": "家长 (36-45岁) shared a post from an out-of-province netizen concerning the importance of educational fairness and procedural justice.",
        "fact_type": "SHARES",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:31:55.376085Z",
        "valid_at": "2026-02-09T08:31:18.65285Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "19c6853d-6159-4090-82fb-643fabb651a4"
        ]
      },
      {
        "uuid": "e61883f9-81b9-4829-b50a-d3ae17576cf9",
        "name": "CHECKS_QUALITY_OF",
        "fact": "The third-party anonymous review mechanism (第三方匿名评审机制) should be introduced to randomly check postgraduate theses (研究生学位论文).",
        "fact_type": "CHECKS_QUALITY_OF",
        "source_node_uuid": "9dea7711-a4c5-48b0-839b-03b4000c3085",
        "target_node_uuid": "e496c5aa-8e12-44bb-a207-9e717b95d88d",
        "source_node_name": "第三方匿名评审机制",
        "target_node_name": "研究生学位论文",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717484Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "e5617ffe-f849-42c1-9963-a4206792d11d",
        "name": "SUPPORTS_POSITION_OF",
        "fact": "家长 (36-45岁) 引用武汉大学的声明并评论说家长有责任保护学校形象，表达了对学校决定的支持。",
        "fact_type": "SUPPORTS_POSITION_OF",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.09004Z",
        "valid_at": "2026-02-09T08:21:32.953355Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9"
        ]
      },
      {
        "uuid": "e54e33f5-b298-4ced-9974-ebd78d7737e8",
        "name": "RELATES_TO",
        "fact": "A user supports Wuhan University's efforts regarding transparency and educational quality, focusing on the educational environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a7756c3-e988-482a-810a-aee4ee205419",
        "target_node_uuid": "9d796c22-e5b1-4392-919e-8e6946c16aa5",
        "source_node_name": "教育质量",
        "target_node_name": "教育环境",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407462Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "e4f25706-8ed6-496f-96ea-805a7dc2152d",
        "name": "RELATES_TO",
        "fact": "985滤镜 expressed deep concern regarding Wuhan University's ongoing efforts in educational fairness and academic integrity, urging a transparent and impartial approach to handling relevant incidents.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "20b8438f-d0ae-4567-9649-253724a3d84f",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "985滤镜",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:14:54.563Z",
        "valid_at": "2026-02-09T08:14:47.835Z",
        "invalid_at": "2026-02-09T08:26:06.791382Z",
        "expired_at": "2026-02-09T08:26:36.74289Z",
        "episodes": [
          "ea9efa77-d288-4aa5-a5e0-56cfcf0540ab"
        ]
      },
      {
        "uuid": "e4e6062b-c1c9-4434-9019-931d3e7cd023",
        "name": "FEATURES_EMOTION",
        "fact": "The platform Douyin shows a dominant emotion of 'anger' (54.3%), but its comment section unexpectedly serves as a rare place for rational dialogue between parents and the Z-generation.",
        "fact_type": "FEATURES_EMOTION",
        "source_node_uuid": "59fda800-3476-4510-9ff6-4f2f2434d873",
        "target_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "source_node_name": "抖音",
        "target_node_name": "Z世代",
        "attributes": {},
        "created_at": "2026-02-09T07:58:09.125203Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:06.146Z",
        "expired_at": "2026-02-09T07:58:32.634784Z",
        "episodes": [
          "2502fafa-0247-4728-9141-d575bac0f39b"
        ]
      },
      {
        "uuid": "e445fdb4-deb0-4e3a-98a9-22c59163bf05",
        "name": "SUPERSEDES",
        "fact": "Administrative power is seen as overriding procedural justice in the school's handling of disputes.",
        "fact_type": "SUPERSEDES",
        "source_node_uuid": "4354df83-db6a-40af-a71b-b71affa45548",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "行政权力",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039548Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "e33a9c02-bddc-4bf3-a250-9d2161d8e0e1",
        "name": "SHOULD_INVITE_TO_PARTICIPATE_IN_GOVERNANCE",
        "fact": "The school should actively build a platform to invite overseas and domestic alumni representatives to participate in the school's governance reform.",
        "fact_type": "SHOULD_INVITE_TO_PARTICIPATE_IN_GOVERNANCE",
        "source_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "target_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "source_node_name": "学校",
        "target_node_name": "校友",
        "attributes": {},
        "created_at": "2026-02-09T07:59:38.024197Z",
        "valid_at": "2026-02-09T07:44:21.626652Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8cb31355-167d-4c03-9a73-75cef2bc4627"
        ]
      },
      {
        "uuid": "e3390239-ae84-4a7d-84c6-6fffe31b2270",
        "name": "GENERALIZES_TO",
        "fact": "Users in first-tier cities tend to generalize the Wuhan University case into a universal questioning of the Chinese higher education system.",
        "fact_type": "GENERALIZES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "1e822fc0-44c2-4756-a2c5-e5081e134713",
        "source_node_name": "武汉大学",
        "target_node_name": "中国高等教育体制",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927Z",
        "valid_at": "2026-02-09T07:44:07.481Z",
        "invalid_at": "2026-02-09T07:44:10.037096Z",
        "expired_at": "2026-02-09T07:49:18.92216Z",
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "e2e4dc9f-7cdc-4b10-916c-a00da0796d78",
        "name": "HAS_CORE_CONCERN",
        "fact": "海外校友's core concerns regarding Wuhan University involve international reputation and narratives about procedural justice versus external forces.",
        "fact_type": "HAS_CORE_CONCERN",
        "source_node_uuid": "77c7e94f-4ee0-4610-b491-8ac0f4c87c1f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "海外校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717151Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "e2a7c6c0-641e-47eb-9f0a-57662a5d695c",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "Public opinion disputes evolved into a complex game involving current students against the school administration.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "572991df-b4e8-493a-a199-cacb29b100c0",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "公共关系管理",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402344Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "e29d9a2c-d8ce-4da2-8bae-b436f047fddb",
        "name": "RELATES_TO",
        "fact": "A user identifying as a parent states they should focus on their child's growth and safety at school.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "ff8aad21-7472-431d-80d1-fd9b2ed9be11",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "家长",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407427Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "e18ae556-944c-454c-9bb2-d2eba07499e6",
        "name": "SHARES_CONTENT_FROM",
        "fact": "央级媒体转发了普通高校的帖子，内容关于武汉大学撤销对肖某某的处分。",
        "fact_type": "SHARES_CONTENT_FROM",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "央级媒体",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:36:09.084194Z",
        "valid_at": "2026-02-09T08:34:12.476952Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a102fa0a-1e4a-439f-ac62-f91fd09bde6d"
        ]
      },
      {
        "uuid": "e165b3b0-fec9-4734-b0d3-d7443b01af97",
        "name": "RELATES_TO",
        "fact": "杨景媛 supports emphasizing educational transparency within the broader 教育系统 while discussing 武汉大学's handling.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "杨景媛",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003606Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "e12ca6d5-323d-4475-850b-8efc9a1e043a",
        "name": "IS_OFFICIAL_SOURCE_FOR",
        "fact": "知微事见数据平台 is listed as an authoritative media and data source.",
        "fact_type": "IS_OFFICIAL_SOURCE_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "source_node_name": "武汉大学",
        "target_node_name": "知微事见数据平台",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453461Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "e0d1f73b-ca08-4198-b70f-b56265d45b30",
        "name": "POSSESSES_WEAKNESS",
        "fact": "The school's high prestige brings high public expectations, making any misstep lead to strong backlash.",
        "fact_type": "POSSESSES_WEAKNESS",
        "source_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "顶尖学府",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039Z",
        "valid_at": "2026-02-09T07:44:15.203Z",
        "invalid_at": "2026-02-09T07:44:22.891259Z",
        "expired_at": "2026-02-09T08:00:55.369391Z",
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "e093ce93-a2ab-4745-bfe6-04d5736ca659",
        "name": "RELATES_TO",
        "fact": "The discussion regarding educational reform is viewed as an important step for advancing fairness and transparency in higher education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1f324880-ba4d-4cdf-876d-3db50eb5f561",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "高等教育",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159768Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "e00d484f-fa34-4c69-95fd-ca529cf71be0",
        "name": "RELATES_TO",
        "fact": "外媒引用了本地居民关于武汉大学撤销处分的帖子。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "source_node_name": "外媒",
        "target_node_name": "本地居民",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159635Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "df9af639-7bd1-462e-ad39-8571d6088340",
        "name": "CLASSIFIED_AS",
        "fact": "墩墩舆情课工作室 is listed as a professional analysis and research institution in the Wuhan University brand reputation analysis report.",
        "fact_type": "CLASSIFIED_AS",
        "source_node_uuid": "c1340dbc-4054-4161-b82c-2f9048b5243f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "墩墩舆情课工作室",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:24.40644Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a362d5c7-a4c4-414e-8877-93f5f4246699"
        ]
      },
      {
        "uuid": "df8fc34e-7639-42a5-a73e-8960e51c889b",
        "name": "RELATES_TO",
        "fact": "校友群体评论分享经验才能推动更好的改革与发展，可能涉及宿舍条件问题。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "c50d22bc-12f6-4772-90b0-78557783f98d",
        "source_node_name": "校友群体",
        "target_node_name": "宿舍条件",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159683Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "def30b21-c292-444a-8eff-59234b1529b6",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道”希望通过讨论推动社会正义和进步。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "6e251f89-d9dc-48b4-898a-98ec331b5f7a",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "社会正义和进步",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159622Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "de930e77-8c98-48a6-a510-990bd41cf960",
        "name": "RELATES_TO",
        "fact": "平台 agreed on the importance of transparency and public participation regarding Wuhan University's approach, stating that open discussion promotes healthy educational development and societal progress.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0d59789e-956d-4c8d-8cf6-280ff55ac060",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "平台",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:48.874Z",
        "valid_at": "2026-02-09T08:10:41.889Z",
        "invalid_at": "2026-02-09T08:34:01.312013Z",
        "expired_at": "2026-02-09T08:34:29.135744Z",
        "episodes": [
          "76be12ce-2e4e-42fa-b95e-8ac199e4e22f",
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "de6672f0-f32e-4634-9184-4f95784ff785",
        "name": "EXPRESSES_SUPPORT_FOR",
        "fact": "家长 (36-45岁) 引用内地高校的帖子并评论称家长要积极支持教育政策的透明与改进。",
        "fact_type": "EXPRESSES_SUPPORT_FOR",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.090048Z",
        "valid_at": "2026-02-09T08:21:32.953355Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9"
        ]
      },
      {
        "uuid": "de35afc3-94bd-44ab-9034-3d20ee4b2f70",
        "name": "HAS_BUDGET_ITEM_DETAIL",
        "fact": "The per-student dormitory maintenance funding for Wuhan University was only 432 yuan/year in the 2024 budget.",
        "fact_type": "HAS_BUDGET_ITEM_DETAIL",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "武汉大学",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:58:11.092911Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2aea39f7-ec6b-4151-9577-55237fd2d26e"
        ]
      },
      {
        "uuid": "de0885e1-4a70-40a1-97c2-b73477aaf55f",
        "name": "RELATES_TO",
        "fact": "The school leadership called for participation in the discussion to jointly promote change regarding education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0545b54b-41a8-42d2-9915-9c5d64a5fd01",
        "target_node_uuid": "80c1e2a9-a941-4fd6-8f99-84d029e46d05",
        "source_node_name": "校领导",
        "target_node_name": "教育",
        "attributes": {},
        "created_at": "2026-02-09T08:26:12.890934Z",
        "valid_at": "2026-02-09T08:26:05.995787Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07"
        ]
      },
      {
        "uuid": "dde3013e-0458-4ceb-81ad-0ef186d3dadb",
        "name": "ISSUED_RESPONSE_TO",
        "fact": "Hong Kong Baptist University responded to the incident by stating it has clear admission policies and codes of conduct regarding Yang Jingyuan.",
        "fact_type": "ISSUED_RESPONSE_TO",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "香港浸会大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.58236Z",
        "valid_at": "2025-07-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "ddbefa61-af30-4939-8baa-12d05d7217df",
        "name": "EXHIBITS_LACK_OF_DIALOGUE",
        "fact": "The principal's response of 'waiting for higher-ups' and sending 'kind warnings' late at night to netizens highlights a serious gap in the dialogue mechanism of the school.",
        "fact_type": "EXHIBITS_LACK_OF_DIALOGUE",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "学校",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.03954Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "ddb8299c-69cd-465c-9698-9d35b1b9436b",
        "name": "SHOULD_REFORM_NARRATIVE",
        "fact": "Wuhan University (Wuda) should reshape its brand narrative to focus on being a university that bravely faces problems and continuously self-reforms, rather than just a 'beautiful Wuda'.",
        "fact_type": "SHOULD_REFORM_NARRATIVE",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "武汉大学",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:59:38.024269Z",
        "valid_at": "2026-02-09T07:44:21.626652Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8cb31355-167d-4c03-9a73-75cef2bc4627"
        ]
      },
      {
        "uuid": "dd25b9ca-2917-4dae-ae03-f24fffeb5cd4",
        "name": "RELATES_TO",
        "fact": "A netizen comments, emphasizing the importance of transparency regarding Wuhan University's handling of a matter.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "a7cf08e6-d310-4b2e-b64f-2d0e0ec54648",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "信息透明度",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407Z",
        "valid_at": "2026-02-09T08:34:25.05Z",
        "invalid_at": "2026-02-09T08:34:37.125997Z",
        "expired_at": "2026-02-09T08:39:33.674076Z",
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "dd214dad-b425-4683-81db-a6535801d7a7",
        "name": "RELATES_TO",
        "fact": "IP用户 comments on the importance of transparency and fairness at Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "b4080117-9e87-46b5-987f-caba7802dbed",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "IP用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993Z",
        "valid_at": "2026-02-09T08:34:02.071Z",
        "invalid_at": "2026-02-09T08:34:25.050131Z",
        "expired_at": "2026-02-09T08:38:14.430148Z",
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67",
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "dce5deda-81ac-4342-9a32-8b1b1d1a86b2",
        "name": "RELATES_TO",
        "fact": "武汉大学与高等教育相关联。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "1f324880-ba4d-4cdf-876d-3db50eb5f561",
        "source_node_name": "武汉大学",
        "target_node_name": "高等教育",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159732Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "dcabcc54-a2fb-47a7-b03d-2af3a5da1b06",
        "name": "RELATES_TO",
        "fact": "央媒调查记者 expresses hope that the school authority responds actively to public concerns.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "01cd14f7-c021-443b-9995-b0ee9c937b37",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "央媒调查记者",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198Z",
        "valid_at": "2026-02-09T08:02:12.13Z",
        "invalid_at": "2026-02-09T08:10:33.213256Z",
        "expired_at": "2026-02-09T08:11:00.200284Z",
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076"
        ]
      },
      {
        "uuid": "dc5aa454-8d21-47e4-aeea-8e5f360fa4b0",
        "name": "HAS_DATA_PROVIDED",
        "fact": "知微事见数据平台 provided data for the impact index of the 图書館性骚扰诬告案.",
        "fact_type": "HAS_DATA_PROVIDED",
        "source_node_uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "target_node_uuid": "d9f20b6d-b34d-473a-aeb2-84288a72e17c",
        "source_node_name": "知微事见数据平台",
        "target_node_name": "图书馆性骚扰诬告案",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453602Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "dc1161d4-1667-4257-a2cd-6e779b64914d",
        "name": "RELATES_TO",
        "fact": "ChatGPT commented on the post from 普通高校 regarding Wuhan University revoking the disciplinary action against 肖某某 and the commitment to academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": "2026-02-09T08:07:00.65917Z",
        "expired_at": "2026-02-09T08:08:07.987012Z",
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea"
        ]
      },
      {
        "uuid": "db9a8fbd-f431-4bcf-9fa8-5f93772bd572",
        "name": "ISSUED_STATEMENT",
        "fact": "The school's logistics department initially released a notification stating the formaldehyde levels were 'qualified'.",
        "fact_type": "ISSUED_STATEMENT",
        "source_node_uuid": "ac8c1a51-07dc-449e-99a3-bc7f27a25480",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校方后勤部门",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc",
          "5d7d5f2c-2adc-425a-be69-ccd2a4c0cc73"
        ]
      },
      {
        "uuid": "db7b6ed0-ebe8-45a0-b81c-af85745c57c9",
        "name": "HAS_BUDGET_DATA_FOR",
        "fact": "Huazhong University of Science and Technology's per-student dormitory maintenance expenditure in the 2024 budget was 1,847 yuan/year, which is higher than the average for National 985 Universities (1,200 yuan/year).",
        "fact_type": "HAS_BUDGET_DATA_FOR",
        "source_node_uuid": "6871b9b9-0c75-4732-a91f-ff997256c76d",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "华中科技大学",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773188Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "d99819ed-2b51-49a4-a44c-cdbf5fd496d4",
        "name": "ALUMNUS_OF",
        "fact": "Chen Dongsheng is an alumnus of Wuhan University whose social achievements support the university's talent cultivation quality.",
        "fact_type": "ALUMNUS_OF",
        "source_node_uuid": "a59e649b-5d56-405b-b54a-32c3b9c87f4b",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "陈东升",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:59:36.232833Z",
        "valid_at": "2026-02-09T07:44:21.622348Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ffa22669-099f-4a8e-8fa6-3b02638845f9"
        ]
      },
      {
        "uuid": "d8dca62f-484f-4645-ae16-6a99ca212fbb",
        "name": "REVEALS_SHORTCOMING_IN",
        "fact": "校方的应对模式暴露了其在现代大学治理方面的严重短板",
        "fact_type": "REVEALS_SHORTCOMING_IN",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "62bad7aa-e936-4d94-97e9-76cd0855a5cb",
        "source_node_name": "校方",
        "target_node_name": "现代大学治理",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691Z",
        "valid_at": "2026-02-09T07:44:03.55Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:08.494492Z",
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "d8447a53-8519-4415-a4fd-7c16c8a66373",
        "name": "PERFORMED_ACTION",
        "fact": "Students' health and justice should not be exchanged for Wuhan University's cherry blossoms.",
        "fact_type": "PERFORMED_ACTION",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "武汉大学",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:45:00.436Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:05.874113Z",
        "episodes": [
          "f570c13a-964f-4f85-921d-5866f7c9083c"
        ]
      },
      {
        "uuid": "d70d4e27-db99-4a66-bc8f-375ae44853f5",
        "name": "RELATES_TO",
        "fact": "世界卫生组织评论称学术诚信和透明度是科学进步的基石，并呼吁关注此议题。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6ecfd317-a009-4ad5-ad56-1edb17fd4192",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "世界卫生组织",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:08:05.306225Z",
        "valid_at": "2026-02-09T08:07:00.65917Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "d62f4e26-9cf5-45a7-b8ab-75532029d1a0",
        "name": "SHARES_CONTENT",
        "fact": "本地居民 shared a post from 普通高校 about Wuhan University's decision to revoke the disciplinary action against Xiao Moumou.",
        "fact_type": "SHARES_CONTENT",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "本地居民",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:24:21.382Z",
        "valid_at": "2026-02-09T08:23:46.884Z",
        "invalid_at": "2026-02-09T08:28:41.741372Z",
        "expired_at": "2026-02-09T08:29:22.711573Z",
        "episodes": [
          "152a2509-c450-4a86-8ee5-725c473e9e5b"
        ]
      },
      {
        "uuid": "d47b3bd1-4cfe-4545-8b21-aae2917d1321",
        "name": "SHOULD_ENGAGE_IN_DIALOGUE",
        "fact": "Student Representatives should participate in live broadcasts for visual and personified communication.",
        "fact_type": "SHOULD_ENGAGE_IN_DIALOGUE",
        "source_node_uuid": "593b9e78-9e35-4f3f-b319-291798d4cb96",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "学生代表",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478133Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "d3d0a64c-773c-4d48-ae98-f3f3484e588d",
        "name": "EXPOSED_WEAKNESS_IN",
        "fact": "The incident exposed Wuhan University's shortcomings in public opinion communication.",
        "fact_type": "EXPOSED_WEAKNESS_IN",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "武汉大学",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:50:27.343Z",
        "valid_at": "2026-02-09T07:44:12.615Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:05.400383Z",
        "episodes": [
          "4618d72a-9720-486b-bba3-b17aa97f14b5"
        ]
      },
      {
        "uuid": "d36c6aee-d692-4c4b-8df2-e4f8b5218e38",
        "name": "RISK_OF_LOSS_OF_HIGH_QUALITY_STUDENTS",
        "fact": "Wuhan University faces a potential loss rate of up to 45% of its top-tier students (top 1000 in the province) due to reputation crisis.",
        "fact_type": "RISK_OF_LOSS_OF_HIGH_QUALITY_STUDENTS",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "6d8acc28-2626-4a5f-ba1d-f8a0266f5c6d",
        "source_node_name": "武汉大学",
        "target_node_name": "985",
        "attributes": {},
        "created_at": "2026-02-09T07:58:49.96Z",
        "valid_at": "2026-02-09T07:44:20.342Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a1727d3e-d929-4eda-b0dc-e6669cb71a9a",
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "d33d2a89-bfe4-4e57-b5c0-f9d0d2cfa041",
        "name": "CRITICIZED_BY",
        "fact": "The media reported on Wuhan University's failure to revoke the punishment for Xiao Moumou after the court ruling, leading to a crisis of public trust.",
        "fact_type": "CRITICIZED_BY",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "source_node_name": "武汉大学",
        "target_node_name": "多家媒体",
        "attributes": {},
        "created_at": "2026-02-09T07:47:59.73Z",
        "valid_at": "2025-08-21T00:00:00Z",
        "invalid_at": "2026-02-09T08:02:10.583693Z",
        "expired_at": "2026-02-09T08:03:30.527738Z",
        "episodes": [
          "9f0263f9-07c7-44d8-96e8-c4e78cb9344f"
        ]
      },
      {
        "uuid": "d3274f50-d034-491d-90b4-6f80df1ca103",
        "name": "AFFECTS_INTERESTS_OF",
        "fact": "Twitter expressed hope that the school would strengthen communication with students and protect student interests regarding the decision transparency.",
        "fact_type": "AFFECTS_INTERESTS_OF",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "Twitter",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802594Z",
        "valid_at": "2026-02-09T08:08:47.764152Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248"
        ]
      },
      {
        "uuid": "d24eb79e-f9c0-41c3-b786-c3f6473420f3",
        "name": "REFUTED_BY",
        "fact": "The school's logistics department's 'qualified' notification was quickly refuted by the third-party report uploaded by students.",
        "fact_type": "REFUTED_BY",
        "source_node_uuid": "ac8c1a51-07dc-449e-99a3-bc7f27a25480",
        "target_node_uuid": "68d55b7b-3dcc-4082-a00d-55699e6003b0",
        "source_node_name": "校方后勤部门",
        "target_node_name": "第三方报告",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592778Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "d182baee-57f3-447f-bf2a-cb22aa416e15",
        "name": "RELATES_TO",
        "fact": "Media Engine comments on the handling method of Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "Media Engine",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198Z",
        "valid_at": "2026-02-09T08:02:12.13Z",
        "invalid_at": "2026-02-09T08:06:58.376Z",
        "expired_at": "2026-02-09T08:07:28.56Z",
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076",
          "a4059ff3-3179-4031-bf6e-e10aac7edf58",
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "d13cc218-e263-49a0-8b27-0d6e317ca223",
        "name": "RELATES_TO",
        "fact": "A local resident commented on the importance of educational fairness and transparency regarding Wuhan University's issues for the children's future.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "本地居民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:08.956Z",
        "valid_at": "2026-02-09T08:34:00.517Z",
        "invalid_at": "2026-02-09T08:34:02.071Z",
        "expired_at": "2026-02-09T08:38:44.951817Z",
        "episodes": [
          "406d1ea8-bd21-4dc1-9148-a48078e56d79",
          "d0aff278-55dc-4a8f-80c6-d747f8abd4d0"
        ]
      },
      {
        "uuid": "ce4baf85-f10a-42df-ab51-5355ee352289",
        "name": "HAS_LOW_RECORD",
        "fact": "Wuhan University reached a low positive sentiment value of 6.4%, setting a record low for 985 universities.",
        "fact_type": "HAS_LOW_RECORD",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "武汉大学",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197004Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "ce27e1d5-0300-4f07-9f75-80679b06b020",
        "name": "IS_OFFICIAL_SOURCE_FOR",
        "fact": "武汉经济技术开发区人民法院 is listed as an official source.",
        "fact_type": "IS_OFFICIAL_SOURCE_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "cd70aae5-a530-47f2-9cb8-17c272c40779",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉经开区人民法院",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T08:16:54.573358Z",
        "expired_at": "2026-02-09T08:17:24.829477Z",
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "cd860b12-8eb5-4600-b029-735bbdac9a7b",
        "name": "HAS_MOTIVATION_LINKED_TO",
        "fact": "The motivation for the 80s alumni and parents to be protective of the school is partly due to deep affection for the alma mater and partly linked to their own interests (e.g., value of children's degrees, premium on school district housing).",
        "fact_type": "HAS_MOTIVATION_LINKED_TO",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "校友",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157136Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "cc369bc5-2f1c-415d-9455-9c57dcee8bd1",
        "name": "CLASSIFIED_AS",
        "fact": "清博大数据 is listed as a professional analysis and research institution in the Wuhan University brand reputation analysis report.",
        "fact_type": "CLASSIFIED_AS",
        "source_node_uuid": "be9888e6-bc3b-4aa0-a5bc-f41d6c351f4a",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "清博大数据",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:24.406473Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a362d5c7-a4c4-414e-8877-93f5f4246699"
        ]
      },
      {
        "uuid": "cc0e2c50-0bc2-4e1a-9c02-7db71c5336ff",
        "name": "RELATES_TO",
        "fact": "Wuhan University acknowledged and thanked entities like 平台 for their in-depth discussion on academic integrity and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "1eae72e7-19fe-4789-b2ef-fba5e31ef856",
        "source_node_name": "武汉大学",
        "target_node_name": "平台",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.788447Z",
        "valid_at": "2026-02-09T08:23:37.368872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "cbf34103-dc78-4068-8793-72c01e12d0c7",
        "name": "RELATES_TO",
        "fact": "女性用户 commented that the transparency of the handling methods by 武汉大学 is crucial for educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "女性用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790526Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "cb8aefa4-1ea6-41a1-856d-1420b2650984",
        "name": "COMMENTS_ON",
        "fact": "An '在校本科生' supports the transparency and academic integrity demonstrated by '武汉大学' in overturning Xiao XX's punishment.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "在校本科生",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491Z",
        "valid_at": "2026-02-09T08:26:18.049Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d",
          "382c218a-518f-40de-84e4-2505ad776a67"
        ]
      },
      {
        "uuid": "cb7a72d5-bf1f-4bcd-9f1d-ec861ea4b987",
        "name": "RELATES_TO",
        "fact": "肖某某 was subject to disciplinary action by 武汉大学.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "d38cdaab-b768-4701-8ce8-dc8d6edb9fa6",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159825Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "cb234f3f-48b7-45e7-9d42-46d542b40f28",
        "name": "HAS_COMPLEX_POSITION",
        "fact": "The position of 青年校友 is the most complex and wavering, compared to the 'school defense sentiment' of 80后校友.",
        "fact_type": "HAS_COMPLEX_POSITION",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "source_node_name": "校友",
        "target_node_name": "校友",
        "attributes": {},
        "created_at": "2026-02-09T07:56:17.195Z",
        "valid_at": "2026-02-09T07:44:16.475Z",
        "invalid_at": "2026-02-09T08:34:22.740153Z",
        "expired_at": "2026-02-09T08:36:59.134912Z",
        "episodes": [
          "59c62841-9777-45b7-892d-7102dc4d5323"
        ]
      },
      {
        "uuid": "cb077c71-df4b-4750-a12b-bc48eff5bb48",
        "name": "COMMENTS_ON",
        "fact": "硕博 supports Wuhan University's strict review of academic misconduct and calls for more transparency and fairness.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "硕博",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:55.37605Z",
        "valid_at": "2026-02-09T08:31:18.65285Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "19c6853d-6159-4090-82fb-643fabb651a4"
        ]
      },
      {
        "uuid": "c9d95f30-d870-453e-82af-9a412f2aed5b",
        "name": "USES",
        "fact": "校方的应对模式是传统的、行政逻辑优先的",
        "fact_type": "USES",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "1111b8c6-65a8-4ae3-9a2f-c8c83e643731",
        "source_node_name": "校方",
        "target_node_name": "行政逻辑",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691Z",
        "valid_at": "2026-02-09T07:44:03.55Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:00.837723Z",
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "c96c183b-1940-4dbd-8ef6-25466d5338e1",
        "name": "INITIATED_PROCEDURE_AGAINST",
        "fact": "Hong Kong Baptist University formally started an independent review process concerning Yang Jingyuan on August 3rd.",
        "fact_type": "INITIATED_PROCEDURE_AGAINST",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "香港浸会大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:49:39.853246Z",
        "valid_at": "2025-08-03T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d8ae82e0-fc84-40c7-98a7-4cd23d6b31a4"
        ]
      },
      {
        "uuid": "c93bdd1a-5de4-4f00-a9e0-9ac99e1d16fb",
        "name": "RELATES_TO",
        "fact": "肖某某 commented that Wuhan University's focus on transparency in handling procedures is crucial, especially for investigations into sexual harassment incidents, to enhance trust and safety.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:34.088Z",
        "valid_at": "2026-02-09T08:31:01.901Z",
        "invalid_at": "2026-02-09T08:34:02.071613Z",
        "expired_at": "2026-02-09T08:34:50.377486Z",
        "episodes": [
          "62884b80-3d8c-4c38-b6be-ea1c88f38e14"
        ]
      },
      {
        "uuid": "c93a509d-9e5a-451a-ad14-fef42627a9de",
        "name": "RELATES_TO",
        "fact": "武汉大学 expressed hope that teachers and students will actively participate in discussions to promote the optimization of the educational environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "94420e97-3e78-4b25-b527-31c315b90452",
        "source_node_name": "武汉大学",
        "target_node_name": "师生",
        "attributes": {},
        "created_at": "2026-02-09T08:17:40.885114Z",
        "valid_at": "2026-02-09T08:16:55.367688Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "457545cb-dab1-4fb4-8782-089b3734efd9"
        ]
      },
      {
        "uuid": "c8e5c180-00ce-470b-af1f-d3ec489b3d46",
        "name": "REVEALED_INEFFICIENCY",
        "fact": "Wuhan University's 2024 budget showed that per-student dormitory maintenance funding was only 432 yuan/year, ranking third from the bottom among 985 universities.",
        "fact_type": "REVEALED_INEFFICIENCY",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "武汉大学",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592796Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "c8ce27bd-e2c4-4bd8-aab6-cc839f465016",
        "name": "IS_RELATED_TO",
        "fact": "Wuhan University experienced a negative sentiment peak of 72.8% during the Formaldehyde Incident.",
        "fact_type": "IS_RELATED_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "武汉大学",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453531Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "c81c24b4-b885-4ec0-854f-5f8825ec7004",
        "name": "POSTS_ABOUT",
        "fact": "Twitter posted a message suggesting a discussion on topics related to social affairs, which implies an interest in procedural justice.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "Twitter",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818565Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "c7b0c238-4f34-4ec3-aa4b-88766569284b",
        "name": "AFFECTS",
        "fact": "If Wuhan University successfully handles the crisis, it can become a model case for the modernization of Chinese university governance, enhancing industry leadership.",
        "fact_type": "AFFECTS",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "4116e1b6-dfcd-4fa4-8dba-01791a061c63",
        "source_node_name": "武汉大学",
        "target_node_name": "中国高校治理现代化",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413083Z",
        "valid_at": "2026-02-09T07:44:22.891259Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "c79185a3-01d0-4482-b81a-fecd88596c4b",
        "name": "RELATES_TO",
        "fact": "普通高校 commented on the importance of academic integrity and continuing related discussions to improve the educational environment's transparency and positive energy.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "普通高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:31.887Z",
        "valid_at": "2026-02-09T08:10:41.127Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8fc27535-2323-470c-9d68-dcf63f478046",
          "003ece39-cfd7-4c55-a920-25c03dc33d35",
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07"
        ]
      },
      {
        "uuid": "c76deb90-5311-41f8-b9c1-df0b7abed464",
        "name": "LIKES_POST_FROM",
        "fact": "The Alumni Group liked a post from Reddit seeking opinions and suggestions regarding school management and services.",
        "fact_type": "LIKES_POST_FROM",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "source_node_name": "校友群体",
        "target_node_name": "Reddit",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818547Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "c7253520-b6b1-45db-931e-4ac664657065",
        "name": "RELATES_TO",
        "fact": "The Professor quotes the post from the University regarding the rescinded disciplinary action against Xiao Moumou and comments that academic integrity is the foundation of education, urging higher education institutions to adhere to transparency and fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "导师",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802477Z",
        "valid_at": "2026-02-09T08:08:47.764152Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248"
        ]
      },
      {
        "uuid": "c6f2485d-e074-4fb1-839f-80f6df9591ff",
        "name": "CASE_STUDY_INCLUDES",
        "fact": "Wikipedia has included the event involving Hong Kong Baptist University as a typical case study for how cross-border educational institutions handle crises.",
        "fact_type": "CASE_STUDY_INCLUDES",
        "source_node_uuid": "438209d1-0345-4f23-bddd-6bd69054744e",
        "target_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "source_node_name": "维基百科",
        "target_node_name": "香港浸会大学",
        "attributes": {},
        "created_at": "2026-02-09T07:49:39.853274Z",
        "valid_at": "2026-02-09T07:44:11.335576Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d8ae82e0-fc84-40c7-98a7-4cd23d6b31a4"
        ]
      },
      {
        "uuid": "c68dde9f-43d1-47e7-a573-c76c6c458b5d",
        "name": "GENERATES_NEGATIVE_IMPACT_ON",
        "fact": "The school administration's hollow, lacking substance response strategy worsened public backlash.",
        "fact_type": "GENERATES_NEGATIVE_IMPACT_ON",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "校方",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402Z",
        "valid_at": "2026-02-09T07:44:04.856Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:04.953173Z",
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "c53cd0bf-3a2d-47c3-bf19-5649396b24b0",
        "name": "SUPPORTS",
        "fact": "武大副校长 supports the focus on fairness and transparency in education, which is relevant to students.",
        "fact_type": "SUPPORTS",
        "source_node_uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "target_node_uuid": "6d4ac5e4-e4f7-44cf-923b-aba75982fd8a",
        "source_node_name": "武大副校长",
        "target_node_name": "学生们",
        "attributes": {},
        "created_at": "2026-02-09T08:17:22.476253Z",
        "valid_at": "2026-02-09T08:16:54.573358Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "202ac4f7-41f8-4b53-b9fa-5d2a9ad28b6d"
        ]
      },
      {
        "uuid": "c4df2668-b53b-4b0d-82fb-840c8f47d621",
        "name": "PERFORMED_BY",
        "fact": "#WHUScandal gained high visibility on Twitter, reaching the 7th position on the trend list, which resulted in approximately 18 million reads.",
        "fact_type": "PERFORMED_BY",
        "source_node_uuid": "eb0f823a-6574-4f70-a719-66db87a0f5f7",
        "target_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "source_node_name": "WHUScandal",
        "target_node_name": "Twitter",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453381Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "c4728b52-8eef-4cb4-9f29-d2a6b5ed799c",
        "name": "ACCOUNTABLE_FOR",
        "fact": "The advisor (导师) of Yang Jingyuan (杨景媛) should be held accountable for the thesis incident.",
        "fact_type": "ACCOUNTABLE_FOR",
        "source_node_uuid": "42ee82b9-7bc0-49c4-a208-44fbc3368830",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "导师",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717453Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "c46f1c7c-1b78-473c-905a-c32c00751c47",
        "name": "EXPRESSES_AGREEMENT_ON",
        "fact": "The student sees improving transparency in education as the basis for protecting student rights, linking it to education justice.",
        "fact_type": "EXPRESSES_AGREEMENT_ON",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "c5e1acfb-a18a-4120-9f60-1a31527b8544",
        "source_node_name": "学生",
        "target_node_name": "教育公正",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992758Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "c459c96e-4a15-45e0-8438-836cf344d6d4",
        "name": "ISSUED_COMMUNICATION_TO",
        "fact": "Hong Kong Baptist University sent Yang Jingyuan a letter to verify moral issues.",
        "fact_type": "ISSUED_COMMUNICATION_TO",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "香港浸会大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.582378Z",
        "valid_at": "2025-07-31T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "c447240f-bcc2-492b-9c7a-28488a2dab8a",
        "name": "PERFORMS",
        "fact": "The university administration (校方) tends to issue one-way, closed official notices instead of engaging in sincere, equal dialogue with the public (公众).",
        "fact_type": "PERFORMS",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "校方",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.03965Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "c2d77857-6b13-4d28-b9d2-5d3eaa933338",
        "name": "IS_MAJOR_PARTICIPANT_IN",
        "fact": "在校本科生 belong to the Z世代 group and are the main participants and proponents of rights defense in the public opinion events.",
        "fact_type": "IS_MAJOR_PARTICIPANT_IN",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "source_node_name": "在校本科生",
        "target_node_name": "Z世代",
        "attributes": {},
        "created_at": "2026-02-09T07:56:17.195467Z",
        "valid_at": "2026-02-09T07:44:16.475499Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "59c62841-9777-45b7-892d-7102dc4d5323"
        ]
      },
      {
        "uuid": "c2d5481b-95b0-49d2-a5da-b00df252b712",
        "name": "RESPONDS_TO",
        "fact": "武汉经开区人民法院 commented on the discussion surrounding Wuhan University's handling of a specific case, emphasizing transparency and openness as crucial for public trust in judicial fairness.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "cd70aae5-a530-47f2-9cb8-17c272c40779",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "武汉经开区人民法院",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:22.476238Z",
        "valid_at": "2026-02-09T08:16:54.573358Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "202ac4f7-41f8-4b53-b9fa-5d2a9ad28b6d"
        ]
      },
      {
        "uuid": "c271e28f-123d-44f1-97ed-18c456a386f2",
        "name": "RELATES_TO",
        "fact": "Public opinion demanded holding the advisor and the defense committee jointly responsible for the academic misconduct.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "42ee82b9-7bc0-49c4-a208-44fbc3368830",
        "target_node_uuid": "5e068993-825e-4823-9ddf-9153de89f6e9",
        "source_node_name": "导师",
        "target_node_name": "答辩委员会",
        "attributes": {},
        "created_at": "2026-02-09T07:49:35.313Z",
        "valid_at": "2026-02-09T07:44:11.327Z",
        "invalid_at": "2026-02-09T07:44:24.160098Z",
        "expired_at": "2026-02-09T08:01:50.365697Z",
        "episodes": [
          "d383d2dc-dadd-49f2-a197-aede3132a8dc"
        ]
      },
      {
        "uuid": "c220ba9d-b4ea-4850-8641-1cd3885ac722",
        "name": "FILED_LAWSUIT_AGAINST",
        "fact": "Yang Jingyuan formally sued Xiao Moumou, initiating judicial proceedings in June 2024.",
        "fact_type": "FILED_LAWSUIT_AGAINST",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "杨景媛",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:47:57.565675Z",
        "valid_at": "2024-06-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a373eb3b-337e-4cf4-ade7-8db775ad6c87"
        ]
      },
      {
        "uuid": "c16d2962-aa86-4f80-9093-3eb27cac7917",
        "name": "RESPONDS_TO",
        "fact": "外媒 commented on Wuhan University's handling of matters concerning educational transparency and fairness, and its effect on student trust.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "外媒",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:22.476Z",
        "valid_at": "2026-02-09T08:16:54.573Z",
        "invalid_at": "2026-02-09T08:26:05.995Z",
        "expired_at": "2026-02-09T08:26:15.3Z",
        "episodes": [
          "202ac4f7-41f8-4b53-b9fa-5d2a9ad28b6d",
          "e71fa05a-acb8-4c86-a490-35d518c48cab"
        ]
      },
      {
        "uuid": "c1107e08-cb59-4f3b-8a31-dd49c1414756",
        "name": "RELATES_TO",
        "fact": "A '外省网民' supports the action taken by '武汉大学' (communicated via '普通高校') to change the status quo, viewing it as progress toward educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "外省网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491Z",
        "valid_at": "2026-02-09T08:26:18.049Z",
        "invalid_at": "2026-02-09T08:28:42.512Z",
        "expired_at": "2026-02-09T08:39:57.602342Z",
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d",
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "c077e931-38e9-4b28-ab7d-420782c51670",
        "name": "RELATES_TO",
        "fact": "武汉大学 (implied by 普通高校 context) revoked the disciplinary action against 肖某某 based on the ruling of the 法院.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "target_node_uuid": "6db5e83a-dae9-4578-b4c5-b4bf389c8c16",
        "source_node_name": "普通高校",
        "target_node_name": "法院",
        "attributes": {},
        "created_at": "2026-02-09T08:29:40.927Z",
        "valid_at": "2026-02-09T08:28:42.512Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:12.520152Z",
        "episodes": [
          "dcee0c49-e10a-40c8-ae26-a570ef77bdcd",
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "c0417134-34e1-43b5-b8dd-965f392f620d",
        "name": "ACCUSED_OF",
        "fact": "Yang Jingyuan accused Xiao Moumou of 'long-distance sexual harassment' and published a video in July 2023.",
        "fact_type": "ACCUSED_OF",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "杨景媛",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:47:57.565608Z",
        "valid_at": "2023-07-11T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a373eb3b-337e-4cf4-ade7-8db775ad6c87"
        ]
      },
      {
        "uuid": "c0237aff-5910-4094-b2da-4e01d74fefc3",
        "name": "RELATES_TO",
        "fact": "Reddit commented on the transparency and fairness in how Wuhan University handles certain affairs, encouraging discussion for educational reform.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "Reddit",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.788Z",
        "valid_at": "2026-02-09T08:23:37.368Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b",
          "406d1ea8-bd21-4dc1-9148-a48078e56d79"
        ]
      },
      {
        "uuid": "bfa241e1-c79f-401f-9a7c-85d3a0936800",
        "name": "RELATES_TO",
        "fact": "外媒评论关于教育改革的讨论是推进高等教育公平和透明的重要一步。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "1f324880-ba4d-4cdf-876d-3db50eb5f561",
        "source_node_name": "外媒",
        "target_node_name": "高等教育",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159662Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "bf21fb8e-4b2b-441f-bab9-883982c6a033",
        "name": "LOSES_ENTITY",
        "fact": "Wuhan University is experiencing the departure of National杰青 candidates.",
        "fact_type": "LOSES_ENTITY",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "7b13bfd7-997c-46df-b1b6-b08afaac6465",
        "source_node_name": "武汉大学",
        "target_node_name": "国家杰青候选人",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.50616Z",
        "valid_at": "2026-02-09T07:44:20.345935Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "befd619e-2378-42a6-89ba-4bcfd861e0a0",
        "name": "WORKS_IN_FIELD",
        "fact": "Professor Yan Huan's team achieved results in virology which contributes to Wuhan University's hard academic strength.",
        "fact_type": "WORKS_IN_FIELD",
        "source_node_uuid": "c4ba9f7f-daf0-4301-a2ec-1be38527f436",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "严欢教授",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:59:36.232771Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ffa22669-099f-4a8e-8fa6-3b02638845f9"
        ]
      },
      {
        "uuid": "be1250cf-fa0a-4492-8690-2b9796233e0c",
        "name": "VISUAL_REPRODUCTION_DELAY",
        "fact": "The average delay for visual reproduction of negative public opinion regarding 甲醛宿舍 (formaldehyde dormitories) on short video platforms is only 2.1 hours.",
        "fact_type": "VISUAL_REPRODUCTION_DELAY",
        "source_node_uuid": "598826ba-1dea-450b-89de-cf1a69988e65",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "短视频平台",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789189Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "bdc5b888-830b-493d-86dd-533e8e48b48e",
        "name": "ACCOUNTABLE_FOR",
        "fact": "The defense committee (答辩委员会) concerning Yang Jingyuan's (杨景媛) thesis should be held accountable for the incident.",
        "fact_type": "ACCOUNTABLE_FOR",
        "source_node_uuid": "5e068993-825e-4823-9ddf-9153de89f6e9",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "答辩委员会",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717473Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "bc93db68-7735-4b5e-a1f9-60abfa77c84e",
        "name": "GENERATES_ACTIVITY_RELATED_TO",
        "fact": "Overseas alumni and students, motivated by alma mater recognition, initiated topics like #DefendWHU# to clarify and defend Wuhan University against external narratives, showing a tension between national identity and alma mater recognition as of 2025-11-28T18:16:00Z.",
        "fact_type": "GENERATES_ACTIVITY_RELATED_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "c7ea8f5a-0d0a-4ff5-aa10-65d88b7ed8b4",
        "source_node_name": "武汉大学",
        "target_node_name": "母校",
        "attributes": {},
        "created_at": "2026-02-09T07:47:10.091937Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f243c78d-48fb-4b94-bbcf-27a35265cdf2"
        ]
      },
      {
        "uuid": "bc9043d5-4c91-4437-8d6e-1729bbf3ac0c",
        "name": "ISSUED_STATEMENT",
        "fact": "Wuhan University announced the revocation of the disciplinary action against Xiao XX, stating the decision was based on a court ruling and re-examination.",
        "fact_type": "ISSUED_STATEMENT",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:03:27.309Z",
        "valid_at": "2026-02-09T08:02:10.583Z",
        "invalid_at": "2026-02-09T08:28:41.741372Z",
        "expired_at": "2026-02-09T08:29:22.711561Z",
        "episodes": [
          "d41c7daa-99ec-4354-ba43-fdca29f92d83",
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "bbb06073-ab83-497d-b050-9d7bd8f3f5f5",
        "name": "PERFORMS_ANALYSIS",
        "fact": "Media Engine conducted an analysis revealing Wuhan University's strong 'reputation moat'.",
        "fact_type": "PERFORMS_ANALYSIS",
        "source_node_uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "Media Engine",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506203Z",
        "valid_at": "2026-02-09T07:44:20.345935Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "bb66b2ea-6c18-4ecb-a885-4b7a59b010a2",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "Public opinion disputes evolved into a complex game involving netizens from other provinces against the school administration.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "外省网民",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.40238Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "bb3e083a-a2a6-498c-926f-a8feab30bdf5",
        "name": "RELATES_TO",
        "fact": "家长 (36-45岁) comments that 武汉大学 should be more open in its transparency and handling methods to build public trust in education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003Z",
        "valid_at": "2026-02-09T08:31:01.109Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:56.569347Z",
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605",
          "9cb918e5-f4d4-45de-ba97-725040df919a"
        ]
      },
      {
        "uuid": "bb389765-59a6-43ed-adbd-b455c8853a4e",
        "name": "RELATES_TO",
        "fact": "The Professor is a researcher in law and education, commenting on Wuhan University's actions.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "导师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802568Z",
        "valid_at": "2026-02-09T08:08:47.764152Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248"
        ]
      },
      {
        "uuid": "b9445abb-533e-458c-ab11-a0f3fed5b3f4",
        "name": "RELATES_TO",
        "fact": "学生 comments on the importance of increasing education transparency and public trust concerning the 教育系统.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "学生",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:35:08.391999Z",
        "valid_at": "2026-02-09T08:34:02.859Z",
        "invalid_at": "2026-02-09T08:34:24.277772Z",
        "expired_at": "2026-02-09T08:37:46.290769Z",
        "episodes": [
          "4e8c8096-7190-435d-8df3-af9239b92b91"
        ]
      },
      {
        "uuid": "b8fab70b-8145-40b7-8a37-6418f272ab94",
        "name": "RELATES_TO",
        "fact": "外省网民 posted about the need to focus more on education fairness and procedural justice in the information age.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "外省网民",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:29:40.927Z",
        "valid_at": "2026-02-09T08:28:42.512Z",
        "invalid_at": "2026-02-09T08:31:18.652Z",
        "expired_at": "2026-02-09T08:31:59.627Z",
        "episodes": [
          "dcee0c49-e10a-40c8-ae26-a570ef77bdcd",
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85",
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "b8c126f1-df7b-49a0-8997-1beb52ba09ed",
        "name": "IS_SUBJECT_OF",
        "fact": "Wuhan University is currently facing a severe brand reputation crisis in its modern history, according to the Wuhan University Brand Reputation In-depth Analysis Report.",
        "fact_type": "IS_SUBJECT_OF",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学品牌声誉深度分析报告",
        "attributes": {},
        "created_at": "2026-02-09T07:59:39.181595Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bc0777dd-c0f8-4dec-a5b1-933dd6bae2ff"
        ]
      },
      {
        "uuid": "b8839423-1224-43a5-b365-297f595b2757",
        "name": "ISSUES_SINGLE_DIRECTION_COMMUNICATION",
        "fact": "The school administration tends to issue unilateral and closed official notices instead of engaging in sincere dialogue with alumni.",
        "fact_type": "ISSUES_SINGLE_DIRECTION_COMMUNICATION",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "source_node_name": "校方",
        "target_node_name": "校友",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039533Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "b838559e-062b-489f-9912-f5bb18b0e002",
        "name": "REFERENCES",
        "fact": "The local resident's post mentioned that Wuhan University acted based on a judgment from the Court.",
        "fact_type": "REFERENCES",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "6db5e83a-dae9-4578-b4c5-b4bf389c8c16",
        "source_node_name": "本地居民",
        "target_node_name": "法院",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159777Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "b77c59a0-e746-4ea7-96ea-743f66b3e0b2",
        "name": "RELATES_TO",
        "fact": "分析师论坛评论认为武汉大学的声明体现了对学术诚信的重视，并呼吁所有教育机构在处理学术不端问题时更加透明与公正。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "分析师论坛",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:08:05.306254Z",
        "valid_at": "2026-02-09T08:07:00.65917Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "b7790a45-cbce-4e0f-9277-450ecb6b3042",
        "name": "IS_OFFICIAL_SOURCE_FOR",
        "fact": "武汉大学保卫部 is listed as an official source.",
        "fact_type": "IS_OFFICIAL_SOURCE_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "348f03bc-32a2-41bd-ad27-50882ecba228",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学保卫部",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453442Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "b7725a19-2a31-4ef8-84fd-33f86e52e173",
        "name": "PROJECTED_TO_HAVE_LOWER_RANKING",
        "fact": "Wuhan University's (Wuda) first-choice application rate among Hubei province candidates is predicted to drop below that of Huazhong University of Science and Technology for the first time.",
        "fact_type": "PROJECTED_TO_HAVE_LOWER_RANKING",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "6871b9b9-0c75-4732-a91f-ff997256c76d",
        "source_node_name": "武汉大学",
        "target_node_name": "华中科技大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:49.960821Z",
        "valid_at": "2026-02-09T07:44:20.342073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a1727d3e-d929-4eda-b0dc-e6669cb71a9a"
        ]
      },
      {
        "uuid": "b72fc934-ae27-402d-b863-cbac126d2c09",
        "name": "SUFFERED_FROM",
        "fact": "Xiao Moumou suffered from Post-Traumatic Stress Disorder (PTSD) due to the actions/inaction of the school administration.",
        "fact_type": "SUFFERED_FROM",
        "source_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "肖某某",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:48:01.09836Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f484a95e-3ce9-4e96-aad7-e55b0b2b73c7"
        ]
      },
      {
        "uuid": "b5a15791-9a4d-4283-91bc-b1891c2add53",
        "name": "CONSIDERS_SACRED",
        "fact": "Many in the 36-45 age group of parents and 80s alumni view the school as a sacred cultural totem.",
        "fact_type": "CONSIDERS_SACRED",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "校友",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157108Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "b528b73e-6763-49ec-b0d2-d7b2415d403a",
        "name": "MONITORS_FLOW",
        "fact": "Wuhan University should monitor the inflow and outflow of excellent young teachers.",
        "fact_type": "MONITORS_FLOW",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "f20e746a-a4fe-4985-ad68-0be4dc93ffe2",
        "source_node_name": "武汉大学",
        "target_node_name": "青年教师",
        "attributes": {},
        "created_at": "2026-02-09T08:01:15.960275Z",
        "valid_at": "2026-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6140507b-576b-4bf6-b041-0875071fe5a9"
        ]
      },
      {
        "uuid": "b4d43861-2ef6-4657-9ed6-c0da2c16c37e",
        "name": "OPERATES_IN",
        "fact": "行政逻辑优先的应对模式在瞬息万变的社交媒体环境中显得僵化和迟缓",
        "fact_type": "OPERATES_IN",
        "source_node_uuid": "1111b8c6-65a8-4ae3-9a2f-c8c83e643731",
        "target_node_uuid": "59fc78ca-4f7d-4e22-b5ba-f3be1fdc3bb3",
        "source_node_name": "行政逻辑",
        "target_node_name": "社交媒体环境",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691639Z",
        "valid_at": "2026-02-09T07:44:03.550568Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "b4cd5c13-1a92-4486-93a4-75962d7446d0",
        "name": "RELATES_TO",
        "fact": "其祖父 strongly agrees with the viewpoint expressed in an article regarding the importance of educational fairness and transparency for students' secure learning.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "其祖父",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503Z",
        "valid_at": "2026-02-09T08:16:53.814Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52",
          "457545cb-dab1-4fb4-8782-089b3734efd9"
        ]
      },
      {
        "uuid": "b489782c-b672-4564-aea4-122279c3c2cf",
        "name": "PROVIDES_DATA_OR_REPORTING",
        "fact": "Chongqing Upper News is listed as an authoritative media and data source.",
        "fact_type": "PROVIDES_DATA_OR_REPORTING",
        "source_node_uuid": "8fbb7d7f-0dde-4631-82bb-59599f95e47d",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "重庆上游新闻",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453584Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "b4616113-0f04-45ba-8a97-0f6b559863fc",
        "name": "IS_PART_OF",
        "fact": "The 'Graduate dormitory formaldehyde exceeding standard event' is part of a logistics management crisis at Wuhan University.",
        "fact_type": "IS_PART_OF",
        "source_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "target_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "source_node_name": "甲醛事件",
        "target_node_name": "顶尖学府",
        "attributes": {},
        "created_at": "2026-02-09T07:50:29.439001Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:06.146Z",
        "expired_at": "2026-02-09T07:51:13.340928Z",
        "episodes": [
          "8ca9cdc7-414f-470a-b74c-c88728b7acea"
        ]
      },
      {
        "uuid": "b45a4cd7-6ee3-4596-88b4-7f6f1e2b3bf3",
        "name": "REVIEWED_THESIS",
        "fact": "The thesis of Yang Jingyuan passed the review stage conducted by the supervisor.",
        "fact_type": "REVIEWED_THESIS",
        "source_node_uuid": "42ee82b9-7bc0-49c4-a208-44fbc3368830",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "导师",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395758Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "b454ac0d-f552-4d3f-b5cd-ceacbf767a5e",
        "name": "ATTEMPTED_TO_SHIRK_RESPONSIBILITY",
        "fact": "The school authority suggested it could not take disciplinary action against Yang Jingyuan because she had already graduated and her student status had automatically ended, a claim widely interpreted as an attempt to avoid regulatory responsibility.",
        "fact_type": "ATTEMPTED_TO_SHIRK_RESPONSIBILITY",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "校方",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395813Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "b41c274d-3467-41ae-8563-69a4f31469c7",
        "name": "TRIGGERED_PROTEST",
        "fact": "Students experienced collective dissatisfaction triggered by the formaldehyde exceeding standard event in graduate dormitories.",
        "fact_type": "TRIGGERED_PROTEST",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "学生",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T07:50:29.439Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": "2025-11-28T18:16:00Z",
        "expired_at": "2026-02-09T07:54:52.332515Z",
        "episodes": [
          "8ca9cdc7-414f-470a-b74c-c88728b7acea"
        ]
      },
      {
        "uuid": "b37a9eab-47c6-4b49-975c-6a152ee33eaf",
        "name": "RELATES_TO",
        "fact": "The National Crime Records Bureau of India stated that educational institutions should enhance transparency and establish ethical standards in light of the correlation between academic integrity and crime statistics.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "target_node_uuid": "e978c1f6-8d3c-4914-8c70-b254fc1e1bf1",
        "source_node_name": "印度国家犯罪研究局",
        "target_node_name": "教育机构",
        "attributes": {},
        "created_at": "2026-02-09T08:07:05.243268Z",
        "valid_at": "2026-02-09T08:06:57.611029Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "175acccb-5c16-4f25-bcbd-42078bc27056"
        ]
      },
      {
        "uuid": "b33562d1-5025-40ea-812a-a954d9d6af13",
        "name": "CALLS_FOR_IMPROVEMENT_FROM",
        "fact": "Foreign media hopes to see more concrete measures from Wuhan University to ensure educational fairness and public trust.",
        "fact_type": "CALLS_FOR_IMPROVEMENT_FROM",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "外媒",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:26.862Z",
        "valid_at": "2026-02-09T08:06:58.376Z",
        "invalid_at": "2026-02-09T08:16:54.573358Z",
        "expired_at": "2026-02-09T08:17:26.549826Z",
        "episodes": [
          "07dd716e-3439-466c-90ec-b71a2f2b2f7f"
        ]
      },
      {
        "uuid": "b29bbdbe-7886-4ba4-8335-7840bbf69491",
        "name": "RELATES_TO",
        "fact": "教育从业者 stresses the importance of educational fairness for student development.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "教育从业者",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790629Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "b2824a36-7d06-46f1-bcd5-bbd0ad5417b6",
        "name": "RELATES_TO",
        "fact": "The Professor expresses satisfaction with Wuhan University's emphasis on academic integrity, hoping this attitude spreads throughout the broader education system to ensure transparency and fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "导师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802Z",
        "valid_at": "2026-02-09T08:08:47.764Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248",
          "fe3da098-987c-410d-8339-78a3f445fde2"
        ]
      },
      {
        "uuid": "b2393129-0e68-4e2b-b1fb-8849a39d6cad",
        "name": "RELATES_TO",
        "fact": "Wuhan University acknowledged and thanked entities like the 印度国家犯罪研究局 for their in-depth discussion on academic integrity and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "source_node_name": "武汉大学",
        "target_node_name": "印度国家犯罪研究局",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.788439Z",
        "valid_at": "2026-02-09T08:23:37.368872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "b205c50b-79f5-4021-b535-5986d410a848",
        "name": "SHOULD_BE_REFERENCED_FOR_STRUCTURE",
        "fact": "The establishment of a Student Affairs Ombudsman should reference international first-class universities.",
        "fact_type": "SHOULD_BE_REFERENCED_FOR_STRUCTURE",
        "source_node_uuid": "20d66df5-ba10-44d8-92a0-acba8bce177f",
        "target_node_uuid": "bcbeb952-2613-4bfd-acbc-2d3b4fa88772",
        "source_node_name": "学生事务监察员",
        "target_node_name": "国际一流大学",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478152Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "b1eb5e64-0c70-40f7-adbe-e2ecb7d1bfda",
        "name": "DRIVES_CRITICISM",
        "fact": "Overseas alumni and students lead discussions on platforms like Twitter, Reddit, and Facebook, offering sharper criticism of the school and organizing global petitions.",
        "fact_type": "DRIVES_CRITICISM",
        "source_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "985高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927178Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "b11ef7b1-2ab5-4a8a-b736-7dddde52a6df",
        "name": "RELATES_TO",
        "fact": "学生 agrees with ChatGPT's view on the importance of transparency and public trust in education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "source_node_name": "学生",
        "target_node_name": "ChatGPT",
        "attributes": {},
        "created_at": "2026-02-09T08:35:26.623987Z",
        "valid_at": "2026-02-09T08:34:03.622985Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "41b21c3e-a7a6-4303-a618-3b77a031e723"
        ]
      },
      {
        "uuid": "b11b79b1-5f30-4e3a-a9a3-60b32304ae7b",
        "name": "PROVIDED_EVIDENCE",
        "fact": "Experts from Tongji Hospital provided professional argumentation regarding the case of Xiao Moumou, which played a key role in the trial.",
        "fact_type": "PROVIDED_EVIDENCE",
        "source_node_uuid": "24e1009b-6c28-471d-b98c-946414f71c19",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "同济医院",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:48:01.098294Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f484a95e-3ce9-4e96-aad7-e55b0b2b73c7"
        ]
      },
      {
        "uuid": "af48a8dc-64b7-4f76-8ef1-d28261a64389",
        "name": "RELATES_TO",
        "fact": "外省网民的帖子关注程序正义。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "外省网民",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159714Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "ae89525e-6851-49cf-9449-385e7bca9d84",
        "name": "RELATES_TO",
        "fact": "Media Engine notes that managers should listen to all voices in the complex social media environment to promote public trust.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "59fc78ca-4f7d-4e22-b5ba-f3be1fdc3bb3",
        "target_node_uuid": "a098be23-fa5e-48b1-9a6c-140f4af8fd9e",
        "source_node_name": "社交媒体环境",
        "target_node_name": "公众信任度",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407494Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "ae132653-4049-4fde-afbe-629b8ee697f9",
        "name": "LIKES",
        "fact": "硕博 liked a post from 湖北IP用户, where the user expressed anger about criticism against Wuhan University, framing it as an attack on their hometown, and advocated for protecting the university.",
        "fact_type": "LIKES",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "f82a672f-5966-427e-8b37-e05b87505fbb",
        "source_node_name": "硕博",
        "target_node_name": "湖北IP用户",
        "attributes": {},
        "created_at": "2026-02-09T08:31:55.376065Z",
        "valid_at": "2026-02-09T08:31:18.65285Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "19c6853d-6159-4090-82fb-643fabb651a4"
        ]
      },
      {
        "uuid": "adec0eb2-97ad-447a-8299-2cf1ec298627",
        "name": "RELATES_TO",
        "fact": "自媒体 commented that Wuhan University should focus more on the transparency of its handling methods based on general public feedback.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "自媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:31.887Z",
        "valid_at": "2026-02-09T08:10:41.127Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:58.111925Z",
        "episodes": [
          "8fc27535-2323-470c-9d68-dcf63f478046",
          "76be12ce-2e4e-42fa-b95e-8ac199e4e22f"
        ]
      },
      {
        "uuid": "ad7a01ad-6869-474f-987b-bf745833df9e",
        "name": "RECEIVED_RESPONSE_FROM",
        "fact": "Wuhan University proposed a temporary relocation plan as a solution, but this failed to address the fundamental issues, causing anxiety and disappointment among students (T3).",
        "fact_type": "RECEIVED_RESPONSE_FROM",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "武汉大学",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:51:53.943177Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5d7d5f2c-2adc-425a-be69-ccd2a4c0cc73"
        ]
      },
      {
        "uuid": "ad2f1779-0df2-40f3-94bf-0e7c41f2f7e5",
        "name": "IS_AUTHORITATIVE_MEDIA",
        "fact": "京报网 is listed as an authoritative media source, grouped with data platforms.",
        "fact_type": "IS_AUTHORITATIVE_MEDIA",
        "source_node_uuid": "aaabfaf1-8570-48d8-8af1-a96f3e3a4ce8",
        "target_node_uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "source_node_name": "京报网",
        "target_node_name": "知微事见数据平台",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453619Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "ad1f6e94-d382-47ba-a004-9b0d7cd4fe3d",
        "name": "EXPRESSES_SENTIMENT",
        "fact": "湖北IP用户, especially 学生家长, view criticism of 武汉大学 as an attack on their hometown, forming a localist narrative of defending the school means defending the hometown.",
        "fact_type": "EXPRESSES_SENTIMENT",
        "source_node_uuid": "f82a672f-5966-427e-8b37-e05b87505fbb",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "湖北IP用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:51.517Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T08:21:32.953355Z",
        "expired_at": "2026-02-09T08:21:45.297543Z",
        "episodes": [
          "b4ec923e-18f2-4834-a502-a3c858525d98"
        ]
      },
      {
        "uuid": "ad107374-8306-4a60-b6eb-055477cd5fbe",
        "name": "CITES_AND_COMMENTS",
        "fact": "ChatGPT quoted a post from \"普通高校\" about Wuhan University reversing disciplinary action against Xiao Moumou and stated the necessity of strengthening attention and practice of academic integrity.",
        "fact_type": "CITES_AND_COMMENTS",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:12:06.678Z",
        "valid_at": "2026-02-09T08:10:59.167Z",
        "invalid_at": "2026-02-09T08:17:04.907793Z",
        "expired_at": "2026-02-09T08:18:04.447832Z",
        "episodes": [
          "9e9bc9d6-85f4-4af9-b564-11ac5a6cc3cf"
        ]
      },
      {
        "uuid": "ac99fc68-8e6a-4504-bc1f-b2957be57e46",
        "name": "POSTED_ON",
        "fact": "An out-of-province netizen posted a message urging action to follow Wuhan University's case to speak up for what is right regarding educational fairness and procedural justice.",
        "fact_type": "POSTED_ON",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "外省网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:29:20.219Z",
        "valid_at": "2026-02-09T08:28:41.741Z",
        "invalid_at": "2026-02-09T08:28:42.512323Z",
        "expired_at": "2026-02-09T08:29:42.431996Z",
        "episodes": [
          "c361fced-0d49-4480-b8a6-f9e5ea236090"
        ]
      },
      {
        "uuid": "abd5c58a-47fb-4b8e-8699-95cd6954d38c",
        "name": "GENERATES_DATA_ABOUT",
        "fact": "The Insight Engine's data revealed that five major hot events concerning Wuhan University generated over 2.87 billion total platform reads between September 2023 and August 2025.",
        "fact_type": "GENERATES_DATA_ABOUT",
        "source_node_uuid": "59061e6e-354a-4315-9d19-c9eac03291f5",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "洞察引擎",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:00.436908Z",
        "valid_at": "2025-08-31T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f570c13a-964f-4f85-921d-5866f7c9083c"
        ]
      },
      {
        "uuid": "abb9644d-8d1a-4d43-b6fe-fdce276f877d",
        "name": "INITIATED_PROCEDURE_AGAINST",
        "fact": "Hong Kong Baptist University formally launched an independent review procedure against Yang Jingyuan.",
        "fact_type": "INITIATED_PROCEDURE_AGAINST",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "香港浸会大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.582394Z",
        "valid_at": "2025-08-03T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "ab881029-bbdb-47f3-8721-dfa57c9307cd",
        "name": "SHOULD_INVITE_TO_PARTICIPATE_IN_GOVERNANCE",
        "fact": "The school should actively build a platform to invite management consultants to participate in the school's governance reform.",
        "fact_type": "SHOULD_INVITE_TO_PARTICIPATE_IN_GOVERNANCE",
        "source_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "target_node_uuid": "81a79836-3395-4f4b-9dc4-bc3b738770ef",
        "source_node_name": "学校",
        "target_node_name": "管理顾问",
        "attributes": {},
        "created_at": "2026-02-09T07:59:38.024258Z",
        "valid_at": "2026-02-09T07:44:21.626652Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8cb31355-167d-4c03-9a73-75cef2bc4627"
        ]
      },
      {
        "uuid": "ab57131d-0b58-4d13-9590-4b50b41dee16",
        "name": "COMMENTS_ON",
        "fact": "校友 commented on the handling of Wuhan University, emphasizing the importance of broader attention to discussions on educational justice and transparency.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:10:58.609Z",
        "valid_at": "2026-02-09T08:10:33.213Z",
        "invalid_at": "2026-02-09T08:34:01.312013Z",
        "expired_at": "2026-02-09T08:34:29.135741Z",
        "episodes": [
          "a4059ff3-3179-4031-bf6e-e10aac7edf58"
        ]
      },
      {
        "uuid": "ab455b67-c1c2-49c5-8c33-daa0630c01b8",
        "name": "IS_AUTHORITATIVE_SOURCE",
        "fact": "央视网 is listed as an authoritative media source regarding 武汉大学 related events.",
        "fact_type": "IS_AUTHORITATIVE_SOURCE",
        "source_node_uuid": "7d4f4ce9-f557-42a6-97f0-3e6fb3f63334",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "央视网",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453488Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "ab262367-ea5d-4b2e-906b-1fab062ce4a8",
        "name": "RELATES_TO",
        "fact": "ChatGPT commented that the discussion triggered by the event warranted more analysis and suggestions regarding the transparency of academic handling.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "ChatGPT",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:31.88767Z",
        "valid_at": "2026-02-09T08:10:41.127049Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8fc27535-2323-470c-9d68-dcf63f478046"
        ]
      },
      {
        "uuid": "aaad7a15-0f89-490f-9855-b1b7ac40dfeb",
        "name": "HAS_BUDGET_DATA_FOR",
        "fact": "Wuhan University's per-student dormitory maintenance expenditure in the 2024 budget was 432 yuan/year, which is below the average for National 985 Universities (1,200 yuan/year).",
        "fact_type": "HAS_BUDGET_DATA_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "武汉大学",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773173Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "aa61297a-1696-407e-ad3d-4e06c7826393",
        "name": "RELATES_TO",
        "fact": "硕博 commented that fairness and transparency in education are inseparable and important parts of the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "7d4273ac-947f-45ac-92e1-fdd1a7d3f03c",
        "source_node_name": "硕博",
        "target_node_name": "教育体制",
        "attributes": {},
        "created_at": "2026-02-09T08:31:34.088Z",
        "valid_at": "2026-02-09T08:31:01.901Z",
        "invalid_at": "2026-02-09T08:31:18.652Z",
        "expired_at": "2026-02-09T08:31:57.027Z",
        "episodes": [
          "62884b80-3d8c-4c38-b6be-ea1c88f38e14",
          "6e5fd084-0db4-4457-af43-c56afbc227f7"
        ]
      },
      {
        "uuid": "aa58b81a-1a55-4eeb-988e-5275c837c200",
        "name": "SHARES_CONTENT",
        "fact": "网易号“笔杆论道”转发了关于武汉大学撤销对肖某某处分的消息。",
        "fact_type": "SHARES_CONTENT",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.089Z",
        "valid_at": "2026-02-09T08:21:32.953Z",
        "invalid_at": "2026-02-09T08:34:13.249638Z",
        "expired_at": "2026-02-09T08:36:37.075246Z",
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9"
        ]
      },
      {
        "uuid": "a9a81a16-a2c9-4449-b4d2-214cba14c182",
        "name": "COMMENTS_ON",
        "fact": "The Alumni Group comments on the importance of transparency and fairness in education concerning the university's handling of matters.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "校友群体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:40:20.289444Z",
        "valid_at": "2026-02-09T08:34:57.080448Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3209b556-e5a9-4713-a1a7-cfa77886cdb8"
        ]
      },
      {
        "uuid": "a8c70cf4-277d-4a3c-a59d-2aa8ef11ab57",
        "name": "RELATES_TO",
        "fact": "导师 commented that the discussion on Wuhan University's handling of irregular score issues must focus on policy transparency and academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "导师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:10:39.836869Z",
        "valid_at": "2026-02-09T08:10:32.036785Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "52e781c4-505c-41d8-931a-875c980cc8bc"
        ]
      },
      {
        "uuid": "a8483d5b-b4ef-4d80-8ba7-cb2620c6c8da",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” calls for more discussions about educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003Z",
        "valid_at": "2026-02-09T08:31:01.109Z",
        "invalid_at": "2026-02-09T08:31:18.652Z",
        "expired_at": "2026-02-09T08:32:59.233045Z",
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605",
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "a8146385-117e-4cbb-bb0c-e4816cf3ee78",
        "name": "EXPRESSED_DISSATISFACTION_WITH",
        "fact": "Netizens expressed dissatisfaction with Wuhan University's handling of the case involving Xiao XX's revoked disciplinary action.",
        "fact_type": "EXPRESSED_DISSATISFACTION_WITH",
        "source_node_uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:27.309Z",
        "valid_at": "2026-02-09T08:02:10.583Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d41c7daa-99ec-4354-ba43-fdca29f92d83",
          "09610c46-f907-4349-98f8-d9ac7360b9ab"
        ]
      },
      {
        "uuid": "a72364ff-cffe-4ca8-9ef8-cc68e9e66b95",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "Public opinion disputes evolved into a complex game involving parents against the school administration.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "62bad7aa-e936-4d94-97e9-76cd0855a5cb",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "现代大学治理",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402362Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "a6eeafc4-dda3-4122-8b9c-773716debbfb",
        "name": "RELATES_TO",
        "fact": "女性用户 comments on the increasing importance of education handling methods and transparency in society, expecting reforms in the 教育系统.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "女性用户",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:35:08.391999Z",
        "valid_at": "2026-02-09T08:34:02.859Z",
        "invalid_at": "2026-02-09T08:34:24.277772Z",
        "expired_at": "2026-02-09T08:37:41.363966Z",
        "episodes": [
          "4e8c8096-7190-435d-8df3-af9239b92b91"
        ]
      },
      {
        "uuid": "a64bdd2b-e035-4663-a305-ad35aa8eacde",
        "name": "RECEIVED_THIRD_PARTY_REPORT_FROM",
        "fact": "Students' self-funded test reports confirmed formaldehyde exceeded standards, increasing health worries and distrust towards Wuhan University (T2).",
        "fact_type": "RECEIVED_THIRD_PARTY_REPORT_FROM",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "学生",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:51:53.943168Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5d7d5f2c-2adc-425a-be69-ccd2a4c0cc73"
        ]
      },
      {
        "uuid": "a633f7a1-7754-4306-80ad-0dca1d27a911",
        "name": "RELATES_TO",
        "fact": "Wuhan University responded to the attention given to the discussion, emphasizing their desire to continuously advance transparency and standardization to maintain a positive educational environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "20b8438f-d0ae-4567-9649-253724a3d84f",
        "source_node_name": "武汉大学",
        "target_node_name": "985滤镜",
        "attributes": {},
        "created_at": "2026-02-09T08:14:54.563851Z",
        "valid_at": "2026-02-09T08:14:47.835781Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ea9efa77-d288-4aa5-a5e0-56cfcf0540ab"
        ]
      },
      {
        "uuid": "a623cb17-6a41-41c3-acf3-2d4389eff701",
        "name": "RELATES_TO",
        "fact": "Z世代 expresses support for ongoing concern and participation regarding the handling of the 武汉大学 matter, focusing on transparency and fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "Z世代",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003Z",
        "valid_at": "2026-02-09T08:31:01.109Z",
        "invalid_at": "2026-02-09T08:34:25.812486Z",
        "expired_at": "2026-02-09T08:38:47.823801Z",
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605",
          "41b21c3e-a7a6-4303-a618-3b77a031e723"
        ]
      },
      {
        "uuid": "a5ad493e-afc9-4b9d-9f81-ad148fddf0e4",
        "name": "EVOLVED_FROM",
        "fact": "舆情危机事件从单一的个体冲突事件演变而来",
        "fact_type": "EVOLVED_FROM",
        "source_node_uuid": "a7dfaf96-6ca2-45f1-b3ed-b6ff8703f2a3",
        "target_node_uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "source_node_name": "个体冲突事件",
        "target_node_name": "舆情事件",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691567Z",
        "valid_at": "2026-02-09T07:44:03.550568Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "a4dafe5a-5605-4f67-951e-4fde82a1c089",
        "name": "HAS_EXPENSE_INCREASE",
        "fact": "Tuition fees increased by 28% while dormitory fees increased by 35% at Wuhan University.",
        "fact_type": "HAS_EXPENSE_INCREASE",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "武汉大学",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:58:11.092997Z",
        "valid_at": "2026-02-09T07:44:19.03469Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2aea39f7-ec6b-4151-9577-55237fd2d26e"
        ]
      },
      {
        "uuid": "a4130844-e833-41fc-9881-656bf367a68a",
        "name": "FORMED_ALLIANCE",
        "fact": "The central media investigation reporters formed an alliance for rights protection, involving students.",
        "fact_type": "FORMED_ALLIANCE",
        "source_node_uuid": "01cd14f7-c021-443b-9995-b0ee9c937b37",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "央媒调查记者",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592758Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "a384139c-138d-42dc-8a67-19b0b034ea8b",
        "name": "CONTENT_FORMAT",
        "fact": "B站 UP masters used formats like 'anime style', data visualization, and RPG guides to gamify serious public events such as the 图书馆事件 (library incident).",
        "fact_type": "CONTENT_FORMAT",
        "source_node_uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "target_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "source_node_name": "B站",
        "target_node_name": "图书馆事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789312Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "a36946ec-99d2-46ba-92a4-de51232f165f",
        "name": "IS_INTERPRETED_AS",
        "fact": "湖北本地用户的“护校”行为 is interpreted as 'local protectionism' within the 全国性舆论场.",
        "fact_type": "IS_INTERPRETED_AS",
        "source_node_uuid": "73722f5f-5f54-4d6e-ad0d-964881500dc4",
        "target_node_uuid": "ba11487c-fbee-4eef-b821-f1168063ed0d",
        "source_node_name": "湖北本地用户",
        "target_node_name": "全国舆论场",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T08:21:32.953355Z",
        "expired_at": "2026-02-09T08:21:45.297548Z",
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "a304c655-008d-49ff-a00c-bf56b84747b5",
        "name": "IS_AUTHORITATIVE_SOURCE",
        "fact": "央广网 is listed as an authoritative media source regarding 武汉大学 related events.",
        "fact_type": "IS_AUTHORITATIVE_SOURCE",
        "source_node_uuid": "d0852d25-8027-40db-bed7-50dfe61c5e5b",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "央广网",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453479Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "a3039969-582d-4968-bf4c-7b508484de4b",
        "name": "REQUIRES_HIGHER_STANDARD",
        "fact": "Due to its top-tier status, any slight flaw in the school is scrutinized more harshly by public opinion.",
        "fact_type": "REQUIRES_HIGHER_STANDARD",
        "source_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "顶尖学府",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039Z",
        "valid_at": "2026-02-09T07:44:15.203Z",
        "invalid_at": "2026-02-09T07:44:22.891259Z",
        "expired_at": "2026-02-09T08:00:55.369388Z",
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "a2ec17e9-a3bd-4907-bb8b-b8391931c83f",
        "name": "RELATES_TO",
        "fact": "A central state media outlet highlighted concerns about the transparency of Wuhan University's handling of alleged misconduct, noting high societal expectations for educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "央级媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:05.243Z",
        "valid_at": "2026-02-09T08:06:57.611Z",
        "invalid_at": "2026-02-09T08:26:05.995787Z",
        "expired_at": "2026-02-09T08:26:15.300274Z",
        "episodes": [
          "175acccb-5c16-4f25-bcbd-42078bc27056"
        ]
      },
      {
        "uuid": "a1fad593-7e51-44ec-8acf-8947910e2ee1",
        "name": "RELATES_TO",
        "fact": "IP用户 supports the goal of ensuring every student has a fair learning environment, which relates to student rights.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "b4080117-9e87-46b5-987f-caba7802dbed",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "IP用户",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993166Z",
        "valid_at": "2026-02-09T08:34:02.071613Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67"
        ]
      },
      {
        "uuid": "a06594ee-fe4d-4277-9b02-2b301177dc62",
        "name": "RELATES_TO",
        "fact": "分析师论坛 suggests that the discussion regarding Wuhan University's handling of a certain incident requires more in-depth and thorough analysis.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "分析师论坛",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503Z",
        "valid_at": "2026-02-09T08:16:53.814Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52",
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07"
        ]
      },
      {
        "uuid": "9fa2f754-3b8a-4015-99e1-ac78a2b913af",
        "name": "CALLS_FOR_ACTION_RELATED_TO",
        "fact": "The public expresses hope that everyone will work together to promote a more transparent and fair education environment.",
        "fact_type": "CALLS_FOR_ACTION_RELATED_TO",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "公众",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.99283Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "9eba9e66-c5cf-43ea-a3d1-3620e9efcdd0",
        "name": "ACCOUNTABLE_FOR",
        "fact": "The reviewer (评阅人) of Yang Jingyuan (杨景媛) should be held accountable for the thesis incident.",
        "fact_type": "ACCOUNTABLE_FOR",
        "source_node_uuid": "f74ec988-2d0e-4e46-9161-19e2b2f6f6bc",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "评阅人",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717463Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "9e41c042-9b84-4ecb-a69e-77c08c3ed1aa",
        "name": "ISSUES_SINGLE_DIRECTION_COMMUNICATION",
        "fact": "The school administration tends to issue unilateral and closed official notices instead of engaging in sincere dialogue with students.",
        "fact_type": "ISSUES_SINGLE_DIRECTION_COMMUNICATION",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "校方",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039525Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "9e388b9c-8760-4c73-8e64-bd981d52ee14",
        "name": "RELATES_TO",
        "fact": "学生家长 quoted a Reddit post asking for discussion on challenges in higher education, specifically dormitory conditions and school management, and commented that parents have a responsibility to protect their children's future by discussing solutions.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "7057e115-71d6-4104-a637-b0ab099b42c8",
        "target_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "source_node_name": "学生家长",
        "target_node_name": "Reddit",
        "attributes": {},
        "created_at": "2026-02-09T08:36:34.080585Z",
        "valid_at": "2026-02-09T08:34:13.249638Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d50d7549-1780-4da3-946c-5184a6b5c3bf"
        ]
      },
      {
        "uuid": "9e2f4393-33fd-4a0d-8ba8-a99cc918aed5",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” calls for greater emphasis on transparency and management mechanism construction regarding Wuhan University's disciplinary action to ensure fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503Z",
        "valid_at": "2026-02-09T08:16:53.814Z",
        "invalid_at": "2026-02-09T08:26:18.049238Z",
        "expired_at": "2026-02-09T08:26:58.232142Z",
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52"
        ]
      },
      {
        "uuid": "9d8e998e-13d5-4e49-83f9-4857e9afaef7",
        "name": "RELATES_TO",
        "fact": "985高校 commented on Wuhan University's handling of an event, promising to continue strengthening commitment to educational fairness and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "985高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:24:02.735132Z",
        "valid_at": "2026-02-09T08:23:38.125256Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "003ece39-cfd7-4c55-a920-25c03dc33d35"
        ]
      },
      {
        "uuid": "9cb03ec6-74ce-4027-b3b6-719344c99414",
        "name": "IS_MAJOR_USER_OF",
        "fact": "硕博群体 are the main users of in-depth discussion platforms like 知乎.",
        "fact_type": "IS_MAJOR_USER_OF",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "source_node_name": "硕博",
        "target_node_name": "知乎",
        "attributes": {},
        "created_at": "2026-02-09T07:56:17.195478Z",
        "valid_at": "2026-02-09T07:44:16.475499Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "59c62841-9777-45b7-892d-7102dc4d5323"
        ]
      },
      {
        "uuid": "9c4a54f8-bcb6-44ae-ad2f-4aa604041be4",
        "name": "REFLECTS_DEFICIT_IN",
        "fact": "The school's handling of controversies reflects a deficit in procedural justice.",
        "fact_type": "REFLECTS_DEFICIT_IN",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "学校",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039488Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "9c34ea98-66de-4c0b-a9ca-318fde6d4c1c",
        "name": "IS_AUTHORITATIVE_MEDIA",
        "fact": "重庆上游新闻 is listed as an authoritative media source, grouped with data platforms.",
        "fact_type": "IS_AUTHORITATIVE_MEDIA",
        "source_node_uuid": "8fbb7d7f-0dde-4631-82bb-59599f95e47d",
        "target_node_uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "source_node_name": "重庆上游新闻",
        "target_node_name": "知微事见数据平台",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.45361Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "9b656fb0-e357-454c-addc-ed7d78dfee7c",
        "name": "RELATES_TO",
        "fact": "其祖父 emphasizes the need to maintain the fairness of the education system to create a better learning environment for students.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "target_node_uuid": "7d4273ac-947f-45ac-92e1-fdd1a7d3f03c",
        "source_node_name": "其祖父",
        "target_node_name": "教育体制",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503567Z",
        "valid_at": "2026-02-09T08:16:53.81413Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52"
        ]
      },
      {
        "uuid": "9b501cfa-3e7e-410c-96fb-3cb3b970f0fc",
        "name": "RELATES_TO",
        "fact": "ChatGPT agreed with the view on transparency and communication as essential for reforming the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "ChatGPT",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T08:11:15.87Z",
        "valid_at": "2026-02-09T08:10:40.344Z",
        "invalid_at": "2026-02-09T08:10:41.127Z",
        "expired_at": "2026-02-09T08:15:12.522859Z",
        "episodes": [
          "751169aa-e6db-4392-8040-d6ea7b4ee1a6",
          "76be12ce-2e4e-42fa-b95e-8ac199e4e22f",
          "66128466-4478-4fc4-a827-95fd2510cbad"
        ]
      },
      {
        "uuid": "9b3970d2-fb77-413c-9600-527962bb89c1",
        "name": "RELATES_TO",
        "fact": "学生家长 commented on the post by 高校, agreeing that educational fairness and school transparency are vital for fostering student responsibility and hoping for continued focus on making education more open and upright.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "7057e115-71d6-4104-a637-b0ab099b42c8",
        "target_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "source_node_name": "学生家长",
        "target_node_name": "高校",
        "attributes": {},
        "created_at": "2026-02-09T08:39:05.886443Z",
        "valid_at": "2026-02-09T08:34:36.369773Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "99c5037b-7fa4-48de-ae05-f70b61de78ac",
        "name": "RESPONDS_TO",
        "fact": "NetEase account 'Biguan Lun Dao' commented that the reaction to Wuhan University's disciplinary action reflects societal concern over academic management and transparency, urging focus on fundamental issues.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:05:34.298694Z",
        "valid_at": "2026-02-09T08:05:10.526588Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "46c59e01-07af-4882-98cb-0445d7b1b2ff"
        ]
      },
      {
        "uuid": "990afd6f-21d4-497c-8809-e12b6fb2a376",
        "name": "MENTIONS_IN_DOCUMENT",
        "fact": "Wuhan University is discussed in the Wuhan University Brand Reputation Deep Analysis Report.",
        "fact_type": "MENTIONS_IN_DOCUMENT",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学品牌声誉深度分析报告",
        "attributes": {},
        "created_at": "2026-02-09T07:58:47.432543Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "836426f3-e3b5-4a3a-954c-8b82aff9806d"
        ]
      },
      {
        "uuid": "9899ff4a-6015-4399-bafe-622fa01c7ff8",
        "name": "IS_AUTHORITATIVE_SOURCE",
        "fact": "新华网 is listed as an authoritative media source regarding 武汉大学 related events.",
        "fact_type": "IS_AUTHORITATIVE_SOURCE",
        "source_node_uuid": "7f567e0f-4aed-445d-84c9-1d42d0c7ae80",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "新华网",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.45347Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "98633409-7805-4292-a2a8-de6cb1768467",
        "name": "AFFECTS",
        "fact": "舆情事件演变为对程序正义的系统性质疑",
        "fact_type": "AFFECTS",
        "source_node_uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "舆情事件",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691592Z",
        "valid_at": "2026-02-09T07:44:03.550568Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "97ce8c0a-b57c-4b6e-8fbd-d825a3e7c2af",
        "name": "RELATES_TO",
        "fact": "A netizen comments that the education system needs every participant's voice regarding the discussion about Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "a7cf08e6-d310-4b2e-b64f-2d0e0ec54648",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "信息透明度",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407384Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "978fa163-2c66-4cd6-a6e7-b0766bf795bb",
        "name": "COMMENTED_ON_POST_FROM",
        "fact": "A local resident quoted a post from a general university about Wuhan University's decision and commented that educational fairness requires the joint effort of the whole society.",
        "fact_type": "COMMENTED_ON_POST_FROM",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "本地居民",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:29:20.219Z",
        "valid_at": "2026-02-09T08:28:41.741Z",
        "invalid_at": "2026-02-09T08:31:20.212112Z",
        "expired_at": "2026-02-09T08:33:06.719493Z",
        "episodes": [
          "c361fced-0d49-4480-b8a6-f9e5ea236090"
        ]
      },
      {
        "uuid": "971a1b0e-2d71-469d-9a1c-cf04068029a7",
        "name": "LIKES",
        "fact": "全国顶尖新闻传播学院 liked the post from 普通高校 concerning Wuhan University's decision to revoke the punishment against Xiao Moumou.",
        "fact_type": "LIKES",
        "source_node_uuid": "1a45f078-1608-45b0-9159-b63f32a56c77",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "全国顶尖新闻传播学院",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.89742Z",
        "valid_at": "2026-02-09T08:19:11.510073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "96f76901-5b9c-4623-b240-ba64f56d2980",
        "name": "MONITORS_FLOW",
        "fact": "Wuhan University should monitor the inflow and outflow of top scholars.",
        "fact_type": "MONITORS_FLOW",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "d86f84df-8bf4-45be-b646-e9b5e159a15e",
        "source_node_name": "武汉大学",
        "target_node_name": "顶尖学者",
        "attributes": {},
        "created_at": "2026-02-09T08:01:15.960264Z",
        "valid_at": "2026-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6140507b-576b-4bf6-b041-0875071fe5a9"
        ]
      },
      {
        "uuid": "96cd6f8e-7d46-42e6-9969-fa3a84434a53",
        "name": "POSSIBLE_IMPACT_ON",
        "fact": "Excellent faculty might leave Wuhan University due to the reputation crisis by choosing competing institutions.",
        "fact_type": "POSSIBLE_IMPACT_ON",
        "source_node_uuid": "2062609d-9ae5-4e9e-84a4-9a99339412c0",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "优秀师资",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413029Z",
        "valid_at": "2026-02-09T07:44:22.891259Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "95a396f7-869f-4d76-8271-f5267382a1a0",
        "name": "ISSUED_UNTRUE_REPORT_CONCERNING",
        "fact": "Self-media outlets published false news stating that HKBU had revoked Yang Jingyuan's admission qualification.",
        "fact_type": "ISSUED_UNTRUE_REPORT_CONCERNING",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "source_node_name": "自媒体",
        "target_node_name": "香港浸会大学",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.582318Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "9583d693-614f-4b88-a6be-0665930544dc",
        "name": "SHOULD_BE_CONSULTED",
        "fact": "Legal Counsel should be involved before facts are clear and legal determinations are made for any response.",
        "fact_type": "SHOULD_BE_CONSULTED",
        "source_node_uuid": "844174b9-b5bd-470f-a260-409bfd05e494",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "法律顾问",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.47801Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "94f28b8a-e74d-4da6-a8cc-51cf6009537b",
        "name": "RELATES_TO",
        "fact": "外媒 commented on the post by 肖某某, stating that the discussion on education reform is an important step towards advancing fairness and transparency in higher education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "d38cdaab-b768-4701-8ce8-dc8d6edb9fa6",
        "source_node_name": "外媒",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159806Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "94b8782c-408a-492d-a8fb-00d09be76af1",
        "name": "RELATES_TO",
        "fact": "外省网民评论大家一起努力推动社会进步。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "6e251f89-d9dc-48b4-898a-98ec331b5f7a",
        "source_node_name": "外省网民",
        "target_node_name": "社会正义和进步",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159723Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "9491d7ee-9d92-4713-aa60-f6dd07b0bbf7",
        "name": "RELATES_TO",
        "fact": "A '外省网民' commented on the post from '普通高校' (re-posted from Wuhan University), emphasizing the need to persist in achieving educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "外省网民",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491728Z",
        "valid_at": "2026-02-09T08:26:18.049238Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "9396c532-6bc6-4d12-a978-8ebb3c30abe2",
        "name": "POTENTIAL_LOSS",
        "fact": "There is a particular risk of losing young teachers from Wuhan University.",
        "fact_type": "POTENTIAL_LOSS",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "f20e746a-a4fe-4985-ad68-0be4dc93ffe2",
        "source_node_name": "武汉大学",
        "target_node_name": "青年教师",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506Z",
        "valid_at": "2026-02-09T07:44:20.345Z",
        "invalid_at": "2026-02-09T07:44:22.891259Z",
        "expired_at": "2026-02-09T08:00:54.297625Z",
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "937cab1f-526a-4e2e-a7de-c868426469c8",
        "name": "RELATES_TO",
        "fact": "The Student Parent comments on the discussion regarding Wuhan University, specifically emphasizing concerns about educational fairness and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5ce90247-f731-43c1-a9bc-cef80fabb50e",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "学生家长",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:40:20.289391Z",
        "valid_at": "2026-02-09T08:34:57.080448Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3209b556-e5a9-4713-a1a7-cfa77886cdb8"
        ]
      },
      {
        "uuid": "92f9e725-b09f-4a8d-acb8-9ac10d52c0ef",
        "name": "INFLUENCES",
        "fact": "公众情感（震惊、愤怒、失望、嘲讽、羞耻感）形成了对“985滤镜”的集体认知",
        "fact_type": "INFLUENCES",
        "source_node_uuid": "689e0653-6551-40be-a0e0-94f611c4d3f8",
        "target_node_uuid": "1ff9ef20-10c4-45cb-9f84-b822cfbbfabd",
        "source_node_name": "公众情感",
        "target_node_name": "985滤镜",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691621Z",
        "valid_at": "2026-02-09T07:44:03.550568Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "92c3bc6d-3f4d-4ec7-9d28-242043b44762",
        "name": "RELATES_TO",
        "fact": "学生家长 supports the importance of school transparency, which is related to Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "7057e115-71d6-4104-a637-b0ab099b42c8",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "学生家长",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:39:05.88648Z",
        "valid_at": "2026-02-09T08:34:36.369773Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "92a17274-0457-42f0-ab9c-69fbbc602c7a",
        "name": "RELATES_TO",
        "fact": "ChatGPT expressed firm support for academic integrity, which is related to Wuhan University's handling of the case mentioned in the shared post.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "ChatGPT",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:24:21.382114Z",
        "valid_at": "2026-02-09T08:23:46.884192Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "152a2509-c450-4a86-8ee5-725c473e9e5b"
        ]
      },
      {
        "uuid": "9251d6f0-561f-4de6-83cf-51e07eebad26",
        "name": "REFERENCES",
        "fact": "The local resident's post noted that Wuhan University will continue to emphasize academic integrity.",
        "fact_type": "REFERENCES",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "8c334881-922b-45c0-a7b6-23fbd294f713",
        "source_node_name": "本地居民",
        "target_node_name": "学术诚信",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159788Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "921514e6-d792-4aba-b831-aaf4c16a443e",
        "name": "INCLUDES_MEMBER",
        "fact": "The Student Appeals Committee (学生申诉委员会) should include student representatives (学生代表).",
        "fact_type": "INCLUDES_MEMBER",
        "source_node_uuid": "c7972cda-2a34-400a-8286-eb9e648c81e8",
        "target_node_uuid": "593b9e78-9e35-4f3f-b319-291798d4cb96",
        "source_node_name": "学生申诉委员会",
        "target_node_name": "学生代表",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717526Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48",
          "6140507b-576b-4bf6-b041-0875071fe5a9"
        ]
      },
      {
        "uuid": "921268c2-0173-4b9d-8986-bb6ad6e26582",
        "name": "RELATES_TO",
        "fact": "Z世代 advocates for attention to transparency and fairness, which are aspects of effective educational management.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "77b0012d-b0f7-4480-bcdc-ab93833ea58d",
        "source_node_name": "Z世代",
        "target_node_name": "教育管理",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003652Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "91d6560c-f1af-4c75-b929-439988e5d0b3",
        "name": "RELATES_TO",
        "fact": "A user comments that transparency and fairness are important when discussing Wuhan University's handling of a situation.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "a7cf08e6-d310-4b2e-b64f-2d0e0ec54648",
        "source_node_name": "武汉大学",
        "target_node_name": "信息透明度",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407Z",
        "valid_at": "2026-02-09T08:34:25.05Z",
        "invalid_at": "2026-02-09T08:34:37.125997Z",
        "expired_at": "2026-02-09T08:39:33.67408Z",
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "91af018b-f5ff-4255-87f2-d033268d97a9",
        "name": "SHARES",
        "fact": "在校本科生 shared a post from an out-of-province netizen concerning the importance of educational fairness and procedural justice.",
        "fact_type": "SHARES",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "在校本科生",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:31:55.376Z",
        "valid_at": "2026-02-09T08:31:18.652Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:12.996533Z",
        "episodes": [
          "19c6853d-6159-4090-82fb-643fabb651a4"
        ]
      },
      {
        "uuid": "918dbaef-6663-4052-823c-4a9c7a7cd0f1",
        "name": "HAS_BUDGET_DATA_FOR",
        "fact": "In the 2024 budget, Wuhan University's spending on dormitory maintenance as a percentage of total expenditure (1.9%) was lower than that of Huazhong University of Science and Technology (7.2%).",
        "fact_type": "HAS_BUDGET_DATA_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "6871b9b9-0c75-4732-a91f-ff997256c76d",
        "source_node_name": "武汉大学",
        "target_node_name": "华中科技大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773123Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "9189e151-09e1-4a29-abcc-1ab1e8ff845f",
        "name": "RELATES_TO",
        "fact": "The Professor (导师) likes a post from a university announcing the reversal of disciplinary action against Xiao Moumou based on a court ruling, affirming Wuhan University's continued commitment to academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "42ee82b9-7bc0-49c4-a208-44fbc3368830",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "导师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:44.306Z",
        "valid_at": "2026-02-09T08:06:59.173Z",
        "invalid_at": "2026-02-09T08:07:00.65917Z",
        "expired_at": "2026-02-09T08:08:07.40929Z",
        "episodes": [
          "7585621e-c6b9-46ab-87c8-c47976679a6b"
        ]
      },
      {
        "uuid": "917b8f3a-71fd-4ac2-a804-cb0e34c7b190",
        "name": "PERFORMS_ANALYSIS",
        "fact": "校友群体 group members publish long articles on 知乎 to review events from legal, financial, and governance perspectives.",
        "fact_type": "PERFORMS_ANALYSIS",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "source_node_name": "校友群体",
        "target_node_name": "知乎",
        "attributes": {},
        "created_at": "2026-02-09T07:45:51.517737Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "b4ec923e-18f2-4834-a502-a3c858525d98"
        ]
      },
      {
        "uuid": "90cc4a12-1861-4261-89bd-fa11014bcfec",
        "name": "RELATES_TO",
        "fact": "自媒体 hopes that more discussion and community participation will promote the in-depth development of educational reform.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "自媒体",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790602Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "90c30057-1e92-41e1-a339-e6b2c6812575",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "Public opinion disputes evolved into a complex game involving education practitioners against the school administration.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "教育从业者",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402389Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "90688bd2-575c-4529-afd9-e3197d0bea8e",
        "name": "RELATES_TO",
        "fact": "A user comments, expressing anticipation for broader discussion and progress towards educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "武汉大学",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.40741Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "8fcbaebf-a3b5-4c6b-b060-3c6a1d1c10ff",
        "name": "CAUSED_DEATH",
        "fact": "The immense stimulation from online violence caused the grandfather of Xiao Moumou to pass away six months after the event started.",
        "fact_type": "CAUSED_DEATH",
        "source_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "target_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "source_node_name": "肖某某",
        "target_node_name": "其祖父",
        "attributes": {},
        "created_at": "2026-02-09T07:48:01.09837Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f484a95e-3ce9-4e96-aad7-e55b0b2b73c7"
        ]
      },
      {
        "uuid": "8f4aac7c-c816-4649-8132-29bd76610d96",
        "name": "RELATES_TO",
        "fact": "Wuhan University commented that it advocates for campus transparency and open communication, appreciating the discussion on academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:05:15.957Z",
        "valid_at": "2026-02-09T08:05:09.727Z",
        "invalid_at": "2026-02-09T08:06:58.376835Z",
        "expired_at": "2026-02-09T08:07:30.51325Z",
        "episodes": [
          "e94267ef-acb5-4abb-b113-85f889d21e49"
        ]
      },
      {
        "uuid": "8f222db1-d540-453c-b73f-067cee6ce701",
        "name": "RELATES_TO",
        "fact": "多家媒体 agrees with the discussion about Wuhan University's handling of an issue, highlighting transparency and fairness as crucial for the school's image and public trust.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "多家媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503Z",
        "valid_at": "2026-02-09T08:16:53.814Z",
        "invalid_at": "2026-02-09T08:31:20.212Z",
        "expired_at": "2026-02-09T08:33:05.472Z",
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52",
          "fe3da098-987c-410d-8339-78a3f445fde2",
          "41b21c3e-a7a6-4303-a618-3b77a031e723"
        ]
      },
      {
        "uuid": "8ef4f543-8703-42e3-9c7b-565306032a8a",
        "name": "INVESTIGATES",
        "fact": "There is a recommendation to thoroughly investigate the Yang Jingyuan (杨景媛) thesis incident, which involves holding accountable the responsible parties including the advisor (导师), reviewers (评阅人), and the defense committee (答辩委员会) regarding the student (肖某某) incident.",
        "fact_type": "INVESTIGATES",
        "source_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "肖某某",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717443Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "8eece2ee-a23a-4290-8302-edfc3c10bdee",
        "name": "RELATES_TO",
        "fact": "Reddit commented that school decisions should better listen to the voices and needs of students, despite differing opinions on the complex issue.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "Reddit",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:05:15.957773Z",
        "valid_at": "2026-02-09T08:05:09.727053Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "e94267ef-acb5-4abb-b113-85f889d21e49"
        ]
      },
      {
        "uuid": "8df151b1-7a9f-4b3f-a2b9-1062a5adcaf6",
        "name": "DISAGREES_WITH",
        "fact": "Wuhan University's initial disciplinary action against Xiao Moumou was based on a sexual harassment accusation, which was later refuted by a court ruling.",
        "fact_type": "DISAGREES_WITH",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:47:59.730479Z",
        "valid_at": "2023-07-13T00:00:00Z",
        "invalid_at": "2025-08-21T00:00:00Z",
        "expired_at": "2026-02-09T07:48:06.561359Z",
        "episodes": [
          "9f0263f9-07c7-44d8-96e8-c4e78cb9344f"
        ]
      },
      {
        "uuid": "8dc0b900-f89e-4df7-bb9f-4e68d8f987a0",
        "name": "OCCUPIES_MORAL_HIGH_GROUND",
        "fact": "外省用户 occupies the moral high ground, defining the incident as a matter of educational fairness for 全国考生.",
        "fact_type": "OCCUPIES_MORAL_HIGH_GROUND",
        "source_node_uuid": "9de7ca6b-2092-4617-bcc9-210f70e6f862",
        "target_node_uuid": "b196f2be-30ae-4cbd-9f18-67e0dff3fbc1",
        "source_node_name": "外省用户",
        "target_node_name": "全国考生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.71718Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:04.856Z",
        "expired_at": "2026-02-09T07:58:01.165539Z",
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "8d92c4bd-8b92-4946-af52-19b98f72e31f",
        "name": "PREVIOUSLY_ASSOCIATED_WITH",
        "fact": "Wuhan University was previously associated with positive core associations like \"Most Beautiful University\".",
        "fact_type": "PREVIOUSLY_ASSOCIATED_WITH",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "e14f45c7-1f16-490b-826d-37ca140c9eb9",
        "source_node_name": "武汉大学",
        "target_node_name": "最美大学",
        "attributes": {},
        "created_at": "2026-02-09T07:55:00.468824Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "666fb4ef-f3c2-4c8b-869c-3a36220ce169"
        ]
      },
      {
        "uuid": "8d6327c5-b61a-44ca-adb1-777f9d466438",
        "name": "RELATES_TO",
        "fact": "ChatGPT comments on the importance of academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "8c334881-922b-45c0-a7b6-23fbd294f713",
        "source_node_name": "ChatGPT",
        "target_node_name": "学术诚信",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198Z",
        "valid_at": "2026-02-09T08:02:12.13Z",
        "invalid_at": "2026-02-09T08:07:00.65917Z",
        "expired_at": "2026-02-09T08:08:07.987006Z",
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076"
        ]
      },
      {
        "uuid": "8c4c7973-cb26-4874-8fa7-40d3ff802f14",
        "name": "COMMENTS_ON",
        "fact": "The undergraduate student commented that discussions about Wuhan University's handling methods are very important and emphasized the need for increased transparency and accountability to protect student rights.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "在校本科生",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:39:26.291021Z",
        "valid_at": "2026-02-09T08:34:37.125997Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "e71fa05a-acb8-4c86-a490-35d518c48cab"
        ]
      },
      {
        "uuid": "8bec2b1f-86fd-41f2-870a-788cbc7401a3",
        "name": "RELATES_TO",
        "fact": "ChatGPT supports strengthening the supervision and evaluation of academic integrity, viewing it as key to a more transparent academic environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": "2026-02-09T08:10:40.344284Z",
        "expired_at": "2026-02-09T08:11:17.953887Z",
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea"
        ]
      },
      {
        "uuid": "8bd61202-3fcd-485d-8f0b-9211641b628f",
        "name": "RELATES_TO",
        "fact": "教育从业者 hopes everyone participates in educational reform to promote transparency and fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "教育从业者",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790584Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "8bd35fd2-d485-47c6-8111-f5b7b2123a7d",
        "name": "HAS_CORE_CONCERN",
        "fact": "外省学生/网民's core concern includes educational fairness related to the Wuhan University incident.",
        "fact_type": "HAS_CORE_CONCERN",
        "source_node_uuid": "f5c34080-1b5e-4e39-8b0e-dbc4bb41e199",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "外省学生/网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717141Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "8ba05f9f-c8ec-47e0-ba5f-429736f90c13",
        "name": "FORMED_ALLIANCE",
        "fact": "The third-party testing agency formed an alliance for rights protection, involving students.",
        "fact_type": "FORMED_ALLIANCE",
        "source_node_uuid": "138352e4-2ae4-4304-b847-e4fbfc74696b",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "第三方检测机构",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592749Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "8af3c0b4-021e-42ee-81fc-b7af157e8599",
        "name": "RESPONDS_TO",
        "fact": "The '网易号“笔杆论道”' commented on the post from '内地高校' (re-posted from Wuhan University), supporting further discussion on educational fairness and university transparency.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491Z",
        "valid_at": "2026-02-09T08:26:18.049Z",
        "invalid_at": "2026-02-09T08:31:18.65285Z",
        "expired_at": "2026-02-09T08:31:59.627475Z",
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "89d3d9e9-ecc2-4da6-b378-71423db72224",
        "name": "REFERENCES_TOPIC",
        "fact": "A user commented on the importance of procedural justice.",
        "fact_type": "REFERENCES_TOPIC",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "校友群体",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:40:38.573428Z",
        "valid_at": "2026-02-09T08:34:57.870888Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "174e5139-00f4-4770-82b2-4940ca3a7de2"
        ]
      },
      {
        "uuid": "89d27967-87cc-461d-90cc-1eb6ceddc900",
        "name": "PRIMARY_CHANNEL_FOR",
        "fact": "抖音 (Douyin) and 短视频平台 (Short video platforms) serve as the core channel for visual impact and emotional amplification.",
        "fact_type": "PRIMARY_CHANNEL_FOR",
        "source_node_uuid": "59fda800-3476-4510-9ff6-4f2f2434d873",
        "target_node_uuid": "598826ba-1dea-450b-89de-cf1a69988e65",
        "source_node_name": "抖音",
        "target_node_name": "短视频平台",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789123Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "89c983f1-7bcf-4b04-a497-40c00b4e9cfa",
        "name": "RELATES_TO",
        "fact": "自媒体 commented on the importance of educational transparency and public discussion, specifically calling attention to Wuhan University's handling of matters to promote discussion on transparency and fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "自媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.788Z",
        "valid_at": "2026-02-09T08:23:37.368Z",
        "invalid_at": "2026-02-09T08:26:05.995787Z",
        "expired_at": "2026-02-09T08:26:15.300284Z",
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "89ac3aec-484b-4407-9b5a-4b2f32f24aa5",
        "name": "AIMS_TO_IMPROVE",
        "fact": "高校 aims to improve integrity to better serve teachers and students.",
        "fact_type": "AIMS_TO_IMPROVE",
        "source_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "target_node_uuid": "94420e97-3e78-4b25-b527-31c315b90452",
        "source_node_name": "高校",
        "target_node_name": "师生",
        "attributes": {},
        "created_at": "2026-02-09T08:38:42.957077Z",
        "valid_at": "2026-02-09T08:34:25.812486Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d0aff278-55dc-4a8f-80c6-d747f8abd4d0"
        ]
      },
      {
        "uuid": "899b8adc-703c-4cc3-ae4d-db03cfcce19c",
        "name": "RELATES_TO",
        "fact": "The Analyst Forum judged that the facts of the paper's problems are conclusive and the university's handling process is clearly behind its internal regulations.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "分析师论坛",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:49:35.312971Z",
        "valid_at": "2026-02-09T07:44:11.327872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d383d2dc-dadd-49f2-a197-aede3132a8dc"
        ]
      },
      {
        "uuid": "889e2d42-43f1-4e35-b9b4-fef15c4943bc",
        "name": "RESPONDS_TO",
        "fact": "央媒调查记者 comments that the handling method of Wuhan University should be more transparent based on investigation results.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "01cd14f7-c021-443b-9995-b0ee9c937b37",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "央媒调查记者",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198Z",
        "valid_at": "2026-02-09T08:02:12.13Z",
        "invalid_at": "2026-02-09T08:06:57.611029Z",
        "expired_at": "2026-02-09T08:07:09.023915Z",
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076"
        ]
      },
      {
        "uuid": "887ab66e-b5b6-447f-aac1-ddaa809ce1cc",
        "name": "POTENTIAL_ADVERSARY_OF",
        "fact": "The negative label \"985 filter broken\" might become fixed and apply to Wuhan University.",
        "fact_type": "POTENTIAL_ADVERSARY_OF",
        "source_node_uuid": "1ff9ef20-10c4-45cb-9f84-b822cfbbfabd",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "985滤镜",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413Z",
        "valid_at": "2026-02-09T07:44:22.891Z",
        "invalid_at": "2026-02-09T08:14:47.835781Z",
        "expired_at": "2026-02-09T08:14:56.173306Z",
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "886e39cb-6b36-488f-884d-0c3ec1d863da",
        "name": "EXPRESSES_SENTIMENT",
        "fact": "学生家长 view criticism of 武汉大学 as an attack on their hometown, forming a localist narrative of defending the school means defending the hometown.",
        "fact_type": "EXPRESSES_SENTIMENT",
        "source_node_uuid": "7057e115-71d6-4104-a637-b0ab099b42c8",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "学生家长",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:51.517Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T08:21:32.953355Z",
        "expired_at": "2026-02-09T08:21:45.297551Z",
        "episodes": [
          "b4ec923e-18f2-4834-a502-a3c858525d98",
          "3b43d660-1ed9-439c-a15b-d82dd7738af4",
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "8835e314-9e2a-4d2c-aff2-28232f3f0b6d",
        "name": "HAS_ISSUE",
        "fact": "The school's handling of controversies, like the library incident and delayed academic misconduct investigations, reflects a deficit in procedural justice where administrative power supersedes it.",
        "fact_type": "HAS_ISSUE",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "学校",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039423Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "877a5f86-5f0a-4ae2-8d94-74e4209c6638",
        "name": "RELATES_TO",
        "fact": "A '外省网民' forwarded a post from '普通高校' regarding Wuhan University's decision to overturn Xiao XX's punishment based on a court ruling.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "外省网民",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.49165Z",
        "valid_at": "2026-02-09T08:26:18.049238Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "87729d6a-f670-4e99-a70a-88c356ab206a",
        "name": "IS_AUTHORITATIVE_SOURCE",
        "fact": "南方网 is listed as an authoritative media source regarding 武汉大学 related events.",
        "fact_type": "IS_AUTHORITATIVE_SOURCE",
        "source_node_uuid": "9d9c07c3-0b52-4e4a-ba0a-ae5c64efbfb2",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "南方网",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453497Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "87462541-ed0e-4bdd-b4dc-c1cbbda31a14",
        "name": "RELATES_TO",
        "fact": "自媒体 commented that transparency and openness in 武汉大学's handling methods are vital.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "自媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790558Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "8726432a-64fa-4262-8af4-76d56d64b92e",
        "name": "SUSPECTED_AUTHOR",
        "fact": "Some paragraphs in Yang Jingyuan's thesis were found through technical retrieval methods to be strikingly consistent with early English papers, highly suggesting AI translation or authorship by ChatGPT.",
        "fact_type": "SUSPECTED_AUTHOR",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "source_node_name": "杨景媛",
        "target_node_name": "ChatGPT",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395748Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "868cff89-06d7-4414-8e81-3875d07d601b",
        "name": "HARMED_STATUS",
        "fact": "The initial handling by the school administration appeared rash and unprofessional, leading to significant harm to Xiao Moumou.",
        "fact_type": "HARMED_STATUS",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "校方",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:48:01.098379Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f484a95e-3ce9-4e96-aad7-e55b0b2b73c7"
        ]
      },
      {
        "uuid": "86360fa0-8e98-412d-a2f4-ebac87e810fb",
        "name": "RELATES_TO",
        "fact": "家长 (36-45岁) agrees on the importance of education transparency and credibility for student rights, hoping for improvements in the 教育系统.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:35:08.392386Z",
        "valid_at": "2026-02-09T08:34:02.859403Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4e8c8096-7190-435d-8df3-af9239b92b91"
        ]
      },
      {
        "uuid": "857c10a6-71ff-4cbb-8727-34bf5d935f44",
        "name": "RELATES_TO",
        "fact": "印度国家犯罪研究局 commented that statistical research shows deficiencies in transparency and standardized management in educational institutions like Wuhan University profoundly impact educational quality.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "印度国家犯罪研究局",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:10:58.609Z",
        "valid_at": "2026-02-09T08:10:33.213Z",
        "invalid_at": "2026-02-09T08:23:37.368872Z",
        "expired_at": "2026-02-09T08:23:47.135385Z",
        "episodes": [
          "a4059ff3-3179-4031-bf6e-e10aac7edf58"
        ]
      },
      {
        "uuid": "8554c125-e564-4b04-8278-355fab94cfb8",
        "name": "IS_OFFICIAL_SOURCE",
        "fact": "The Hubei Provincial Department of Education is listed as an official source related to Wuhan University.",
        "fact_type": "IS_OFFICIAL_SOURCE",
        "source_node_uuid": "41b61b4b-1f0e-40df-8c32-253e3155f649",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "湖北省教育厅",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453576Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "84b0459d-8b3c-4bd5-86a4-afd8577c5172",
        "name": "RELATES_TO",
        "fact": "高校 comments on Wuhan University's handling of issues.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:38:42.957Z",
        "valid_at": "2026-02-09T08:34:25.812Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d0aff278-55dc-4a8f-80c6-d747f8abd4d0",
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "8475ffbc-67cf-4c18-b93e-dacda06eec30",
        "name": "RELATES_TO",
        "fact": "女性用户 emphasizes that the transparency of handling methods is vital for educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "女性用户",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790621Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "84041d54-8b35-4ceb-a6b2-7a6ba16dd4f3",
        "name": "RELATES_TO",
        "fact": "自媒体 commented that public opinion generally requires Wuhan University's student affairs handling to maintain transparency and strengthen communication.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "自媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:48.852Z",
        "valid_at": "2026-02-09T08:02:11.353Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:58.111922Z",
        "episodes": [
          "f13a3ca9-719d-42c7-87c7-ff35cc712132"
        ]
      },
      {
        "uuid": "8231dc3e-c72d-45e0-848a-4aed2c9a2ef0",
        "name": "RELATES_TO",
        "fact": "内地高校 commented on the attention given to the matter handled by Wuhan University, stating they will monitor the transparency and compliance of educational regulations.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "内地高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:40.885Z",
        "valid_at": "2026-02-09T08:16:55.367Z",
        "invalid_at": "2026-02-09T08:26:18.049238Z",
        "expired_at": "2026-02-09T08:26:58.232146Z",
        "episodes": [
          "457545cb-dab1-4fb4-8782-089b3734efd9"
        ]
      },
      {
        "uuid": "821e0127-fe0e-454b-9cf6-4f7c9453d991",
        "name": "CRITICIZES",
        "fact": "The actions of the university ignited public anger towards the entire higher education system.",
        "fact_type": "CRITICIZES",
        "source_node_uuid": "3b40c70e-eadd-49ae-af99-0322bcf31793",
        "target_node_uuid": "7f95cae4-d9b1-429e-a47c-c6725568f713",
        "source_node_name": "高校",
        "target_node_name": "高等教育体系",
        "attributes": {},
        "created_at": "2026-02-09T07:48:40.813Z",
        "valid_at": "2026-02-09T07:44:10.037Z",
        "invalid_at": "2026-02-09T07:44:11.327872Z",
        "expired_at": "2026-02-09T07:50:09.094043Z",
        "episodes": [
          "d28b8c80-ceb5-4dc3-b3b6-a8f38f9251ad"
        ]
      },
      {
        "uuid": "81f9fe62-adf6-4069-98b3-210aba13eba1",
        "name": "ADVOCATES_SUPPORT_FOR",
        "fact": "湖北IP用户呼吁大家支持武汉大学，认为护校就是护家乡。",
        "fact_type": "ADVOCATES_SUPPORT_FOR",
        "source_node_uuid": "f82a672f-5966-427e-8b37-e05b87505fbb",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "湖北IP用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.09Z",
        "valid_at": "2026-02-09T08:21:32.953Z",
        "invalid_at": "2026-02-09T08:31:18.652Z",
        "expired_at": "2026-02-09T08:31:58.041Z",
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9",
          "6e5fd084-0db4-4457-af43-c56afbc227f7"
        ]
      },
      {
        "uuid": "81d0a5d1-3a14-42c4-9cf9-0cc54369846c",
        "name": "LIKES",
        "fact": "Twitter liked the post made by 普通高校 regarding Wuhan University's decision to overturn the disciplinary action against Xiao Moumou.",
        "fact_type": "LIKES",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "Twitter",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:18:01.431Z",
        "valid_at": "2026-02-09T08:17:04.907Z",
        "invalid_at": "2026-02-09T08:23:46.884192Z",
        "expired_at": "2026-02-09T08:24:22.914025Z",
        "episodes": [
          "665a9020-8ae7-4b09-a2f5-5871066a6259"
        ]
      },
      {
        "uuid": "813f1ccf-85e7-43f4-9842-8d5a3756d770",
        "name": "CONDUCTED_TESTING",
        "fact": "Students organized third-party testing for the dormitory formaldehyde issue, finding TVOC levels up to 7.4 times the standard.",
        "fact_type": "CONDUCTED_TESTING",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "学生",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T07:50:29.439041Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8ca9cdc7-414f-470a-b74c-c88728b7acea"
        ]
      },
      {
        "uuid": "804a75de-77c8-4c84-aec1-53782b218a38",
        "name": "SHARES",
        "fact": "The top journalism and communication school in the nation (\"全国顶尖新闻传播学院\") forwarded a post from \"普通高校\" announcing Wuhan University's decision to withdraw the punishment against Xiao Moumou.",
        "fact_type": "SHARES",
        "source_node_uuid": "1a45f078-1608-45b0-9159-b63f32a56c77",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "全国顶尖新闻传播学院",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:12:06.678Z",
        "valid_at": "2026-02-09T08:10:59.167Z",
        "invalid_at": "2026-02-09T08:19:11.510073Z",
        "expired_at": "2026-02-09T08:19:21.788373Z",
        "episodes": [
          "9e9bc9d6-85f4-4af9-b564-11ac5a6cc3cf",
          "665a9020-8ae7-4b09-a2f5-5871066a6259"
        ]
      },
      {
        "uuid": "7fa3bf7d-2d5d-4e92-8e32-ccb5b426066b",
        "name": "RELATES_TO",
        "fact": "分析师论坛 suggests that the discussion regarding Wuhan University's handling of a certain incident (某某事件) requires more in-depth and thorough analysis.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "target_node_uuid": "588786f2-945a-4542-afff-c340ce34f8c7",
        "source_node_name": "分析师论坛",
        "target_node_name": "某某事件",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503615Z",
        "valid_at": "2026-02-09T08:16:53.81413Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52"
        ]
      },
      {
        "uuid": "7f0c1490-a841-47c8-8f5d-777d6d0672c4",
        "name": "POTENTIAL_ADVERSARY_OF",
        "fact": "Government funding might be negatively affected, directly weakening the core competitiveness of Wuhan University.",
        "fact_type": "POTENTIAL_ADVERSARY_OF",
        "source_node_uuid": "2370396c-2f41-4289-9465-bbb83f225293",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "政府",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413073Z",
        "valid_at": "2026-02-09T07:44:22.891259Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "7e4cdc50-ac36-4959-b93a-2ea0313cd8d5",
        "name": "FAILED_TO_DETECT_ISSUES",
        "fact": "The flawed thesis of Yang Jingyuan passed the triple checks of supervisor review, double-blind review, and defense committee review, exposing systemic flaws in Wuhan University's graduate cultivation quality monitoring system.",
        "fact_type": "FAILED_TO_DETECT_ISSUES",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "武汉大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395776Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "7e146861-4241-4ade-96cb-da91dfbf781e",
        "name": "EXHIBITS_EMOTION_TOWARDS",
        "fact": "The alumni group exhibited a significant 'shame' emotion (peaking at 7.8%) towards the school administration following the exposure of mismanagement details.",
        "fact_type": "EXHIBITS_EMOTION_TOWARDS",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "校友群体",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:51:52.370925Z",
        "valid_at": "2026-02-09T07:44:13.921699Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "b86a20e4-11f2-4ae8-8b7f-d94766f76176"
        ]
      },
      {
        "uuid": "7cf53399-9d69-4f17-a7af-227cc63c2a1e",
        "name": "EXPRESSES_AGREEMENT_ON",
        "fact": "The student comments that transparency within and outside the campus is important.",
        "fact_type": "EXPRESSES_AGREEMENT_ON",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "738a0a4a-3e1e-4b79-bce9-8acfdf5cbd83",
        "source_node_name": "学生",
        "target_node_name": "透明度",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992747Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "7ca53336-191a-4906-9899-42a4a3327412",
        "name": "CONTRIBUTES_TO_SPREAD",
        "fact": "Xiaohongshu was involved in deepening the understanding of public opinion surrounding Wuhan University.",
        "fact_type": "CONTRIBUTES_TO_SPREAD",
        "source_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "小红书",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:44.265488Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "623bab80-362a-4df0-ac35-6259a45d5c90"
        ]
      },
      {
        "uuid": "7c775440-d83f-41dd-be39-c3c08e6c56e9",
        "name": "RELATES_TO",
        "fact": "平台 commented on the discussion sparked by Wuhan University's handling of a certain incident, noting the widespread attention paid to the importance of public education transparency and anticipating further public input.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0d59789e-956d-4c8d-8cf6-280ff55ac060",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "平台",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:48.874Z",
        "valid_at": "2026-02-09T08:10:41.889Z",
        "invalid_at": "2026-02-09T08:16:55.367Z",
        "expired_at": "2026-02-09T08:26:16.487963Z",
        "episodes": [
          "76be12ce-2e4e-42fa-b95e-8ac199e4e22f"
        ]
      },
      {
        "uuid": "7c3240d3-c2f1-4266-8c74-19bb48d263f2",
        "name": "COMMENTS_ON",
        "fact": "An alumnus commented on the event at Wuhan University, emphasizing transparency and fairness as the cornerstone of the educational environment.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:26.862Z",
        "valid_at": "2026-02-09T08:06:58.376Z",
        "invalid_at": "2026-02-09T08:16:54.573358Z",
        "expired_at": "2026-02-09T08:17:25.382123Z",
        "episodes": [
          "07dd716e-3439-466c-90ec-b71a2f2b2f7f"
        ]
      },
      {
        "uuid": "7c1178c7-8c80-45bc-8a8d-c06ae16e2835",
        "name": "RELATES_TO",
        "fact": "The grandfather agreed with the general viewpoint that transparency and fairness in the education system are crucial for protecting student trust and safety.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "其祖父",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:05:15.957Z",
        "valid_at": "2026-02-09T08:05:09.727Z",
        "invalid_at": "2026-02-09T08:16:53.81413Z",
        "expired_at": "2026-02-09T08:17:03.805006Z",
        "episodes": [
          "e94267ef-acb5-4abb-b113-85f889d21e49",
          "52e781c4-505c-41d8-931a-875c980cc8bc"
        ]
      },
      {
        "uuid": "7b5a9be5-e94c-4f92-98da-288f4e835d45",
        "name": "RELATES_TO",
        "fact": "A '本地居民' commented in support of the announcement by '普通高校' (re-posted from Wuhan University) about overturning Xiao XX's punishment, emphasizing the need for attention and support for educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "本地居民",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491701Z",
        "valid_at": "2026-02-09T08:26:18.049238Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "7ae8edf1-de42-4c6c-8237-c0e3501eff91",
        "name": "MAJOR_EVENT_IMPACTING",
        "fact": "The library false accusation case generated a massive surge in public attention for Wuhan University within 24 hours of its occurrence, starting in July 2023.",
        "fact_type": "MAJOR_EVENT_IMPACTING",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "source_node_name": "武汉大学",
        "target_node_name": "图书馆事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:02.276Z",
        "valid_at": "2023-07-01T00:00:00Z",
        "invalid_at": "2023-07-11T00:00:00Z",
        "expired_at": "2026-02-09T07:47:47.798689Z",
        "episodes": [
          "0a06406a-59e6-4cb2-88e5-93c7bb59f7cc"
        ]
      },
      {
        "uuid": "7a7f3934-8672-41be-836e-2bbd1e78bb20",
        "name": "REFERENCES_TOPIC",
        "fact": "A user commented on the importance of educational fairness.",
        "fact_type": "REFERENCES_TOPIC",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "校友群体",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:40:38.573419Z",
        "valid_at": "2026-02-09T08:34:57.870888Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "174e5139-00f4-4770-82b2-4940ca3a7de2"
        ]
      },
      {
        "uuid": "7a00292f-7214-4d79-b9c1-2b3e136fdc96",
        "name": "PRIMARY_CHANNEL_FOR",
        "fact": "小红书 (Xiaohongshu) became the main venue for Z世代 (Gen Z) users seeking rights defense and tips to avoid pitfalls.",
        "fact_type": "PRIMARY_CHANNEL_FOR",
        "source_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "target_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "source_node_name": "小红书",
        "target_node_name": "Z世代",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.78923Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "7995bc35-4421-4e6a-bbbe-55db4fbdab5c",
        "name": "RELATES_TO",
        "fact": "NetEase platform \"Big Pen Discussion\" emphasized the necessity of heeding criticism and suggestions within the education system, particularly regarding social media transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "dd85cd97-1f1f-42c2-aeb5-17604b2309d5",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "教育制度",
        "attributes": {},
        "created_at": "2026-02-09T08:07:05.243253Z",
        "valid_at": "2026-02-09T08:06:57.611029Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "175acccb-5c16-4f25-bcbd-42078bc27056"
        ]
      },
      {
        "uuid": "794ad77a-8900-4e00-ba83-974547359e0e",
        "name": "RELATES_TO",
        "fact": "其祖父 supports listening to the voices of students and society to explore how to improve issues in the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "其祖父",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:10:39.836879Z",
        "valid_at": "2026-02-09T08:10:32.036785Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "52e781c4-505c-41d8-931a-875c980cc8bc"
        ]
      },
      {
        "uuid": "7946f20d-e569-43da-b421-992d855746f0",
        "name": "RELATES_TO",
        "fact": "The Media and Insight Engines analyzed that the university's initial punishment was an emergency measure to 'cool down the public opinion'.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6d5d6681-a21a-461a-b950-f42946a672bc",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "媒体引擎与洞察引擎",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:47:59.73Z",
        "valid_at": "2026-02-09T07:44:08.767Z",
        "invalid_at": "2026-02-09T07:44:10.037096Z",
        "expired_at": "2026-02-09T07:49:17.12768Z",
        "episodes": [
          "9f0263f9-07c7-44d8-96e8-c4e78cb9344f"
        ]
      },
      {
        "uuid": "794473a7-a791-4cd1-beee-b12e4c904866",
        "name": "HAS_ISSUE",
        "fact": "The school faces an issue concerning financial structural imbalance and budget opacity, highlighted by the formaldehyde dormitory and logistics crises.",
        "fact_type": "HAS_ISSUE",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "source_node_name": "学校",
        "target_node_name": "顶尖学府",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039499Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "78c1728a-fc9e-4f9b-b3b2-983ddf92f9c5",
        "name": "POTENTIAL_ADVERSARY_OF",
        "fact": "Alumni donations might decrease, directly weakening the core competitiveness of Wuhan University.",
        "fact_type": "POTENTIAL_ADVERSARY_OF",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413063Z",
        "valid_at": "2026-02-09T07:44:22.891259Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "78b2285b-8344-45fd-bcdb-4e2f929b1d3a",
        "name": "MONITORS_DATA_CHANGE",
        "fact": "Wuhan University should monitor the alumni fundraising dynamics, including total donations, to gauge alumni sentiment and confidence.",
        "fact_type": "MONITORS_DATA_CHANGE",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "edbde036-89c8-4893-8d0a-9e777a434f55",
        "source_node_name": "武汉大学",
        "target_node_name": "校友基金会",
        "attributes": {},
        "created_at": "2026-02-09T08:01:15.960253Z",
        "valid_at": "2026-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6140507b-576b-4bf6-b041-0875071fe5a9"
        ]
      },
      {
        "uuid": "788b9fcb-c104-4834-a9dd-07b3f51de2c6",
        "name": "EXHIBITS_POSITION",
        "fact": "外省学生/网民 exhibits a 'defend rights' position regarding Wuhan University.",
        "fact_type": "EXHIBITS_POSITION",
        "source_node_uuid": "f5c34080-1b5e-4e39-8b0e-dbc4bb41e199",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "外省学生/网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717095Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "76f6db28-aed9-45ee-878d-8385b260f281",
        "name": "IS_SUBJECT_OF",
        "fact": "The brand reputation crisis at Wuhan University is a systemic outbreak resulting from long-standing governance shortcomings, lagging communication mechanisms, and the \"prestige paradox\".",
        "fact_type": "IS_SUBJECT_OF",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学品牌声誉深度分析报告",
        "attributes": {},
        "created_at": "2026-02-09T07:59:39.181644Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bc0777dd-c0f8-4dec-a5b1-933dd6bae2ff"
        ]
      },
      {
        "uuid": "769e3f4b-de3c-4478-8326-c0a64567f244",
        "name": "INITIATED_ACTION",
        "fact": "The school authorities were forced to report to the police due to the spreading of false information regarding the incident involving Xin (0).",
        "fact_type": "INITIATED_ACTION",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "819a7c79-92e4-4efe-b292-c6d002b0f6b6",
        "source_node_name": "校方",
        "target_node_name": "辛某",
        "attributes": {},
        "created_at": "2026-02-09T07:50:27.34322Z",
        "valid_at": "2026-02-09T07:44:12.615466Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4618d72a-9720-486b-bba3-b17aa97f14b5"
        ]
      },
      {
        "uuid": "767b08da-15ea-43e0-a2b7-3d3634936f51",
        "name": "CITED_BY_IN_DOCUMENT",
        "fact": "The '印度国家犯罪研究局' report was cited in a document reviewed in the context of a Wuhan University case, though without a specific source or correct year provided.",
        "fact_type": "CITED_BY_IN_DOCUMENT",
        "source_node_uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "印度国家犯罪研究局",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:48:42.262Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2026-02-09T08:10:33.213256Z",
        "expired_at": "2026-02-09T08:11:01.212874Z",
        "episodes": [
          "88e66365-6217-4fb0-9eb5-13012f2138e9"
        ]
      },
      {
        "uuid": "76592c8d-4584-427e-88ef-54484858bb42",
        "name": "RELATES_TO",
        "fact": "Wuhan University's decision to revoke the punishment against Xiao Moumou was based on a court judgment and a re-review of the event, as referenced by 普通高校.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "武汉大学",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.897Z",
        "valid_at": "2026-02-09T08:19:11.51Z",
        "invalid_at": "2026-02-09T08:23:46.884192Z",
        "expired_at": "2026-02-09T08:24:22.914035Z",
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "75b62f77-4f06-4862-9fca-10ca74996736",
        "name": "RELATES_TO",
        "fact": "学生 comments on the 武大甲醛互助文档, supporting the discussion it represents.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "e3bb1759-b68f-4978-a16c-ab9a5f98bf63",
        "source_node_name": "学生",
        "target_node_name": "武大甲醛互助文档",
        "attributes": {},
        "created_at": "2026-02-09T08:35:08.392298Z",
        "valid_at": "2026-02-09T08:34:02.859403Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4e8c8096-7190-435d-8df3-af9239b92b91"
        ]
      },
      {
        "uuid": "752765ce-12d2-40d1-b721-6f86f6ebec3d",
        "name": "GENERATES_ISSUE",
        "fact": "Students' trust in the school is lost when they have to pay for the school's 'face projects' with their health and living quality.",
        "fact_type": "GENERATES_ISSUE",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "学校",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039603Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "74cc6366-a89e-4262-ac29-f7d4412777a6",
        "name": "HAS_ASSET",
        "fact": "The school's extremely high social prestige is a valuable intangible asset.",
        "fact_type": "HAS_ASSET",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "source_node_name": "学校",
        "target_node_name": "顶尖学府",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039564Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "7443ccc6-b449-4985-a996-6cc7f32083c1",
        "name": "RELATES_TO",
        "fact": "多家媒体 commented on the post by 外省网民 concerning the need to focus on educational fairness and procedural justice.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "多家媒体",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159797Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "72f71c46-2741-4b11-83d2-546c12286715",
        "name": "RELATES_TO",
        "fact": "Hong Kong Baptist University issued a verification letter to Yang Jingyuan regarding moral issues on July 31st.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "香港浸会大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:49:39.853196Z",
        "valid_at": "2025-07-31T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d8ae82e0-fc84-40c7-98a7-4cd23d6b31a4"
        ]
      },
      {
        "uuid": "72b0207d-6286-41e9-90ce-eedef252b826",
        "name": "CAN_BE_MODEL_CASE_FOR",
        "fact": "If the '百年名校' (Wuhan University) successfully handles the crisis, it could become a model case for the modernization of governance in Chinese Universities.",
        "fact_type": "CAN_BE_MODEL_CASE_FOR",
        "source_node_uuid": "5138253f-898b-4e8a-b728-5f4110d52a7b",
        "target_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "source_node_name": "百年名校",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:00:09.897281Z",
        "valid_at": "2026-02-09T07:44:22.887706Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "18eb898e-807c-4853-8a7f-6772f2066f72"
        ]
      },
      {
        "uuid": "7222d736-92ff-4325-a7b2-55fab2159a84",
        "name": "PARTICIPATES_IN_DISCUSSION_RELATED_TO",
        "fact": "青年校友 (28-35岁) feels a responsibility as an alumnus to participate in discussions about education reform to promote a transparent and reasonable education system.",
        "fact_type": "PARTICIPATES_IN_DISCUSSION_RELATED_TO",
        "source_node_uuid": "d7cf3c20-6f25-4c7a-91b8-21746bb3ba71",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "青年校友 (28-35岁)",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:36:55.777Z",
        "valid_at": "2026-02-09T08:34:22.74Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6e5fd084-0db4-4457-af43-c56afbc227f7",
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "71d940a9-eef7-4d20-817f-f7f26be52cef",
        "name": "RELATES_TO",
        "fact": "An out-of-province netizen commented that educational fairness and transparency are goals that must be pursued, expressing support for continued focus on Wuhan University's issues.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "外省网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:08.956Z",
        "valid_at": "2026-02-09T08:34:00.517Z",
        "invalid_at": "2026-02-09T08:34:01.312Z",
        "expired_at": "2026-02-09T08:34:29.135Z",
        "episodes": [
          "406d1ea8-bd21-4dc1-9148-a48078e56d79",
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "718eb412-3d9a-4323-8b35-49cf183414af",
        "name": "RESPONDS_TO",
        "fact": "央媒调查记者 commented on the handling measures of Wuhan University, focusing on the need for transparency and policy guidance within the system.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "84caf426-e412-43b3-9a22-4e67d5891bd8",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "央媒调查记者",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:10:58.609Z",
        "valid_at": "2026-02-09T08:10:33.213Z",
        "invalid_at": "2026-02-09T08:23:38.125Z",
        "expired_at": "2026-02-09T08:24:04.752Z",
        "episodes": [
          "a4059ff3-3179-4031-bf6e-e10aac7edf58",
          "e71fa05a-acb8-4c86-a490-35d518c48cab"
        ]
      },
      {
        "uuid": "71702c44-c5f3-40b3-a9a3-fb607346b8b5",
        "name": "POSTS_ABOUT",
        "fact": "Reddit posted asking for opinions on school management.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "a4bea172-aa52-4022-bc97-cbdc94eb7f77",
        "source_node_name": "Reddit",
        "target_node_name": "学校管理",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": "2026-02-09T08:21:32.953Z",
        "expired_at": "2026-02-09T08:21:44.152Z",
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea",
          "c361fced-0d49-4480-b8a6-f9e5ea236090",
          "dcee0c49-e10a-40c8-ae26-a570ef77bdcd"
        ]
      },
      {
        "uuid": "70e61e64-11f7-4c56-a012-fb28030a3f9a",
        "name": "ALUMNUS_OF",
        "fact": "Lei Jun is an alumnus of Wuhan University whose social achievements support the university's talent cultivation quality.",
        "fact_type": "ALUMNUS_OF",
        "source_node_uuid": "c4216e69-9550-46ad-b1ed-0108d3feb6d1",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "雷军",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:59:36.232Z",
        "valid_at": "2026-02-09T07:44:21.622Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ffa22669-099f-4a8e-8fa6-3b02638845f9",
          "18eb898e-807c-4853-8a7f-6772f2066f72"
        ]
      },
      {
        "uuid": "70962f60-f17c-4d70-ad9d-00ab01b0bdd3",
        "name": "RELATES_TO",
        "fact": "全国顶尖新闻传播学院 commented on the post from 普通高校 about Wuhan University revoking the punishment for Xiao Moumou, supporting Wuhan University's rigorous attitude and transparency regarding academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1a45f078-1608-45b0-9159-b63f32a56c77",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "全国顶尖新闻传播学院",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.897433Z",
        "valid_at": "2026-02-09T08:19:11.510073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "7084f339-05c0-445e-ab49-c380258ec85b",
        "name": "RELATES_TO",
        "fact": "A central media investigative reporter commented that transparency and fairness in education are fundamental to protecting student rights, hoping to promote more discussion and call on all sectors to pay attention to improving the transparency and credibility of the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "01cd14f7-c021-443b-9995-b0ee9c937b37",
        "target_node_uuid": "e978c1f6-8d3c-4914-8c70-b254fc1e1bf1",
        "source_node_name": "央媒调查记者",
        "target_node_name": "教育机构",
        "attributes": {},
        "created_at": "2026-02-09T08:15:10.022Z",
        "valid_at": "2026-02-09T08:14:48.623Z",
        "invalid_at": "2026-02-09T08:16:53.814Z",
        "expired_at": "2026-02-09T08:17:03.805Z",
        "episodes": [
          "66128466-4478-4fc4-a827-95fd2510cbad",
          "fe3da098-987c-410d-8339-78a3f445fde2"
        ]
      },
      {
        "uuid": "6fcd7682-1639-46fd-a4c4-0b34c54f4f3c",
        "name": "RELATES_TO",
        "fact": "校友群体评论分享经验才能推动更好的改革与发展，可能涉及学校管理问题。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "a4bea172-aa52-4022-bc97-cbdc94eb7f77",
        "source_node_name": "校友群体",
        "target_node_name": "学校管理",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159693Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "6e81097e-6f97-4244-b123-cdd6a94027cc",
        "name": "CALLS_FOR_ACTION_RELATED_TO",
        "fact": "The student calls for attention and promotion of progress regarding transparency in education.",
        "fact_type": "CALLS_FOR_ACTION_RELATED_TO",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "738a0a4a-3e1e-4b79-bce9-8acfdf5cbd83",
        "source_node_name": "学生",
        "target_node_name": "透明度",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992822Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "6daf0456-e5b0-486b-81ae-e6da918effd1",
        "name": "SHOWS_INTEREST_IN",
        "fact": "The Student Parent entity followed the entity 'Twitter'.",
        "fact_type": "SHOWS_INTEREST_IN",
        "source_node_uuid": "5ce90247-f731-43c1-a9bc-cef80fabb50e",
        "target_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "source_node_name": "学生家长",
        "target_node_name": "Twitter",
        "attributes": {},
        "created_at": "2026-02-09T08:40:38.573437Z",
        "valid_at": "2026-02-09T08:34:57.870888Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "174e5139-00f4-4770-82b2-4940ca3a7de2"
        ]
      },
      {
        "uuid": "6d35d5a2-9f0a-4e0b-ac6e-c0a3ae95cbd6",
        "name": "IS_PATH_TO",
        "fact": "Transforming the 'Luojia Rift' into a 'Governance Opportunity' is the only path for Wuhan University to rebuild its brand reputation.",
        "fact_type": "IS_PATH_TO",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "武汉大学",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402406Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "6b127f52-0bed-45bd-8eda-1345be2c9f8b",
        "name": "SHARES_POST_FROM",
        "fact": "世界卫生组织 forwarded the post from 普通高校 about Wuhan University revoking the disciplinary action against 肖某某.",
        "fact_type": "SHARES_POST_FROM",
        "source_node_uuid": "6ecfd317-a009-4ad5-ad56-1edb17fd4192",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "世界卫生组织",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:10.708977Z",
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea",
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "6b0a459e-cace-4ad5-a279-4307e2f03e2c",
        "name": "GENERATED_TRENDS",
        "fact": "Weibo generated 47 related trending topics concerning Wuhan University during the monitoring period, achieving 'hot search number one' 43 times.",
        "fact_type": "GENERATED_TRENDS",
        "source_node_uuid": "957715e3-47ee-44f2-b001-c58ed67ac775",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "微博",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:44.265517Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "623bab80-362a-4df0-ac35-6259a45d5c90"
        ]
      },
      {
        "uuid": "6a37e30c-e3bb-46b6-b50d-d917b3841822",
        "name": "CITED_SOURCE",
        "fact": "Yang Jingyuan's thesis cited reports from the Indian National Crime Records Bureau without providing accurate sources or containing year errors.",
        "fact_type": "CITED_SOURCE",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "source_node_name": "杨景媛",
        "target_node_name": "印度国家犯罪研究局",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395685Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "69bb2b96-4146-4c87-8b55-3b19dd08dfb5",
        "name": "AFFECTS",
        "fact": "舆情事件演变为对整体治理能力的系统性质疑",
        "fact_type": "AFFECTS",
        "source_node_uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "target_node_uuid": "05cb4ad7-4e9f-4901-b909-41fc9192bd12",
        "source_node_name": "舆情事件",
        "target_node_name": "整体治理能力",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691Z",
        "valid_at": "2026-02-09T07:44:03.55Z",
        "invalid_at": "2026-02-09T08:31:20.212112Z",
        "expired_at": "2026-02-09T08:33:03.030675Z",
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "696276ef-9348-45f0-a8c7-c1bb242da799",
        "name": "EXCHANGES_HEALTH_FOR_JUSTICE",
        "fact": "The cherry blossoms of the university are not worth exchanging for the student's health and justice.",
        "fact_type": "EXCHANGES_HEALTH_FOR_JUSTICE",
        "source_node_uuid": "1111b8c6-65a8-4ae3-9a2f-c8c83e643731",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "行政逻辑",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402Z",
        "valid_at": "2026-02-09T07:44:04.856Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:05.874117Z",
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "69194cbc-d55a-4450-8590-1373b408da54",
        "name": "CALLS_FOR_ACTION_ON",
        "fact": "The person's grandfather expressed a wish for more people to focus on education issues to improve the education system through broader participation.",
        "fact_type": "CALLS_FOR_ACTION_ON",
        "source_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "target_node_uuid": "7d4273ac-947f-45ac-92e1-fdd1a7d3f03c",
        "source_node_name": "其祖父",
        "target_node_name": "教育体制",
        "attributes": {},
        "created_at": "2026-02-09T08:07:05.2433Z",
        "valid_at": "2026-02-09T08:06:57.611029Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "175acccb-5c16-4f25-bcbd-42078bc27056"
        ]
      },
      {
        "uuid": "68f06aa2-bcf2-4ddc-817d-28f6fae4eefb",
        "name": "RELATES_TO",
        "fact": "自媒体 quoted the post from 网易号“笔杆论道” regarding Wuhan University revoking the punishment of someone named Xiao, and commented that the discussion merits continued attention and debate.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "source_node_name": "自媒体",
        "target_node_name": "网易号“笔杆论道”",
        "attributes": {},
        "created_at": "2026-02-09T08:36:34.080551Z",
        "valid_at": "2026-02-09T08:34:13.249638Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d50d7549-1780-4da3-946c-5184a6b5c3bf"
        ]
      },
      {
        "uuid": "6862010f-baeb-46c5-9364-bc9f63001900",
        "name": "RELATES_TO",
        "fact": "An '在校本科生' commented on the post from '普通高校' (re-posted from Wuhan University) supporting the need for campus transparency and academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "在校本科生",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491717Z",
        "valid_at": "2026-02-09T08:26:18.049238Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "6848f158-4b58-4d40-8bba-0569d2f74091",
        "name": "EXPOSED_ISSUE_TO",
        "fact": "Students exposed the issue of formaldehyde exceeding the standard in dormitories, causing health concerns during the initial exposure stage (T0).",
        "fact_type": "EXPOSED_ISSUE_TO",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "学生",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:51:53.94311Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5d7d5f2c-2adc-425a-be69-ccd2a4c0cc73"
        ]
      },
      {
        "uuid": "683e4bce-b736-49d1-98d2-aed6e33e4d1d",
        "name": "PRIMARY_PLATFORM_FOR",
        "fact": "Students (留学生) utilize Reddit as a platform for discussion and criticism.",
        "fact_type": "PRIMARY_PLATFORM_FOR",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "645f4d75-65bf-4d74-bb15-ce2ecebab4ba",
        "source_node_name": "Reddit",
        "target_node_name": "留学生",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927234Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "681b4469-5804-48de-b86d-b81cea30fd34",
        "name": "ILLUSTRATES_CONCEPT",
        "fact": "Wuhan University's high social prestige and attention illustrate the 'Prestige Paradox', where high expectations lead to intense scrutiny of flaws.",
        "fact_type": "ILLUSTRATES_CONCEPT",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "3a41f934-1c51-491d-85cf-a986ce1611f2",
        "source_node_name": "武汉大学",
        "target_node_name": "声望悖论",
        "attributes": {},
        "created_at": "2026-02-09T07:55:01.487Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:22.891259Z",
        "expired_at": "2026-02-09T08:00:55.369383Z",
        "episodes": [
          "87c7417f-b6e3-489b-98e7-d789f3848e87"
        ]
      },
      {
        "uuid": "67ca1958-e27c-4910-8f42-78887a07bac4",
        "name": "RELATES_TO",
        "fact": "普通高校 suggested deepening the discussion on handling academic integrity issues and exploring improvement methods together.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "普通高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:31.887648Z",
        "valid_at": "2026-02-09T08:10:41.127049Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8fc27535-2323-470c-9d68-dcf63f478046"
        ]
      },
      {
        "uuid": "678a10d3-2cc3-4e54-832a-4ec554794309",
        "name": "DISCUSSED_EXTENSIVELY_UNTIL",
        "fact": "The library false accusation case continued to generate intense discussion regarding Wuhan University until August 2025.",
        "fact_type": "DISCUSSED_EXTENSIVELY_UNTIL",
        "source_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "图书馆事件",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:02.276507Z",
        "valid_at": "2023-07-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0a06406a-59e6-4cb2-88e5-93c7bb59f7cc"
        ]
      },
      {
        "uuid": "674a3699-23fb-491a-a70c-88e19bb6db4f",
        "name": "ISSUES_WARNING",
        "fact": "The Hubei Provincial Department of Education has made a rare statement implying that the public opinion incident may affect the next round of 'Double First-Class' funding allocation for Wuhan University.",
        "fact_type": "ISSUES_WARNING",
        "source_node_uuid": "41b61b4b-1f0e-40df-8c32-253e3155f649",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "湖北省教育厅",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506Z",
        "valid_at": "2026-02-09T07:44:20.345Z",
        "invalid_at": "2026-02-09T07:44:22.891259Z",
        "expired_at": "2026-02-09T08:00:56.288648Z",
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "6733b988-1c77-455f-8fa0-0860f60caae2",
        "name": "GENERATES_ACTIVITY_RELATED_TO",
        "fact": "Overseas alumni and students, motivated by national sentiment, initiated topics like #DefendWHU# to clarify and defend Wuhan University against external narratives, showing a tension between national and alma mater identity as of 2025-11-28T18:16:00Z.",
        "fact_type": "GENERATES_ACTIVITY_RELATED_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "f0d6f2d1-6193-4227-b1d7-254f454801b1",
        "source_node_name": "武汉大学",
        "target_node_name": "民族",
        "attributes": {},
        "created_at": "2026-02-09T07:47:10.091884Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f243c78d-48fb-4b94-bbcf-27a35265cdf2"
        ]
      },
      {
        "uuid": "663c7370-1532-4a7a-9634-565bce2d674b",
        "name": "DAMAGED_ACADEMIC_REPUTATION_BY_ACTION",
        "fact": "The school authority's attempt to avoid regulatory responsibility by citing Yang Jingyuan's graduation further damaged Wuhan University's academic reputation.",
        "fact_type": "DAMAGED_ACADEMIC_REPUTATION_BY_ACTION",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校方",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395822Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "661b0947-fe5d-4a9d-bca6-3a283bb5700a",
        "name": "ESTABLISHES",
        "fact": "There is a recommendation to establish a Student Appeals Committee (学生申诉委员会) independent of departments and administrative units, which should address the case of Xiao Moumou (肖某某) by revoking the erroneous punishment.",
        "fact_type": "ESTABLISHES",
        "source_node_uuid": "c7972cda-2a34-400a-8286-eb9e648c81e8",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "学生申诉委员会",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717495Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "66143330-5477-4793-b82b-73998e6a3de8",
        "name": "EXPERIENCES_PRIVATION",
        "fact": "Students experience a strong sense of relative deprivation due to the '百年名校' (Wuhan University)'s imbalanced financial structure and focus on superficial prestige over substance.",
        "fact_type": "EXPERIENCES_PRIVATION",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "5138253f-898b-4e8a-b728-5f4110d52a7b",
        "source_node_name": "学生",
        "target_node_name": "百年名校",
        "attributes": {},
        "created_at": "2026-02-09T08:00:09.89726Z",
        "valid_at": "2026-02-09T07:44:22.887706Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "18eb898e-807c-4853-8a7f-6772f2066f72"
        ]
      },
      {
        "uuid": "65d45ffa-45dc-444f-ab17-c5bf83f13496",
        "name": "COMMENTED_ON",
        "fact": "ChatGPT发布帖子支持武汉大学对肖某某事件的处理方式，强调透明与公正对学术发展的重要性。",
        "fact_type": "COMMENTED_ON",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:08:05.306Z",
        "valid_at": "2026-02-09T08:07:00.659Z",
        "invalid_at": "2026-02-09T08:17:04.907793Z",
        "expired_at": "2026-02-09T08:18:04.447826Z",
        "episodes": [
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "6548d7d0-53bd-4f14-9863-a1c203fda410",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "Public opinion disputes evolved into a complex game involving local residents against the school administration.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "本地居民",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402371Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "6537e1d6-5058-40dc-ac61-44b6be314ad3",
        "name": "BASED_DECISION_ON",
        "fact": "The university administration (represented by '校方') based its decision to revoke the discipline on the court's judgment.",
        "fact_type": "BASED_DECISION_ON",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "6db5e83a-dae9-4578-b4c5-b4bf389c8c16",
        "source_node_name": "校方",
        "target_node_name": "法院",
        "attributes": {},
        "created_at": "2026-02-09T08:03:27.309Z",
        "valid_at": "2026-02-09T08:02:10.583Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d41c7daa-99ec-4354-ba43-fdca29f92d83",
          "09610c46-f907-4349-98f8-d9ac7360b9ab"
        ]
      },
      {
        "uuid": "6486938d-6eee-4dc4-8ae2-3815473dafe4",
        "name": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "fact": "Absence of procedural justice is identified as a core root cause contributing to Wuhan University's brand reputation risk.",
        "fact_type": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "source_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "程序正义",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:56:02.432828Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "646e57eb-6ac4-4b0e-bbfe-117fe7f430ca",
        "name": "RELATES_TO",
        "fact": "女性用户 supports educational development through active discussion and improvement measures.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "女性用户",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790576Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "63d3537e-8d12-421c-b51e-7f362aa8c540",
        "name": "SHARES",
        "fact": "Twitter quoted the University's post about Wuhan University rescinding the disciplinary action against Xiao Moumou and commented, encouraging participation in discussions about educational transparency.",
        "fact_type": "SHARES",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "Twitter",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802Z",
        "valid_at": "2026-02-09T08:08:47.764Z",
        "invalid_at": "2026-02-09T08:17:04.907793Z",
        "expired_at": "2026-02-09T08:18:03.9004Z",
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248"
        ]
      },
      {
        "uuid": "6385ad80-427b-4b06-828b-e2f84e2ef38a",
        "name": "LIKES_POST",
        "fact": "外媒 liked a Twitter post discussing Wuhan University's announcement and the need for greater transparency in school decision-making.",
        "fact_type": "LIKES_POST",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "source_node_name": "外媒",
        "target_node_name": "Twitter",
        "attributes": {},
        "created_at": "2026-02-09T08:32:21.234Z",
        "valid_at": "2026-02-09T08:31:19.425Z",
        "invalid_at": "2026-02-09T08:31:20.212112Z",
        "expired_at": "2026-02-09T08:33:00.762374Z",
        "episodes": [
          "330e55d1-35c9-4fba-adc8-07c7ba147b3e"
        ]
      },
      {
        "uuid": "635e8b08-555d-4325-8847-1e4a4000f489",
        "name": "IS_CAPABLE_OF_LEADING_TO_DISAPPOINTMENT",
        "fact": "When the school's handling manner does not match its top-tier status, public disappointment and backlash are exceptionally strong among students.",
        "fact_type": "IS_CAPABLE_OF_LEADING_TO_DISAPPOINTMENT",
        "source_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "顶尖学府",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039587Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "6334211e-074c-4e85-bb88-c350a724a68b",
        "name": "RELATES_TO",
        "fact": "女性用户 comments that the article is important and calls for continued attention to the issues surrounding Wuhan University's handling of matters.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "女性用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993Z",
        "valid_at": "2026-02-09T08:34:02.071Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:56.56935Z",
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67",
          "4e8c8096-7190-435d-8df3-af9239b92b91"
        ]
      },
      {
        "uuid": "625fe46e-b9c0-4ae2-b7f1-54c2f4ff966f",
        "name": "CONTRASTS_WITH",
        "fact": "Wuhan University's slow and ambiguous handling of the matter stood in contrast to Hong Kong Baptist University's procedural response.",
        "fact_type": "CONTRASTS_WITH",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "source_node_name": "武汉大学",
        "target_node_name": "香港浸会大学",
        "attributes": {},
        "created_at": "2026-02-09T07:49:39.853263Z",
        "valid_at": "2026-02-09T07:44:11.335576Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d8ae82e0-fc84-40c7-98a7-4cd23d6b31a4"
        ]
      },
      {
        "uuid": "623f0077-1175-45eb-8de1-2738a25aab5e",
        "name": "ASSOCIATED_WITH",
        "fact": "After a series of public opinion crises, Wuhan University became associated with the negative meme \"985 filter shattered\".",
        "fact_type": "ASSOCIATED_WITH",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "1ff9ef20-10c4-45cb-9f84-b822cfbbfabd",
        "source_node_name": "武汉大学",
        "target_node_name": "985滤镜",
        "attributes": {},
        "created_at": "2026-02-09T07:55:00.468Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "666fb4ef-f3c2-4c8b-869c-3a36220ce169",
          "836426f3-e3b5-4a3a-954c-8b82aff9806d"
        ]
      },
      {
        "uuid": "622bda31-5dc2-46de-aa5d-518c1a8dcc8a",
        "name": "RULED_IN_FAVOR_OF",
        "fact": "Wuhan Economic and Technological Development Zone People's Court ruled in the first instance on July 25, 2025, that Xiao Moumou's action was 'scratching' and not sexual harassment, dismissing all of Yang Jingyuan's claims.",
        "fact_type": "RULED_IN_FAVOR_OF",
        "source_node_uuid": "cd70aae5-a530-47f2-9cb8-17c272c40779",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "武汉经开区人民法院",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:47:11.683Z",
        "valid_at": "2025-07-25T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "47fb66fa-3cf2-4dff-b56f-18b61d49ead3",
          "a373eb3b-337e-4cf4-ade7-8db775ad6c87"
        ]
      },
      {
        "uuid": "60c4642f-03ab-425b-a784-f6f04f2c19c2",
        "name": "RELATES_TO",
        "fact": "NetEase account 'Bigan Luandao' analyzed that Wuhan University's failure to revoke the punishment was due to administrative buck-passing and bureaucratic avoidance of responsibility.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:47:59.73Z",
        "valid_at": "2026-02-09T07:44:08.767Z",
        "invalid_at": "2026-02-09T08:02:10.583693Z",
        "expired_at": "2026-02-09T08:03:29.227032Z",
        "episodes": [
          "9f0263f9-07c7-44d8-96e8-c4e78cb9344f",
          "a362d5c7-a4c4-414e-8877-93f5f4246699"
        ]
      },
      {
        "uuid": "60a936ed-7ca3-45b2-8066-a0baa2c13426",
        "name": "FORMED_ALLIANCE",
        "fact": "The parent support group formed an alliance for rights protection, involving students.",
        "fact_type": "FORMED_ALLIANCE",
        "source_node_uuid": "5bafe740-877c-44f5-9a86-e63c7261aa4b",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "家长后援会",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592739Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:04.856Z",
        "expired_at": "2026-02-09T07:51:17.337016Z",
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "609e748c-97d0-4c8b-ac56-1df4a1e1d6f9",
        "name": "RELATES_TO",
        "fact": "Wuhan University responded to the alumnus's comments by thanking them for their attention and opinions on the matter.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "source_node_name": "武汉大学",
        "target_node_name": "校友",
        "attributes": {},
        "created_at": "2026-02-09T08:07:26.862547Z",
        "valid_at": "2026-02-09T08:06:58.376835Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "07dd716e-3439-466c-90ec-b71a2f2b2f7f"
        ]
      },
      {
        "uuid": "5fa8c36f-88b4-4b80-8ef3-7a52fd612a24",
        "name": "POSTS_ABOUT",
        "fact": "Reddit posted about recent discussions regarding the higher education system.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "835a9d94-2b6a-465d-87a5-7c42ab7017e6",
        "source_node_name": "Reddit",
        "target_node_name": "高等教育体制",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": "2026-02-09T08:21:32.953355Z",
        "expired_at": "2026-02-09T08:21:44.152768Z",
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea"
        ]
      },
      {
        "uuid": "5fa44722-c601-4d22-82f7-0de296716da3",
        "name": "DELAYED_RESPONSE_TO_ACCUSATION",
        "fact": "Wuhan University's response to academic misconduct allegations against Yang Jingyuan was slow and passive, failing to issue a formal investigation statement for many days after public outcry began.",
        "fact_type": "DELAYED_RESPONSE_TO_ACCUSATION",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "校方",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395804Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "5f89f37c-09ee-440f-b747-ae94b8dfbb11",
        "name": "RELATES_TO",
        "fact": "A parent calls for joint efforts to defend the reputation of the school.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "ff8aad21-7472-431d-80d1-fd9b2ed9be11",
        "target_node_uuid": "ee69455b-5e17-40d9-9b57-4c5482a14628",
        "source_node_name": "家长",
        "target_node_name": "学校的声誉",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407437Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "5f3d2b6a-deaf-43f5-a704-e43de83ffdaa",
        "name": "HAS_BUDGET_DATA_FOR",
        "fact": "Wuhan University's proportion of donation income (9.4%) was lower than the average for National 985 Universities (12.3%).",
        "fact_type": "HAS_BUDGET_DATA_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "武汉大学",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773198Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "5f1eea50-bb94-4ee5-9865-0ba527583b3f",
        "name": "COMMENTED_ON_ACTION_OF",
        "fact": "Central media noted the escalating online discussion about Wuhan University revoking the disciplinary action against Xiao XX, with many netizens expressing dissatisfaction and suggesting a deeper governance crisis.",
        "fact_type": "COMMENTED_ON_ACTION_OF",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "央级媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:27.309Z",
        "valid_at": "2026-02-09T08:02:10.583Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d41c7daa-99ec-4354-ba43-fdca29f92d83",
          "f13a3ca9-719d-42c7-87c7-ff35cc712132",
          "09610c46-f907-4349-98f8-d9ac7360b9ab",
          "888cbd18-65e9-4618-98f1-27bce9b56938"
        ]
      },
      {
        "uuid": "5f1c058e-65a7-4c2e-9307-8125b563b666",
        "name": "RELATES_TO",
        "fact": "The Academic Integrity Expert comments on the importance of transparency and credibility in education, suggesting that relying solely on pressure is insufficient for solving fundamental problems, in the context of educational institutions like Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "94ab6b61-9292-455d-89fb-b7ceb59bf247",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "学术诚信专家",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:44.306148Z",
        "valid_at": "2026-02-09T08:06:59.173683Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "7585621e-c6b9-46ab-87c8-c47976679a6b"
        ]
      },
      {
        "uuid": "5f0249d7-9d2e-48c9-8584-f7f1ad34a944",
        "name": "RELATES_TO",
        "fact": "A '本地居民' supports the decision by '武汉大学' to overturn Xiao XX's punishment, viewing it as a step towards educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "本地居民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491759Z",
        "valid_at": "2026-02-09T08:26:18.049238Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "5ee5f5d5-25e3-4fb3-a32c-53a14cfa66e7",
        "name": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "fact": "Weibo should be used to promptly release authoritative information.",
        "fact_type": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "source_node_uuid": "957715e3-47ee-44f2-b001-c58ed67ac775",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "微博",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478057Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "5eb4c0c7-da1d-49c6-a12c-c27e77dde398",
        "name": "EXPRESSES_AGREEMENT_ON",
        "fact": "The female user emphasizes the importance of public trust in education.",
        "fact_type": "EXPRESSES_AGREEMENT_ON",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "a098be23-fa5e-48b1-9a6c-140f4af8fd9e",
        "source_node_name": "女性用户",
        "target_node_name": "公众信任度",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992737Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "5e46e778-35ba-42d5-bd06-5d11d4f8b124",
        "name": "TRIGGERS",
        "fact": "The master's thesis of Yang Jingyuan became the subject of intense scrutiny by netizens following the library incident.",
        "fact_type": "TRIGGERS",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "86d54a66-90de-4331-81fe-a1ede5e3771b",
        "source_node_name": "杨景媛",
        "target_node_name": "硕士学位论文",
        "attributes": {},
        "created_at": "2026-02-09T07:48:40.813757Z",
        "valid_at": "2026-02-09T07:44:10.037096Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d28b8c80-ceb5-4dc3-b3b6-a8f38f9251ad"
        ]
      },
      {
        "uuid": "5e1500f7-6bdc-4ce1-ac58-7477c698b966",
        "name": "FIRST_REPORTED_ON",
        "fact": "甲醛 (Formaldehyde) related logistics issues were first exposed on 小红书.",
        "fact_type": "FIRST_REPORTED_ON",
        "source_node_uuid": "acb93ef3-3a39-41a9-8a3b-1889032048c7",
        "target_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "source_node_name": "甲醛",
        "target_node_name": "小红书",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789259Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "5e04ef78-fdd4-4704-b82e-b1a531d093ff",
        "name": "RELATES_TO",
        "fact": "多家媒体 comments on the need for attention to educational fairness and procedural justice mentioned by an out-of-province netizen.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "多家媒体",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159751Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "5dbf0e25-d657-47da-b521-f675a143d3ee",
        "name": "PROVIDED_DATA_FOR",
        "fact": "The core event influence index for the '华北电力大学教师性骚扰事件' was 52.7 according to data from 知微事见数据平台.",
        "fact_type": "PROVIDED_DATA_FOR",
        "source_node_uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "target_node_uuid": "c8fd974e-ae0f-4f32-9f13-a1b13bd967a8",
        "source_node_name": "知微事见数据平台",
        "target_node_name": "华北电力大学教师性骚扰事件",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453427Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "5c1e99ac-1a4c-4799-847f-e8b81d21a267",
        "name": "LACKS_MECHANISM_FOR",
        "fact": "The school lacks a communication mechanism for sincere and equal dialogue with students, alumni, and the public when facing a crisis.",
        "fact_type": "LACKS_MECHANISM_FOR",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "学校",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.03961Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "5bec4f35-17d0-432e-aea9-a6ecb6499085",
        "name": "RESPONDS_TO",
        "fact": "The central media outlet commented on the transparency and fairness of Wuhan University's handling of alleged violations, expecting clear improvement measures in the future.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "央级媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:12.89Z",
        "valid_at": "2026-02-09T08:26:05.995Z",
        "invalid_at": "2026-02-09T08:34:37.125997Z",
        "expired_at": "2026-02-09T08:39:31.602844Z",
        "episodes": [
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07",
          "406d1ea8-bd21-4dc1-9148-a48078e56d79"
        ]
      },
      {
        "uuid": "5bb216ec-319d-48d7-8473-26d372e8efdb",
        "name": "RELATES_TO",
        "fact": "外省网民 believes that progress in educational reform is achieved through full discussion and mutual understanding.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "外省网民",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790593Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "5b87887f-eab4-4bbf-be4f-b35df5e94ec7",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” states that effective 教育管理 requires more transparent processing procedures and higher public credibility.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "77b0012d-b0f7-4480-bcdc-ab93833ea58d",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "教育管理",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003661Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "5b44ed82-3c52-426e-8dc9-b0613bb3813f",
        "name": "CITED_BY_IN_DOCUMENT",
        "fact": "The '世界卫生组织' file was cited in a document reviewed in the context of a Wuhan University case, though without a specific source or correct year provided.",
        "fact_type": "CITED_BY_IN_DOCUMENT",
        "source_node_uuid": "6ecfd317-a009-4ad5-ad56-1edb17fd4192",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "世界卫生组织",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:48:42.262252Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "88e66365-6217-4fb0-9eb5-13012f2138e9"
        ]
      },
      {
        "uuid": "5a71ec80-93ca-4d5d-a055-517e820fffb1",
        "name": "RELATES_TO",
        "fact": "央级媒体 commented on Wuhan University's handling of irregularities, emphasizing transparency and fairness in education and expecting discussions on concrete measures.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "dba2758f-b158-4ef9-b00e-1b4d1427fbba",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "央级媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:24:02.735Z",
        "valid_at": "2026-02-09T08:23:38.125Z",
        "invalid_at": "2026-02-09T08:26:05.995787Z",
        "expired_at": "2026-02-09T08:26:15.300287Z",
        "episodes": [
          "003ece39-cfd7-4c55-a920-25c03dc33d35"
        ]
      },
      {
        "uuid": "5a1b5eb9-4ea9-4ff8-a004-656fcc516592",
        "name": "SHOULD_INVITE_TO_PARTICIPATE_IN_GOVERNANCE",
        "fact": "The school should actively build a platform to invite legal experts to participate in the school's governance reform.",
        "fact_type": "SHOULD_INVITE_TO_PARTICIPATE_IN_GOVERNANCE",
        "source_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "target_node_uuid": "82259788-07da-4766-9f38-4d692998b549",
        "source_node_name": "学校",
        "target_node_name": "法律专家",
        "attributes": {},
        "created_at": "2026-02-09T07:59:38.024245Z",
        "valid_at": "2026-02-09T07:44:21.626652Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8cb31355-167d-4c03-9a73-75cef2bc4627"
        ]
      },
      {
        "uuid": "5a181dd8-0af3-4ec2-97f2-069d69da4eb3",
        "name": "CLASSIFIED_AS",
        "fact": "《香港01》 is listed as a deep-line media source in the Wuhan University brand reputation analysis report.",
        "fact_type": "CLASSIFIED_AS",
        "source_node_uuid": "1f0275f7-f495-408d-9b25-f7cdc0e88dea",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "香港01",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:24.406402Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a362d5c7-a4c4-414e-8877-93f5f4246699"
        ]
      },
      {
        "uuid": "59c60bc4-4973-47c8-9cde-617ca3be46d6",
        "name": "RESPONDS_TO",
        "fact": "网易号“笔杆论道” quoted a post from 普通高校 regarding Wuhan University's decision to revoke 肖某某's disciplinary action and commented on the need for universities to follow legal and transparent principles in handling internal affairs.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:04:47.823Z",
        "valid_at": "2026-02-09T08:02:13.686Z",
        "invalid_at": "2026-02-09T08:05:10.526Z",
        "expired_at": "2026-02-09T08:05:37.562Z",
        "episodes": [
          "888cbd18-65e9-4618-98f1-27bce9b56938",
          "9e9bc9d6-85f4-4af9-b564-11ac5a6cc3cf"
        ]
      },
      {
        "uuid": "59ba95d9-5156-4d27-b29c-085bbc6a185b",
        "name": "SHARED_POST",
        "fact": "多家媒体 shared a post from Reddit regarding challenges in higher education, particularly concerning dormitory conditions and school management.",
        "fact_type": "SHARED_POST",
        "source_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "target_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "source_node_name": "多家媒体",
        "target_node_name": "Reddit",
        "attributes": {},
        "created_at": "2026-02-09T08:32:21.234059Z",
        "valid_at": "2026-02-09T08:31:19.425944Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "330e55d1-35c9-4fba-adc8-07c7ba147b3e"
        ]
      },
      {
        "uuid": "5985e7ef-5703-4607-9be2-bc253a4e5a92",
        "name": "RELATES_TO",
        "fact": "The school administration's shallow response triggered the platform's 'conflict weighting' mechanism.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "0d59789e-956d-4c8d-8cf6-280ff55ac060",
        "source_node_name": "校方",
        "target_node_name": "平台",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402309Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "594d2765-acea-4f5c-95d3-f9b89e119668",
        "name": "RELATES_TO",
        "fact": "The Vice President of Wuhan University addressed the public discussion on social media regarding the disciplinary action concerning an individual at Wuhan University, noting the concern for educational fairness and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "武大副校长",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:31.887Z",
        "valid_at": "2026-02-09T08:10:41.127Z",
        "invalid_at": "2026-02-09T08:26:18.049238Z",
        "expired_at": "2026-02-09T08:26:58.232138Z",
        "episodes": [
          "8fc27535-2323-470c-9d68-dcf63f478046",
          "ea9efa77-d288-4aa5-a5e0-56cfcf0540ab",
          "202ac4f7-41f8-4b53-b9fa-5d2a9ad28b6d",
          "003ece39-cfd7-4c55-a920-25c03dc33d35"
        ]
      },
      {
        "uuid": "591feac7-3cc5-473b-8bf1-0bb86b9ba20e",
        "name": "RELATES_TO",
        "fact": "The Alumni Group added commentary to the non-provincial netizen's post, emphasizing the shared responsibility to work towards social progress through focusing on educational fairness and information sharing.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "校友群体",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818538Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "586c5b0c-1a0e-4348-9c4b-04a197abdeb9",
        "name": "USED_PLATFORM",
        "fact": "Students used a QQ group to collaboratively fill out the 'Wuhan University Formaldehyde Mutual Aid Document'.",
        "fact_type": "USED_PLATFORM",
        "source_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "target_node_uuid": "d482fbea-b638-42e1-9ccc-a0de21c6ea0f",
        "source_node_name": "学生",
        "target_node_name": "QQ群",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592662Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "572b0689-7c66-4d24-8f3c-d87219b8645d",
        "name": "RELATES_TO",
        "fact": "The public sentiment indicated a systemic distrust in higher education quality due to the handling of the case, upgrading the issue from individual ethics to a systemic problem.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "7f95cae4-d9b1-429e-a47c-c6725568f713",
        "source_node_name": "校方",
        "target_node_name": "高等教育体系",
        "attributes": {},
        "created_at": "2026-02-09T07:49:35.313034Z",
        "valid_at": "2026-02-09T07:44:11.327872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d383d2dc-dadd-49f2-a197-aede3132a8dc"
        ]
      },
      {
        "uuid": "56bfcfcf-1ecc-4fb9-999c-8339208f2d25",
        "name": "POSTED_COMMENT_ON",
        "fact": "肖某某 posted a comment questioning whether the revocation of the disciplinary action by Wuhan University truly upholds academic justice, suggesting it was a concession to public opinion.",
        "fact_type": "POSTED_COMMENT_ON",
        "source_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:04:47.823663Z",
        "valid_at": "2026-02-09T08:02:13.686423Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "888cbd18-65e9-4618-98f1-27bce9b56938"
        ]
      },
      {
        "uuid": "56a51915-033c-48be-b662-80a3cdce317a",
        "name": "AFFILIATED_WITH",
        "fact": "The entity '在校本科生' is affiliated with '武汉大学' through their status as a student.",
        "fact_type": "AFFILIATED_WITH",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "在校本科生",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491786Z",
        "valid_at": "2026-02-09T08:26:18.049238Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "562eaef2-eb6f-4d90-ae6a-fde0cc2dd7c4",
        "name": "HAS_STRENGTH",
        "fact": "Wuhan University possesses a strong brand foundation characterized by a century of historical heritage and consistently high domestic and international academic rankings.",
        "fact_type": "HAS_STRENGTH",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学品牌声誉深度分析报告",
        "attributes": {},
        "created_at": "2026-02-09T07:59:39.181655Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bc0777dd-c0f8-4dec-a5b1-933dd6bae2ff"
        ]
      },
      {
        "uuid": "562359fa-54da-4cc4-b35b-2a6bbb6249ed",
        "name": "COMMENTS_ON",
        "fact": "在校本科生 commented on the handling methods of 武汉大学, stressing that educational justice and transparency are central to protecting student rights.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "在校本科生",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:37:16.03Z",
        "valid_at": "2026-02-09T08:34:23.521Z",
        "invalid_at": "2026-02-09T08:34:37.125997Z",
        "expired_at": "2026-02-09T08:39:33.674072Z",
        "episodes": [
          "9cb918e5-f4d4-45de-ba97-725040df919a"
        ]
      },
      {
        "uuid": "55b18d8f-22fc-409e-a024-f1f2db353818",
        "name": "RELATES_TO",
        "fact": "Media Engine suggests that managers should establish more effective communication mechanisms to promote public trust and confidence.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5ea6ca4f-514b-49d6-ba88-2e7acedf63aa",
        "target_node_uuid": "a098be23-fa5e-48b1-9a6c-140f4af8fd9e",
        "source_node_name": "对话机制",
        "target_node_name": "公众信任度",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407485Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "55964caf-c0f9-45cb-9c22-23d7ddb47717",
        "name": "CITED_BY_IN_DOCUMENT",
        "fact": "The '中国社会科学院' data regarding 30% of women suffering domestic violence was cited in a document reviewed in the context of a Wuhan University case, though without a specific source cited.",
        "fact_type": "CITED_BY_IN_DOCUMENT",
        "source_node_uuid": "70da2f24-a276-4f93-9a99-ab5eca557a30",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "中国社会科学院",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:48:42.262187Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "88e66365-6217-4fb0-9eb5-13012f2138e9"
        ]
      },
      {
        "uuid": "55195312-1be0-4387-ac85-cd96e4654071",
        "name": "CONCERNED_ABOUT_DAMAGE_TO",
        "fact": "28-35 year old alumni worry that the tarnishing of the alma mater's brand will affect their 'social capital'.",
        "fact_type": "CONCERNED_ABOUT_DAMAGE_TO",
        "source_node_uuid": "d7cf3c20-6f25-4c7a-91b8-21746bb3ba71",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "青年校友 (28-35岁)",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157065Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "540822b8-9a0a-40b9-976b-2befecd508b1",
        "name": "IS_CONTRASTED_WITH",
        "fact": "The public might tolerate clumsy public relations from an ordinary university, but not from a top-tier university.",
        "fact_type": "IS_CONTRASTED_WITH",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "学校",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039556Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "52e37651-781b-45e7-9e95-daf0fd306bef",
        "name": "FEATURED_CONTENT",
        "fact": "甲醛宿舍's leaking video was rapidly spread to the public via short video platforms due to their immediacy and impact.",
        "fact_type": "FEATURED_CONTENT",
        "source_node_uuid": "598826ba-1dea-450b-89de-cf1a69988e65",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "短视频平台",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789199Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "524e845a-a6e1-4a54-9e34-b722160affbf",
        "name": "COMMENTS_ON",
        "fact": "留学生 commented that educational institutions must increase transparency, especially regarding student rights issues, and allow students to voice their opinions in a timely manner.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "645f4d75-65bf-4d74-bb15-ce2ecebab4ba",
        "target_node_uuid": "e978c1f6-8d3c-4914-8c70-b254fc1e1bf1",
        "source_node_name": "留学生",
        "target_node_name": "教育机构",
        "attributes": {},
        "created_at": "2026-02-09T08:31:34.088Z",
        "valid_at": "2026-02-09T08:31:01.901Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "62884b80-3d8c-4c38-b6be-ea1c88f38e14",
          "3209b556-e5a9-4713-a1a7-cfa77886cdb8"
        ]
      },
      {
        "uuid": "51a25b55-1d10-4dca-bc63-0f4b2c62b410",
        "name": "CALLS_FOR_ACTION_RELATED_TO",
        "fact": "The netizen calls for active participation to promote education reform, specifically mentioning Wuhan University's handling of transparency and fairness issues.",
        "fact_type": "CALLS_FOR_ACTION_RELATED_TO",
        "source_node_uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "网民",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992Z",
        "valid_at": "2026-02-09T08:34:24.277Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09",
          "e71fa05a-acb8-4c86-a490-35d518c48cab"
        ]
      },
      {
        "uuid": "513397af-acef-4faa-a171-c64f76c64a4a",
        "name": "AFFILIATED_WITH",
        "fact": "武大副校长 is affiliated with Wuhan University.",
        "fact_type": "AFFILIATED_WITH",
        "source_node_uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "武大副校长",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:24:02.735228Z",
        "valid_at": "2026-02-09T08:23:38.125256Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "003ece39-cfd7-4c55-a920-25c03dc33d35"
        ]
      },
      {
        "uuid": "51315c1d-b1aa-44d5-8b36-3abf68cdbac9",
        "name": "SHARES",
        "fact": "ChatGPT forwarded the post from 内地高校, which was about Wuhan University revoking the punishment against Xiao Moumou.",
        "fact_type": "SHARES",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "3cfa4133-9ce3-44ec-a435-2d8231a8c763",
        "source_node_name": "ChatGPT",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.897Z",
        "valid_at": "2026-02-09T08:19:11.51Z",
        "invalid_at": "2026-02-09T08:23:46.884192Z",
        "expired_at": "2026-02-09T08:24:22.914032Z",
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "51283eb5-ae27-4bce-b2de-c5f586acfd80",
        "name": "RELATES_TO",
        "fact": "香港浸会大学 commented on the importance of academic transparency and educational fairness, expressing hope for further discussion on the topic related to the ongoing situation involving Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "香港浸会大学",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:40.885046Z",
        "valid_at": "2026-02-09T08:16:55.367688Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "457545cb-dab1-4fb4-8782-089b3734efd9"
        ]
      },
      {
        "uuid": "50c606c6-f927-45cb-994d-68cd420d9774",
        "name": "PROVIDED_PROFESSIONAL_ARGUMENTATION_FOR",
        "fact": "华中科技大学同济医学院附属协和医院 is listed as a medical institution providing professional argumentation.",
        "fact_type": "PROVIDED_PROFESSIONAL_ARGUMENTATION_FOR",
        "source_node_uuid": "64a8ffae-92fb-4196-9ef3-34a45e8e88f0",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "华中科技大学同济医学院附属协和医院",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453515Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "4f6d4626-ed6e-4d36-9103-da3d6c316d79",
        "name": "RELATES_TO",
        "fact": "高校 liked a post on Reddit seeking discussion on challenges in higher education, specifically regarding dormitory conditions and school administration.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "fda8abe5-14ca-42c2-a36c-3496537200a9",
        "target_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "source_node_name": "高校",
        "target_node_name": "Reddit",
        "attributes": {},
        "created_at": "2026-02-09T08:36:34.080503Z",
        "valid_at": "2026-02-09T08:34:13.249638Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d50d7549-1780-4da3-946c-5184a6b5c3bf"
        ]
      },
      {
        "uuid": "4f3bbfdb-4a5d-47aa-9032-bf7ba5446f62",
        "name": "FEELS_PROTECTIVE_OF",
        "fact": "28-35 year old alumni have deep emotional connection to their alma mater and do not wish to see its reputation damaged.",
        "fact_type": "FEELS_PROTECTIVE_OF",
        "source_node_uuid": "d7cf3c20-6f25-4c7a-91b8-21746bb3ba71",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "青年校友 (28-35岁)",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157016Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "4f073b0f-b305-4193-8db7-59a4da65de5d",
        "name": "COMMENTS_ON",
        "fact": "Alumni have complex feelings regarding Wuhan University's decision to revoke Xiao Moumou's disciplinary action, expressing hope for fairness but also concern for the university's reputation.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:04:30.094Z",
        "valid_at": "2026-02-09T08:02:12.906Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "09610c46-f907-4349-98f8-d9ac7360b9ab",
          "888cbd18-65e9-4618-98f1-27bce9b56938"
        ]
      },
      {
        "uuid": "4eaf419b-f901-4743-a71a-4c47b2e4a7fa",
        "name": "INITIATES_ACTION",
        "fact": "Overseas alumni and students initiate actions such as global petitions and open letters directed at the school administration.",
        "fact_type": "INITIATES_ACTION",
        "source_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "985高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927186Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "4e545b9d-f578-404d-97c4-884272d19ed5",
        "name": "POSTS_ABOUT",
        "fact": "Reddit posted encouraging sharing experiences related to the learning environment.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "c44dcc21-3d19-46a1-8ce5-a73859b408f1",
        "source_node_name": "Reddit",
        "target_node_name": "学习环境",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084838Z",
        "valid_at": "2026-02-09T08:05:22.060789Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea"
        ]
      },
      {
        "uuid": "4dea979f-3a9a-485e-a609-b74c644fdd88",
        "name": "AFFECTS",
        "fact": "舆情事件演变为对学术诚信的系统性质疑",
        "fact_type": "AFFECTS",
        "source_node_uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "target_node_uuid": "8c334881-922b-45c0-a7b6-23fbd294f713",
        "source_node_name": "舆情事件",
        "target_node_name": "学术诚信",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691Z",
        "valid_at": "2026-02-09T07:44:03.55Z",
        "invalid_at": "2026-02-09T07:44:04.856845Z",
        "expired_at": "2026-02-09T07:45:29.317996Z",
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "4dd87f52-c1a7-4cc1-9578-445231e7a61d",
        "name": "RELATES_TO",
        "fact": "ChatGPT comments on the importance of following academic norms.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "5a2256c2-40ca-4fe4-9fea-08a1ddd87913",
        "source_node_name": "ChatGPT",
        "target_node_name": "学术规范",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198854Z",
        "valid_at": "2026-02-09T08:02:12.130426Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076"
        ]
      },
      {
        "uuid": "4dd5e048-460c-4d63-886c-f8dc93747618",
        "name": "RELATES_TO",
        "fact": "内地高校 expressed firm support for Wuhan University's handling of the matter regarding academic integrity and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3cfa4133-9ce3-44ec-a435-2d8231a8c763",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "内地高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.89748Z",
        "valid_at": "2026-02-09T08:19:11.510073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "4c9a4872-dbd5-4606-9792-b18e1a757795",
        "name": "EXPRESSES_AGREEMENT_ON_ISSUES_RELATED_TO",
        "fact": "公众 agreed with points raised about transparency and fairness in relation to an event involving the education system, likely concerning Wuhan University.",
        "fact_type": "EXPRESSES_AGREEMENT_ON_ISSUES_RELATED_TO",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "公众",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:27.15Z",
        "valid_at": "2026-02-09T08:34:01.312Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:55.974043Z",
        "episodes": [
          "3767cf8b-7ddb-4a65-bf4c-caf80a602b9d"
        ]
      },
      {
        "uuid": "4c98d8e0-f335-4491-a75c-7adbb29f1bd4",
        "name": "DISSEMINATED",
        "fact": "An anonymous message from the 'Formaldehyde Mutual Aid Document' saying 'Studying with life, the school says we are being dramatic' was made into an emoji and spread online.",
        "fact_type": "DISSEMINATED",
        "source_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "学校",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592787Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "4bbbf2b0-9c11-4d59-96a7-d058936f6388",
        "name": "RELATES_TO",
        "fact": "平台 commented that the public discussion regarding Wuhan University's handling measures is very important and called for more insightful views.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0d59789e-956d-4c8d-8cf6-280ff55ac060",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "平台",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:40.885Z",
        "valid_at": "2026-02-09T08:16:55.367Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "457545cb-dab1-4fb4-8782-089b3734efd9",
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07"
        ]
      },
      {
        "uuid": "4b5159a4-acf1-41bb-bc4b-8561453c56ce",
        "name": "IS_RESPONSIBLE_FOR_OR_INVOLVED_IN",
        "fact": "The Wuhan University Official Website and Weibo are listed as official sources for Wuhan University.",
        "fact_type": "IS_RESPONSIBLE_FOR_OR_INVOLVED_IN",
        "source_node_uuid": "93f8144f-c5df-4499-80c9-8e2754e848b4",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "武汉大学官方网站及微博",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453558Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "4a8caa07-222b-4c7e-b687-eb594899e83c",
        "name": "RELATES_TO",
        "fact": "平台 expressed valuing the open discussion regarding Wuhan University's handling measures, stressing that transparency is vital for building social trust and hoping for the proposal of more effective measures.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0d59789e-956d-4c8d-8cf6-280ff55ac060",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "平台",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:11:48.874Z",
        "valid_at": "2026-02-09T08:10:41.889Z",
        "invalid_at": "2026-02-09T08:16:55.367Z",
        "expired_at": "2026-02-09T08:26:16.487959Z",
        "episodes": [
          "76be12ce-2e4e-42fa-b95e-8ac199e4e22f"
        ]
      },
      {
        "uuid": "4a4dc219-c8ed-4def-8f1a-39b3029a4a64",
        "name": "SHARES",
        "fact": "网易号“笔杆论道” shared a post from an out-of-province netizen concerning the importance of educational fairness and procedural justice.",
        "fact_type": "SHARES",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:31:55.376095Z",
        "valid_at": "2026-02-09T08:31:18.65285Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "19c6853d-6159-4090-82fb-643fabb651a4"
        ]
      },
      {
        "uuid": "4a467760-c295-4bb7-b115-680aa3affa8f",
        "name": "TEMPLATE_CREATION_CONTEXT",
        "fact": "Notes like “高考志愿避坑指南” (College entrance exam pitfall avoidance guide) were widely copied and re-created on 小红书.",
        "fact_type": "TEMPLATE_CREATION_CONTEXT",
        "source_node_uuid": "a999af0c-9342-47f9-bfad-11f90bc7d55f",
        "target_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "source_node_name": "高考志愿",
        "target_node_name": "小红书",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789285Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "49cf5364-4cb1-46c1-9ace-535801183033",
        "name": "POSSIBLE_CONNECTION_TO",
        "fact": "Wuhan University risks falling into the 'Tacitus Trap' where any small issue is amplified.",
        "fact_type": "POSSIBLE_CONNECTION_TO",
        "source_node_uuid": "13923bfc-beab-4e32-a6de-8f622ceb9906",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "塔西佗陷阱",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:00:12.413053Z",
        "valid_at": "2026-02-09T07:44:22.891259Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d56b31dd-a6c1-45a2-baeb-2fdb63cba8e4"
        ]
      },
      {
        "uuid": "492e9430-c21b-44d4-80d0-5d5bb8a9f827",
        "name": "EXHIBITS_POSITION",
        "fact": "教育从业者 exhibits a 'defend rights' position regarding Wuhan University.",
        "fact_type": "EXHIBITS_POSITION",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "教育从业者",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717122Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86"
        ]
      },
      {
        "uuid": "48c98dde-4fdb-4faa-89c1-753db42fc2b3",
        "name": "EXPRESSES_CONCERN_FOR",
        "fact": "Z世代 expresses dissatisfaction and reflection regarding education reform.",
        "fact_type": "EXPRESSES_CONCERN_FOR",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "Z世代",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:38:42.957058Z",
        "valid_at": "2026-02-09T08:34:25.812486Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d0aff278-55dc-4a8f-80c6-d747f8abd4d0"
        ]
      },
      {
        "uuid": "481ff68e-8d29-40a1-a02f-c8b048e71692",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” comments on the incident handled by 武汉大学, suggesting a need for discussion on educational transparency and administrative justice.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003509Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "47bbd821-f724-4b55-8d0f-95c9883c8138",
        "name": "ORGANIZES_ACTIVITIES_FOR",
        "fact": "28-35 year old alumni organize petitions and provide legal aid in LinkedIn and WeChat groups to push for change in a more 'decent' and 'establishment' manner concerning the alma mater.",
        "fact_type": "ORGANIZES_ACTIVITIES_FOR",
        "source_node_uuid": "d7cf3c20-6f25-4c7a-91b8-21746bb3ba71",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "青年校友 (28-35岁)",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157079Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "47af550e-ecbb-4848-8219-7b1e832deba9",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” believes the disciplinary action taken by Wuhan University is very important and requires deeper discussion and analysis from the perspective of administrative transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:17:01.503Z",
        "valid_at": "2026-02-09T08:16:53.814Z",
        "invalid_at": "2026-02-09T08:26:18.049238Z",
        "expired_at": "2026-02-09T08:26:58.232144Z",
        "episodes": [
          "45d288e7-27a6-40ee-9442-3cbfa79c0d52"
        ]
      },
      {
        "uuid": "47a73b53-7da3-4235-a04e-2599ce68c9f3",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” comments that the attitude towards the disciplinary action reflects transparency issues within the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "7d0a0cde-6507-447e-a8b5-c425809b5b87",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "教育体系",
        "attributes": {},
        "created_at": "2026-02-09T08:04:07.198Z",
        "valid_at": "2026-02-09T08:02:12.13Z",
        "invalid_at": "2026-02-09T08:05:10.526588Z",
        "expired_at": "2026-02-09T08:05:37.562089Z",
        "episodes": [
          "6f1e7ef4-cb7a-4fab-af22-633e2f671076"
        ]
      },
      {
        "uuid": "479a58dd-2ba8-4027-a5ad-a38ec889dd83",
        "name": "CAUSES_SHORTCOMING_IN",
        "fact": "Wuhan University's governance issues point to serious shortcomings in public relations management.",
        "fact_type": "CAUSES_SHORTCOMING_IN",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "572991df-b4e8-493a-a199-cacb29b100c0",
        "source_node_name": "武汉大学",
        "target_node_name": "公共关系管理",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.196Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:12.615466Z",
        "expired_at": "2026-02-09T07:51:10.445062Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "4798a02a-2227-4333-990c-87a586582fe7",
        "name": "RELATES_TO",
        "fact": "导师 commented on the post from 普通高校 about Wuhan University revoking Xiao Moumou's punishment, supporting Wuhan University's efforts in academic integrity and advocating for wider implementation of stricter supervision and punishment for academic misconduct.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "导师",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.897443Z",
        "valid_at": "2026-02-09T08:19:11.510073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "46b0d472-6580-4a3a-8a51-e3071d7794fc",
        "name": "PRIMARY_CHANNEL_FOR",
        "fact": "小红书 (Xiaohongshu) became the main venue for 女性用户 (female users), especially, seeking rights defense and tips to avoid pitfalls.",
        "fact_type": "PRIMARY_CHANNEL_FOR",
        "source_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "target_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "source_node_name": "小红书",
        "target_node_name": "女性用户",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.78924Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "46997e8c-2b2d-4008-827c-d6e4c655f08a",
        "name": "POSTED_CONTENT",
        "fact": "ChatGPT published a post praising Wuhan University's response to the matter as a good model for the academic community concerning academic integrity and transparency.",
        "fact_type": "POSTED_CONTENT",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "ChatGPT",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:18:01.431816Z",
        "valid_at": "2026-02-09T08:17:04.907793Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "665a9020-8ae7-4b09-a2f5-5871066a6259"
        ]
      },
      {
        "uuid": "461af31b-80cb-4f14-86de-9598db3725fe",
        "name": "EXPRESSES_AGREEMENT_ON",
        "fact": "The public agrees that transparency and fairness are vital in the education system.",
        "fact_type": "EXPRESSES_AGREEMENT_ON",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "公众",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992768Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "45d97e27-0986-4f32-a86a-21f7fa349bbc",
        "name": "FORMED_ALLIANCE",
        "fact": "The alumni lawyer group formed an alliance for rights protection, involving students.",
        "fact_type": "FORMED_ALLIANCE",
        "source_node_uuid": "c6f93421-1f3a-4c23-9cb7-89d2ca7d420c",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "校友律师团",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:50:32.592729Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "295dcda4-90a1-4505-8bb7-ca1d4855d7fc"
        ]
      },
      {
        "uuid": "45d93be3-3447-4387-9381-dfe26c73582c",
        "name": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "fact": "Fiscal structural imbalance is identified as a core root cause contributing to Wuhan University's brand reputation risk.",
        "fact_type": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "source_node_uuid": "3c1f3014-3bbb-4ef5-bde5-b0d139878799",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "财政结构性失衡",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:15.203853Z",
        "expired_at": "2026-02-09T07:55:59.881754Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "45acb75f-e96a-4097-96be-4b54614cd0b6",
        "name": "RELATES_TO",
        "fact": "家长 (36-45岁) expresses concern about school management in order to improve the educational system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003616Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "44fc539d-01bd-4d69-bd07-0103e047cbfa",
        "name": "REQUIRES_REPAIR_TIME",
        "fact": "Repairing the damaged public trust of Wuhan University is expected to take 1-2 years.",
        "fact_type": "REQUIRES_REPAIR_TIME",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "武汉大学",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402398Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "448c4f6f-d5de-4919-8277-332bbb3b1052",
        "name": "RELATES_TO",
        "fact": "肖某某 expresses support for efforts to improve clarity and fairness to protect student rights and safety.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "肖某某",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993188Z",
        "valid_at": "2026-02-09T08:34:02.071613Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67"
        ]
      },
      {
        "uuid": "447274fc-6cbc-4f56-87a5-9b75c1486b37",
        "name": "PROVIDED_EVIDENCE",
        "fact": "Experts from Xiehe Hospital provided professional argumentation regarding the case of Xiao Moumou, which played a key role in the trial.",
        "fact_type": "PROVIDED_EVIDENCE",
        "source_node_uuid": "065cf908-b4e3-4f97-af57-93901baecad8",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "协和医院",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:48:01.098346Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f484a95e-3ce9-4e96-aad7-e55b0b2b73c7"
        ]
      },
      {
        "uuid": "43e332fd-fb6c-472e-805f-6fae38e55151",
        "name": "SHARES_CONTENT_FROM",
        "fact": "高校转发了普通高校的帖子，内容关于武汉大学撤销对肖某某的处分。",
        "fact_type": "SHARES_CONTENT_FROM",
        "source_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "高校",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:36:09.084125Z",
        "valid_at": "2026-02-09T08:34:12.476952Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a102fa0a-1e4a-439f-ac62-f91fd09bde6d"
        ]
      },
      {
        "uuid": "43ca9e10-f185-4528-a837-f49485ff3b2c",
        "name": "ISSUED_PUNISHMENT_TO",
        "fact": "Wuhan University swiftly imposed a demerit punishment on Xiao Moumou two days after the accusation (July 13, 2023) due to public pressure.",
        "fact_type": "ISSUED_PUNISHMENT_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:47:11.683Z",
        "valid_at": "2023-07-13T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "47fb66fa-3cf2-4dff-b56f-18b61d49ead3",
          "a373eb3b-337e-4cf4-ade7-8db775ad6c87"
        ]
      },
      {
        "uuid": "43939ea1-e10a-41f4-8507-4a1503625c5f",
        "name": "DEMONSTRATES_DEFICIENCY_IN",
        "fact": "The Principal's 'well-intentioned warning' to netizens late at night shows a serious lack of a dialogue mechanism in the school.",
        "fact_type": "DEMONSTRATES_DEFICIENCY_IN",
        "source_node_uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "武大副校长",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039626Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "435600ba-678d-4b00-ad7f-e5008dfc6f52",
        "name": "RELATES_TO",
        "fact": "ChatGPT liked a post from \"普通高校\" concerning Wuhan University's decision to revoke the punishment of Xiao Moumou.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:12:06.678Z",
        "valid_at": "2026-02-09T08:10:59.167Z",
        "invalid_at": "2026-02-09T08:17:04.907793Z",
        "expired_at": "2026-02-09T08:18:04.447835Z",
        "episodes": [
          "9e9bc9d6-85f4-4af9-b564-11ac5a6cc3cf"
        ]
      },
      {
        "uuid": "4355956b-59c0-4007-9aac-e1796869fee3",
        "name": "HOLDS_POSITION_REGARDING",
        "fact": "The 80s alumni group, which overlaps with parents, is the most protective ('护校派') regarding students' rights advocacy, viewing it as 'ignorant' and 'used by foreign forces'.",
        "fact_type": "HOLDS_POSITION_REGARDING",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "校友",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157091Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "42e2f71c-d26c-452c-b17c-524856b73568",
        "name": "POST_MARKET_ROLE",
        "fact": "知乎 (Zhihu) plays a post-market role in 'deconstructing' public opinion events like the 图书馆事件 (library incident) through discourse.",
        "fact_type": "POST_MARKET_ROLE",
        "source_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "target_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "source_node_name": "知乎",
        "target_node_name": "图书馆事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789304Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "42d01978-1650-4957-8ad3-29c70d644d3d",
        "name": "RELATES_TO",
        "fact": "A local resident posted about Wuhan University revoking the disciplinary action against 肖某某 based on a court judgment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "d38cdaab-b768-4701-8ce8-dc8d6edb9fa6",
        "source_node_name": "本地居民",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.15976Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "4257bf96-aea7-4982-8f4c-2fb11bd0febb",
        "name": "PRIMARY_PLATFORM_FOR",
        "fact": "Overseas alumni and students utilize Twitter as a platform for discussion and criticism.",
        "fact_type": "PRIMARY_PLATFORM_FOR",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "Twitter",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927201Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "41a81874-906e-40da-8030-c6979789a03f",
        "name": "RELATES_TO",
        "fact": "Wuhan University acknowledged and thanked entities like 自媒体 for their in-depth discussion on academic integrity and transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "source_node_name": "武汉大学",
        "target_node_name": "自媒体",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.78843Z",
        "valid_at": "2026-02-09T08:23:37.368872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "41423f03-55c7-4a12-9ed6-219d1710b73b",
        "name": "NEGATIVE_WORD_OF_MOUTH_EFFECT",
        "fact": "Parent groups are generating a strong negative word-of-mouth effect regarding Wuhan University in college consultation groups and social media.",
        "fact_type": "NEGATIVE_WORD_OF_MOUTH_EFFECT",
        "source_node_uuid": "7b92ae61-bf25-4e7c-93a8-8b536ef2a9c8",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "家长群体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:49.960888Z",
        "valid_at": "2026-02-09T07:44:20.342073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a1727d3e-d929-4eda-b0dc-e6669cb71a9a"
        ]
      },
      {
        "uuid": "4104885e-05b1-4b65-9813-6d8a21f8bb90",
        "name": "PERFORMED_BY",
        "fact": "The master's thesis titled 'Economic Analysis of the Impact of Sino-Indian Fertility Behavior on Domestic Violence' contains numerous shocking low-level errors and serious academic irregularities.",
        "fact_type": "PERFORMED_BY",
        "source_node_uuid": "56007cf1-581c-4358-8bf1-88acd67e31ed",
        "target_node_uuid": "86d54a66-90de-4331-81fe-a1ede5e3771b",
        "source_node_name": "中印生育行为影响家庭暴力的经济学分析",
        "target_node_name": "硕士学位论文",
        "attributes": {},
        "created_at": "2026-02-09T07:48:40.813772Z",
        "valid_at": "2026-02-09T07:44:10.037096Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d28b8c80-ceb5-4dc3-b3b6-a8f38f9251ad"
        ]
      },
      {
        "uuid": "40e00d15-a3f5-4056-accb-2dc6edadc9f0",
        "name": "POSTS_ABOUT",
        "fact": "Reddit posted encouraging sharing experiences related to dormitory conditions.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "c50d22bc-12f6-4772-90b0-78557783f98d",
        "source_node_name": "Reddit",
        "target_node_name": "宿舍条件",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084829Z",
        "valid_at": "2026-02-09T08:05:22.060789Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea"
        ]
      },
      {
        "uuid": "40b7ceb9-70eb-4c16-b426-fd654e09b529",
        "name": "IS_WORSE_THAN",
        "fact": "Wuhan University's per-student dormitory maintenance funding was ranked last among 985 Universities in the 2024 budget.",
        "fact_type": "IS_WORSE_THAN",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "武汉大学",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:58:11.092977Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2aea39f7-ec6b-4151-9577-55237fd2d26e"
        ]
      },
      {
        "uuid": "3fbd0f49-f282-46b3-8336-e2e7a63d8a31",
        "name": "SHOULD_ENGAGE_IN_DIALOGUE",
        "fact": "The Principal should participate in live broadcasts for visual and personified communication.",
        "fact_type": "SHOULD_ENGAGE_IN_DIALOGUE",
        "source_node_uuid": "53526dc3-3b74-4e45-b936-c8890d30e263",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "校长",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478124Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "3fbc22eb-20cf-4cf9-9991-438235397b84",
        "name": "PUBLISHED_IN",
        "fact": "Professor Yan Huan's team published results in Nature related to virology.",
        "fact_type": "PUBLISHED_IN",
        "source_node_uuid": "c4ba9f7f-daf0-4301-a2ec-1be38527f436",
        "target_node_uuid": "3a645d98-6c65-4404-bf3b-b6525a5ffc82",
        "source_node_name": "严欢教授",
        "target_node_name": "Nature",
        "attributes": {},
        "created_at": "2026-02-09T07:59:36.232843Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ffa22669-099f-4a8e-8fa6-3b02638845f9"
        ]
      },
      {
        "uuid": "3f5e7214-052d-42bb-8153-5ba08f822c93",
        "name": "RELATES_TO",
        "fact": "Facebook commented that handling critical matters concerning Wuhan University requires greater transparency and interactive communication.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "fa49bb79-e523-48b0-95bb-310149f61d4a",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "Facebook",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:15:10.022672Z",
        "valid_at": "2026-02-09T08:14:48.623496Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "66128466-4478-4fc4-a827-95fd2510cbad"
        ]
      },
      {
        "uuid": "3f090990-c7ce-47ef-82ba-95c38c7e21eb",
        "name": "CONTRIBUTES_TO_SPREAD",
        "fact": "Bilibili (B站) was used to deconstruct public opinion related to Wuhan University.",
        "fact_type": "CONTRIBUTES_TO_SPREAD",
        "source_node_uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "B站",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:44.265499Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "623bab80-362a-4df0-ac35-6259a45d5c90"
        ]
      },
      {
        "uuid": "3e7229ef-94d2-4080-bc54-42ca1fe67f66",
        "name": "COMMENTS_ON",
        "fact": "Alumni have mixed feelings regarding Wuhan University's decision to revoke the disciplinary action against Xiao XX, concerning fairness and potential impact on the university's reputation.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:27.309Z",
        "valid_at": "2026-02-09T08:02:10.583Z",
        "invalid_at": "2026-02-09T08:02:12.906461Z",
        "expired_at": "2026-02-09T08:04:32.349244Z",
        "episodes": [
          "d41c7daa-99ec-4354-ba43-fdca29f92d83",
          "f13a3ca9-719d-42c7-87c7-ff35cc712132"
        ]
      },
      {
        "uuid": "3e07b1ea-42d2-4c07-8cbb-5a797188bc3d",
        "name": "EVOLVED_FROM",
        "fact": "舆情危机事件从单一的后勤服务事件演变而来",
        "fact_type": "EVOLVED_FROM",
        "source_node_uuid": "0ccf397e-ce15-4240-a4b7-f289ae9e67fd",
        "target_node_uuid": "5f0069ee-ed3f-4997-b377-38f1c8cc43b2",
        "source_node_name": "后勤服务",
        "target_node_name": "舆情事件",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691517Z",
        "valid_at": "2026-02-09T07:44:03.550568Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "3d7a1f6d-228a-40ec-a444-6824be3e311c",
        "name": "SHARED_CONTENT",
        "fact": "导师转发了普通高校关于武汉大学撤销对肖某某处分的帖子。",
        "fact_type": "SHARED_CONTENT",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "导师",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:08:05.306Z",
        "valid_at": "2026-02-09T08:07:00.659Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:11.669632Z",
        "episodes": [
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "3ce2e221-f978-4b92-a0f8-e6a840831cfe",
        "name": "HAS_MEDIA_PARTICIPATION",
        "fact": "The participation rate of central Weibo media in the 图書館事件 was 58.6%. (Assuming 新华网 represents central media or is related to the participation statistic)",
        "fact_type": "HAS_MEDIA_PARTICIPATION",
        "source_node_uuid": "d9f20b6d-b34d-473a-aeb2-84288a72e17c",
        "target_node_uuid": "7f567e0f-4aed-445d-84c9-1d42d0c7ae80",
        "source_node_name": "图书馆性骚扰诬告案",
        "target_node_name": "新华网",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453636Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "3c41d26a-08bc-4f7d-a9c4-0966d71046c6",
        "name": "RELATES_TO",
        "fact": "湖北IP用户 believes that the reputation and educational quality of Wuhan University need to be defended together and encourages unity among parents to promote transparency and fairness at the university.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "f82a672f-5966-427e-8b37-e05b87505fbb",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "湖北IP用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:34.088523Z",
        "valid_at": "2026-02-09T08:31:01.90193Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "62884b80-3d8c-4c38-b6be-ea1c88f38e14"
        ]
      },
      {
        "uuid": "3c19cd36-b239-4956-980e-9bc6b9d2a632",
        "name": "COMMENTED_ON_POST_FROM",
        "fact": "Twitter commented on a post from a mainland university regarding Wuhan University's decision to lift the disciplinary action against Xiao Moumou.",
        "fact_type": "COMMENTED_ON_POST_FROM",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "3cfa4133-9ce3-44ec-a435-2d8231a8c763",
        "source_node_name": "Twitter",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:29:20.219186Z",
        "valid_at": "2026-02-09T08:28:41.741372Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c361fced-0d49-4480-b8a6-f9e5ea236090"
        ]
      },
      {
        "uuid": "3bf4530b-03ce-4259-bd85-349aa1c9df28",
        "name": "EXPRESSES_AGREEMENT_ON",
        "fact": "The female user strongly agrees with the concept of education reform.",
        "fact_type": "EXPRESSES_AGREEMENT_ON",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "女性用户",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:37:37.992675Z",
        "valid_at": "2026-02-09T08:34:24.277772Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "3bda36a7-9770-4cd4-a36d-c9aac63d61e7",
        "name": "CONTRIBUTES_TO_SPREAD",
        "fact": "Douyin played a role in amplifying public opinion related to Wuhan University.",
        "fact_type": "CONTRIBUTES_TO_SPREAD",
        "source_node_uuid": "59fda800-3476-4510-9ff6-4f2f2434d873",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "抖音",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:44.265474Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "623bab80-362a-4df0-ac35-6259a45d5c90"
        ]
      },
      {
        "uuid": "3b92bc7c-ba1a-43ee-a367-7f94834b2cf5",
        "name": "ENTITY_INVOLVED_IN_DISPUTE_WITH",
        "fact": "The controversy escalated from an internal dispute at a mainland university (Wuhan University) to an issue testing the reputation management and admission ethics of cross-border educational institutions (like HKBU).",
        "fact_type": "ENTITY_INVOLVED_IN_DISPUTE_WITH",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "source_node_name": "武汉大学",
        "target_node_name": "香港浸会大学",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.58241Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "3b5597cb-2843-4c19-a0b4-738db2a03474",
        "name": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "fact": "Lack of information transparency is identified as a core root cause contributing to Wuhan University's brand reputation risk.",
        "fact_type": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "source_node_uuid": "a7cf08e6-d310-4b2e-b64f-2d0e0ec54648",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "信息透明度",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2025-11-28T18:16:00Z",
        "expired_at": "2026-02-09T08:00:01.260503Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "3b50dcd8-a2fe-4683-9424-68c769f85292",
        "name": "RELATES_TO",
        "fact": "A user commented on the alumni group's post, stating complete support for the call regarding educational fairness.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "5f630b32-52a2-4113-9577-e3ee431e9f3c",
        "source_node_name": "校友群体",
        "target_node_name": "教育公平",
        "attributes": {},
        "created_at": "2026-02-09T08:40:38.573354Z",
        "valid_at": "2026-02-09T08:34:57.870888Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "174e5139-00f4-4770-82b2-4940ca3a7de2"
        ]
      },
      {
        "uuid": "3af9250f-291b-424c-98c1-d04dd576a408",
        "name": "HAS_INDEX_SCORE",
        "fact": "The core event impact index for 图書館性骚扰诬告案, according to 知微数据, was 65.4.",
        "fact_type": "HAS_INDEX_SCORE",
        "source_node_uuid": "d9f20b6d-b34d-473a-aeb2-84288a72e17c",
        "target_node_uuid": "f6a7d749-7050-4248-9431-6e5228c60644",
        "source_node_name": "图书馆性骚扰诬告案",
        "target_node_name": "知微事见数据平台",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453627Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "3a978b62-94cc-48db-9ae0-c229dd1bcb2b",
        "name": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "fact": "Lack of dialogue mechanism is identified as a core root cause contributing to Wuhan University's brand reputation risk.",
        "fact_type": "IS_ROOT_CAUSE_OF_BRAND_RISK",
        "source_node_uuid": "5ea6ca4f-514b-49d6-ba88-2e7acedf63aa",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "对话机制",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2025-11-28T18:16:00Z",
        "expired_at": "2026-02-09T07:56:07.595Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "3a6dd3d2-efa3-4858-bdfe-d998d4512cb0",
        "name": "IS_PART_OF",
        "fact": "The 'Luojia Mountain rat infestation' is part of a logistics management crisis at Wuhan University.",
        "fact_type": "IS_PART_OF",
        "source_node_uuid": "d095c9c1-8614-4667-8936-8f90288da8e3",
        "target_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "source_node_name": "鼠患",
        "target_node_name": "顶尖学府",
        "attributes": {},
        "created_at": "2026-02-09T07:50:29.438986Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8ca9cdc7-414f-470a-b74c-c88728b7acea"
        ]
      },
      {
        "uuid": "39517adc-54c2-4b60-91d0-19316b025d1c",
        "name": "HAS_CORE_CONCERN",
        "fact": "湖北家长/本地居民's core concern includes potential drop in local housing premium and damage to local reputation of Wuhan University.",
        "fact_type": "HAS_CORE_CONCERN",
        "source_node_uuid": "0f6cca9a-da06-4ca8-a0de-9fc0a64973d3",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "本地居民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:56:59.717Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:16.479Z",
        "expired_at": "2026-02-09T07:57:58.919Z",
        "episodes": [
          "3eab3065-2532-4fc6-b5ed-33697e954d86",
          "3767cf8b-7ddb-4a65-bf4c-caf80a602b9d"
        ]
      },
      {
        "uuid": "3946b1a2-17e4-49df-a08c-6536ac7e3a3e",
        "name": "EXPRESSED_OPINION_ON_SYSTEM_FAILURE",
        "fact": "An academic integrity expert stated that the issue with the thesis passing review at Wuhan University is not an individual student or supervisor problem, but a collective failure of the entire academic quality assurance system.",
        "fact_type": "EXPRESSED_OPINION_ON_SYSTEM_FAILURE",
        "source_node_uuid": "94ab6b61-9292-455d-89fb-b7ceb59bf247",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "学术诚信专家",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395786Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f",
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "39161b96-eafb-4b61-a236-e303f229b58e",
        "name": "EXPOSES_ISSUES_FOR",
        "fact": "Wuhan University's issues exposed during the recent public opinion cycle are relevant to the platform Douyin, suggesting reputation management must be multi-platform.",
        "fact_type": "EXPOSES_ISSUES_FOR",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "59fda800-3476-4510-9ff6-4f2f2434d873",
        "source_node_name": "武汉大学",
        "target_node_name": "抖音",
        "attributes": {},
        "created_at": "2026-02-09T07:58:09.125262Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2502fafa-0247-4728-9141-d575bac0f39b"
        ]
      },
      {
        "uuid": "38cfe7e5-0f46-4c8a-9eb4-68a1b0bfc99f",
        "name": "RELATES_TO",
        "fact": "公众 supports the promotion of educational system reform.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "08813029-1074-4edb-94dc-98b91e3ce88b",
        "source_node_name": "公众",
        "target_node_name": "教育改革",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790567Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "389bd4c2-8101-427e-9552-f827e4db2010",
        "name": "RELATES_TO",
        "fact": "Twitter quoted a post from a mainland university and commented in support of the user's view on educational transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "3cfa4133-9ce3-44ec-a435-2d8231a8c763",
        "source_node_name": "Twitter",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:29:20.219161Z",
        "valid_at": "2026-02-09T08:28:41.741372Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c361fced-0d49-4480-b8a6-f9e5ea236090"
        ]
      },
      {
        "uuid": "38525046-c1e2-4dbd-b393-051b5255dd23",
        "name": "IS_TARGET_OF",
        "fact": "Netizens were subject to a 'well-intentioned warning' from the Principal late at night, indicating a lack of dialogue mechanism from the school.",
        "fact_type": "IS_TARGET_OF",
        "source_node_uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "网民",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039634Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "37fd512c-4b83-4690-8dae-6d85c8ac6657",
        "name": "CLASSIFIED_AS",
        "fact": "上海交通大学行业研究院 is listed as a professional analysis and research institution in the Wuhan University brand reputation analysis report.",
        "fact_type": "CLASSIFIED_AS",
        "source_node_uuid": "553aa62f-c711-44f1-ac53-68b0de255093",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "上海交通大学行业研究院",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:24.406482Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a362d5c7-a4c4-414e-8877-93f5f4246699"
        ]
      },
      {
        "uuid": "365d8e2e-9db6-40d0-a43f-e21a2042108b",
        "name": "RELATES_TO",
        "fact": "ChatGPT comments that it strongly agrees with the student's view on education transparency and credibility.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "source_node_name": "ChatGPT",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:35:26.62406Z",
        "valid_at": "2026-02-09T08:34:03.622985Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "41b21c3e-a7a6-4303-a618-3b77a031e723"
        ]
      },
      {
        "uuid": "3422f888-ab68-4fdc-b940-86c2335dd7f3",
        "name": "MENTIONED_ON",
        "fact": "The meme \"985 filter shattered\" gained 320 million views on Weibo.",
        "fact_type": "MENTIONED_ON",
        "source_node_uuid": "1ff9ef20-10c4-45cb-9f84-b822cfbbfabd",
        "target_node_uuid": "957715e3-47ee-44f2-b001-c58ed67ac775",
        "source_node_name": "985滤镜",
        "target_node_name": "微博",
        "attributes": {},
        "created_at": "2026-02-09T07:55:00.468896Z",
        "valid_at": "2026-02-09T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "666fb4ef-f3c2-4c8b-869c-3a36220ce169"
        ]
      },
      {
        "uuid": "33eb8679-7214-4480-92ab-6859444e19bd",
        "name": "RELATES_TO",
        "fact": "高校 responds to discussions regarding Wuhan University's handling of matters, valuing the opinions shared.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3b40c70e-eadd-49ae-af99-0322bcf31793",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "高校",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993Z",
        "valid_at": "2026-02-09T08:34:02.071Z",
        "invalid_at": "2026-02-09T08:34:25.812486Z",
        "expired_at": "2026-02-09T08:38:46.002792Z",
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67"
        ]
      },
      {
        "uuid": "337ae2b3-dbf2-4cca-9a93-98dfabe16ef2",
        "name": "FIRST_REPORTED_ON",
        "fact": "鼠患 (Rat infestation) was first exposed on 小红书.",
        "fact_type": "FIRST_REPORTED_ON",
        "source_node_uuid": "d095c9c1-8614-4667-8936-8f90288da8e3",
        "target_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "source_node_name": "鼠患",
        "target_node_name": "小红书",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789249Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "3378f077-a375-4a51-beb3-66295a0b037b",
        "name": "CLASSIFIED_AS",
        "fact": "帆软数字化转型知识库 is listed as a professional analysis and research institution in the Wuhan University brand reputation analysis report.",
        "fact_type": "CLASSIFIED_AS",
        "source_node_uuid": "c349d742-9013-4524-9209-33f19792a215",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "帆软数字化转型知识库",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:24.406463Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a362d5c7-a4c4-414e-8877-93f5f4246699"
        ]
      },
      {
        "uuid": "33589a0d-708c-427b-a57e-3bb421ced4bc",
        "name": "SHARES_POST_FROM",
        "fact": "分析师论坛 forwarded the post from 普通高校 about Wuhan University revoking the disciplinary action against 肖某某.",
        "fact_type": "SHARES_POST_FROM",
        "source_node_uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "target_node_uuid": "a8e67b7a-70a6-4eca-88f2-4f35a576ab5d",
        "source_node_name": "分析师论坛",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:10.708973Z",
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea",
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "3302e7f7-f6b0-4c48-b601-5f98995e85c1",
        "name": "LINKED_TO_FINANCIAL_ISSUE",
        "fact": "The formaldehyde dormitory crisis points to financial structural imbalance and budget opacity in the school.",
        "fact_type": "LINKED_TO_FINANCIAL_ISSUE",
        "source_node_uuid": "dbaa0500-1a08-4212-a280-9da4e94bd263",
        "target_node_uuid": "e42c8611-d44c-404d-86e8-907f8a287d57",
        "source_node_name": "甲醛宿舍",
        "target_node_name": "顶尖学府",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039508Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "32e2536b-da95-4529-aea6-3801d1b0f933",
        "name": "HAS_POSITION",
        "fact": "Z世代's position in public opinion conflicts with that of 80后校友.",
        "fact_type": "HAS_POSITION",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "source_node_name": "Z世代",
        "target_node_name": "校友",
        "attributes": {},
        "created_at": "2026-02-09T07:56:17.195452Z",
        "valid_at": "2026-02-09T07:44:16.475499Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "59c62841-9777-45b7-892d-7102dc4d5323"
        ]
      },
      {
        "uuid": "32e16ec8-9e13-406c-8e2b-b53dd2eeb43a",
        "name": "RELATES_TO",
        "fact": "多家媒体 comments on the importance of procedural justice.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "058fe1e3-bb76-4ff0-a00d-106ac2e1a8a9",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "多家媒体",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159741Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "32943122-9c21-482f-a7c1-42b7c466729c",
        "name": "RELATES_TO",
        "fact": "An expert on academic integrity commented that transparent handling is necessary to maintain academic credibility regarding the matter involving Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "94ab6b61-9292-455d-89fb-b7ceb59bf247",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "学术诚信专家",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:05:34.298Z",
        "valid_at": "2026-02-09T08:05:10.526Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "46c59e01-07af-4882-98cb-0445d7b1b2ff",
          "52e781c4-505c-41d8-931a-875c980cc8bc",
          "003ece39-cfd7-4c55-a920-25c03dc33d35"
        ]
      },
      {
        "uuid": "3234b59e-b439-4d56-8082-839d0325e2bd",
        "name": "COMMENTED_ON_DECISION_OF",
        "fact": "女性用户点赞了外省网民的帖子，该帖子关注教育公平与程序正义。",
        "fact_type": "COMMENTED_ON_DECISION_OF",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "女性用户",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:36:09.084224Z",
        "valid_at": "2026-02-09T08:34:12.476952Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a102fa0a-1e4a-439f-ac62-f91fd09bde6d"
        ]
      },
      {
        "uuid": "322382e5-c891-456b-a3ae-792bd48ec8cf",
        "name": "SHARES",
        "fact": "内地高校 forwarded the post made by 普通高校 concerning Wuhan University's decision to rescind the disciplinary action against Xiao Moumou.",
        "fact_type": "SHARES",
        "source_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "内地高校",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:18:01.431Z",
        "valid_at": "2026-02-09T08:17:04.907Z",
        "invalid_at": "2026-02-09T08:21:32.953355Z",
        "expired_at": "2026-02-09T08:21:43.175219Z",
        "episodes": [
          "665a9020-8ae7-4b09-a2f5-5871066a6259"
        ]
      },
      {
        "uuid": "3110fa02-60ad-4eea-a9e5-1814341a2fa1",
        "name": "FEATURED_CONTENT",
        "fact": "The surveillance footage fragments (imagined) of the 图书馆事件 (library incident) were rapidly spread to the public via short video platforms due to their immediacy and impact.",
        "fact_type": "FEATURED_CONTENT",
        "source_node_uuid": "598826ba-1dea-450b-89de-cf1a69988e65",
        "target_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "source_node_name": "短视频平台",
        "target_node_name": "图书馆事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789209Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "30faf822-0b4b-487a-973f-75b9b3a0ddb8",
        "name": "HAS_BUDGET_ITEM_DETAIL",
        "fact": "Students complained about dilapidated dormitories, unfair scholarship evaluations, and backward logistics services at Wuhan University.",
        "fact_type": "HAS_BUDGET_ITEM_DETAIL",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "武汉大学",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:58:11.092Z",
        "valid_at": "2026-02-09T07:44:19.034Z",
        "invalid_at": "2026-02-09T07:44:22.887706Z",
        "expired_at": "2026-02-09T08:00:50.997746Z",
        "episodes": [
          "2aea39f7-ec6b-4151-9577-55237fd2d26e"
        ]
      },
      {
        "uuid": "2fce9393-a455-4b2f-a3bc-58d683e0d89d",
        "name": "ISSUES",
        "fact": "The issuance of Dormitory Improvement Bonds (宿舍改善债券) is suggested to be directed towards alumni (校友) and the public.",
        "fact_type": "ISSUES",
        "source_node_uuid": "e0a0a316-d8c8-476c-9746-6541a1334aba",
        "target_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "source_node_name": "宿舍改善债券",
        "target_node_name": "校友",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717428Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "2f99e249-4d4e-4298-b5c6-ec64e5a9ada1",
        "name": "INCLUDES_MEMBER",
        "fact": "The Student Appeals Committee should include legal experts as members to ensure fairness and independence of appeal channels.",
        "fact_type": "INCLUDES_MEMBER",
        "source_node_uuid": "c7972cda-2a34-400a-8286-eb9e648c81e8",
        "target_node_uuid": "82259788-07da-4766-9f38-4d692998b549",
        "source_node_name": "学生申诉委员会",
        "target_node_name": "法律专家",
        "attributes": {},
        "created_at": "2026-02-09T08:01:15.960172Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6140507b-576b-4bf6-b041-0875071fe5a9",
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48"
        ]
      },
      {
        "uuid": "2f21cd9d-5ae9-4cb8-ba11-5fc9135e7dd4",
        "name": "RELATES_TO",
        "fact": "自媒体 comments that continued attention should be paid to how Wuhan University handles mechanisms to ensure every voice is heard.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "自媒体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:35:26.62405Z",
        "valid_at": "2026-02-09T08:34:03.622985Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "41b21c3e-a7a6-4303-a618-3b77a031e723"
        ]
      },
      {
        "uuid": "2e2da6f4-b256-49ef-b996-8f25bce2d940",
        "name": "RELATES_TO",
        "fact": "导师 supports Wuhan University's efforts in maintaining academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "3848eb1d-2006-4576-a560-e8e20ae93626",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "导师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:19:18.897497Z",
        "valid_at": "2026-02-09T08:19:11.510073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "2dbcbd41-102d-4519-8398-dd81d71cbe1e",
        "name": "RELATES_TO",
        "fact": "Reddit commented that communication and transparency are crucial when facing challenges in educational management.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "e978c1f6-8d3c-4914-8c70-b254fc1e1bf1",
        "source_node_name": "Reddit",
        "target_node_name": "教育机构",
        "attributes": {},
        "created_at": "2026-02-09T08:15:10.022725Z",
        "valid_at": "2026-02-09T08:14:48.623496Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "66128466-4478-4fc4-a827-95fd2510cbad"
        ]
      },
      {
        "uuid": "2da151df-650a-4b1d-b3d4-1225220823bd",
        "name": "RELATES_TO",
        "fact": "NetEase account \"笔杆论道\" liked a post from \"普通高校\" regarding Wuhan University reversing disciplinary action against Xiao Moumou.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:12:06.678Z",
        "valid_at": "2026-02-09T08:10:59.167Z",
        "invalid_at": "2026-02-09T08:23:46.884192Z",
        "expired_at": "2026-02-09T08:24:22.914021Z",
        "episodes": [
          "9e9bc9d6-85f4-4af9-b564-11ac5a6cc3cf"
        ]
      },
      {
        "uuid": "2bf6d0c8-04ec-4970-86a8-14a137a1f57c",
        "name": "CONTRASTS_WITH",
        "fact": "The public finds it unacceptable that a university possessing a top national journalism and communication school is 'powerless in actual combat' regarding public relations.",
        "fact_type": "CONTRASTS_WITH",
        "source_node_uuid": "1a45f078-1608-45b0-9159-b63f32a56c77",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "全国顶尖新闻传播学院",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039595Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "2be007b9-e2cf-4d01-b9b4-dfeb0152de5d",
        "name": "COMMENTS_ON",
        "fact": "肖某某 posted a comment suggesting that Wuhan University's decision to revoke the disciplinary action was a compromise due to public pressure and failed to address fundamental issues.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:03:48.85274Z",
        "valid_at": "2026-02-09T08:02:11.353438Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "f13a3ca9-719d-42c7-87c7-ff35cc712132"
        ]
      },
      {
        "uuid": "2b42bb80-1d01-44ba-a1d4-9eb0788357be",
        "name": "INVOLVED_IN_ACTIVISM",
        "fact": "1937 people were involved in online coordinated rights defense regarding the Formaldehyde Incident related to Wuhan University.",
        "fact_type": "INVOLVED_IN_ACTIVISM",
        "source_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "甲醛事件",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.197Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:04.86365Z",
        "expired_at": "2026-02-09T07:45:34.130563Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "29ed1991-7ee7-4d46-9399-abefdd22bf12",
        "name": "RELATES_TO",
        "fact": "IP用户, a middle school teacher, is very concerned about Wuhan University's handling methods and emphasizes transparency and fairness in education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "b4080117-9e87-46b5-987f-caba7802dbed",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "IP用户",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:31:34.088Z",
        "valid_at": "2026-02-09T08:31:01.901Z",
        "invalid_at": "2026-02-09T08:34:02.071Z",
        "expired_at": "2026-02-09T08:34:49.95Z",
        "episodes": [
          "62884b80-3d8c-4c38-b6be-ea1c88f38e14",
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "29e5b7af-0e53-43d8-96cb-82ee56d1623b",
        "name": "POSTS_ABOUT",
        "fact": "Twitter posted about the Wuhan University announcement, prompting reflection on the transparency of school decisions and expressing hope for better communication with students.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "Twitter",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802Z",
        "valid_at": "2026-02-09T08:08:47.764Z",
        "invalid_at": "2026-02-09T08:28:41.741372Z",
        "expired_at": "2026-02-09T08:29:22.163178Z",
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248"
        ]
      },
      {
        "uuid": "290c1a9f-d9da-4f6f-a504-7bb76ef4833a",
        "name": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "fact": "Douyin should be used for visual and personified communication, potentially through live broadcasts involving the Principal or student representatives.",
        "fact_type": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "source_node_uuid": "59fda800-3476-4510-9ff6-4f2f2434d873",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "抖音",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478115Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "27e7afd2-5107-4595-ae66-d7dae4cf8929",
        "name": "REPORTED_UNTRUE_INFORMATION",
        "fact": "Some self-media accounts spread untrue information claiming that the driver was the child of the Vice President of Wuhan University.",
        "fact_type": "REPORTED_UNTRUE_INFORMATION",
        "source_node_uuid": "d095c9c1-8614-4667-8936-8f90288da8e3",
        "target_node_uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "source_node_name": "鼠患",
        "target_node_name": "武大副校长",
        "attributes": {},
        "created_at": "2026-02-09T07:50:27.343209Z",
        "valid_at": "2026-02-09T07:44:12.615466Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4618d72a-9720-486b-bba3-b17aa97f14b5"
        ]
      },
      {
        "uuid": "274a42c0-c032-493f-8f5d-3e5c1529975b",
        "name": "INCLUDES_MEMBER",
        "fact": "The Student Appeals Committee (学生申诉委员会) should include alumni representatives (校友代表).",
        "fact_type": "INCLUDES_MEMBER",
        "source_node_uuid": "c7972cda-2a34-400a-8286-eb9e648c81e8",
        "target_node_uuid": "7057e115-71d6-4104-a637-b0ab099b42c8",
        "source_node_name": "学生申诉委员会",
        "target_node_name": "学生家长",
        "attributes": {},
        "created_at": "2026-02-09T08:01:13.717516Z",
        "valid_at": "2026-02-09T07:44:24.160098Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2513437f-d9ac-41c0-b7e5-f1f67ab50b48",
          "6140507b-576b-4bf6-b041-0875071fe5a9"
        ]
      },
      {
        "uuid": "27443854-3495-4729-9af6-5dc5684a70eb",
        "name": "CITED_SOURCE",
        "fact": "Yang Jingyuan's thesis cited documents from the World Health Organization without providing accurate sources or containing year errors.",
        "fact_type": "CITED_SOURCE",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "6ecfd317-a009-4ad5-ad56-1edb17fd4192",
        "source_node_name": "杨景媛",
        "target_node_name": "世界卫生组织",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395735Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "259ce553-c9cf-4a6a-98f2-3eea4e9a9790",
        "name": "INITIATED_INVESTIGATION_VIA_RULES",
        "fact": "Wuhan University has internal rules ('Academic Misconduct Handling Measures') requiring an initial review within 5 working days and completion of investigation within 30 working days for such reports.",
        "fact_type": "INITIATED_INVESTIGATION_VIA_RULES",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校方",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395Z",
        "valid_at": "2026-02-09T07:44:10.044Z",
        "invalid_at": "2026-02-09T07:44:11.327872Z",
        "expired_at": "2026-02-09T07:50:08.168539Z",
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "25346f7e-8e4a-4839-b93f-1c73082920ed",
        "name": "RELATES_TO",
        "fact": "Hong Kong Baptist University commented that they highly value academic transparency and educational fairness, welcoming continued opinions and suggestions regarding how Hong Kong Baptist University handles academic issues.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "20b8438f-d0ae-4567-9649-253724a3d84f",
        "source_node_name": "香港浸会大学",
        "target_node_name": "985滤镜",
        "attributes": {},
        "created_at": "2026-02-09T08:14:54.563864Z",
        "valid_at": "2026-02-09T08:14:47.835781Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ea9efa77-d288-4aa5-a5e0-56cfcf0540ab"
        ]
      },
      {
        "uuid": "2515bc73-e292-45f8-8ef3-f3558dd98533",
        "name": "REPOSTS_STATEMENT_REGARDING",
        "fact": "武汉大学宣布撤销对肖某某的处分，该决定基于法院的判决和对事件的重新审视。",
        "fact_type": "REPOSTS_STATEMENT_REGARDING",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:36:09.084214Z",
        "valid_at": "2026-02-09T08:34:12.476952Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a102fa0a-1e4a-439f-ac62-f91fd09bde6d"
        ]
      },
      {
        "uuid": "247a2e44-f07c-49a7-8f6a-ddb251257057",
        "name": "RESPONDS_TO",
        "fact": "The investigative reporter from a major state media outlet expressed significant doubt regarding the process Wuhan University handled a specific issue, calling for the university to address public concerns with clear information.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "84caf426-e412-43b3-9a22-4e67d5891bd8",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "央媒调查记者",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:05.243Z",
        "valid_at": "2026-02-09T08:06:57.611Z",
        "invalid_at": "2026-02-09T08:34:37.125997Z",
        "expired_at": "2026-02-09T08:39:31.602836Z",
        "episodes": [
          "175acccb-5c16-4f25-bcbd-42078bc27056"
        ]
      },
      {
        "uuid": "24676294-508d-4bf4-b818-ae4b173a0716",
        "name": "RELATES_TO",
        "fact": "校领导 supports open transparency and rational discussion as the foundation for improving the education system and teaching environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0545b54b-41a8-42d2-9915-9c5d64a5fd01",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "校领导",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T08:11:15.87Z",
        "valid_at": "2026-02-09T08:10:40.344Z",
        "invalid_at": "2026-02-09T08:26:05.995787Z",
        "expired_at": "2026-02-09T08:26:17.502012Z",
        "episodes": [
          "751169aa-e6db-4392-8040-d6ea7b4ee1a6"
        ]
      },
      {
        "uuid": "2440e1b3-67a0-48fa-88f0-a102f666e85c",
        "name": "EXPRESSES_SENTIMENT",
        "fact": "The typical saying for the 36-45 parents and 80s alumni group is 'A family disgrace should not be made public' (家丑不可外扬).",
        "fact_type": "EXPRESSES_SENTIMENT",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "source_node_name": "校友",
        "target_node_name": "家长 (36-45岁)",
        "attributes": {},
        "created_at": "2026-02-09T07:56:20.157146Z",
        "valid_at": "2026-02-09T07:44:16.479491Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8127dd0b-cbc3-403c-9736-6239824fd02c"
        ]
      },
      {
        "uuid": "2418245a-d351-4d80-84bf-5776adfcd875",
        "name": "IDENTIFIES_ISSUE",
        "fact": "Media Engine's analysis points out that Wuhan University is facing a crisis of governance modernization under the 'Prestige Paradox'.",
        "fact_type": "IDENTIFIES_ISSUE",
        "source_node_uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "Media Engine",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:55:01.486953Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "87c7417f-b6e3-489b-98e7-d789f3848e87"
        ]
      },
      {
        "uuid": "229b5e37-efb1-4fd8-82fd-5962053890e5",
        "name": "COMMENTS_ON",
        "fact": "Young Alumni (Ages 28-35) comment on the heightened importance of transparency and fairness in education, referencing the context relevant to the university.",
        "fact_type": "COMMENTS_ON",
        "source_node_uuid": "d7cf3c20-6f25-4c7a-91b8-21746bb3ba71",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "青年校友 (28-35岁)",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:40:20.289466Z",
        "valid_at": "2026-02-09T08:34:57.080448Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3209b556-e5a9-4713-a1a7-cfa77886cdb8"
        ]
      },
      {
        "uuid": "2155729a-86d0-45a8-b672-60d8f057c407",
        "name": "TEMPLATE_CREATION_CONTEXT",
        "fact": "Notes like “武大宿舍改造模板” (Wuda dormitory renovation template) were widely copied and re-created on 小红书.",
        "fact_type": "TEMPLATE_CREATION_CONTEXT",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "ad1f8758-f16d-4ceb-b15d-09653612a3f5",
        "source_node_name": "武汉大学",
        "target_node_name": "小红书",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789276Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "2138b2de-aa08-481f-b652-b67e2f17d4ef",
        "name": "ACTS_AS_IP",
        "fact": "The Cherry Blossom Season functions as a highly recognizable cultural IP for Wuhan University, responsible for brand 'traffic attraction' and 'breaking the circle', establishing deep emotional connections.",
        "fact_type": "ACTS_AS_IP",
        "source_node_uuid": "305aee18-3ffe-4307-a4d2-095b9c2fb542",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "樱花季",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506221Z",
        "valid_at": "2026-02-09T07:44:20.345935Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "2082681b-825d-459c-8296-f32997121f73",
        "name": "CAUSES_SHORTCOMING_IN",
        "fact": "Wuhan University's governance issues point to serious shortcomings in modern university governance.",
        "fact_type": "CAUSES_SHORTCOMING_IN",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "62bad7aa-e936-4d94-97e9-76cd0855a5cb",
        "source_node_name": "武汉大学",
        "target_node_name": "现代大学治理",
        "attributes": {},
        "created_at": "2026-02-09T07:44:14.196Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": "2026-02-09T07:44:10.044573Z",
        "expired_at": "2026-02-09T07:49:25.586002Z",
        "episodes": [
          "08202663-1a43-471b-994c-8f20ff25b2d1"
        ]
      },
      {
        "uuid": "202edc0f-c105-4b9e-b4ec-ff7bd91424f1",
        "name": "RELATES_TO",
        "fact": "A netizen comments, hoping for more attention and discussion to promote the improvement and development of education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "a7cf08e6-d310-4b2e-b64f-2d0e0ec54648",
        "target_node_uuid": "b312d869-2dd9-43fb-b1b4-60206e1ec04f",
        "source_node_name": "信息透明度",
        "target_node_name": "教育的改善与发展",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407393Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "2028c583-2074-48a0-b0a0-00225589e3e1",
        "name": "ADVOCATES_FOR_IMPROVEMENT_IN",
        "fact": "教育从业者 believes educational transparency and fairness are crucial for the future development of students.",
        "fact_type": "ADVOCATES_FOR_IMPROVEMENT_IN",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "8f2aa9eb-e76a-4354-8a51-a002ab14dfe1",
        "source_node_name": "教育从业者",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790653Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "1fddabd4-b5c2-4551-8cce-8dcd90163f19",
        "name": "RELATES_TO",
        "fact": "Wuhan University responded to discussion by advocating for deep discussion on educational fairness issues.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "source_node_name": "武汉大学",
        "target_node_name": "Media Engine",
        "attributes": {},
        "created_at": "2026-02-09T08:07:26.862535Z",
        "valid_at": "2026-02-09T08:06:58.376835Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "07dd716e-3439-466c-90ec-b71a2f2b2f7f"
        ]
      },
      {
        "uuid": "1f78084c-fbb8-491d-afc4-6cca8d094c97",
        "name": "RAISES_QUESTION_ABOUT",
        "fact": "Reddit发布帖子询问大家在高等教育中遇到的挑战，尤其是在宿舍条件和学校管理方面。",
        "fact_type": "RAISES_QUESTION_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "1f324880-ba4d-4cdf-876d-3db50eb5f561",
        "source_node_name": "Reddit",
        "target_node_name": "高等教育",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.090002Z",
        "valid_at": "2026-02-09T08:21:32.953355Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9"
        ]
      },
      {
        "uuid": "1f5979fd-8c05-4909-a0c6-df55ca528f1a",
        "name": "EXPRESSES_AGREEMENT_ON_ISSUES_RELATED_TO",
        "fact": "校友群体 agreed with the points made regarding the vital importance of transparency and fairness in education, in the context of issues related to Wuhan University.",
        "fact_type": "EXPRESSES_AGREEMENT_ON_ISSUES_RELATED_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校友群体",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:27.15Z",
        "valid_at": "2026-02-09T08:34:01.312Z",
        "invalid_at": "2026-02-09T08:34:57.080448Z",
        "expired_at": "2026-02-09T08:40:22.046183Z",
        "episodes": [
          "3767cf8b-7ddb-4a65-bf4c-caf80a602b9d"
        ]
      },
      {
        "uuid": "1f1c50d1-c154-42b4-b3a1-05780d1503b8",
        "name": "RELATES_TO",
        "fact": "公众 expressed agreement regarding the handling methods of 武汉大学 and commented on the need for transparency and fairness in the current social environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "公众",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790485Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "1ef01741-56e8-410b-a80c-bfa887eac5c8",
        "name": "RELATES_TO",
        "fact": "A user supports Wuhan University's efforts regarding transparency and educational quality.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a7756c3-e988-482a-810a-aee4ee205419",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "教育质量",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407454Z",
        "valid_at": "2026-02-09T08:34:25.050131Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "1e8face4-2d0c-410d-a916-92b768fa33f9",
        "name": "ANNOUNCED",
        "fact": "Wuhan University officially announced the revocation of the disciplinary action against Xiao Moumou.",
        "fact_type": "ANNOUNCED",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T08:04:30.094Z",
        "valid_at": "2026-02-09T08:02:12.906Z",
        "invalid_at": "2026-02-09T08:28:41.741372Z",
        "expired_at": "2026-02-09T08:29:22.711565Z",
        "episodes": [
          "09610c46-f907-4349-98f8-d9ac7360b9ab",
          "888cbd18-65e9-4618-98f1-27bce9b56938",
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248",
          "9e9bc9d6-85f4-4af9-b564-11ac5a6cc3cf",
          "665a9020-8ae7-4b09-a2f5-5871066a6259",
          "108b475a-2aa1-467a-85c1-29fead419f28"
        ]
      },
      {
        "uuid": "1dc01cc4-0fc4-494e-9047-7acbec9135f2",
        "name": "PRIMARY_PLATFORM_FOR",
        "fact": "Students (留学生) utilize Facebook as a platform for discussion and criticism.",
        "fact_type": "PRIMARY_PLATFORM_FOR",
        "source_node_uuid": "fa49bb79-e523-48b0-95bb-310149f61d4a",
        "target_node_uuid": "645f4d75-65bf-4d74-bb15-ce2ecebab4ba",
        "source_node_name": "Facebook",
        "target_node_name": "留学生",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927242Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "1d6b568d-a28e-4cbe-9797-0050f20e351a",
        "name": "EXPRESSES_SUPPORT_FOR_POSITION",
        "fact": "网民 expressed agreement regarding the discussion surrounding Wuhan University's handling of matters, emphasizing the need for fairness and transparency in education.",
        "fact_type": "EXPRESSES_SUPPORT_FOR_POSITION",
        "source_node_uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "网民",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:27.15Z",
        "valid_at": "2026-02-09T08:34:01.312Z",
        "invalid_at": "2026-02-09T08:34:25.050131Z",
        "expired_at": "2026-02-09T08:38:15.322161Z",
        "episodes": [
          "3767cf8b-7ddb-4a65-bf4c-caf80a602b9d",
          "d16ec321-e59b-40b1-bcc3-36b051b45d09"
        ]
      },
      {
        "uuid": "1c4907b8-4065-4533-8759-59ebf750369c",
        "name": "RELATES_TO",
        "fact": "The Alumni Group commented on the non-provincial netizen's post, stating that paying attention to educational equity and sharing related information is the obligation of every member of society.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "校友群体",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818514Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "1c42d574-9c16-4eb6-8807-f227f2991842",
        "name": "POSTS_ABOUT",
        "fact": "Reddit posted asking for views on the higher education system.",
        "fact_type": "POSTS_ABOUT",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "835a9d94-2b6a-465d-87a5-7c42ab7017e6",
        "source_node_name": "Reddit",
        "target_node_name": "高等教育体制",
        "attributes": {},
        "created_at": "2026-02-09T08:05:56.084Z",
        "valid_at": "2026-02-09T08:05:22.06Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "092202a7-b12e-4cfb-869e-3283754936ea",
          "238b2ef2-7a23-4721-b2a5-f92ba9fd18a9"
        ]
      },
      {
        "uuid": "1be32943-4445-485d-9784-ea213a6b3f69",
        "name": "BUILDS_MODEL",
        "fact": "Wuhan University successfully built a 'cultural symbol + academic core' dual-wheel drive model, as revealed by Media Engine's analysis.",
        "fact_type": "BUILDS_MODEL",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "source_node_name": "武汉大学",
        "target_node_name": "Media Engine",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506211Z",
        "valid_at": "2026-02-09T07:44:20.345935Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "1b9bf8c2-f52d-4d84-851b-4a3cfddd3b1d",
        "name": "RELATES_TO",
        "fact": "The ordinary university commented on the need for the school to enhance transparency when handling relevant issues to build a better academic environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "普通高校",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T08:26:12.890906Z",
        "valid_at": "2026-02-09T08:26:05.995787Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "faa7c8a6-e618-45ea-aa6c-8af8916e5b07"
        ]
      },
      {
        "uuid": "1b3562ec-92ce-4198-855f-102a9010ca73",
        "name": "HAS_EXPENSE_RATIO",
        "fact": "The 'Three Public Expenses' (三公经费) of Wuhan University were 2.14 times the dormitory maintenance budget.",
        "fact_type": "HAS_EXPENSE_RATIO",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "武汉大学",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T07:58:11.092987Z",
        "valid_at": "2026-02-09T07:44:19.03469Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "2aea39f7-ec6b-4151-9577-55237fd2d26e"
        ]
      },
      {
        "uuid": "1a84a67c-26e9-4fdc-a8b4-1303dbf64ee3",
        "name": "REVIEWED_THESIS",
        "fact": "The thesis of Yang Jingyuan passed the defense committee review.",
        "fact_type": "REVIEWED_THESIS",
        "source_node_uuid": "5e068993-825e-4823-9ddf-9153de89f6e9",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "答辩委员会",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:48:46.395767Z",
        "valid_at": "2026-02-09T07:44:10.044573Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8a2216f3-c378-4dd5-bbbe-2a90b55e9e9f"
        ]
      },
      {
        "uuid": "1a77c7da-ee4f-4eda-8731-6c7b86de88eb",
        "name": "PERFORMS_ANALYSIS",
        "fact": "硕博 group members publish long articles on 知乎 to review events from legal, financial, and governance perspectives.",
        "fact_type": "PERFORMS_ANALYSIS",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "source_node_name": "硕博",
        "target_node_name": "知乎",
        "attributes": {},
        "created_at": "2026-02-09T07:45:51.517721Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "b4ec923e-18f2-4834-a502-a3c858525d98"
        ]
      },
      {
        "uuid": "1a5dcef5-6312-4357-9526-4e7009a715e5",
        "name": "IS_OFFICIAL_SOURCE",
        "fact": "The Hong Kong Baptist University Official Website and Weibo are listed as official sources.",
        "fact_type": "IS_OFFICIAL_SOURCE",
        "source_node_uuid": "fddae9a0-1050-40c9-9bb3-9ac58b1341a4",
        "target_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "source_node_name": "香港浸会大学官方网站及微博",
        "target_node_name": "香港浸会大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453566Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "1a35ae69-195e-479a-87cb-fee096d9ae4a",
        "name": "RELATES_TO",
        "fact": "The Professor (导师) comments on Wuhan University's handling of violation scores, emphasizing the need for transparency and monitoring systems to improve education quality.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "42ee82b9-7bc0-49c4-a208-44fbc3368830",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "导师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:44.306Z",
        "valid_at": "2026-02-09T08:06:59.173Z",
        "invalid_at": "2026-02-09T08:08:47.764152Z",
        "expired_at": "2026-02-09T08:08:59.165366Z",
        "episodes": [
          "7585621e-c6b9-46ab-87c8-c47976679a6b"
        ]
      },
      {
        "uuid": "19515f7b-eaaf-4763-a56f-7a46336d4912",
        "name": "DISCUSSES_SUBJECT_OF",
        "fact": "The Wuhan University Brand Reputation In-depth Analysis Report discusses the transformation of Wuhan University's brand image from a 'halo' to 'cracks' due to public opinion events.",
        "fact_type": "DISCUSSES_SUBJECT_OF",
        "source_node_uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "武汉大学品牌声誉深度分析报告",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:51:51.702Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:20.342073Z",
        "expired_at": "2026-02-09T07:59:24.551157Z",
        "episodes": [
          "2cbb202e-2a66-49c2-b5c2-ec218fe07751"
        ]
      },
      {
        "uuid": "1949555d-de22-4f72-8814-3911920bacf9",
        "name": "RELATES_TO",
        "fact": "The person's grandfather commented that the school's handling methods in the current social media environment warrant deep thought and called for greater public attention to educational issues.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "c06f8fe5-875a-4f28-89e6-45abb6cebf04",
        "target_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "source_node_name": "其祖父",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T08:07:05.243Z",
        "valid_at": "2026-02-09T08:06:57.611Z",
        "invalid_at": "2026-02-09T08:16:53.81413Z",
        "expired_at": "2026-02-09T08:17:03.80501Z",
        "episodes": [
          "175acccb-5c16-4f25-bcbd-42078bc27056"
        ]
      },
      {
        "uuid": "1920ce4c-6c01-4e10-8448-4e9ae3c1af88",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道” emphasizes that improving the credibility of the 教育系统 is vital for academic integrity.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "d7c9cc98-3c16-4de8-9ac1-a68df3a1852d",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "教育系统",
        "attributes": {},
        "created_at": "2026-02-09T08:31:09.003625Z",
        "valid_at": "2026-02-09T08:31:01.109253Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "bcb2cc8d-a09f-4c15-aa8f-09ee721f0605"
        ]
      },
      {
        "uuid": "19034466-eb3a-427f-a44a-5023991d8807",
        "name": "RELATES_TO",
        "fact": "外省网民 commented on the post by 高校, strongly supporting discussions on educational fairness and transparency as foundational to the entire education sector and hoping for collective effort in driving reform.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "target_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "source_node_name": "外省网民",
        "target_node_name": "高校",
        "attributes": {},
        "created_at": "2026-02-09T08:39:05.886462Z",
        "valid_at": "2026-02-09T08:34:36.369773Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "18aec95c-ef36-4606-b7f9-9e2d8649fcbc",
        "name": "RELATES_TO",
        "fact": "女性用户 forwarded a post from an out-of-province netizen emphasizing the need to focus on educational fairness and procedural justice in the information age and expressed hope for mutual support to promote social progress.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "092c0e82-b524-4f06-85b9-9ef203076347",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "女性用户",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:36:34.080565Z",
        "valid_at": "2026-02-09T08:34:13.249638Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d50d7549-1780-4da3-946c-5184a6b5c3bf"
        ]
      },
      {
        "uuid": "1836d420-05cd-44b1-942a-8fae1abcf21e",
        "name": "RELATES_TO",
        "fact": "An Insight Engine Analyst commented on the attention given to Wuhan University's management methods and educational fairness issues, noting transparency is key to quality improvement.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "aa019901-3ce0-4d31-9283-99975770fb98",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "洞察引擎分析师",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:08.956857Z",
        "valid_at": "2026-02-09T08:34:00.517633Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "406d1ea8-bd21-4dc1-9148-a48078e56d79"
        ]
      },
      {
        "uuid": "16e4c48a-caaa-4ac0-812c-b93dd9cc613c",
        "name": "RELATES_TO",
        "fact": "The investigative reporter from the central media advocates for ensuring the rights of students regarding Wuhan University's procedures.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "d029e1b2-7653-4c17-8aa4-c97ca0a364af",
        "target_node_uuid": "9e98215e-1aca-4ad4-a4a4-d126f691d933",
        "source_node_name": "央媒调查记者",
        "target_node_name": "学生",
        "attributes": {},
        "created_at": "2026-02-09T08:39:26.290973Z",
        "valid_at": "2026-02-09T08:34:37.125997Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "e71fa05a-acb8-4c86-a490-35d518c48cab"
        ]
      },
      {
        "uuid": "16682106-a9c7-451d-8f0f-e97b8572964e",
        "name": "RELATES_TO",
        "fact": "辛某 commented on the post by 高校, strongly agreeing that campus safety and educational transparency are key issues needing attention and supporting efforts to enhance transparency and accountability to protect student rights.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "819a7c79-92e4-4efe-b292-c6d002b0f6b6",
        "target_node_uuid": "92738d8b-ef09-4813-bf7c-e812d80d5d5d",
        "source_node_name": "辛某",
        "target_node_name": "高校",
        "attributes": {},
        "created_at": "2026-02-09T08:39:05.886453Z",
        "valid_at": "2026-02-09T08:34:36.369773Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "78fe44c7-ef8e-41bf-b45c-a92af7581efc"
        ]
      },
      {
        "uuid": "163f04ca-5c41-4e06-a781-4f8c0e09de29",
        "name": "RESPONDS_TO",
        "fact": "The foreign media outlet commented that an objective and rational attitude should be maintained when facing any decision made by Wuhan University, expecting improved transparency.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "外媒",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:05:15.957Z",
        "valid_at": "2026-02-09T08:05:09.727Z",
        "invalid_at": "2026-02-09T08:06:58.376Z",
        "expired_at": "2026-02-09T08:07:31.498Z",
        "episodes": [
          "e94267ef-acb5-4abb-b113-85f889d21e49",
          "46c59e01-07af-4882-98cb-0445d7b1b2ff",
          "330e55d1-35c9-4fba-adc8-07c7ba147b3e"
        ]
      },
      {
        "uuid": "15efacbd-2a37-4eab-a722-1212a842aafd",
        "name": "RELATES_TO",
        "fact": "985滤镜重视武汉大学在推动教育公平和加强学术诚信方面的重要举措，强调在处理教育相关问题时保持透明度和公正性的至关重要性，并希望继续推动相关话题的深入探讨与改革。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1ff9ef20-10c4-45cb-9f84-b822cfbbfabd",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "985滤镜",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:34.713938Z",
        "valid_at": "2026-02-09T08:26:06.791382Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "ad7aa1c7-835d-4e6a-91b5-7decf1cf2a93"
        ]
      },
      {
        "uuid": "15ab0e9f-eff3-48b6-8053-f9462d50279b",
        "name": "RELATES_TO",
        "fact": "The '网易号“笔杆论道”' commented on the announcement by '武汉大学' (re-posted via '内地高校'), discussing the importance of educational fairness and university transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:26:53.491Z",
        "valid_at": "2026-02-09T08:26:18.049Z",
        "invalid_at": "2026-02-09T08:31:01.109253Z",
        "expired_at": "2026-02-09T08:31:11.340191Z",
        "episodes": [
          "8c886196-f86e-43c5-8830-d0c3f0c4732d"
        ]
      },
      {
        "uuid": "154afe3e-0f4c-472a-bb72-83be94150000",
        "name": "RELATES_TO",
        "fact": "The National Crime Records Bureau of India commented on the need to consider continuous improvement in the education system while focusing on academic integrity and transparency, referencing the general topic area involving Wuhan University.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "7a7e5af1-801f-488f-b2e3-b1e897d373c4",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "印度国家犯罪研究局",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:23:43.788404Z",
        "valid_at": "2026-02-09T08:23:37.368872Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "314334a1-45d7-4c21-b709-a2c91921276b"
        ]
      },
      {
        "uuid": "154141f1-637f-4349-abe8-05fe76ea6fd6",
        "name": "PRIMARY_PLATFORM_FOR",
        "fact": "Students (留学生) utilize Twitter as a platform for discussion and criticism.",
        "fact_type": "PRIMARY_PLATFORM_FOR",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "645f4d75-65bf-4d74-bb15-ce2ecebab4ba",
        "source_node_name": "Twitter",
        "target_node_name": "留学生",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927226Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "14f70066-0f36-4514-ad31-6f9169bdee6b",
        "name": "PROVIDED_PROFESSIONAL_ARGUMENTATION_FOR",
        "fact": "华中科技大学同济医学院附属同济医院 is listed as a medical institution providing professional argumentation.",
        "fact_type": "PROVIDED_PROFESSIONAL_ARGUMENTATION_FOR",
        "source_node_uuid": "f8d8387b-47b9-4172-8bad-e5ec6644c06d",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "华中科技大学同济医学院附属同济医院",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453506Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "14e8e64e-095a-4e45-902d-f0317301e5e8",
        "name": "RELATES_TO",
        "fact": "教育从业者 commented on the handling of an incident by 武汉大学, emphasizing the importance of transparency and fairness in the education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "be12c7ad-8b64-4b20-a31a-d692edc9b35f",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "教育从业者",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:37:16.03Z",
        "valid_at": "2026-02-09T08:34:23.521Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:56.569354Z",
        "episodes": [
          "9cb918e5-f4d4-45de-ba97-725040df919a"
        ]
      },
      {
        "uuid": "148e765a-1832-47c3-9cca-77125291c26a",
        "name": "DISCUSSES_ON",
        "fact": "知乎 is a gathering place for in-depth analysis and questions about institutional nature concerning 武汉大学.",
        "fact_type": "DISCUSSES_ON",
        "source_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "知乎",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:51.517669Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "b4ec923e-18f2-4834-a502-a3c858525d98"
        ]
      },
      {
        "uuid": "148251c5-270a-47c3-9894-4dc661bbbb49",
        "name": "RECEIVES_INQUIRIES_FROM",
        "fact": "The volume of external inquiries received by Wuhan University teachers has increased by 210% year-over-year, according to a report from the Headhunting Company.",
        "fact_type": "RECEIVES_INQUIRIES_FROM",
        "source_node_uuid": "db8aa4dd-2237-436d-8e8e-499084b63611",
        "target_node_uuid": "2f95d31d-26b4-4241-8ea5-15e117ebec98",
        "source_node_name": "猎头公司",
        "target_node_name": "武大教师",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506103Z",
        "valid_at": "2026-02-09T07:44:20.345935Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "1473d250-80d4-48f2-8663-73be38954868",
        "name": "QUESTIONS_THE_EFFECTIVENESS_OF",
        "fact": "The extent of the low-level errors and academic irregularities in Yang Jingyuan's master's thesis raised questions about the effectiveness of the postgraduate quality monitoring system.",
        "fact_type": "QUESTIONS_THE_EFFECTIVENESS_OF",
        "source_node_uuid": "86d54a66-90de-4331-81fe-a1ede5e3771b",
        "target_node_uuid": "aefc8a1b-bece-4654-90bf-ff27b30f1f91",
        "source_node_name": "硕士学位论文",
        "target_node_name": "研究生培养的质量监控体系",
        "attributes": {},
        "created_at": "2026-02-09T07:48:40.813Z",
        "valid_at": "2026-02-09T07:44:10.037Z",
        "invalid_at": "2026-02-09T07:44:22.887706Z",
        "expired_at": "2026-02-09T08:00:51.515453Z",
        "episodes": [
          "d28b8c80-ceb5-4dc3-b3b6-a8f38f9251ad"
        ]
      },
      {
        "uuid": "14189c32-e466-42ab-a4ef-98cb4c82ea4b",
        "name": "DEMONSTRATES_DEFICIENCY_IN",
        "fact": "The Principal's response about 'waiting for instructions from superiors' demonstrates a serious lack of a dialogue mechanism in the school.",
        "fact_type": "DEMONSTRATES_DEFICIENCY_IN",
        "source_node_uuid": "ede563ce-5b5e-47f9-8e66-42ef1b7025ce",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "武大副校长",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039618Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "1410e647-a3e3-4116-80bb-0fb25c6f1fb4",
        "name": "PREDICTED_DECREASE_IN_DONATIONS",
        "fact": "Total alumni donations for Wuhan University are predicted to decrease by 230 to 370 million yuan between 2024 and 2026.",
        "fact_type": "PREDICTED_DECREASE_IN_DONATIONS",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:49.960908Z",
        "valid_at": "2024-01-01T00:00:00Z",
        "invalid_at": "2027-01-01T00:00:00Z",
        "expired_at": "2026-02-09T07:58:57.957678Z",
        "episodes": [
          "a1727d3e-d929-4eda-b0dc-e6669cb71a9a"
        ]
      },
      {
        "uuid": "13ffa6b7-f6ae-4085-ba60-ec18f697f923",
        "name": "CONTRIBUTES_TO_SPREAD",
        "fact": "Zhihu was a platform for philosophical debate regarding public opinion about Wuhan University.",
        "fact_type": "CONTRIBUTES_TO_SPREAD",
        "source_node_uuid": "7d035df3-bf2f-4fa9-9ef7-e0aab72650ea",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "知乎",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:44.265508Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "623bab80-362a-4df0-ac35-6259a45d5c90"
        ]
      },
      {
        "uuid": "13e727d7-b631-47e0-8284-bfea4a52b1a6",
        "name": "AFFECTS_PERCEPTION_OF",
        "fact": "The brand image of Wuhan University suffered serious erosion under the impact of a series of public opinion events, as analyzed in the Wuhan University Brand Reputation In-depth Analysis Report.",
        "fact_type": "AFFECTS_PERCEPTION_OF",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "28583288-56f6-4fbe-a0bf-96d7823bf661",
        "source_node_name": "武汉大学",
        "target_node_name": "武汉大学品牌声誉深度分析报告",
        "attributes": {},
        "created_at": "2026-02-09T07:51:51.702Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:20.342073Z",
        "expired_at": "2026-02-09T07:59:24.551153Z",
        "episodes": [
          "2cbb202e-2a66-49c2-b5c2-ec218fe07751"
        ]
      },
      {
        "uuid": "12f38bea-8176-4898-8d58-4598caeafc46",
        "name": "AFFECTS_DONATION_INTENT",
        "fact": "The willingness of alumni to donate to Wuhan University has been negatively affected by the current reputation crisis.",
        "fact_type": "AFFECTS_DONATION_INTENT",
        "source_node_uuid": "f3866126-0e81-4426-b7f8-c2e9a43a5c9f",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "校友",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:49.960899Z",
        "valid_at": "2026-02-09T07:44:20.342073Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a1727d3e-d929-4eda-b0dc-e6669cb71a9a"
        ]
      },
      {
        "uuid": "12d2e3a3-bc60-43dc-9dd6-a4d8392ae62e",
        "name": "SHARES_CONTENT",
        "fact": "在校本科生 shared a post from 普通高校 about Wuhan University's decision to revoke the disciplinary action against Xiao Moumou.",
        "fact_type": "SHARES_CONTENT",
        "source_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "在校本科生",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:24:21.382Z",
        "valid_at": "2026-02-09T08:23:46.884Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:10.708985Z",
        "episodes": [
          "152a2509-c450-4a86-8ee5-725c473e9e5b"
        ]
      },
      {
        "uuid": "12c4447a-6f41-49b6-8158-b05333384bf1",
        "name": "ATTEMPTS_TO_POACH",
        "fact": "Competitors like Huazhong University of Science and Technology are aggressively attempting to poach Wuhan University faculty by offering incentives such as talent apartments.",
        "fact_type": "ATTEMPTS_TO_POACH",
        "source_node_uuid": "6871b9b9-0c75-4732-a91f-ff997256c76d",
        "target_node_uuid": "2f95d31d-26b4-4241-8ea5-15e117ebec98",
        "source_node_name": "华中科技大学",
        "target_node_name": "武大教师",
        "attributes": {},
        "created_at": "2026-02-09T07:58:52.506174Z",
        "valid_at": "2026-02-09T07:44:20.345935Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c220e8ce-e56f-4d4f-aba7-77849e7a777a"
        ]
      },
      {
        "uuid": "12a92cad-9f6a-4d86-8c79-f8d51f6422b4",
        "name": "RELATES_TO",
        "fact": "Media Engine commented on Wuhan University's handling of a matter, suggesting a deep discussion on educational credibility and the need for transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "d6c5a266-413f-4524-9120-c0e5308495c2",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "Media Engine",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:26.862Z",
        "valid_at": "2026-02-09T08:06:58.376Z",
        "invalid_at": "2026-02-09T08:26:05.995787Z",
        "expired_at": "2026-02-09T08:26:15.300277Z",
        "episodes": [
          "07dd716e-3439-466c-90ec-b71a2f2b2f7f",
          "202ac4f7-41f8-4b53-b9fa-5d2a9ad28b6d"
        ]
      },
      {
        "uuid": "126f8342-9996-4b44-b297-8741e16f45f4",
        "name": "RELATES_TO",
        "fact": "家长 (36-45岁) 转发了普通高校关于武汉大学撤销对肖某某处分的帖子。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "0e4134ef-a05e-45ac-b316-0335608ff94b",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "家长 (36-45岁)",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.09Z",
        "valid_at": "2026-02-09T08:21:32.953Z",
        "invalid_at": "2026-02-09T08:34:12.476952Z",
        "expired_at": "2026-02-09T08:36:10.708982Z",
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9"
        ]
      },
      {
        "uuid": "1212d795-341a-4a16-ae6f-b90ff3695772",
        "name": "HAS_DEMAND_FOR",
        "fact": "Public demands have upgraded from seeking compensation to seeking systemic reform from the university.",
        "fact_type": "HAS_DEMAND_FOR",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "公众",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402Z",
        "valid_at": "2026-02-09T07:44:04.856Z",
        "invalid_at": "2026-02-09T07:44:11.327872Z",
        "expired_at": "2026-02-09T07:50:09.09404Z",
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "11fcaa8c-6c00-4f34-9b9d-6a7f74513528",
        "name": "MAJOR_EVENT_IMPACTING",
        "fact": "The formaldehyde dormitory exposure incident caused a huge spike in public attention for Wuhan University within 24 hours of its occurrence.",
        "fact_type": "MAJOR_EVENT_IMPACTING",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "6dd72003-3b59-4dc7-8e80-1134456a6e27",
        "source_node_name": "武汉大学",
        "target_node_name": "甲醛事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:02.276492Z",
        "valid_at": "2026-02-09T07:44:04.86365Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0a06406a-59e6-4cb2-88e5-93c7bb59f7cc"
        ]
      },
      {
        "uuid": "11cbeec0-aa03-4711-b130-938341548aef",
        "name": "RELATES_TO",
        "fact": "Yang Jingyuan comments in strong agreement regarding the discussion about Wuhan University's transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "606de121-e0f8-401c-9a9a-79c51d23e191",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "杨景媛",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:40:20.289457Z",
        "valid_at": "2026-02-09T08:34:57.080448Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3209b556-e5a9-4713-a1a7-cfa77886cdb8"
        ]
      },
      {
        "uuid": "11c53906-80c1-465f-b429-113140dcdd59",
        "name": "RELATES_TO",
        "fact": "网易号“笔杆论道”转发了内地高校关于武汉大学撤销对肖某某处分的帖子。",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "4bc1a9f2-0bac-4825-855b-fbc7932aed87",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "内地高校",
        "attributes": {},
        "created_at": "2026-02-09T08:21:41.089935Z",
        "valid_at": "2026-02-09T08:21:32.953355Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "13f5b5a7-ea69-4036-b97c-e4b97d36b9a9"
        ]
      },
      {
        "uuid": "0f93bacd-1f67-4f17-a415-87e62b6d2a13",
        "name": "PERCEIVED_AS_LACKING_MODELS_OF",
        "fact": "Wuhan University is perceived as lacking institutionalized student participation and supervision channels, unlike the 'Student Ombudsman' system at UC Berkeley.",
        "fact_type": "PERCEIVED_AS_LACKING_MODELS_OF",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "61ad2323-c4e6-4124-8d8c-23e20579651b",
        "source_node_name": "武汉大学",
        "target_node_name": "伯克利大学",
        "attributes": {},
        "created_at": "2026-02-09T07:58:13.773Z",
        "valid_at": "2026-02-09T07:44:19.039Z",
        "invalid_at": "2026-02-09T07:44:22.894136Z",
        "expired_at": "2026-02-09T08:01:03.251597Z",
        "episodes": [
          "966ff2eb-321d-42f0-9795-296206646093"
        ]
      },
      {
        "uuid": "0ec98087-d71f-4b15-bbea-bbd1916a4e5d",
        "name": "MONITORS_IMPLEMENTATION",
        "fact": "Wuhan University should continuously track the actual implementation and public feedback of reform measures, such as the student council.",
        "fact_type": "MONITORS_IMPLEMENTATION",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "359f05c1-8cef-453e-b3d0-a526a41ba5a3",
        "source_node_name": "武汉大学",
        "target_node_name": "学生理事会",
        "attributes": {},
        "created_at": "2026-02-09T08:01:15.960287Z",
        "valid_at": "2026-01-01T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "6140507b-576b-4bf6-b041-0875071fe5a9"
        ]
      },
      {
        "uuid": "0e8761df-2305-4b67-8662-832dd390a32f",
        "name": "POSSESSES_ASSET",
        "fact": "The school's extremely high social prestige and attention brings extremely high public expectations.",
        "fact_type": "POSSESSES_ASSET",
        "source_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "target_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "source_node_name": "学校",
        "target_node_name": "公众",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039642Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "0e85af9d-3319-4f14-9aef-72f11a800b56",
        "name": "RELATES_TO",
        "fact": "Twitter commented on the Wuhan University announcement regarding the rescinding of disciplinary action, calling the discussion meaningful and hoping for more attention on educational transparency.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "Twitter",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:08:56.802Z",
        "valid_at": "2026-02-09T08:08:47.764Z",
        "invalid_at": "2026-02-09T08:28:41.741372Z",
        "expired_at": "2026-02-09T08:29:23.135813Z",
        "episodes": [
          "de9d3f0e-8779-434e-ba6f-c8fea5d2e248",
          "665a9020-8ae7-4b09-a2f5-5871066a6259"
        ]
      },
      {
        "uuid": "0e2fde29-c4c7-4631-9a23-3b771696fa6b",
        "name": "LIKES_POST",
        "fact": "校友群体 liked a post on Reddit about challenges encountered in higher education, specifically relating to dormitory conditions and school administration.",
        "fact_type": "LIKES_POST",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "source_node_name": "校友群体",
        "target_node_name": "Reddit",
        "attributes": {},
        "created_at": "2026-02-09T08:32:21.234Z",
        "valid_at": "2026-02-09T08:31:19.425Z",
        "invalid_at": "2026-02-09T08:34:11.641246Z",
        "expired_at": "2026-02-09T08:35:50.470257Z",
        "episodes": [
          "330e55d1-35c9-4fba-adc8-07c7ba147b3e",
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "0e20c0af-34e7-4269-b7ce-bf2f136c1e93",
        "name": "RELATES_TO",
        "fact": "肖某某 commented on the importance of transparency and fairness regarding the education system, as implied by the context of commenting on 武汉大学's handling.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "target_node_uuid": "7d4273ac-947f-45ac-92e1-fdd1a7d3f03c",
        "source_node_name": "肖某某",
        "target_node_name": "教育体制",
        "attributes": {},
        "created_at": "2026-02-09T08:37:16.03Z",
        "valid_at": "2026-02-09T08:34:23.521Z",
        "invalid_at": "2026-02-09T08:34:49.242435Z",
        "expired_at": "2026-02-09T08:39:56.569358Z",
        "episodes": [
          "9cb918e5-f4d4-45de-ba97-725040df919a"
        ]
      },
      {
        "uuid": "0de8f551-cf3f-401c-bf55-b9b63ed52c95",
        "name": "FEATURED_CONTENT",
        "fact": "The 樱花季的黄牛交易直播 (yellow ticket trading livestream during cherry blossom season) were rapidly spread to the public via short video platforms due to their immediacy and impact.",
        "fact_type": "FEATURED_CONTENT",
        "source_node_uuid": "598826ba-1dea-450b-89de-cf1a69988e65",
        "target_node_uuid": "d4f156e1-8879-4ecd-89fa-78c83b9e9e5b",
        "source_node_name": "短视频平台",
        "target_node_name": "樱花季的黄牛交易",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.78922Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "0da24490-c8f9-4deb-b57a-121e764e50b6",
        "name": "RESPONDS_TO",
        "fact": "NetEase account 'Biguan Luandao' comments on the disciplinary action taken by Wuhan University, calling for an in-depth discussion on the impact of these measures on academic integrity and educational fairness.",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "5a82648e-50bd-4834-8649-513b23d62d39",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "网易号“笔杆论道”",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:07:44.306Z",
        "valid_at": "2026-02-09T08:06:59.173Z",
        "invalid_at": "2026-02-09T08:16:53.814Z",
        "expired_at": "2026-02-09T08:17:04.232Z",
        "episodes": [
          "7585621e-c6b9-46ab-87c8-c47976679a6b",
          "ad7aa1c7-835d-4e6a-91b5-7decf1cf2a93"
        ]
      },
      {
        "uuid": "0d8eb104-ce1b-4496-98ee-6166f89347c9",
        "name": "CAUSES",
        "fact": "The library incident involved a hasty punishment intended to cool down public opinion regarding the school.",
        "fact_type": "CAUSES",
        "source_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "target_node_uuid": "26f8886a-0d16-445c-96fe-54f03e1e658c",
        "source_node_name": "图书馆事件",
        "target_node_name": "学校",
        "attributes": {},
        "created_at": "2026-02-09T07:55:15.039475Z",
        "valid_at": "2026-02-09T07:44:15.203853Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "11732516-af71-4c42-98a3-2802329cb2c9"
        ]
      },
      {
        "uuid": "0d863f8a-5d73-4ce7-b748-81d720391345",
        "name": "INVOLVED_IN",
        "fact": "甲醛 (Formaldehyde) was one of the logistics issues experienced by 武大.",
        "fact_type": "INVOLVED_IN",
        "source_node_uuid": "acb93ef3-3a39-41a9-8a3b-1889032048c7",
        "target_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "source_node_name": "甲醛",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789268Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "0d70b29f-7342-49d4-b628-a12db8e5f1e8",
        "name": "RELATES_TO",
        "fact": "A user commented on the alumni group's post, stating complete support for the call regarding procedural justice.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "64812d7c-ea75-4fde-9fdb-7eabf12bd699",
        "source_node_name": "校友群体",
        "target_node_name": "程序正义",
        "attributes": {},
        "created_at": "2026-02-09T08:40:38.573406Z",
        "valid_at": "2026-02-09T08:34:57.870888Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "174e5139-00f4-4770-82b2-4940ca3a7de2"
        ]
      },
      {
        "uuid": "0d588145-eaa1-40c1-a677-acb004b4eafa",
        "name": "RELATES_TO",
        "fact": "A user comments that transparency and fairness are important when discussing Wuhan University's handling of a situation, which relates to the educational environment.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "target_node_uuid": "9d796c22-e5b1-4392-919e-8e6946c16aa5",
        "source_node_name": "武汉大学",
        "target_node_name": "教育环境",
        "attributes": {},
        "created_at": "2026-02-09T08:38:11.407Z",
        "valid_at": "2026-02-09T08:34:25.05Z",
        "invalid_at": "2026-02-09T08:34:37.125997Z",
        "expired_at": "2026-02-09T08:39:33.674078Z",
        "episodes": [
          "9f3a0ddb-7fff-4a86-b1b6-dee615b067d5"
        ]
      },
      {
        "uuid": "0d4f4c31-446a-4d7f-b291-e6a238e985ab",
        "name": "MAINTAINED_PUNISHMENT_ON",
        "fact": "As of August 21, 2025, the university administration had not revoked the punishment against Xiao Moumou, despite the court ruling.",
        "fact_type": "MAINTAINED_PUNISHMENT_ON",
        "source_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "target_node_uuid": "b24d83e4-eeab-40df-931b-285583435f6e",
        "source_node_name": "武汉大学",
        "target_node_name": "肖某某",
        "attributes": {},
        "created_at": "2026-02-09T07:47:11.683Z",
        "valid_at": "2025-08-21T00:00:00Z",
        "invalid_at": "2026-02-09T08:02:10.583693Z",
        "expired_at": "2026-02-09T08:03:29.227027Z",
        "episodes": [
          "47fb66fa-3cf2-4dff-b56f-18b61d49ead3",
          "9f0263f9-07c7-44d8-96e8-c4e78cb9344f"
        ]
      },
      {
        "uuid": "0d188624-085c-4866-9ce2-931a33ba9e18",
        "name": "RELATES_TO",
        "fact": "学生 strongly supports the discussion related to the 武大甲醛互助文档.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "5c38f129-30a5-452e-9f36-a37a26be760f",
        "target_node_uuid": "e3bb1759-b68f-4978-a16c-ab9a5f98bf63",
        "source_node_name": "学生",
        "target_node_name": "武大甲醛互助文档",
        "attributes": {},
        "created_at": "2026-02-09T08:35:08.39235Z",
        "valid_at": "2026-02-09T08:34:02.859403Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4e8c8096-7190-435d-8df3-af9239b92b91"
        ]
      },
      {
        "uuid": "0c6296d6-ffbd-4cf2-9a53-d13019938b90",
        "name": "RELATES_TO",
        "fact": "肖某某 comments on the discussion regarding the transparency and fairness of Wuhan University's handling of matters.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:34:46.993Z",
        "valid_at": "2026-02-09T08:34:02.071Z",
        "invalid_at": "2026-02-09T08:34:23.52144Z",
        "expired_at": "2026-02-09T08:37:19.960659Z",
        "episodes": [
          "382c218a-518f-40de-84e4-2505ad776a67"
        ]
      },
      {
        "uuid": "0c3264e8-ad17-4ab4-8c30-ee1680d88042",
        "name": "RELATES_TO",
        "fact": "Twitter commented that educational transparency and impartiality are indeed key, and expressed hope that discussions would continue to promote an effective education system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1feb38ec-3957-4590-9e01-765b87870638",
        "target_node_uuid": "20b8438f-d0ae-4567-9649-253724a3d84f",
        "source_node_name": "Twitter",
        "target_node_name": "985滤镜",
        "attributes": {},
        "created_at": "2026-02-09T08:14:54.563Z",
        "valid_at": "2026-02-09T08:14:47.835Z",
        "invalid_at": "2026-02-09T08:28:41.741372Z",
        "expired_at": "2026-02-09T08:29:22.16318Z",
        "episodes": [
          "ea9efa77-d288-4aa5-a5e0-56cfcf0540ab"
        ]
      },
      {
        "uuid": "0bcdc081-7389-4b66-97a8-07fa61bbed06",
        "name": "EXPRESSED_OPINION_ON",
        "fact": "Xiao Moumou questions whether the revocation of the disciplinary action by Wuhan University truly upholds academic justice.",
        "fact_type": "EXPRESSED_OPINION_ON",
        "source_node_uuid": "32b299a3-b143-4f7b-ab46-395f1f43e0e8",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "肖某某",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:04:30.094Z",
        "valid_at": "2026-02-09T08:02:12.906Z",
        "invalid_at": "2026-02-09T08:02:13.686423Z",
        "expired_at": "2026-02-09T08:04:49.480455Z",
        "episodes": [
          "09610c46-f907-4349-98f8-d9ac7360b9ab"
        ]
      },
      {
        "uuid": "0adb3cdd-498e-4153-a257-7c6b62e80e9e",
        "name": "CLARIFIED_POSITION_REGARDING",
        "fact": "Hong Kong Baptist University clarified that Yang Jingyuan actually applied for a Research Assistant position, not a doctoral student position.",
        "fact_type": "CLARIFIED_POSITION_REGARDING",
        "source_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "target_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "source_node_name": "香港浸会大学",
        "target_node_name": "杨景媛",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.582338Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "0a99f080-0a28-4995-9284-4accb9ca97dc",
        "name": "SHARES_CONTENT_FROM",
        "fact": "自媒体转发了普通高校的帖子，内容关于武汉大学撤销对肖某某的处分。",
        "fact_type": "SHARES_CONTENT_FROM",
        "source_node_uuid": "c978e28c-d016-4773-b172-2f22a70b9082",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "自媒体",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:36:09.084179Z",
        "valid_at": "2026-02-09T08:34:12.476952Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a102fa0a-1e4a-439f-ac62-f91fd09bde6d"
        ]
      },
      {
        "uuid": "0a46882c-697a-4940-b9f9-904207ca814d",
        "name": "INVOLVED_IN_CONTROVERSY_WITH",
        "fact": "Yang Jingyuan was rumored to have been admitted as a doctoral student by Hong Kong Baptist University in the early stages of the incident.",
        "fact_type": "INVOLVED_IN_CONTROVERSY_WITH",
        "source_node_uuid": "93989e5d-2a66-4a31-8d40-29c23fbb51df",
        "target_node_uuid": "c66973b2-73c5-45cd-864a-faad56ceaec3",
        "source_node_name": "杨景媛",
        "target_node_name": "香港浸会大学",
        "attributes": {},
        "created_at": "2026-02-09T07:49:37.582258Z",
        "valid_at": null,
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "988292a5-3a79-41bd-a47b-92e8bd0c238f"
        ]
      },
      {
        "uuid": "09d30dc0-5e66-482b-b3af-ea204f55be41",
        "name": "RELATES_TO",
        "fact": "公众 advocates for improving public trust and sense of participation regarding the educational system.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "a8b30709-00b7-43b6-9846-0a21284cce96",
        "target_node_uuid": "dd85cd97-1f1f-42c2-aeb5-17604b2309d5",
        "source_node_name": "公众",
        "target_node_name": "教育制度",
        "attributes": {},
        "created_at": "2026-02-09T08:39:52.790612Z",
        "valid_at": "2026-02-09T08:34:49.242435Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "c0d322c4-526f-4fc9-bd4c-a27494894169"
        ]
      },
      {
        "uuid": "08b1d549-9c96-4a58-a66f-e516b7a652f8",
        "name": "RESPONDS_TO",
        "fact": "外媒评论武汉大学撤销处分是推进高等教育公平和透明的重要一步。",
        "fact_type": "RESPONDS_TO",
        "source_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "target_node_uuid": "24355587-62e1-456b-8d1a-86110b4583a2",
        "source_node_name": "外媒",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:32:55.159647Z",
        "valid_at": "2026-02-09T08:31:20.212112Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "a9956c1f-a116-4c2b-82d7-a823d68c2d85"
        ]
      },
      {
        "uuid": "07cd0e8c-ddb3-4cd9-bf3c-d9dd5f809dca",
        "name": "CRITICIZES",
        "fact": "The national public opinion field, represented by first-tier cities, focuses on rights protection and questioning the system regarding Wuhan University.",
        "fact_type": "CRITICIZES",
        "source_node_uuid": "ba11487c-fbee-4eef-b821-f1168063ed0d",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "全国舆论场",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927154Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "07ccd985-c674-4ed7-ae78-7b46ada8c8f9",
        "name": "RISK_OF_MISINTERPRETATION_BY",
        "fact": "The entertainment-focused expression style of Bilibili (B站) carries the risk of being misinterpreted by foreign media (外媒), potentially causing international reputation risks.",
        "fact_type": "RISK_OF_MISINTERPRETATION_BY",
        "source_node_uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "target_node_uuid": "acf9b4e4-62e1-40e8-8f16-3700699c875f",
        "source_node_name": "B站",
        "target_node_name": "外媒",
        "attributes": {},
        "created_at": "2026-02-09T07:57:03.179129Z",
        "valid_at": "2025-11-28T18:16:00Z",
        "invalid_at": "2026-02-09T07:44:06.146Z",
        "expired_at": "2026-02-09T07:58:02.767899Z",
        "episodes": [
          "85d88f7e-7b9d-48b3-b49d-2fa0d3cc3e33"
        ]
      },
      {
        "uuid": "075ad065-d056-4b24-9adc-50a0be8e046a",
        "name": "RELATES_TO",
        "fact": "分析师论坛 commented that discussion regarding Wuhan University's handling of an incident should focus on the transparency and fairness of the process.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "356db84e-b1ea-43af-823f-12876585aed5",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "分析师论坛",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:10:39.836Z",
        "valid_at": "2026-02-09T08:10:32.036Z",
        "invalid_at": "2026-02-09T08:16:53.814Z",
        "expired_at": "2026-02-09T08:26:17.011116Z",
        "episodes": [
          "52e781c4-505c-41d8-931a-875c980cc8bc"
        ]
      },
      {
        "uuid": "05feec9f-76c5-4bd1-9f4b-b51fad6e159d",
        "name": "PROVIDES_DATA_OR_REPORTING",
        "fact": "Jingbao is listed as an authoritative media and data source.",
        "fact_type": "PROVIDES_DATA_OR_REPORTING",
        "source_node_uuid": "aaabfaf1-8570-48d8-8af1-a96f3e3a4ce8",
        "target_node_uuid": "31417752-d972-4b0e-90ec-dcde30230413",
        "source_node_name": "京报网",
        "target_node_name": "武汉大学",
        "attributes": {},
        "created_at": "2026-02-09T08:02:22.453593Z",
        "valid_at": "2025-11-28T00:00:00Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "0f8ced82-9b49-4cb8-8b29-eb8914158b44"
        ]
      },
      {
        "uuid": "05ece3f4-be39-4318-8094-2bab47d49636",
        "name": "RELATES_TO",
        "fact": "学校 responded to discussions, emphasizing the importance of education fairness and transparency, and appreciating the interaction.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "1b089e68-aacf-47b1-a11a-ad7b61b575ee",
        "target_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "source_node_name": "学校",
        "target_node_name": "ChatGPT",
        "attributes": {},
        "created_at": "2026-02-09T08:11:15.87Z",
        "valid_at": "2026-02-09T08:10:40.344Z",
        "invalid_at": "2026-02-09T08:16:53.81413Z",
        "expired_at": "2026-02-09T08:17:03.805017Z",
        "episodes": [
          "751169aa-e6db-4392-8040-d6ea7b4ee1a6"
        ]
      },
      {
        "uuid": "055db856-3cf7-42c7-8c1a-79c3d888b335",
        "name": "SHARED_CONTENT_FROM",
        "fact": "ChatGPT forwarded the post from 普通高校 concerning Wuhan University's official announcement to revoke 肖某某's disciplinary action.",
        "fact_type": "SHARED_CONTENT_FROM",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "e5d625b2-4b81-4c7a-a167-105ade1e0178",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:04:47.823Z",
        "valid_at": "2026-02-09T08:02:13.686Z",
        "invalid_at": "2026-02-09T08:05:22.060789Z",
        "expired_at": "2026-02-09T08:06:00.932567Z",
        "episodes": [
          "888cbd18-65e9-4618-98f1-27bce9b56938"
        ]
      },
      {
        "uuid": "052da05f-2f49-4d84-9000-da574434dd2e",
        "name": "POST_MARKET_ROLE",
        "fact": "B站 (Bilibili) plays a post-market role in 'deconstructing' public opinion events like the 图书馆事件 (library incident) through entertainment and gamification.",
        "fact_type": "POST_MARKET_ROLE",
        "source_node_uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "target_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "source_node_name": "B站",
        "target_node_name": "图书馆事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.789295Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "04d8136c-3294-4535-b6ee-8c41f6ae25cd",
        "name": "PRIMARY_PLATFORM_FOR",
        "fact": "Overseas alumni and students utilize Reddit as a platform for discussion and criticism.",
        "fact_type": "PRIMARY_PLATFORM_FOR",
        "source_node_uuid": "c254545e-26a6-47c4-b46d-385be8454242",
        "target_node_uuid": "88e650f4-6ba9-4c6e-94a3-5085dc53b71e",
        "source_node_name": "Reddit",
        "target_node_name": "985高校",
        "attributes": {},
        "created_at": "2026-02-09T07:47:08.927209Z",
        "valid_at": "2026-02-09T07:44:07.481059Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "3b43d660-1ed9-439c-a15b-d82dd7738af4"
        ]
      },
      {
        "uuid": "04a70e1a-f98d-4d79-a67e-8ef0e434d3d6",
        "name": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "fact": "Bilibili (B站) should be used for visual and personified communication, potentially through live broadcasts involving the Principal or student representatives.",
        "fact_type": "SHOULD_BE_USED_FOR_COMMUNICATION",
        "source_node_uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "target_node_uuid": "691d0a3a-a7f6-4bc7-b1fd-be6d7c2c588c",
        "source_node_name": "B站",
        "target_node_name": "危机管理小组",
        "attributes": {},
        "created_at": "2026-02-09T08:00:15.478105Z",
        "valid_at": "2026-02-09T07:44:22.894136Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "d87a09bb-8d01-443d-8ef2-515bfbe6c0fd"
        ]
      },
      {
        "uuid": "04734b14-c9b8-4702-925b-1bccb712cbdc",
        "name": "SHOULD_ABANDON_STRATEGY",
        "fact": "Wuhan University must abandon the old script of 'control-response' and move towards a new paradigm of 'transparency-co-governance'.",
        "fact_type": "SHOULD_ABANDON_STRATEGY",
        "source_node_uuid": "b367745e-a12a-4202-8b33-a725edc242b1",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "武汉大学",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402Z",
        "valid_at": "2026-02-09T07:44:04.856Z",
        "invalid_at": "2026-02-09T07:44:19.039347Z",
        "expired_at": "2026-02-09T07:58:40.025497Z",
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "040d6667-bfff-42ac-972b-4efe55ed4d1e",
        "name": "RELATES_TO",
        "fact": "ChatGPT commented on a post from 普通高校 regarding Wuhan University's decision to revoke the disciplinary action against Xiao Moumou.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4b8c5ffe-2c63-4278-b4e1-5c3d870cb682",
        "target_node_uuid": "893f7fd4-b917-46a1-9088-b1cf8753c02c",
        "source_node_name": "ChatGPT",
        "target_node_name": "普通高校",
        "attributes": {},
        "created_at": "2026-02-09T08:24:21.382064Z",
        "valid_at": "2026-02-09T08:23:46.884192Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "152a2509-c450-4a86-8ee5-725c473e9e5b"
        ]
      },
      {
        "uuid": "03bae4d8-fcf7-448a-a7b5-cadde986c05b",
        "name": "LIKES_POST_FROM",
        "fact": "The Alumni Group liked the non-provincial netizen's post concerning educational equity and procedural justice.",
        "fact_type": "LIKES_POST_FROM",
        "source_node_uuid": "77b3574d-6d83-4e46-a866-a480210ac99b",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "校友群体",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818527Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      },
      {
        "uuid": "024aff3b-8ce9-4665-b2dc-975305bb7a7d",
        "name": "IS_PART_OF_GENERATION",
        "fact": "Z世代 are in-school undergraduate students participating as main players in public opinion events.",
        "fact_type": "IS_PART_OF_GENERATION",
        "source_node_uuid": "e08f9b54-4272-46e2-80a4-d85aa95c7a95",
        "target_node_uuid": "98b8a07c-82d1-46e0-82d8-75322c4d7345",
        "source_node_name": "Z世代",
        "target_node_name": "在校本科生",
        "attributes": {},
        "created_at": "2026-02-09T07:56:17.195Z",
        "valid_at": "2026-02-09T07:44:16.475Z",
        "invalid_at": "2026-02-09T08:31:01.109253Z",
        "expired_at": "2026-02-09T08:31:16.434007Z",
        "episodes": [
          "59c62841-9777-45b7-892d-7102dc4d5323"
        ]
      },
      {
        "uuid": "01a8f5da-ae40-4da6-b47c-83ad2f1b16af",
        "name": "EXAMPLE_CONTENT",
        "fact": "The post titled '《图书馆副本攻略》' ('Library Instance Guide') is an example of content on B站 related to the 图书馆事件.",
        "fact_type": "EXAMPLE_CONTENT",
        "source_node_uuid": "23f01ebb-828d-4e9b-a191-19ab2be8636f",
        "target_node_uuid": "aff42ab5-a752-4554-b81f-2d5edddb4eac",
        "source_node_name": "B站",
        "target_node_name": "图书馆事件",
        "attributes": {},
        "created_at": "2026-02-09T07:45:49.78932Z",
        "valid_at": "2026-02-09T07:44:06.146198Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "8dbc90aa-249e-4974-93f3-5ed506927e65"
        ]
      },
      {
        "uuid": "01a89603-6e96-477b-823e-ca5f17d828e9",
        "name": "INVOLVED_IN_CONFLICT",
        "fact": "Public opinion disputes evolved into a complex game involving alumni against the school administration.",
        "fact_type": "INVOLVED_IN_CONFLICT",
        "source_node_uuid": "7996ce66-486a-4140-991f-cab43aae7efc",
        "target_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "source_node_name": "大学精神",
        "target_node_name": "校方",
        "attributes": {},
        "created_at": "2026-02-09T07:44:59.402353Z",
        "valid_at": "2026-02-09T07:44:04.856845Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "5996644c-40bc-4946-99d3-c86eec0c4075"
        ]
      },
      {
        "uuid": "018b19cc-6c9a-4409-9337-e4ad5ecd337c",
        "name": "ACTS_AS_CATALYST_FOR",
        "fact": "校方的应对模式成为二次舆情爆发的催化剂",
        "fact_type": "ACTS_AS_CATALYST_FOR",
        "source_node_uuid": "fe83e37e-38a2-441c-a5c8-7690537cbddc",
        "target_node_uuid": "58b6e40e-cc06-4b22-8cf9-11278dbf02b6",
        "source_node_name": "校方",
        "target_node_name": "二次舆情",
        "attributes": {},
        "created_at": "2026-02-09T07:44:11.691Z",
        "valid_at": "2026-02-09T07:44:03.55Z",
        "invalid_at": "2026-02-09T07:44:04.856845Z",
        "expired_at": "2026-02-09T07:45:25.733391Z",
        "episodes": [
          "1ca36bc8-50e5-4a76-b864-51f6c3b9d349"
        ]
      },
      {
        "uuid": "0138c09c-f531-403e-935a-d7d8be4bb425",
        "name": "QUESTIONED_AUTHORITY_OF",
        "fact": "Netizens questioned the reasonableness of the long-term vehicle access authorization granted by the university to an external person.",
        "fact_type": "QUESTIONED_AUTHORITY_OF",
        "source_node_uuid": "3006e692-919d-4d79-a090-5842c269b7af",
        "target_node_uuid": "3b40c70e-eadd-49ae-af99-0322bcf31793",
        "source_node_name": "网民",
        "target_node_name": "高校",
        "attributes": {},
        "created_at": "2026-02-09T07:50:27.343139Z",
        "valid_at": "2026-02-09T07:44:12.615466Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "4618d72a-9720-486b-bba3-b17aa97f14b5"
        ]
      },
      {
        "uuid": "0097ad49-58c3-4ccb-a09f-449289bd750b",
        "name": "RELATES_TO",
        "fact": "The Graduate Student commented on the non-provincial netizen's post, connecting educational equity with social progress and calling for more transparency and fairness in education.",
        "fact_type": "RELATES_TO",
        "source_node_uuid": "4f78e10d-5661-45c2-975a-05b349380747",
        "target_node_uuid": "6fd826bb-2993-41cd-8813-991a6fe20f93",
        "source_node_name": "硕博",
        "target_node_name": "外省网民",
        "attributes": {},
        "created_at": "2026-02-09T08:35:46.818573Z",
        "valid_at": "2026-02-09T08:34:11.641246Z",
        "invalid_at": null,
        "expired_at": null,
        "episodes": [
          "fc308642-b2d3-463c-9823-466a19a08156"
        ]
      }
    ],
    "node_count": 245,
    "edge_count": 622
  }
}
