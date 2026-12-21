-- 主库 intel.db 的表结构。全部 IF NOT EXISTS，启动时执行一遍即可升级。

-- ============ 语料 ============
-- 文章（内容寻址：doc_id = 指纹(url, title, content_hash)）。同一篇文章重复导入只留一份。
CREATE TABLE IF NOT EXISTS corpus_docs (
    doc_id        TEXT PRIMARY KEY,
    company_slug  TEXT,                -- 所属企业代号；上传的材料为 NULL
    url           TEXT,
    title         TEXT NOT NULL,
    source_name   TEXT,
    language      TEXT,
    published_at  TEXT,                -- 原始时间字符串，例如 2026-09-05T10:00:00+08:00
    fetched_at    TEXT,
    content       TEXT NOT NULL,
    content_hash  TEXT NOT NULL,       -- sha256(规范化正文)
    origin        TEXT NOT NULL,       -- corpus | upload
    file_name     TEXT,
    created_at    TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_docs_company_time ON corpus_docs(company_slug, published_at);
CREATE INDEX IF NOT EXISTS idx_docs_hash ON corpus_docs(content_hash);

-- 项目引用了哪些文章 / 企业（流水线按项目取语料）
CREATE TABLE IF NOT EXISTS project_docs (
    project_id  TEXT NOT NULL,
    doc_id      TEXT NOT NULL,
    PRIMARY KEY (project_id, doc_id)
);
CREATE TABLE IF NOT EXISTS project_companies (
    project_id   TEXT NOT NULL,
    company_slug TEXT NOT NULL,
    PRIMARY KEY (project_id, company_slug)
);

-- ============ 流水线产物 ============
-- 各阶段产物：一行一个条目。work_key 相同 ⇒ 上游输入、模型、参数、提示词都没变，不必重算。
CREATE TABLE IF NOT EXISTS artifacts (
    stage       TEXT NOT NULL,
    item_id     TEXT NOT NULL,
    work_key    TEXT NOT NULL,
    status      TEXT NOT NULL,        -- done | failed
    payload     TEXT NOT NULL,        -- JSON
    error       TEXT,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL,
    PRIMARY KEY (stage, item_id)
);

-- 事件段（一段一事件）。segment_id = 指纹(doc_id, 序号, 段文本)
CREATE TABLE IF NOT EXISTS segments (
    segment_id    TEXT PRIMARY KEY,
    doc_id        TEXT NOT NULL,
    company_slug  TEXT,
    idx           INTEGER NOT NULL,   -- 在文章里的序号，从 1 开始
    title         TEXT NOT NULL,
    text          TEXT NOT NULL,
    content_hash  TEXT NOT NULL,
    sent_from     INTEGER NOT NULL,   -- 起止句号（含）
    sent_to       INTEGER NOT NULL,
    cut_prob      REAL,               -- 「这一段开始了新事件」的判定概率；首段为 1
    published_at  TEXT,
    work_key      TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_segments_doc ON segments(doc_id);
CREATE INDEX IF NOT EXISTS idx_segments_order ON segments(published_at, segment_id);

-- 事件 = 合并后的同一事件的所有事件段。event_id = 指纹(最早成员段)
CREATE TABLE IF NOT EXISTS events (
    event_id      TEXT PRIMARY KEY,
    company_slug  TEXT,
    title         TEXT NOT NULL,
    summary       TEXT,
    event_type    TEXT,
    time_lower    TEXT,
    time_upper    TEXT,
    member_count  INTEGER NOT NULL,
    leader_seg    TEXT NOT NULL,      -- 最早成员段，簇的身份
    created_at    TEXT NOT NULL,
    updated_at    TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_events_company ON events(company_slug, time_lower);

-- 事件段的归并决定（可解释：概率、候选、证据）
CREATE TABLE IF NOT EXISTS event_members (
    segment_id     TEXT PRIMARY KEY,
    event_id       TEXT NOT NULL,
    doc_id         TEXT NOT NULL,
    attach_to      TEXT,              -- 归并到的簇首段；新建事件为 NULL
    prob           REAL,              -- 判为同一事件的概率
    p_new_event    REAL,              -- 「是另一事件」的概率
    candidate_count INTEGER NOT NULL,
    evidence       TEXT NOT NULL,     -- JSON：候选列表与各自概率、词面相似度、时间差
    reason         TEXT NOT NULL,     -- 一句话的人读解释
    decided_at     TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_members_event ON event_members(event_id);

-- 实体与提及
CREATE TABLE IF NOT EXISTS entities (
    entity_id     TEXT PRIMARY KEY,   -- 指纹(类型, 规范名)
    name          TEXT NOT NULL,
    type          TEXT NOT NULL,
    company_slug  TEXT,
    created_at    TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS entity_mentions (
    mention_id    TEXT PRIMARY KEY,
    event_id      TEXT NOT NULL,
    entity_id     TEXT NOT NULL,
    surface       TEXT NOT NULL,      -- 原文写法
    confidence    REAL,
    asserted_by   TEXT NOT NULL,      -- rules | gen | jev
    evidence      TEXT                -- JSON：原文依据
);
CREATE INDEX IF NOT EXISTS idx_mentions_event ON entity_mentions(event_id);
CREATE INDEX IF NOT EXISTS idx_mentions_entity ON entity_mentions(entity_id);

-- 关系（实体—实体、实体—事件、事件—来源）
CREATE TABLE IF NOT EXISTS relations (
    relation_id   TEXT PRIMARY KEY,
    event_id      TEXT NOT NULL,      -- 关系来自哪个事件的抽取；图上的边挂在事件上
    src_type      TEXT NOT NULL,
    src_id        TEXT NOT NULL,
    dst_type      TEXT NOT NULL,
    dst_id        TEXT NOT NULL,
    name          TEXT NOT NULL,
    fact          TEXT NOT NULL,
    confidence    REAL,
    asserted_by   TEXT NOT NULL,
    evidence      TEXT
);
CREATE INDEX IF NOT EXISTS idx_relations_event ON relations(event_id);
CREATE INDEX IF NOT EXISTS idx_relations_src ON relations(src_type, src_id);
CREATE INDEX IF NOT EXISTS idx_relations_dst ON relations(dst_type, dst_id);

-- 来源（媒体 / 官网）
CREATE TABLE IF NOT EXISTS sources (
    source_id     TEXT PRIMARY KEY,
    name          TEXT NOT NULL,
    company_slug  TEXT
);

-- 入库判定
CREATE TABLE IF NOT EXISTS gate_decisions (
    event_id      TEXT PRIMARY KEY,
    admitted      INTEGER NOT NULL,
    score         REAL NOT NULL,
    threshold     REAL NOT NULL,
    criteria      TEXT NOT NULL,      -- JSON：各维度得分
    reason        TEXT NOT NULL,
    work_key      TEXT NOT NULL,
    decided_at    TEXT NOT NULL
);

-- ============ 项目、任务、运行、用量 ============
CREATE TABLE IF NOT EXISTS projects (
    project_id           TEXT PRIMARY KEY,
    name                 TEXT NOT NULL,
    requirement          TEXT,
    status               TEXT NOT NULL,   -- created | intel_running | intel_completed | graph_building | graph_completed | failed
    graph_id             TEXT,
    graph_build_task_id  TEXT,
    last_run_id          TEXT,
    error                TEXT,
    created_at           TEXT NOT NULL,
    updated_at           TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tasks (
    task_id      TEXT PRIMARY KEY,
    project_id   TEXT,
    kind         TEXT NOT NULL,        -- intel | graph
    status       TEXT NOT NULL,        -- pending | processing | completed | failed
    progress     REAL NOT NULL DEFAULT 0,
    message      TEXT,
    result       TEXT,                 -- JSON
    error        TEXT,
    created_at   TEXT NOT NULL,
    updated_at   TEXT NOT NULL
);

-- 每次运行一行：输入指纹、配置指纹、代码版本、各阶段统计
CREATE TABLE IF NOT EXISTS runs (
    run_id        TEXT PRIMARY KEY,
    project_id    TEXT,
    kind          TEXT NOT NULL,
    status        TEXT NOT NULL,       -- running | completed | failed
    started_at    TEXT NOT NULL,
    finished_at   TEXT,
    corpus_hash   TEXT,
    config_hash   TEXT,
    code_version  TEXT,
    stats         TEXT,                -- JSON：各阶段的新增 / 命中 / 失败与子步状态
    error         TEXT
);

-- 用量账本：每一次模型请求一行（缓存命中也记，cached=1，不计费）
CREATE TABLE IF NOT EXISTS usage_ledger (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    run_id           TEXT,
    stage            TEXT NOT NULL,
    provider         TEXT NOT NULL,
    model            TEXT NOT NULL,
    resolved_model   TEXT,
    cached           INTEGER NOT NULL DEFAULT 0,
    prompt_tokens    INTEGER NOT NULL DEFAULT 0,
    completion_tokens INTEGER NOT NULL DEFAULT 0,
    cost_usd         REAL NOT NULL DEFAULT 0,
    latency_ms       INTEGER,
    created_at       TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_usage_run ON usage_ledger(run_id);
CREATE INDEX IF NOT EXISTS idx_usage_stage ON usage_ledger(stage, created_at);

-- 情报网络图快照：graph_id = 指纹(入库事件的工作键集合 + 图参数)，状态不变则 id 不变
CREATE TABLE IF NOT EXISTS graph_snapshots (
    graph_id     TEXT PRIMARY KEY,
    project_id   TEXT NOT NULL,
    node_count   INTEGER NOT NULL,
    edge_count   INTEGER NOT NULL,
    event_count  INTEGER NOT NULL,
    data         TEXT NOT NULL,        -- JSON：nodes / edges（与 MiroFish 图谱结构一致）
    params_hash  TEXT NOT NULL,
    created_at   TEXT NOT NULL
);

-- Assignments are scoped to a project and a merge configuration. They survive retries and append-only imports.
CREATE TABLE IF NOT EXISTS project_assignments (
    project_id TEXT NOT NULL,
    scope TEXT NOT NULL,
    segment_id TEXT NOT NULL,
    payload TEXT NOT NULL,
    PRIMARY KEY (project_id, scope, segment_id)
);

CREATE TABLE IF NOT EXISTS simulations (
    simulation_id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL,
    graph_id TEXT NOT NULL,
    status TEXT NOT NULL,
    rounds INTEGER NOT NULL,
    profiles TEXT NOT NULL,
    error TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS simulation_turns (
    simulation_id TEXT NOT NULL,
    round INTEGER NOT NULL,
    agent_id TEXT NOT NULL,
    payload TEXT NOT NULL,
    PRIMARY KEY (simulation_id, round, agent_id)
);

CREATE TABLE IF NOT EXISTS simulation_plans (
    simulation_id TEXT PRIMARY KEY,
    status TEXT NOT NULL,
    payload TEXT,
    error TEXT
);

CREATE TABLE IF NOT EXISTS reports (
    report_id TEXT PRIMARY KEY,
    simulation_id TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL,
    payload TEXT,
    error TEXT
);

-- In-flight results are separate from the last completed, readable report.
CREATE TABLE IF NOT EXISTS report_progress (
    report_id TEXT PRIMARY KEY REFERENCES reports(report_id),
    progress TEXT NOT NULL
);
