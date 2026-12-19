"""流水线参数。

任何一项改动都会改变相应阶段的 work_key，从而触发明细重算——所以调参与换模型一样，
是一次「有意为之的全量重算」，不是日常操作。参数本身会随运行记录一起落库。
"""

from __future__ import annotations

from dataclasses import asdict, dataclass, field


@dataclass(frozen=True)
class PipelineParams:
    version: str = "v1"
    workers: int = 4                  # 并发请求数

    # ---- 事件抽取 ----
    seg_cut_threshold: float = 0.5    # 句边界「从这里开始是新事件」的概率 ≥ 此值即切断
    seg_min_chars: int = 12           # 更短的段并入前一段
    seg_max_questions: int = 64       # 一篇文章的句边界问题合并成一次请求的上限

    # ---- 事件合并 ----
    merge_threshold: float = 0.5      # 「与某候选是同一事件」的概率 ≥ 此值才归并
    merge_max_candidates: int = 24    # 一次比较的候选事件上限（choice 选项上限 255，太多会稀释判断）
    merge_time_gap_days: int = 120    # 两个事件的发生时间相隔超过这么多天，不可能是同一事件
    merge_rep_chars: int = 160        # 候选事件描述里带的正文长度

    # ---- 信息抽取 ----
    person_conf: float = 0.7          # 规则找出的人名候选，Jev 判定 ≥ 此值才保留
    relation_conf: float = 0.6        # 生成模型给出的关系，Jev 判定「原文支持」≥ 此值才保留
    extract_max_chars: int = 1500     # 一个事件的全部成员文本送入抽取的上限

    # ---- 入库判定 ----
    gate_threshold: float = 0.5       # 综合分 ≥ 此值才入库
    gate_min_focus: float = 0.5       # 关注度单项下限：与情报需求无关的事件，综合分再高也不入库
    gate_weights: dict = field(default_factory=lambda: {
        "focus": 0.35, "impact": 0.25, "evidence": 0.15, "novelty": 0.15, "actionable": 0.10,
    })

    def as_dict(self) -> dict:
        return asdict(self)
