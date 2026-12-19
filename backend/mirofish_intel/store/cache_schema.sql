-- 模型缓存库 model_cache.db 的表结构。

-- 一次模型请求一行。request_key = sha256(provider, model, url, 请求体)：
-- 模型、参数、输入完全相同才是同一个 key，所以重放与增量都不会重复调用模型。
CREATE TABLE IF NOT EXISTS model_calls (
    request_key        TEXT PRIMARY KEY,
    provider           TEXT NOT NULL,
    model              TEXT NOT NULL,     -- 请求里写的模型 ID
    resolved_model     TEXT,              -- 服务端实际使用的版本（响应里带回）
    stage              TEXT NOT NULL,
    request_bytes      INTEGER NOT NULL,
    response           TEXT NOT NULL,     -- JSON
    prompt_tokens      INTEGER,
    completion_tokens  INTEGER,
    cost_usd           REAL,
    latency_ms         INTEGER,
    created_at         TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_model_calls_stage ON model_calls(stage, created_at);
CREATE INDEX IF NOT EXISTS idx_model_calls_created ON model_calls(created_at);
