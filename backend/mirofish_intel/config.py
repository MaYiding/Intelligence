"""集中配置：整个仓库只读根目录的一份 .env（变量说明见 .env.sample）。"""

from __future__ import annotations

import ipaddress
import os
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlsplit

# backend/mirofish_intel/config.py → 仓库根目录；可用环境变量 MI_ROOT 覆盖
ROOT = Path(os.environ.get("MI_ROOT") or Path(__file__).resolve().parents[2]).resolve()

SECRET_KEYS = ("JEV_API_KEY", "GEN_API_KEY")


def parse_env_file(path: Path) -> dict[str, str]:
    """解析 KEY=VALUE 文件。支持注释、空行、export 前缀与成对引号。"""
    values: dict[str, str] = {}
    if not path.exists():
        return values
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        if line.startswith("export "):
            line = line[len("export "):]
        key, value = line.split("=", 1)
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
            value = value[1:-1]
        values[key.strip()] = value
    return values


def bypass_proxy(host: str, patterns: tuple[str, ...]) -> bool:
    """判断某个主机是否命中不走代理的名单（域名后缀、精确主机名或 IP 网段）。"""
    host = (host or "").lower()
    for pattern in patterns:
        p = pattern.strip().lower()
        if not p:
            continue
        if p.startswith("."):
            if host.endswith(p) or host == p[1:]:
                return True
        elif "/" in p:
            try:
                if ipaddress.ip_address(host) in ipaddress.ip_network(p, strict=False):
                    return True
            except ValueError:
                continue
        elif host == p:
            return True
    return False


@dataclass(frozen=True)
class Settings:
    root: Path
    http_proxy: str
    no_proxy: tuple[str, ...]
    jev_api_key: str
    jev_base_url: str
    jev_model: str
    jev_max_retries: int
    gen_api_key: str
    gen_base_url: str
    gen_model: str
    gen_temperature: float
    state_dir: Path
    corpus_dir: Path
    cache_only: bool = False
    gen_reasoning_effort: str = ""
    gen_json_mode: bool = False

    @classmethod
    def load(cls, root: Path | None = None) -> "Settings":
        """真实环境变量优先于 .env 文件：容器里可以直接注入变量，不必放文件。"""
        root = (root or ROOT).resolve()
        env = parse_env_file(root / ".env")

        def get(name: str, default: str = "") -> str:
            return os.environ.get(name, env.get(name, default)).strip()

        def resolve_dir(value: str, default: str) -> Path:
            p = Path(value or default)
            return p if p.is_absolute() else (root / p).resolve()

        return cls(
            root=root,
            http_proxy=get("MI_HTTP_PROXY"),
            no_proxy=tuple(x for x in get("MI_NO_PROXY", "localhost,127.0.0.1").split(",") if x.strip()),
            jev_api_key=get("JEV_API_KEY"),
            jev_base_url=get("JEV_BASE_URL", "https://openrouter.ai/api/alpha/decisions").rstrip("/"),
            jev_model=get("JEV_MODEL", "typesafe/jev-1.16"),
            jev_max_retries=int(get("JEV_MAX_RETRIES", "3") or 3),
            gen_api_key=get("GEN_API_KEY"),
            gen_base_url=get("GEN_BASE_URL").rstrip("/"),
            gen_model=get("GEN_MODEL"),
            gen_temperature=float(get("GEN_TEMPERATURE", "0") or 0),
            state_dir=resolve_dir(get("MI_STATE_DIR"), "data/state"),
            corpus_dir=resolve_dir(get("MI_CORPUS_DIR"), "data/corpus"),
            cache_only=get("MI_CACHE_ONLY") == "1",
            gen_reasoning_effort=get("GEN_REASONING_EFFORT"),
            gen_json_mode=get("GEN_JSON_MODE") == "1",
        )

    # ---- 能力判断 ----
    @property
    def jev_configured(self) -> bool:
        return bool(self.jev_api_key or self.cache_only)

    @property
    def gen_configured(self) -> bool:
        """生成模型三项（密钥、地址、模型）齐全才算配置好。"""
        return bool((self.gen_api_key or self.cache_only) and self.gen_base_url and self.gen_model)

    @property
    def gen_request_options(self) -> dict[str, str | dict[str, str]]:
        options: dict[str, str | dict[str, str]] = {}
        if self.gen_reasoning_effort:
            options["reasoning_effort"] = self.gen_reasoning_effort
        if self.gen_json_mode:
            options["response_format"] = {"type": "json_object"}
        return options

    def use_proxy_for(self, url: str) -> bool:
        if not self.http_proxy:
            return False
        host = urlsplit(url).hostname or ""
        return not bypass_proxy(host, self.no_proxy)


    def masked(self) -> dict:
        """返回可记录到日志或接口的配置视图，不暴露密钥。"""
        def hint(value: str) -> str | None:
            return f"…{value[-4:]}" if value else None
        return {
            "root": str(self.root),
            "http_proxy": self.http_proxy or None,
            "no_proxy": list(self.no_proxy),
            "jev": {"configured": self.jev_configured, "key_hint": hint(self.jev_api_key),
                    "base_url": self.jev_base_url, "model": self.jev_model,
                    "max_retries": self.jev_max_retries},
            "gen": {"configured": self.gen_configured, "key_hint": hint(self.gen_api_key),
                    "base_url": self.gen_base_url or None, "model": self.gen_model or None,
                    "temperature": self.gen_temperature},
            "state_dir": str(self.state_dir), "corpus_dir": str(self.corpus_dir),
            "cache_only": self.cache_only,
        }
