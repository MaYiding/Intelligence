"""运行上下文：一次运行一行记录，带着各子步状态与用量。

阶段顺序固定（与前端 Step 1 的子步一致）：
    ingest 语料登记 → segment 事件抽取 → merge 事件合并 → extract 信息抽取 → gate 入库判定 → graph 情报网络图

每个阶段统计三类条目：
    items_new     这次真正算了（其中模型请求可能仍命中缓存，不花钱）
    items_hit     输入、模型、参数都没变，直接沿用上次产物，没有计算
    items_failed  计算失败
"""

from __future__ import annotations

import json
import subprocess
import threading
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone

from .replay import new_id
from .store.db import DB
from .usage import summarize

PIPELINE_STAGES = [
    ("ingest", "语料登记"),
    ("segment", "事件抽取"),
    ("merge", "事件合并"),
    ("extract", "信息抽取"),
    ("gate", "入库判定"),
]


def now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds")


def code_version() -> str | None:
    """代码版本：git 短哈希，工作区有未提交改动时加 +dirty。运行记录里带上它，重放时可对照。"""
    try:
        rev = subprocess.run(["git", "rev-parse", "--short", "HEAD"], capture_output=True, text=True, timeout=5)
        if rev.returncode != 0:
            return None
        dirty = subprocess.run(["git", "status", "--porcelain"], capture_output=True, text=True, timeout=10)
        return rev.stdout.strip() + ("+dirty" if dirty.stdout.strip() else "")
    except Exception:  # noqa: BLE001 没有 git 或超时都不影响运行
        return None


@dataclass
class StageState:
    key: str
    name: str
    status: str = "pending"      # pending | running | completed | failed
    progress: float = 0.0        # 0–100
    detail: str = ""             # 正在进行时的当前消息
    summary: str = ""            # 完成后的一句话结果
    stats: dict = field(default_factory=dict)
    items_new: int = 0
    items_hit: int = 0
    items_failed: int = 0

    def as_dict(self) -> dict:
        return asdict(self)


class RunContext:
    """一次运行。流水线各阶段通过它更新子步状态；模型网关通过它把请求记进用量账本。"""

    def __init__(self, db: DB, *, project_id: str | None, kind: str):
        self.db = db
        self.run_id = new_id("run")
        self.project_id = project_id
        self.kind = kind
        self.started_at = now()
        self.status = "running"
        self.error: str | None = None
        self.corpus_hash: str | None = None
        self.config_hash: str | None = None
        self.code_version = code_version()
        self.lock = threading.RLock()
        self.stages: dict[str, StageState] = {k: StageState(k, n) for k, n in PIPELINE_STAGES}
        self._persist(insert=True)

    # ---- 状态更新 ----
    def stage(self, key: str) -> StageState:
        return self.stages[key]

    def update(self, key: str, **fields) -> None:
        """更新某个子步并落库。status='running' 时把其它子步的 running 清掉（同一时刻只有一个在进行）。"""
        with self.lock:
            st = self.stages[key]
            for name, value in fields.items():
                setattr(st, name, value)
            if fields.get("status") == "running":
                for other in self.stages.values():
                    if other is not st and other.status == "running":
                        other.status = "pending"
            self._persist()

    def set_input_fingerprints(self, *, corpus_hash: str, config_hash: str) -> None:
        with self.lock:
            self.corpus_hash = corpus_hash
            self.config_hash = config_hash
            self._persist()

    def finish(self, status: str, error: str | None = None) -> None:
        with self.lock:
            self.status = status
            self.error = error
            for st in self.stages.values():
                if st.status == "running":
                    st.status = "failed" if status == "failed" else "completed"
            self._persist(finished=True)

    def _stats_json(self) -> str:
        return json.dumps({k: st.as_dict() for k, st in self.stages.items()}, ensure_ascii=False)

    def _persist(self, *, insert: bool = False, finished: bool = False) -> None:
        stats = self._stats_json()
        if insert:
            self.db.execute(
                "INSERT INTO runs (run_id, project_id, kind, status, started_at, finished_at, corpus_hash, config_hash, code_version, stats, error) "
                "VALUES (?,?,?,?,?,NULL,?,?,?,?,NULL)",
                (self.run_id, self.project_id, self.kind, self.status, self.started_at,
                 self.corpus_hash, self.config_hash, self.code_version, stats),
            )
            return
        self.db.execute(
            "UPDATE runs SET status=?, finished_at=?, corpus_hash=?, config_hash=?, stats=?, error=? WHERE run_id=?",
            (self.status, now() if finished else None, self.corpus_hash, self.config_hash, stats, self.error, self.run_id),
        )

    # ---- 给接口用的视图 ----
    def snapshot(self) -> dict:
        """各子步状态 + 当前消息 + 本次运行的用量汇总。"""
        with self.lock:
            stages = [st.as_dict() for st in self.stages.values()]
        current = next((st for st in stages if st["status"] == "running"), None)
        message = current["detail"] if current else (
            "处理失败" if self.status == "failed" else "处理完成"
        )
        return {
            "run_id": self.run_id,
            "status": self.status,
            "current_message": message,
            "stages": stages,
            "usage": summarize(self.db, run_id=self.run_id),
        }
