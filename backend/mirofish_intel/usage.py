"""用量账本的汇总查询：按阶段 / 模型统计新请求、缓存命中、token 与费用。"""

from __future__ import annotations

import json

from .store.db import DB

# 三个汇总口径共用同一组度量列
_METRICS = (
    "COALESCE(SUM(CASE WHEN cached=0 THEN 1 ELSE 0 END), 0) AS new_requests, "
    "COALESCE(SUM(CASE WHEN cached=1 THEN 1 ELSE 0 END), 0) AS cached_requests, "
    "COALESCE(SUM(prompt_tokens), 0) AS prompt_tokens, "
    "COALESCE(SUM(completion_tokens), 0) AS completion_tokens, "
    "COALESCE(SUM(cost_usd), 0) AS cost_usd"
)


def _scope(run_id: str | None, project_id: str | None) -> tuple[str, tuple]:
    where, params = [], []
    if run_id:
        where.append("run_id = ?")
        params.append(run_id)
    if project_id:
        where.append("run_id IN (SELECT run_id FROM runs WHERE project_id = ?)")
        params.append(project_id)
    return (("WHERE " + " AND ".join(where)) if where else ""), tuple(params)


def _clean(rows: list) -> list[dict]:
    return [
        {k: (round(v, 8) if isinstance(v, float) else v) for k, v in dict(r).items()}
        for r in rows
    ]


def summarize(db: DB, *, run_id: str | None = None, project_id: str | None = None) -> dict:
    """返回 { totals, by_stage, by_model }。

    new_requests      真正发到模型的请求数
    cached_requests   命中缓存的请求数（没有发出去，不计费）
    """
    clause, params = _scope(run_id, project_id)
    totals = db.all(f"SELECT {_METRICS} FROM usage_ledger {clause}", params)
    by_stage = db.all(f"SELECT stage, {_METRICS} FROM usage_ledger {clause} GROUP BY stage ORDER BY stage", params)
    by_model = db.all(
        f"SELECT provider, model, {_METRICS} FROM usage_ledger {clause} GROUP BY provider, model ORDER BY provider, model",
        params,
    )
    return {"totals": _clean(totals)[0], "by_stage": _clean(by_stage), "by_model": _clean(by_model)}


def recent_runs(db: DB, *, project_id: str | None = None, limit: int = 20) -> list[dict]:
    """最近的运行记录：输入指纹、代码版本、各阶段的新增 / 命中 / 失败。"""
    where, params = ("WHERE project_id = ?", (project_id,)) if project_id else ("", ())
    out = []
    for r in db.all(f"SELECT * FROM runs {where} ORDER BY started_at DESC LIMIT ?", (*params, limit)):
        d = dict(r)
        stats = json.loads(d.pop("stats") or "{}")
        d["stages"] = {
            key: {k: v for k, v in st.items() if k in ("status", "items_new", "items_hit", "items_failed", "summary")}
            for key, st in stats.items()
        }
        out.append(d)
    return out
