"""存储入口：打开主库与模型缓存库。"""

from __future__ import annotations

from dataclasses import dataclass

from ..config import Settings
from .db import DB, connect


@dataclass
class Stores:
    intel: DB       # 主库
    cache: DB       # 模型缓存

    def close(self) -> None:
        self.intel.close()
        self.cache.close()


def open_stores(settings: Settings) -> Stores:
    settings.state_dir.mkdir(parents=True, exist_ok=True)
    return Stores(
        intel=connect(settings.state_dir / "intel.db", "schema.sql"),
        cache=connect(settings.state_dir / "model_cache.db", "cache_schema.sql"),
    )
