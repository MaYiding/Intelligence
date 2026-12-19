"""Jev（TypeSafe System One）判定客户端。

Jev 只回答三类问题，不能生成内容：
    noul    是否判断，答案形如 {"noul": 0.87}
    choice  单选，criteria 是「选项名 → 选项描述」的对象，答案带 probabilities 与 confidence
    score   等级评分，criteria 必须是数组（由低到高的等级描述），答案带 score 与 legend

一次请求可以带多个问题（共用同一份 state）。这里按 max_questions 自动分批。
"""

from __future__ import annotations

import math

from ..config import Settings
from .base import ModelGateway, ModelError


def p_noul(answer: dict | None) -> float:
    """取 noul 问题的「是」概率；答案缺失时按 0 处理（宁低勿高）。"""
    try:
        return max(0.0, min(1.0, float((answer or {}).get("noul", 0.0))))
    except (TypeError, ValueError):
        return 0.0


def choice_probs(answer: dict | None) -> dict[str, float]:
    return dict((answer or {}).get("probabilities") or {})


def choice_name(answer: dict | None) -> str | None:
    return (answer or {}).get("choice")


def score_value(answer: dict | None, levels: int) -> float:
    """把 score 归一化到 0–1：score 是 0 起的等级下标。"""
    try:
        raw = float((answer or {}).get("score", 0.0))
    except (TypeError, ValueError):
        return 0.0
    return max(0.0, min(1.0, raw / max(levels - 1, 1)))


class Jev:
    provider = "openrouter-decisions"

    def __init__(self, gateway: ModelGateway, settings: Settings):
        self.gateway = gateway
        self.settings = settings
        if not settings.jev_configured:
            raise ModelError("没有配置 Jev：请在根目录 .env 里填写 JEV_API_KEY", provider=self.provider)

    @property
    def model_id(self) -> str:
        """进入 work_key 的模型标识。模型升级 ⇒ 所有判定重算。"""
        return self.settings.jev_model

    def decide(self, state: dict, questions: dict, *, stage: str, max_questions: int = 64) -> dict[str, dict]:
        """提问并返回 {问题名: 答案}。问题多于 max_questions 时分批请求，state 不变。"""
        if not questions:
            return {}
        names = list(questions.keys())
        answers: dict[str, dict] = {}
        for start in range(0, len(names), max_questions):
            chunk = names[start:start + max_questions]
            body = {
                "model": self.settings.jev_model,
                "state": state,
                "questions": {name: questions[name] for name in chunk},
            }
            def validate(data):
                batch = data.get("answers") if isinstance(data, dict) else None
                field = {"choice": "probabilities", "noul": "noul", "score": "score"}
                try:
                    for name in chunk:
                        value = batch[name][field[questions[name]["type"]]]
                        values = list(value.values()) if isinstance(value, dict) else [value]
                        if not values or not all(math.isfinite(float(v)) for v in values):
                            raise ValueError
                except (KeyError, ValueError, TypeError) as exc:
                    raise ModelError(f"{stage} 的 Jev 判定结果缺失或格式错误") from exc

            data = self.gateway.request(
                provider=self.provider, model=self.settings.jev_model, url=self.settings.jev_base_url,
                body=body, stage=stage, retries=self.settings.jev_max_retries,
                headers={"Authorization": f"Bearer {self.settings.jev_api_key}"}, validate=validate,
            )
            answers.update(data["answers"])
        return answers
