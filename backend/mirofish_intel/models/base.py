"""模型网关：所有模型请求的唯一出口，顺序固定为 查缓存 → 发请求 → 写缓存 → 记账。

- 缓存按请求内容寻址：provider、模型 ID、地址、请求体完全相同才是同一次请求。
  所以重放或增量时，只要某次请求的输入没变，就直接取缓存，不花钱。
- 记账：每一次请求（含缓存命中）都写一行用量账本（主库），挂在本轮运行的 run_id 上。
- 代理：按配置决定走代理还是直连（公司网关与内网在 NO_PROXY 名单里，直连）。
"""

from __future__ import annotations

import json
import threading
import time

import httpx

from ..config import Settings
from ..replay import canonical, fp
from ..run import RunContext, now
from ..store.db import DB

RETRYABLE_STATUS = {408, 409, 425, 429, 500, 502, 503, 504, 529}


class ModelError(RuntimeError):
    """模型调用失败。retryable=True 表示网络抖动或限流，上层可以稍后重试。"""

    def __init__(self, message: str, *, status: int | None = None, retryable: bool = False,
                 provider: str | None = None, model: str | None = None):
        super().__init__(message)
        self.status = status
        self.retryable = retryable
        self.provider = provider
        self.model = model


def _first_number(d: dict, *names: str) -> int:
    """从 usage 里取 token 数：不同服务商的字段名不一样，按顺序找第一个数值。"""
    for name in names:
        value = d.get(name)
        if isinstance(value, (int, float)) and not isinstance(value, bool):
            return int(value)
    return 0


class ModelGateway:
    def __init__(self, settings: Settings, cache: DB, ledger: DB, run: RunContext | None = None):
        self.settings = settings
        self.cache = cache            # model_cache.db：模型请求缓存
        self.ledger = ledger          # intel.db：用量账本
        self.run = run
        self._clients: dict[bool, httpx.Client] = {}
        self._clients_lock = threading.Lock()
        self._request_locks = [threading.Lock() for _ in range(64)]

    # ---- HTTP 客户端：按「走不走代理」各备一个，线程间共用 ----
    def _client(self, url: str) -> httpx.Client:
        proxied = self.settings.use_proxy_for(url)
        with self._clients_lock:
            client = self._clients.get(proxied)
            if client is None:
                client = httpx.Client(
                    proxy=self.settings.http_proxy if proxied else None,
                    timeout=httpx.Timeout(240.0, connect=20.0),
                    trust_env=False,      # 只认配置文件里的代理，不受系统环境变量影响
                )
                self._clients[proxied] = client
            return client

    def close(self) -> None:
        with self._clients_lock:
            for client in self._clients.values():
                client.close()
            self._clients.clear()

    @staticmethod
    def request_key(provider, model, url, body):
        return fp("call", provider, model, url, body, length=64)

    def has_cached_response(self, *, provider, model, url, body):
        key = self.request_key(provider, model, url, body)
        return self.cache.one("SELECT 1 FROM model_calls WHERE request_key=?", (key,)) is not None

    # ---- 请求 ----
    def request(self, *, provider: str, model: str, url: str, body: dict, stage: str,
                headers: dict | None = None, retries: int = 3, timeout: float = 240.0, validate=None) -> dict:
        """返回服务端的 JSON 响应。失败抛 ModelError；参数类 4xx 错误不重试。"""
        request_key = self.request_key(provider, model, url, body)
        with self._request_locks[int(request_key[:4], 16) % len(self._request_locks)]:
            return self._request(provider, model, url, body, stage, headers, retries, timeout, validate, request_key)

    def _request(self, provider, model, url, body, stage, headers, retries, timeout, validate, request_key):
        payload = canonical(body)

        hit = self.cache.one(
            "SELECT response, resolved_model, latency_ms FROM model_calls WHERE request_key=?", (request_key,))
        if hit is not None:
            data = json.loads(hit["response"])
            try:
                if validate:
                    validate(data)
            except ModelError:
                if not self.settings.cache_only:
                    self.cache.execute("DELETE FROM model_calls WHERE request_key=?", (request_key,))
            else:
                self._record(stage, provider, model, hit["resolved_model"], cached=True, latency_ms=hit["latency_ms"])
                return data
        if self.settings.cache_only:
            raise ModelError(f"{stage} 缓存缺失或无效（{request_key[:12]}）")

        client = self._client(url)
        last_error: ModelError | None = None
        for attempt in range(retries + 1):
            started = time.monotonic()
            try:
                resp = client.post(url, content=payload.encode("utf-8"),
                                   headers={"Content-Type": "application/json", **(headers or {})}, timeout=timeout)
            except (httpx.TimeoutException, httpx.TransportError) as exc:
                last_error = ModelError(f"{provider} 请求失败（{type(exc).__name__}）",
                                        retryable=True, provider=provider, model=model)
            else:
                if not resp.is_success:
                    if resp.status_code not in RETRYABLE_STATUS or attempt >= retries:
                        raise ModelError(f"{provider} HTTP {resp.status_code}", status=resp.status_code,
                                         retryable=False, provider=provider, model=model)
                    last_error = ModelError(f"{provider} HTTP {resp.status_code}", status=resp.status_code,
                                            retryable=True, provider=provider, model=model)
                else:
                    return self._accept(provider, model, stage, request_key, payload, resp,
                                        latency_ms=int((time.monotonic() - started) * 1000), validate=validate)
            if attempt < retries:
                time.sleep(1.5 * (2 ** attempt))   # 限流与服务端错误：指数退避

        raise last_error or ModelError(f"{provider} 请求失败", provider=provider, model=model)

    def _accept(self, provider: str, model: str, stage: str, request_key: str, payload: str,
                resp: httpx.Response, *, latency_ms: int, validate) -> dict:
        """处理一次成功响应：解析、写缓存、记账。"""
        try:
            data = resp.json()
        except ValueError as exc:
            raise ModelError(f"{provider} 返回的不是 JSON: {exc}", provider=provider, model=model) from exc

        usage = data.get("usage") if isinstance(data, dict) else None
        usage = usage if isinstance(usage, dict) else {}
        resolved = data.get("model") if isinstance(data, dict) else None
        prompt_tokens = _first_number(usage, "prompt_tokens", "input_tokens", "prompt_eval_count")
        completion_tokens = _first_number(usage, "completion_tokens", "output_tokens", "completion_eval_count")
        try:
            cost = float(usage.get("cost") or 0.0)
        except (TypeError, ValueError):
            cost = 0.0

        self._record(stage, provider, model, resolved, cached=False, latency_ms=latency_ms,
                     prompt_tokens=prompt_tokens, completion_tokens=completion_tokens, cost=cost)
        if validate:
            validate(data)
        self.cache.execute(
            "INSERT OR IGNORE INTO model_calls (request_key, provider, model, resolved_model, stage, request_bytes, response, "
            "prompt_tokens, completion_tokens, cost_usd, latency_ms, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
            (request_key, provider, model, resolved, stage, len(payload.encode("utf-8")), canonical(data),
             prompt_tokens, completion_tokens, cost, latency_ms, now()),
        )
        return data

    def _record(self, stage: str, provider: str, model: str, resolved, *, cached: bool, latency_ms=None,
                prompt_tokens: int = 0, completion_tokens: int = 0, cost: float = 0.0) -> None:
        self.ledger.execute(
            "INSERT INTO usage_ledger (run_id, stage, provider, model, resolved_model, cached, prompt_tokens, "
            "completion_tokens, cost_usd, latency_ms, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
            (self.run.run_id if self.run else None, stage, provider, model, resolved, 1 if cached else 0,
             prompt_tokens, completion_tokens, cost, latency_ms, now()),
        )
