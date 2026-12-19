"""SQLite 访问层：两份库文件，全部访问经由一把锁串行化。

    intel.db         语料、事件、实体关系、各阶段产物、项目、任务、运行记录、用量账本
    model_cache.db   模型请求缓存（按请求内容寻址；独立成文件，方便单独清理或搬移）

两份库都开 WAL，写入用显式事务（tx），读取自动提交。
"""

from __future__ import annotations

import sqlite3
import threading
from collections.abc import Sequence
from contextlib import contextmanager
from pathlib import Path

SCHEMA_DIR = Path(__file__).parent


def connect(path: Path, schema_file: str) -> "DB":
    """打开（或新建）一个库文件并建表。"""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(path), timeout=60, isolation_level=None, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA synchronous=NORMAL")
    conn.execute("PRAGMA busy_timeout=60000")
    db = DB(conn)
    db.executescript((SCHEMA_DIR / schema_file).read_text(encoding="utf-8"))
    return db


class DB:
    """单连接 + 可重入锁。同一进程内多线程共用（流水线里的模型调用是并发的）。"""

    def __init__(self, conn: sqlite3.Connection):
        self.conn = conn
        self.lock = threading.RLock()

    def close(self) -> None:
        with self.lock:
            self.conn.close()

    # ---- 写 ----
    @contextmanager
    def tx(self):
        """显式事务：进入时 BEGIN IMMEDIATE，正常结束提交，异常回滚。"""
        with self.lock:
            self.conn.execute("BEGIN IMMEDIATE")
            try:
                yield self
            except BaseException:
                self.conn.execute("ROLLBACK")
                raise
            self.conn.execute("COMMIT")

    def execute(self, sql: str, params: Sequence = ()) -> sqlite3.Cursor:
        with self.lock:
            return self.conn.execute(sql, params)

    def executemany(self, sql: str, seq: Sequence[Sequence]) -> sqlite3.Cursor:
        with self.lock:
            return self.conn.executemany(sql, seq)

    def executescript(self, script: str) -> None:
        with self.lock:
            self.conn.executescript(script)

    # ---- 读 ----
    def one(self, sql: str, params: Sequence = ()) -> sqlite3.Row | None:
        with self.lock:
            return self.conn.execute(sql, params).fetchone()

    def all(self, sql: str, params: Sequence = ()) -> list[sqlite3.Row]:
        with self.lock:
            return self.conn.execute(sql, params).fetchall()

    def scalar(self, sql: str, params: Sequence = ()) -> object:
        row = self.one(sql, params)
        return None if row is None else row[0]
