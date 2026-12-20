#!/usr/bin/env python3
"""Scan Bilibili collection 《AI生产力》 for newly published 《盘点一周 AI 大事》 episodes."""

import argparse
from datetime import datetime, timezone, timedelta
import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
EPISODES_JSON = ROOT / "episodes.json"
COLLECTION_API = (
    "https://api.bilibili.com/x/polymer/web-space/seasons_archives_list"
    "?mid=1845434732&season_id=3392052&page_num={page}&page_size=30&sort_reverse=true"
)
WEEKLY_PATTERN = re.compile(r"(盘点)?(一周|本周)\s*AI\s*大事", re.IGNORECASE)
CST = timezone(timedelta(hours=8))


def fetch_recent_archives(pages: int = 2) -> list[dict]:
    items = []
    for page in range(1, pages + 1):
        url = COLLECTION_API.format(page=page)
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
                "Referer": "https://space.bilibili.com/1845434732/channel/collectiondetail?sid=3392052",
            },
        )
        with urllib.request.urlopen(req, timeout=15) as r:
            payload = json.loads(r.read().decode("utf-8"))
        if payload.get("code") != 0:
            raise RuntimeError(f"Bilibili API error: {payload.get('code')} {payload.get('message')}")
        archives = payload.get("data", {}).get("archives") or []
        if not archives:
            break
        items.extend(archives)
    return items


def find_new_episodes() -> list[dict]:
    existing = json.loads(EPISODES_JSON.read_text(encoding="utf-8"))
    existing_bvids = {ep["bvid"] for ep in existing}

    archives = fetch_recent_archives(pages=2)
    discovered = []
    seen = set()
    for a in archives:
        bvid = a.get("bvid", "")
        title = a.get("title", "")
        if not bvid or bvid in seen or bvid in existing_bvids:
            continue
        if not WEEKLY_PATTERN.search(title):
            continue
        seen.add(bvid)
        ts = int(a.get("pubdate", 0))
        pubdate = datetime.fromtimestamp(ts, tz=CST).strftime("%Y-%m-%d")
        discovered.append(
            {
                "bvid": bvid,
                "title": title,
                "pubdate": pubdate,
                "pubts": ts,
                "duration": int(a.get("duration", 0)),
                "url": f"https://www.bilibili.com/video/{bvid}/",
            }
        )

    # Sort oldest first so multiple new episodes get appended in chronological order
    discovered.sort(key=lambda x: (x["pubts"], x["bvid"]))
    return discovered


def main() -> int:
    parser = argparse.ArgumentParser(description="Check for new 《盘点一周 AI 大事》 episodes.")
    parser.add_argument(
        "--check-only",
        action="store_true",
        help="Exit 0 if new episodes exist, exit 1 if already up to date (for Orca --precheck).",
    )
    args = parser.parse_args()

    try:
        new_eps = find_new_episodes()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.check_only:
        if not new_eps:
            print("No new 《盘点一周 AI 大事》 episodes found.")
            return 1
        summary = ", ".join(f"{e['pubdate']} {e['bvid']} ({e['title']})" for e in new_eps)
        print(f"Found {len(new_eps)} new episode(s): {summary}")
        return 0

    print(json.dumps(new_eps, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
