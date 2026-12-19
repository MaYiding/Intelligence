"""文本工具：分句、噪声识别、日期 / 数字 / 人名候选的规则抽取、词面相似度。

这里只做确定性的事（同样的输入永远得到同样的输出），不调用模型。
规则找出的「候选」交给 Jev 判定后才成为结论——这是 Jev 只能判定、不能生成的前提下，
把抽取类任务做起来的基本方式。
"""

from __future__ import annotations

import hashlib
from calendar import monthrange
import re
from collections import Counter
from datetime import date, datetime, timezone

# ---------------------------------------------------------------------------
# 基础处理
# ---------------------------------------------------------------------------

_WS = re.compile(r"[ \t\u3000\xa0]+")
_SENT_SPLIT = re.compile(r"(?<=[。！？!?；;])\s*")

# 常见的非内容句：免责声明、编辑署名、推广引导。整句匹配到就丢弃。
_NOISE_PATTERNS = [
    re.compile(r"^(责任编辑|编辑|文案|统筹|Source|来源|文章来源|内容来源|信息来源|消息来源|图片来源|图源)\s*[:：]"),
    re.compile(r"(免责声明|风险提示|不构成投资建议|仅供参考|据此操作[，,]?风险自担)"),
    re.compile(r"(如有侵权|请联系(我们)?删除|如涉及侵权|转载请注明|未经授权(禁止|不得)|版权(所有|声明|归))"),
    re.compile(r"(扫码|长按识别|点击(上方|下方|链接|关注)|关注(我|我们)|加入(社群|群)|下载客户端|打开APP|打开App)"),
    re.compile(r"^(广告|推广|sponsored\b)"),
    re.compile(r"^[(（]?(完|End|END|终)[)）]?$"),
]


def normalize(text: str) -> str:
    """统一换行、压缩空白。content_hash 基于规范化后的文本。"""
    text = (text or "").replace("\r\n", "\n").replace("\r", "\n").replace("\u00a0", " ").replace("\u3000", " ")
    lines = [_WS.sub(" ", line).strip() for line in text.split("\n")]
    return "\n".join(line for line in lines if line)


def content_hash(text: str) -> str:
    return hashlib.sha256(normalize(text).encode("utf-8")).hexdigest()


def split_sentences(text: str, *, min_chars: int = 8) -> list[str]:
    """按换行分段、在句末标点后切句；过短的碎片并入前一句。返回不含噪声句的句子列表与原始下标的对应关系。"""
    sentences: list[str] = []
    for para in normalize(text).split("\n"):
        parts = [p.strip() for p in _SENT_SPLIT.split(para) if p and p.strip()]
        for part in parts:
            if sentences and len(part) < min_chars:
                sentences[-1] += part
            else:
                sentences.append(part)
    return sentences


def is_noise(sentence: str) -> bool:
    s = sentence.strip()
    if len(s) > 60:
        # 长句里即便提到「免责声明」也只是正文的一部分，只有短句才整体当作噪声
        return False
    return any(p.search(s) for p in _NOISE_PATTERNS)


# ---------------------------------------------------------------------------
# 时间
# ---------------------------------------------------------------------------

_NUM_CN = {"一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10,
           "十一": 11, "十二": 12}
_MONTH_RE = re.compile(r"(?<!\d)(\d{4})\s*年\s*(\d{1,2})\s*月(?!\s*\d{1,2}\s*日)")
_DAY_RE = re.compile(r"(?<!\d)(?:(\d{4})\s*年\s*)?(\d{1,2})\s*月\s*(\d{1,2})\s*日")
_ISO_RE = re.compile(r"(?<!\d)(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)")
_QUARTER_RE = re.compile(r"(?:(\d{4})\s*年\s*)?(第?[一二三四1-4]\s*季度|上半年|下半年)")
_YEAR_RE = re.compile(r"(?<!\d)(\d{4})\s*年(?!\s*\d{1,2}\s*月)(?!\s*第?[一二三四1-4]\s*季度)")


def parse_iso_datetime(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None


def _safe_date(y: int, m: int, d: int) -> date | None:
    try:
        return date(y, m, d)
    except ValueError:
        return None


def extract_dates(text: str, published: date | None) -> list[dict]:
    """找出文中出现的具体时间，返回 [{lower, upper, surface, kind}]（ISO 日期）。

    只认有明确年月日 / 年月 / 季度 / 年份的写法；「近日、日前、上周」这类模糊时间不产生日期。
    只有月日没有年份时，用文章发布时间推断年份（月份晚于发布月的，算作上一年）。
    """
    out: list[dict] = []
    taken: list[tuple[int, int]] = []   # 已被更长写法占用的区间，避免同一天重复计

    def overlaps(start: int, end: int) -> bool:
        return any(not (end <= s or start >= e) for s, e in taken)

    for m in _DAY_RE.finditer(text):
        year_s, month_s, day_s = m.group(1), int(m.group(2)), int(m.group(3))
        if year_s:
            year = int(year_s)
        else:
            if published is None:
                continue
            year = published.year - (1 if month_s > published.month else 0)
        d = _safe_date(year, month_s, day_s)
        if d is None:
            continue
        taken.append((m.start(), m.end()))
        out.append({"lower": d.isoformat(), "upper": d.isoformat(), "surface": m.group(0), "kind": "day"})

    for m in _ISO_RE.finditer(text):
        d = _safe_date(*(int(part) for part in m.groups()))
        if d and not overlaps(*m.span()):
            taken.append(m.span())
            out.append({"lower": d.isoformat(), "upper": d.isoformat(), "surface": m.group(0), "kind": "day"})

    for m in _QUARTER_RE.finditer(text):
        if overlaps(m.start(), m.end()) or m.group(1) is None:
            continue
        year = int(m.group(1))
        label = m.group(2).replace("第", "").replace(" ", "")
        rng = {"一季度": (1, 3), "二季度": (4, 6), "三季度": (7, 9), "四季度": (10, 12),
               "1季度": (1, 3), "2季度": (4, 6), "3季度": (7, 9), "4季度": (10, 12),
               "上半年": (1, 6), "下半年": (7, 12)}.get(label)
        if not rng:
            continue
        a, b = _safe_date(year, rng[0], 1), _safe_date(year, rng[1], monthrange(year, rng[1])[1])
        if a and b:
            taken.append((m.start(), m.end()))
            out.append({"lower": a.isoformat(), "upper": b.isoformat(), "surface": m.group(0), "kind": "quarter"})

    for m in _MONTH_RE.finditer(text):
        if overlaps(m.start(), m.end()):
            continue
        year, month = int(m.group(1)), int(m.group(2))
        a = _safe_date(year, month, 1)
        if a is None:
            continue
        b = date(year, month, monthrange(year, month)[1])
        taken.append((m.start(), m.end()))
        out.append({"lower": a.isoformat(), "upper": b.isoformat(), "surface": m.group(0), "kind": "month"})

    for m in _YEAR_RE.finditer(text):
        if overlaps(m.start(), m.end()):
            continue
        year = int(m.group(1))
        if 1990 <= year <= 2199:
            taken.append((m.start(), m.end()))
            out.append({"lower": f"{year}-01-01", "upper": f"{year}-12-31", "surface": m.group(0), "kind": "year"})

    # 去重并按精度排序：日期 < 季度 < 月份 < 年份
    seen, uniq = set(), []
    for item in out:
        k = (item["lower"], item["upper"])
        if k not in seen:
            seen.add(k)
            uniq.append(item)
    return uniq


# ---------------------------------------------------------------------------
# 数字指标
# ---------------------------------------------------------------------------

_METRIC_RE = re.compile(
    r"(?<![\d.])(\d[\d,，]*(?:\.\d+)?)\s*(亿|万|百万|千万|百亿|千亿)?\s*"
    r"(元|美元|人民币|港元|港币|欧元|日元|台|辆|部|架|艘|家|人|次|吨|颗|片|座|间|个|"
    r"GWh|MWh|kWh|MW|GW|公里|千米|米|平方米|万平方米|平方公里|%|％)",
    re.IGNORECASE,
)
_METRIC_STOP = {"一个", "这个", "每个", "两个"}


def extract_metrics(text: str) -> list[dict]:
    """找出带单位的数字（金额、比例、销量、产能等），保留原文写法。"""
    out, seen = [], set()
    for m in _METRIC_RE.finditer(text):
        surface = m.group(0).replace(" ", "")
        if surface in _METRIC_STOP or surface in seen:
            continue
        number = float(m.group(1).replace(",", "").replace("，", ""))
        scale = {"亿": 1e8, "万": 1e4, "百万": 1e6, "千万": 1e7, "百亿": 1e10, "千亿": 1e11}.get(m.group(2) or "", 1)
        unit = m.group(3)
        if unit in ("％",):
            unit = "%"
        out.append({"surface": surface, "value": number * scale, "unit": unit})
        seen.add(surface)
    return out


# ---------------------------------------------------------------------------
# 人名候选：姓氏锚定 + 职务
# ---------------------------------------------------------------------------

# 常见姓氏（足以覆盖新闻里的大多数人名；冷僻姓氏会漏，但宁缺勿滥）
SURNAMES = set(
    "王李张刘陈杨黄赵吴周徐孙马朱胡郭何林罗高郑梁谢宋唐许韩冯邓曹彭曾肖田董袁潘于蒋蔡余杜叶程苏魏吕丁任沈姚卢姜崔钟谭陆汪范金石廖贾夏韦付方白邹孟熊秦邱江尹薛闫段雷侯龙史陶黎贺顾毛郝龚邵万钱严覃武戴莫孔向汤赵常温康施文屈鲁倪"
)
_TITLES = (
    r"(?:创始人|联合创始人|董事长|副董事长|首席执行官|CEO|CFO|CTO|COO|总裁|副总裁|总经理|副总经理|"
    r"首席[^\s，。、,;；]{1,8}官|发言人|主席|副主席|董事|经理|教授|院士|分析师|研究员|高级副总裁|执行副总裁|"
    r"事业部总裁|中国区总裁|区总裁|轮值董事长|名誉董事长|董事长兼CEO|董事长兼首席执行官)"
)
_TITLE_RE = re.compile(_TITLES, re.IGNORECASE)
# 姓名 2–3 个汉字；第三个字不能是常见的后续词，避免把「王传福表示」切成「王传福表」
_NAME_TAIL_STOP = set("表示称说指出透露透露认为介绍强调透露在是的和与及了后前就都也又还并而对从向于为以by")
# 姓名后面紧跟的典型后续：动词 / 助词 / 标点，用来决定取 2 字还是 3 字
_AFTER_NAME = re.compile(r"^(?:表示|称|说|指出|认为|介绍|强调|透露|回应|透露|透露|强调|在|的|是|和|与|及|了|，|,|、|。|；|:|：|\(|（|\"|“|此前|曾|已|将|还|也)")


def extract_person_candidates(text: str) -> list[dict]:
    """规则找「职务 + 姓名」「姓名 + 职务」两种写法的人名候选。

    返回 [{name, surface, role}]，只是候选——由 Jev 判定是否真是人名。
    """
    out, seen = [], set()
    han = lambda ch: "\u4e00" <= ch <= "\u9fa5"

    def take_forward(pos: int) -> str | None:
        """从 pos 起取姓名：首字必须是姓氏，取 2 或 3 个汉字。"""
        if pos >= len(text) or text[pos] not in SURNAMES:
            return None
        two = text[pos:pos + 2]
        three = text[pos:pos + 3]
        if len(three) == 3 and han(three[2]) and three[2] not in _NAME_TAIL_STOP and not _AFTER_NAME.match(text[pos + 2:pos + 6]):
            return three
        if len(two) == 2 and han(two[1]) and (len(text) <= pos + 2 or _AFTER_NAME.match(text[pos + 2:pos + 6]) or not han(text[pos + 2])):
            return two
        return None if len(three) < 3 else three if han(three[2]) and three[2] not in _NAME_TAIL_STOP else None

    for m in _TITLE_RE.finditer(text):
        role = m.group(0)
        # 写法一：职务在前，姓名在后
        name = take_forward(m.end())
        if name:
            key = (name, m.start())
            if key not in seen:
                seen.add(key)
                out.append({"name": name, "surface": text[m.start():m.end() + len(name)], "role": role})
        # 写法二：姓名在前，职务在后
        start = m.start()
        for length in (3, 2):
            if start - length < 0:
                continue
            cand = text[start - length:start]
            if cand[0] in SURNAMES and all(han(c) for c in cand) and cand[-1] not in _NAME_TAIL_STOP:
                if start - length - 1 >= 0 and han(text[start - length - 1]) and text[start - length - 1] in SURNAMES and length == 2:
                    pass   # 前面紧挨着另一个姓氏用字，歧义，放弃这种长度
                else:
                    key = (cand, m.start())
                    if key not in seen:
                        seen.add(key)
                        out.append({"name": cand, "surface": cand + role, "role": role})
                break
    return out


# ---------------------------------------------------------------------------
# 企业名匹配与词面相似度
# ---------------------------------------------------------------------------

def find_company_mentions(text: str, surfaces: dict[str, list[str]]) -> dict[str, list[str]]:
    """按企业匹配名称在文本里找提及。先匹配长的写法，已匹配区间不再重复计入。返回 {slug: [出现过的写法]}。"""
    spans: list[tuple[int, int, str, str]] = []
    for slug, names in surfaces.items():
        for name in names:
            if not name:
                continue
            start = 0
            while True:
                idx = text.find(name, start)
                if idx < 0:
                    break
                spans.append((idx, idx + len(name), slug, name))
                start = idx + 1
    spans.sort(key=lambda s: (-(s[1] - s[0]), s[0], s[2]))   # 长的优先
    occupied: list[tuple[int, int]] = []
    found: dict[str, list[str]] = {}
    for start, end, slug, name in spans:
        if any(start < e and end > s for s, e in occupied):
            continue
        occupied.append((start, end))
        found.setdefault(slug, [])
        if name not in found[slug]:
            found[slug].append(name)
    return found


def bigrams(text: str) -> Counter:
    s = re.sub(r"\s+", "", text or "")
    return Counter(s[i:i + 2] for i in range(len(s) - 1))


def dice(a: Counter, b: Counter) -> float:
    """两个二元组集合的 Dice 系数（0–1），用作事件段的词面相似度。"""
    total = sum(a.values()) + sum(b.values())
    if not total:
        return 0.0
    common = sum(min(count, b.get(gram, 0)) for gram, count in a.items())
    return 2.0 * common / total
