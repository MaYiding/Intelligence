"""生成模型客户端。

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


class InvalidGenOutput(ModelError):
    """模型响应成功，但正文缺失、不完整或无法解析。"""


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

    def chat_text(self, messages, *, stage, max_tokens, validate_result, retry_messages):
        """Generate prose directly. Constrained JSON can terminate a field at a quoted phrase."""
        if not self.available:
            raise GenNotConfigured("没有配置生成模型")
        options = {key: value for key, value in self.settings.gen_request_options.items()
                   if key != 'response_format'}
        target = {'provider': self.provider, 'model': self.settings.gen_model,
                  'url': self.settings.gen_base_url.rstrip("/") + "/chat/completions"}
        payloads = [
            {'model': self.settings.gen_model, 'messages': prompt, 'max_tokens': max_tokens,
             'temperature': self.settings.gen_temperature, **options}
            for prompt in (messages, retry_messages)
        ]

        def decode(data):
            try:
                choice = data['choices'][0]
                content = choice['message']['content']
            except (KeyError, IndexError, TypeError) as exc:
                raise InvalidGenOutput('模型响应缺少正文') from exc
            if choice.get('finish_reason') == 'length' or not isinstance(content, str):
                raise InvalidGenOutput('模型响应不完整')
            validate_result(content.strip())
            return content.strip()

        payloads.sort(key=lambda body: not self.gateway.has_cached_response(**target, body=body))
        for index, body in enumerate(payloads):
            try:
                data = self.gateway.request(
                    **target, body=body, stage=stage, validate=decode,
                    headers={"Authorization": f"Bearer {self.settings.gen_api_key}"},
                )
                return decode(data)
            except InvalidGenOutput:
                if index == len(payloads) - 1:
                    raise

    def chat_json(self, messages: list[dict], *, stage: str, max_tokens: int = 2048,
                  temperature: float | None = None, retry_messages: list[dict] | None = None,
                  required_list: str | None = None, schema: dict | None = None,
                  schema_on_retry: bool = False, validate_result=None) -> dict:
        """要求模型输出一个 JSON 对象并解析返回。未配置时抛 GenNotConfigured。"""
        if not self.available:
            raise GenNotConfigured("没有配置生成模型：请在根目录 .env 里填写 GEN_API_KEY / GEN_BASE_URL / GEN_MODEL")
        body = {
            "model": self.settings.gen_model,
            "messages": messages,
            "temperature": self.settings.gen_temperature if temperature is None else temperature,
            "max_tokens": max_tokens,
            **self.settings.gen_request_options,
        }

        def decode(data):
            try:
                choice = data["choices"][0]
                if isinstance(choice, dict) and choice.get("finish_reason") == "length":
                    raise InvalidGenOutput(f"{stage} 的生成结果超过输出长度上限")
                content = choice["message"]["content"]
            except (KeyError, IndexError, TypeError) as exc:
                raise InvalidGenOutput(f"{stage} 的生成模型响应缺少正文") from exc
            result = parse_json_block(content, stage=stage)
            if required_list and not isinstance(result.get(required_list), list):
                raise InvalidGenOutput(f"{stage} 的生成结果缺少 {required_list} 列表")
            if validate_result:
                validate_result(result)
            return result

        target = {'provider': self.provider, 'model': self.settings.gen_model,
                  'url': self.settings.gen_base_url.rstrip("/") + "/chat/completions"}

        def request(payload):
            data = self.gateway.request(
                **target, body=payload, stage=stage,
                headers={"Authorization": f"Bearer {self.settings.gen_api_key}"}, validate=decode,
            )
            return decode(data)

        if not self.settings.gen_json_mode:
            return request(body)

        # Preserve the original request key. Cache a successful retry under its
        # own key and reuse it directly on subsequent runs.
        brevity = '只返回完整紧凑的 JSON 对象。字段值从简，原文引文只取能支持结论的最短连续片段。'
        if messages and messages[0].get('role') == 'system':
            shorter = [{**messages[0], 'content': messages[0]['content'] + brevity}, *messages[1:]]
        else:
            shorter = [{'role': 'system', 'content': brevity}, *messages]
        attempts = [body, {**body, 'messages': shorter, 'max_tokens': max(max_tokens, 4096)}]
        if retry_messages:
            attempts.insert(1, {**body, 'messages': retry_messages, 'max_tokens': min(max_tokens, 1024)})
        if schema:
            schema_format = {'type': 'json_schema', 'json_schema': {
                'name': stage, 'strict': True, 'schema': schema,
            }}
            schema_body = {**body, 'response_format': schema_format}
            if schema_on_retry:
                schema_body = {**schema_body, 'messages': retry_messages or messages}
            attempts.insert(len(attempts) - 1 if schema_on_retry else 0, schema_body)
        for payload in attempts:
            if self.gateway.has_cached_response(**target, body=payload):
                return request(payload)
        if self.settings.cache_only:
            return request(body)
        for payload in attempts[:-1]:
            try:
                return request(payload)
            except InvalidGenOutput:
                continue
            except ModelError as exc:
                if payload.get('response_format', {}).get('type') == 'json_schema' and exc.status in (400, 422):
                    continue
                raise
        return request(attempts[-1])


def parse_json_block(content: str, *, stage: str = "gen") -> dict:
    """去掉 ``` 围栏与前后杂文，解析出 JSON 对象。"""
    if not isinstance(content, str):
        raise InvalidGenOutput(f"{stage} 的生成模型正文不是文本")
    text = content.strip()
    text = _FENCE.sub("", text).strip()
    try:
        value = json.loads(text)
    except json.JSONDecodeError:
        # 兼容前后带说明文字的输出：截取最外层大括号
        start, end = text.find("{"), text.rfind("}")
        if start < 0 or end <= start:
            raise InvalidGenOutput(f"{stage} 的生成模型输出不是 JSON", provider=Gen.provider)
        try:
            value = json.loads(text[start:end + 1])
        except json.JSONDecodeError as exc:
            raise InvalidGenOutput(f"{stage} 的生成模型输出不是有效 JSON") from exc
    if not isinstance(value, dict):
        raise InvalidGenOutput(f"[{stage}] 生成模型输出的不是 JSON 对象", provider=Gen.provider)
    return value
