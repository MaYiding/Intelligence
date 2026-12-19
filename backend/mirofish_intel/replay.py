"""指纹与产物存储：可重放、可增量的基础。

思路：每个条目在每个阶段有一个 work_key——
    work_key = 指纹(阶段版本, 模型 ID, 参数, 提示词版本, 条目内容, 上游条目的 work_key)
输入、模型、参数、提示词任意一样变了，work_key 才会变；没变就直接沿用上次的产物。
"""

from __future__ import annotations

import hashlib
import json
import uuid
from typing import Any

from .store.db import DB


def canonical(obj: Any) -> str:
    """规范化 JSON：键排序、无多余空白，保证同样的内容得到同样的字节。"""
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"), default=str)


def fp(*parts: Any, length: int = 32) -> str:
    """内容指纹：sha256(规范化 JSON)，默认取前 32 位十六进制。"""
    return hashlib.sha256(canonical(list(parts)).encode("utf-8")).hexdigest()[:length]


def new_id(prefix: str) -> str:
    """运行、任务、项目的 ID：不要求可重放，用随机 uuid。"""
    return f"{prefix}_{uuid.uuid4().hex[:20]}"


def work_key(stage_version: str, model_ids: Any, params: Any, content: Any, deps: Any = ()) -> str:
    """条目在某阶段的 work_key。deps 是上游条目的 work_key，上游变了这里才会变。"""
    return fp("work", stage_version, model_ids, params, content, list(deps))


class ArtifactStore:
    """artifacts 表的读写：(stage, item_id) → (work_key, payload)。"""

    def __init__(self, db: DB):
        self.db = db

    def get(self, stage: str, item_id: str):
        return self.db.one("SELECT * FROM artifacts WHERE stage=? AND item_id=?", (stage, item_id))

    def payload(self, stage: str, item_id: str) -> dict | None:
        row = self.get(stage, item_id)
        return None if row is None else json.loads(row["payload"])

    def keys(self, stage: str) -> dict[str, str]:
        """某个阶段全部条目的 work_key，用于批量比对。"""
        return {r["item_id"]: r["work_key"] for r in self.db.all(
            "SELECT item_id, work_key FROM artifacts WHERE stage=? AND status='done'", (stage,))}

    def put(self, stage: str, item_id: str, key: str, payload: dict, *, status: str = "done", error: str | None = None) -> None:
        from .run import now
        ts = now()
        self.db.execute(
            "INSERT INTO artifacts (stage, item_id, work_key, status, payload, error, created_at, updated_at) "
            "VALUES (?,?,?,?,?,?,?,?) "
            "ON CONFLICT(stage, item_id) DO UPDATE SET work_key=excluded.work_key, status=excluded.status, "
            "payload=excluded.payload, error=excluded.error, updated_at=excluded.updated_at",
            (stage, item_id, key, status, canonical(payload), error, ts, ts),
        )
