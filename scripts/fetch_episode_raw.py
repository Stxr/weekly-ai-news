#!/usr/bin/env python3
"""Fetch metadata, official Bilibili desc, and subtitles (Bilibili ai-zh or local Whisper fallback) for new episodes."""

import argparse
from datetime import datetime, timezone, timedelta
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request

from check_new_episodes import find_new_episodes

ROOT = pathlib.Path(__file__).resolve().parent.parent
CST = timezone(timedelta(hours=8))
YTDLP = shutil.which("yt-dlp") or "/opt/homebrew/bin/yt-dlp"
UV = shutil.which("uv") or "/Users/txr/.local/bin/uv"


def fetch_view_meta(bvid: str) -> dict:
    url = f"https://api.bilibili.com/x/web-interface/view?bvid={bvid}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
            "Referer": "https://www.bilibili.com/",
        },
    )
    with urllib.request.urlopen(req, timeout=15) as r:
        data = json.loads(r.read().decode("utf-8"))
    if data.get("code") != 0:
        raise RuntimeError(f"view API failed for {bvid}: {data.get('code')} {data.get('message')}")
    d = data["data"]
    pubdate = datetime.fromtimestamp(int(d["pubdate"]), tz=CST).strftime("%Y-%m-%d")
    return {
        "bvid": bvid,
        "title": d["title"].strip(),
        "pubdate": pubdate,
        "duration": int(d["duration"]),
        "desc": (d.get("desc") or "").strip(),
        "url": f"https://www.bilibili.com/video/{bvid}/",
    }


def srt_to_txt(srt_text: str) -> str:
    lines = []
    for block in re.split(r"\r?\n\r?\n", srt_text.strip()):
        parts = [ln.strip() for ln in block.splitlines() if ln.strip()]
        if len(parts) >= 3 and "-->" in parts[1]:
            lines.append(" ".join(parts[2:]))
        elif len(parts) >= 2 and "-->" in parts[0]:
            lines.append(" ".join(parts[1:]))
    return "\n".join(lines).strip()


def format_srt_ts(seconds: float) -> str:
    ms = max(0, int(round(seconds * 1000)))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def download_bilibili_subtitle(bvid: str, ep_dir: pathlib.Path) -> tuple[pathlib.Path, pathlib.Path] | None:
    with tempfile.TemporaryDirectory(prefix=f"sub_{bvid}_") as tmp:
        tmp_path = pathlib.Path(tmp)
        cmd = [
            YTDLP,
            "--cookies-from-browser", "safari",
            "--write-subs",
            "--sub-langs", "ai-zh,zh-CN,zh",
            "--convert-subs", "srt",
            "--skip-download",
            "-o", str(tmp_path / "video.%(ext)s"),
            f"https://www.bilibili.com/video/{bvid}/",
        ]
        subprocess.run(cmd, capture_output=True, text=True, check=False)
        srts = sorted(tmp_path.glob("*.srt"))
        if not srts:
            return None
        srt_content = srts[0].read_text(encoding="utf-8", errors="replace").strip()
        if not srt_content:
            return None
        srt_dest = ep_dir / "subtitle.ai-zh.srt"
        txt_dest = ep_dir / "subtitle.ai-zh.txt"
        srt_dest.write_text(srt_content + "\n", encoding="utf-8")
        txt_dest.write_text(srt_to_txt(srt_content) + "\n", encoding="utf-8")
        return srt_dest, txt_dest


def transcribe_with_whisper(bvid: str, ep_dir: pathlib.Path) -> tuple[pathlib.Path, pathlib.Path]:
    with tempfile.TemporaryDirectory(prefix=f"asr_{bvid}_") as tmp:
        tmp_path = pathlib.Path(tmp)
        audio_tpl = str(tmp_path / "audio.%(ext)s")
        dl = subprocess.run(
            [
                YTDLP,
                "--cookies-from-browser", "safari",
                "-f", "bestaudio/best",
                "-o", audio_tpl,
                f"https://www.bilibili.com/video/{bvid}/",
            ],
            capture_output=True,
            text=True,
        )
        media_files = [p for p in tmp_path.iterdir() if p.is_file() and not p.name.endswith(".part")]
        if dl.returncode != 0 or not media_files:
            raise RuntimeError(f"yt-dlp audio download failed for {bvid}: {dl.stderr[-400:]}")
        media_file = media_files[0]

        out_json = tmp_path / "whisper_out.json"
        whisper_script = (
            "import json, sys, mlx_whisper; "
            "res = mlx_whisper.transcribe(sys.argv[1], "
            "path_or_hf_repo='mlx-community/whisper-large-v3-turbo', "
            "language='zh', initial_prompt='以下是关于人工智能、大模型、开源项目的中文科技周报。'); "
            "open(sys.argv[2], 'w', encoding='utf-8').write(json.dumps(res, ensure_ascii=False))"
        )
        run = subprocess.run(
            [UV, "run", "--with", "mlx-whisper", "python3", "-c", whisper_script, str(media_file), str(out_json)],
            capture_output=True,
            text=True,
        )
        if run.returncode != 0 or not out_json.exists():
            raise RuntimeError(f"mlx-whisper failed for {bvid}: {run.stderr[-500:]}")

        data = json.loads(out_json.read_text(encoding="utf-8"))
        segments = data.get("segments") or []
        srt_blocks = []
        txt_lines = []
        for idx, seg in enumerate(segments, 1):
            text = (seg.get("text") or "").strip()
            if not text:
                continue
            srt_blocks.append(f"{idx}\n{format_srt_ts(seg['start'])} --> {format_srt_ts(seg['end'])}\n{text}")
            txt_lines.append(text)

        srt_dest = ep_dir / "subtitle.whisper-zh.srt"
        txt_dest = ep_dir / "subtitle.whisper-zh.txt"
        srt_dest.write_text("\n\n".join(srt_blocks) + "\n", encoding="utf-8")
        txt_dest.write_text("\n".join(txt_lines) + "\n", encoding="utf-8")
        return srt_dest, txt_dest


def process_bvid(bvid: str) -> dict:
    meta = fetch_view_meta(bvid)
    folder_rel = f"episodes/{meta['pubdate']}_{bvid}"
    ep_dir = ROOT / folder_rel
    ep_dir.mkdir(parents=True, exist_ok=True)

    sub_pair = download_bilibili_subtitle(bvid, ep_dir)
    if sub_pair is None:
        print(f"[{bvid}] No Bilibili soft subtitle found; running local mlx-whisper fallback...", file=sys.stderr)
        sub_pair = transcribe_with_whisper(bvid, ep_dir)

    srt_dest, txt_dest = sub_pair
    return {
        "bvid": bvid,
        "pubdate": meta["pubdate"],
        "duration": meta["duration"],
        "title": meta["title"],
        "url": meta["url"],
        "folder": folder_rel,
        "srt_path": str(srt_dest.relative_to(ROOT)),
        "txt_path": str(txt_dest.relative_to(ROOT)),
        "bili_desc": meta["desc"],
        "subtitle_txt": txt_dest.read_text(encoding="utf-8").strip(),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch raw metadata & subtitles for new weekly AI episodes.")
    parser.add_argument("bvids", nargs="*", help="BVIDs to fetch (or pass --auto)")
    parser.add_argument("--auto", action="store_true", help="Automatically discover and fetch all new episodes.")
    parser.add_argument("--out", default="/tmp/weekly-ai-news-pending.json", help="Output JSON path.")
    args = parser.parse_args()

    bvids = list(args.bvids)
    if args.auto:
        bvids = [e["bvid"] for e in find_new_episodes()]

    if not bvids:
        print("No new episodes to fetch.")
        pathlib.Path(args.out).write_text("[]", encoding="utf-8")
        return 0

    results = [process_bvid(b) for b in bvids]
    out_path = pathlib.Path(args.out)
    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Fetched {len(results)} episode(s) -> {out_path}")
    print(json.dumps(results, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
