"""生成模型客户端（预留）。

负责需要生成内容的环节：信息抽取的候选输出、Agent 发言、报告撰写。
走 OpenAI 兼容的 /chat/completions；在根目录 .env 里填齐 GEN_API_KEY / GEN_BASE_URL / GEN_MODEL 后启用。

注意：抽取类调用要求可重放，温度固定为配置里的 GEN_TEMPERATURE（默认 0）。
"""

from __future__ import annotations

import json
import re

from ..config import Settings
from .base import ModelGateway, ModelError


class GenNotConfigured(RuntimeError):
    """生成模型还没配置。调用方应退化为「规则出候选 + Jev 判定」模式。"""


_FENCE = re.compile(r"^```[a-zA-Z]*\s*|\s*```$", re.S)


class Gen:
    provider = "openai-chat"

    def __init__(self, gateway: ModelGateway, settings: Settings):
        self.gateway = gateway
        self.settings = settings

    @property
    def available(self) -> bool:
        return self.settings.gen_configured

    @property
    def model_id(self) -> str:
        return self.settings.gen_model or ""

    def chat_json(self, messages: list[dict], *, stage: str, max_tokens: int = 2048,
                  temperature: float | None = None) -> dict:
        """要求模型输出一个 JSON 对象并解析返回。未配置时抛 GenNotConfigured。"""
        if not self.available:
            raise GenNotConfigured("没有配置生成模型：请在根目录 .env 里填写 GEN_API_KEY / GEN_BASE_URL / GEN_MODEL")
        body = {
            "model": self.settings.gen_model,
            "messages": messages,
            "temperature": self.settings.gen_temperature if temperature is None else temperature,
            "max_tokens": max_tokens,
        }
        def decode(data):
            try:
                content = data["choices"][0]["message"]["content"]
            except (KeyError, IndexError, TypeError) as exc:
                raise ModelError(f"{stage} 的生成模型响应缺少正文") from exc
            return parse_json_block(content, stage=stage)

        data = self.gateway.request(
            provider=self.provider, model=self.settings.gen_model,
            url=self.settings.gen_base_url.rstrip("/") + "/chat/completions",
            body=body, stage=stage, headers={"Authorization": f"Bearer {self.settings.gen_api_key}"}, validate=decode,
        )
        return decode(data)


def parse_json_block(content: str, *, stage: str = "gen") -> dict:
    """去掉 ``` 围栏与前后杂文，解析出 JSON 对象。"""
    if not isinstance(content, str):
        raise ModelError(f"{stage} 的生成模型正文不是文本")
    text = content.strip()
    text = _FENCE.sub("", text).strip()
    try:
        value = json.loads(text)
    except json.JSONDecodeError:
        # 兼容前后带说明文字的输出：截取最外层大括号
        start, end = text.find("{"), text.rfind("}")
        if start < 0 or end <= start:
            raise ModelError(f"{stage} 的生成模型输出不是 JSON", provider=Gen.provider)
        try:
            value = json.loads(text[start:end + 1])
        except json.JSONDecodeError as exc:
            raise ModelError(f"{stage} 的生成模型输出不是有效 JSON") from exc
    if not isinstance(value, dict):
        raise ModelError(f"[{stage}] 生成模型输出的不是 JSON 对象", provider=Gen.provider)
    return value
