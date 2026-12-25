#!/usr/bin/env python3
"""从 CodeV3 的 v2 语料快照里，按确定性规则选出初始测试语料。

规则：每家企业取发布时间最新的 N 篇（默认 15）。
按 (published_at, url) 升序排列，取末尾 N 篇，同样的输入永远得到同样的结果，所以可以重放。

输出（都入库，保证流水线可重放）：
    data/corpus/companies/<slug>.json   每家企业一个文件，结构与来源一致（company + items）
    data/corpus/manifest.json           企业清单：代号、中文名、用于匹配的名称写法、篇数、时间范围、文件哈希

用法：
    python scripts/select_corpus.py --source <CodeV3>/data/corpus/v2 [--per-company 15]
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

from public_data import mask_contacts

ROOT = Path(__file__).resolve().parents[1]

# 每家企业的匹配用名称写法（surfaces）：只放不会歧义的写法。
# 像荣耀、理想、字节、长城这类本身是常用词的，不单独列出，只用带限定词的写法。
COMPANY_SURFACES: dict[str, list[str]] = {
    "alibaba": ["阿里巴巴", "阿里", "阿里巴巴集团", "淘天集团", "阿里云"],
    "apple": ["苹果", "Apple", "苹果公司"],
    "baidu": ["百度", "百度集团", "百度公司"],
    "bilibili": ["哔哩哔哩", "B站", "bilibili"],
    "byd": ["比亚迪", "BYD"],
    "bytedance": ["字节跳动", "抖音集团", "今日头条"],
    "catl": ["宁德时代", "CATL"],
    "chery": ["奇瑞汽车", "奇瑞集团", "奇瑞"],
    "dji": ["大疆", "DJI", "大疆创新"],
    "gac": ["广汽集团", "广汽", "埃安"],
    "geely": ["吉利汽车", "吉利控股", "吉利"],
    "gwm": ["长城汽车"],
    "honor": ["荣耀手机", "荣耀公司", "荣耀终端", "HONOR"],
    "huawei": ["华为", "华为公司", "华为终端"],
    "iflytek": ["科大讯飞", "讯飞"],
    "jd": ["京东", "京东集团", "JD"],
    "kuaishou": ["快手", "快手科技"],
    "lenovo": ["联想集团", "联想", "Lenovo"],
    "lixiang": ["理想汽车", "理想汽车公司"],
    "meituan": ["美团", "美团网", "美团点评"],
    "netease": ["网易", "网易公司", "网易游戏"],
    "nio": ["蔚来", "蔚来汽车", "NIO"],
    "oppo": ["OPPO", "欧珀"],
    "saic": ["上汽集团", "上汽", "上海汽车集团", "上汽通用", "上汽大众"],
    "smic": ["中芯国际", "SMIC"],
    "tencent": ["腾讯", "腾讯控股", "腾讯公司"],
    "tesla": ["特斯拉", "Tesla"],
    "vivo": ["vivo", "维沃"],
    "xiaomi": ["小米", "小米集团", "Xiaomi"],
    "xpeng": ["小鹏汽车", "小鹏", "XPeng"],
}


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", required=True, help="来源语料目录（每家企业一个 JSON）")
    ap.add_argument("--out", default=str(ROOT / "data" / "corpus"), help="输出目录")
    ap.add_argument("--per-company", type=int, default=15, help="每家取多少篇")
    ap.add_argument("--name", default="seed-30x15", help="这批语料的名字")
    args = ap.parse_args()

    source = Path(args.source).resolve()
    out = Path(args.out).resolve()
    files = sorted(source.glob("*.json"))
    if not files:
        print(f"来源目录里没有 JSON：{source}", file=sys.stderr)
        return 1

    companies_dir = out / "companies"
    companies_dir.mkdir(parents=True, exist_ok=True)
    companies = []
    for f in files:
        slug = f.stem
        data = json.loads(f.read_text(encoding="utf-8"))
        items = data.get("items") or []
        # 确定性排序：按 (published_at, url) 升序，取末尾 N 篇即最新的 N 篇；文件内保持时间升序
        ranked = sorted(items, key=lambda it: (it.get("published_at") or "", it.get("url") or ""))
        picked = ranked[-args.per_company:] if args.per_company > 0 else ranked
        dates = sorted((it.get("published_at") or "") for it in picked)

        name = data.get("company") or slug
        payload = {"company": name, "slug": slug, "items": picked}
        target = companies_dir / f"{slug}.json"
        encoded = json.dumps(payload, ensure_ascii=False, indent=1)
        target.write_text(mask_contacts(encoded) + "\n", encoding="utf-8")

        companies.append({
            "slug": slug,
            "name": name,
            "surfaces": COMPANY_SURFACES.get(slug, [name]),
            "article_count": len(picked),
            "available_count": len(items),
            "first_published_at": dates[0] if dates else None,
            "last_published_at": dates[-1] if dates else None,
            "file": f"companies/{slug}.json",
            "sha256": sha256_file(target),
        })

    manifest = {
        "name": args.name,
        "version": 1,
        "created_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "rule": (
            f"每家企业取发布时间最新的 {args.per_company} 篇："
            "按 (published_at, url) 升序排序后取末尾 N 篇，文件内按时间升序保存；同样的输入结果不变"
        ),
        "total_articles": sum(c["article_count"] for c in companies),
        "companies": companies,
    }
    (out / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )

    print(f"企业 {len(companies)} 家，文章 {manifest['total_articles']} 篇 → {out}")
    for c in companies:
        print(f"  {c['slug']:<10} {c['name']:<6} {c['article_count']}/{c['available_count']:<4} "
              f"{(c['first_published_at'] or '')[:10]} ~ {(c['last_published_at'] or '')[:10]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
