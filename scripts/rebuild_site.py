#!/usr/bin/env python3
"""Regenerate README.md, per-episode READMEs, episodes.csv, and docs/data.json from episodes.json."""

from collections import Counter, defaultdict
import csv
import json
import pathlib
import re
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES_URL = "https://stxr.github.io/weekly-ai-news/"
REPO_URL = "https://github.com/Stxr/weekly-ai-news"
COLLECTION_URL = "https://space.bilibili.com/1845434732/channel/collectiondetail?sid=3392052"

CATEGORY_ORDER = [
    "大模型与前沿研究",
    "智能体与开发工具",
    "多模态与生成式 AI",
    "机器人与硬件前沿",
    "行业动态与生态",
]

ALIASES = [
    {"nvidia", "英伟达", "老黄"},
    {"alibaba", "阿里巴巴", "阿里", "通义", "qwen", "千问"},
    {"bytedance", "字节跳动", "字节", "豆包"},
    {"tencent", "腾讯", "混元"},
    {"baidu", "百度"},
    {"google", "谷歌", "deepmind", "gemini"},
    {"microsoft", "微软"},
    {"amazon", "亚马逊", "aws"},
    {"apple", "苹果"},
    {"meta", "facebook"},
    {"openai", "chatgpt", "sora", "gpt"},
    {"anthropic", "claude"},
    {"xai", "grok", "马斯克"},
    {"zhipu", "智谱", "glm"},
    {"moonshot", "月之暗面", "kimi"},
    {"deepseek", "深度求索"},
    {"unitree", "宇树", "宇树科技"},
    {"stanford", "斯坦福"},
    {"mit", "麻省理工"},
    {"berkeley", "伯克利"},
    {"tesla", "特斯拉"},
    {"xiaomi", "小米"},
    {"huawei", "华为"},
    {"minimax"},
    {"mistral"},
    {"sakana"},
    {"elevenlabs"},
    {"midjourney"},
    {"runway"},
    {"stability"},
    {"physical intelligence", "π0", "π1"},
]


def format_duration(sec: int) -> str:
    m, s = divmod(int(sec), 60)
    return f"{m}:{s:02d}"


def format_item_heading(entity: str, title: str) -> str:
    e = (entity or "").strip()
    t = (title or "").strip()
    if not e or e in ("开源社区", "研究团队", "研究员", "开发者", "工程师", "行业"):
        return t
    el = e.lower()
    tl = t.lower()
    tokens = [tok.strip() for tok in re.split(r"[/&×（）()\s]+", e) if len(tok.strip()) >= 2]
    if any(tok.lower() in tl for tok in tokens[:2]):
        return t
    for grp in ALIASES:
        if any(a in el for a in grp) and any(a in tl for a in grp):
            return t
    return f"{e}｜{t}"


def format_links_md(links: list[dict]) -> str:
    if not links:
        return ""
    lbl_counts = Counter(lk["label"] for lk in links)
    parts = []
    for lk in links:
        lbl = lk["label"]
        u = lk["url"]
        if lbl_counts[lbl] > 1:
            parsed = urlparse(u)
            segs = [s for s in parsed.path.split("/") if s]
            suffix = segs[-1] if segs else parsed.netloc
            if len(suffix) > 32:
                suffix = suffix[:29] + "..."
            disp = f"{lbl} ({suffix})"
        else:
            disp = lbl
        parts.append(f"[{disp}]({u})")
    return " · ".join(parts)


def rebuild() -> None:
    eps_path = ROOT / "episodes.json"
    episodes = json.loads(eps_path.read_text(encoding="utf-8"))
    # Ensure chronological index order
    episodes.sort(key=lambda e: (e["pubdate"], e["index"]))
    for i, ep in enumerate(episodes, 1):
        ep["index"] = i
        ep["items_count"] = len(ep.get("items", []))
        ep["readme_path"] = f"{ep['folder']}/README.md"

    eps_path.write_text(json.dumps(episodes, ensure_ascii=False, indent=2), encoding="utf-8")

    # 1. Per-episode READMEs
    for idx, ep in enumerate(episodes):
        ep_dir = ROOT / ep["folder"]
        ep_dir.mkdir(parents=True, exist_ok=True)
        nav_parts = ["[← 返回总目录](../../README.md)", f"[在线阅读页]({PAGES_URL}#ep={ep['index']})"]
        if idx > 0:
            prev_ep = episodes[idx - 1]
            nav_parts.append(
                f"[← 上一期（第 {prev_ep['index']:03d} 期）](../{pathlib.Path(prev_ep['folder']).name}/README.md)"
            )
        if idx < len(episodes) - 1:
            next_ep = episodes[idx + 1]
            nav_parts.append(
                f"[下一期（第 {next_ep['index']:03d} 期） →](../{pathlib.Path(next_ep['folder']).name}/README.md)"
            )

        lines = [
            " · ".join(nav_parts),
            "",
            f"# 第 {ep['index']:03d} 期｜{ep['title']}",
            "",
            f"> 发布日期：{ep['pubdate']} · 视频时长：{format_duration(ep['duration'])} · [观看 B 站原视频]({ep['url']})",
            "",
            "## 本期概览",
            "",
            ep["overview"],
            "",
            "## 内容整理",
            "",
        ]

        by_cat = defaultdict(list)
        for it in ep.get("items", []):
            by_cat[it["category"]].append(it)

        for cat in CATEGORY_ORDER:
            items_in_cat = by_cat.get(cat, [])
            if not items_in_cat:
                continue
            lines.append(f"### {cat}")
            lines.append("")
            for it in items_in_cat:
                heading = format_item_heading(it.get("entity", ""), it.get("title", ""))
                lines.append(f"- **{heading}**：{it['summary']}")
                if it.get("links"):
                    lines.append(f"  - 相关链接：{format_links_md(it['links'])}")
            lines.append("")

        txt_name = pathlib.Path(ep["txt_path"]).name if ep.get("txt_path") else ""
        srt_name = pathlib.Path(ep["srt_path"]).name if ep.get("srt_path") else ""
        if txt_name or srt_name:
            lines.extend(["---", "", "<details>", "<summary>原始字幕</summary>", ""])
            if txt_name:
                lines.append(f"- [纯文本字幕 (TXT)](./{txt_name})")
            if srt_name:
                lines.append(f"- [时间轴字幕 (SRT)](./{srt_name})")
            lines.extend(["", "</details>", ""])

        (ep_dir / "README.md").write_text("\n".join(lines), encoding="utf-8")

    # 2. Root README.md
    total_items = sum(ep["items_count"] for ep in episodes)
    total_links = sum(len(it.get("links", [])) for ep in episodes for it in ep.get("items", []))
    by_year = defaultdict(list)
    for ep in episodes:
        by_year[ep["pubdate"][:4]].append(ep)

    years_desc = sorted(by_year.keys(), reverse=True)
    first_year = years_desc[-1]
    last_year = years_desc[0]
    jump_links = " · ".join(f"[{y} 年（{len(by_year[y])} 期）](#{y}-年)" for y in years_desc)

    root_lines = [
        f"# 盘点一周 AI 大事（{first_year}–{last_year}）",
        "",
        f"> 按周追踪全球人工智能前沿动态、大模型发布、开源项目与行业里程碑，内容整理自 B 站 UP 主 **产品君** [《AI生产力》]({COLLECTION_URL}) 栏目《盘点一周 AI 大事》全系列。",
        "",
        f"🌐 **在线检索与阅读页（GitHub Pages）**：**[{PAGES_URL}]({PAGES_URL})**",
        "",
        f"- **收录范围**：`{episodes[0]['pubdate']}` ～ `{episodes[-1]['pubdate']}`，共 **{len(episodes)} 期**，累计整理 **{total_items:,} 条** AI 资讯与 **{total_links:,} 条**参考链接",
        "- **浏览方式**：可直接在 [GitHub Pages 发布页](https://stxr.github.io/weekly-ai-news/) 按关键词、年份与领域检索阅读，或点击下方目录查看各期 Markdown 整理页；每期目录同时保留原始字幕便于检索对照",
        "- **结构化索引**：[episodes.json](./episodes.json) · [episodes.csv](./episodes.csv)",
        "",
        f"**按年份跳转**：{jump_links}",
        "",
        "---",
        "",
    ]

    for y in years_desc:
        eps_y = sorted(by_year[y], key=lambda x: x["index"], reverse=True)
        root_lines.append(f"## {y} 年")
        root_lines.append("")
        root_lines.append("| 期数 | 日期 | 本期内容（点开看完整整理） | 本期核心看点 | 原视频 |")
        root_lines.append("| :---: | :---: | :--- | :--- | :---: |")
        for ep in eps_y:
            safe_title = ep["title"].replace("|", "｜")
            safe_hl = ep["highlights"].replace("|", "｜")
            root_lines.append(
                f"| {ep['index']:03d} | {ep['pubdate']} | [{safe_title}]({ep['readme_path']}) | {safe_hl} | [B站]({ep['url']}) |"
            )
        root_lines.append("")

    (ROOT / "README.md").write_text("\n".join(root_lines), encoding="utf-8")

    # 3. episodes.csv
    with (ROOT / "episodes.csv").open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([
            "index", "pubdate", "title", "highlights", "items_count",
            "readme_path", "url", "bvid", "duration", "txt_path", "srt_path",
        ])
        for ep in episodes:
            writer.writerow([
                ep["index"], ep["pubdate"], ep["title"], ep["highlights"], ep["items_count"],
                ep["readme_path"], ep["url"], ep["bvid"], ep["duration"], ep.get("txt_path", ""), ep.get("srt_path", ""),
            ])

    # 4. docs/data.json (compact web payload for GitHub Pages)
    docs_dir = ROOT / "docs"
    docs_dir.mkdir(parents=True, exist_ok=True)
    web_payload = {
        "meta": {
            "repo_url": REPO_URL,
            "pages_url": PAGES_URL,
            "collection_url": COLLECTION_URL,
            "updated_at": episodes[-1]["pubdate"],
            "first_date": episodes[0]["pubdate"],
            "last_date": episodes[-1]["pubdate"],
            "episodes_count": len(episodes),
            "items_count": total_items,
            "links_count": total_links,
            "categories": CATEGORY_ORDER,
        },
        "episodes": [
            {
                "index": ep["index"],
                "pubdate": ep["pubdate"],
                "year": ep["pubdate"][:4],
                "title": ep["title"],
                "url": ep["url"],
                "bvid": ep["bvid"],
                "duration": ep["duration"],
                "readme_path": ep["readme_path"],
                "txt_path": ep.get("txt_path", ""),
                "srt_path": ep.get("srt_path", ""),
                "overview": ep["overview"],
                "highlights": ep["highlights"],
                "items": [
                    {
                        "category": it["category"],
                        "entity": it.get("entity", ""),
                        "heading": format_item_heading(it.get("entity", ""), it.get("title", "")),
                        "title": it["title"],
                        "summary": it["summary"],
                        "links": it.get("links", []),
                    }
                    for it in ep.get("items", [])
                ],
            }
            for ep in reversed(episodes)  # newest first for instant initial paint
        ],
    }
    data_path = docs_dir / "data.json"
    data_path.write_text(json.dumps(web_payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(
        f"Rebuilt cleanly: {len(episodes)} eps, {total_items} items, {total_links} links | "
        f"docs/data.json={data_path.stat().st_size:,} bytes"
    )


if __name__ == "__main__":
    rebuild()
