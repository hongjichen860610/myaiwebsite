#!/usr/bin/env python3
"""按 id 给知识条目补同义词（aliases），同时写 data.json 和 js/profile.js。

只补不删；重复运行不会重复添加。用于修复「词表里有、检索里没有」的漏网说法。

用法：
  python3 scripts/add_aliases.py --dry    # 预览
  python3 scripts/add_aliases.py          # 写入
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from migrate_l0 import parse_profile, build_js_array  # noqa: E402

DATA = ROOT / "data.json"
PROFILE = ROOT / "js" / "profile.js"

# 用户实测撞到的漏网说法；key 是条目 id，value 是要补的同义词
ADDITIONS = {
    "trust-source": ["瞎说", "瞎讲", "乱说", "瞎扯"],
    "running": ["跑过步"],
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry", action="store_true", help="只预览，不写文件")
    args = parser.parse_args()

    data = json.loads(DATA.read_text(encoding="utf-8"))
    entries = data["knowledge"]
    src = PROFILE.read_text(encoding="utf-8")
    head, profile_entries, tail = parse_profile(src)

    by_id_data = {e.get("id"): e for e in entries}
    by_id_profile = {e.get("id"): e for e in profile_entries}

    changed = []
    for kid, words in ADDITIONS.items():
        for label, target in (("data.json", by_id_data.get(kid)), ("profile.js", by_id_profile.get(kid))):
            if target is None:
                print(f"⚠️ {label} 没有 id={kid}，跳过")
                continue
            aliases = target.setdefault("aliases", [])
            for word in words:
                if word in aliases:
                    continue
                aliases.append(word)
                changed.append((label, kid, word))

    if not changed:
        print("没有要补的词（已存在或 id 不存在）")
        return

    print("将补进的词：")
    for label, kid, word in changed:
        print(f"  {label:<12} {kid:<14} + {word}")

    if args.dry:
        print("\n--dry：未写文件")
        return

    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    PROFILE.write_text(head + build_js_array(profile_entries) + tail, encoding="utf-8")
    print(f"\n已写入 {DATA.name} 和 {PROFILE.name}")


if __name__ == "__main__":
    main()
