#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 Cocos Creator 在 Windows 上生成的工程里写死的本机引擎路径换成占位符，
CI 里再把占位符替换成 macOS runner 上 CocosCreator.app 的实际路径。

用法:
  python3 relocate_engine.py <project.pbxproj>          # 本机：写占位符
  python3 relocate_engine.py <project.pbxproj> <path>   # CI：替换成实际路径
"""

import sys
from pathlib import Path

WIN_PREFIX = r"C:\Users\wcmph\WorkBuddy\2026-12-12-16-47-41\tools\resources\cocos2d-x"
PLACEHOLDER = "__COCOS2DX_ROOT__"


def main() -> int:
    if len(sys.argv) not in (2, 3):
        print("用法: relocate_engine.py <pbxproj> [新引擎路径]", file=sys.stderr)
        return 2

    pbx = Path(sys.argv[1])
    replacement = sys.argv[2] if len(sys.argv) == 3 else PLACEHOLDER
    text = pbx.read_text(encoding="utf-8")

    count = text.count(WIN_PREFIX)
    text = text.replace(WIN_PREFIX, replacement)

    # 仓库里提交的是占位符版本：CI 阶段要把占位符换成真实引擎路径。
    ph_count = text.count(PLACEHOLDER)
    if ph_count and replacement != PLACEHOLDER:
        text = text.replace(PLACEHOLDER, replacement)
        count += ph_count

    # 兜底：如果以后换了机器生成，用正则抓任意 <盘符>:\...\tools\resources\cocos2d-x
    if count == 0:
        import re
        pattern = re.compile(r"[A-Za-z]:[\\/][^\"; ]*?[\\/]tools[\\/]resources[\\/]cocos2d-x")
        text, n = pattern.subn(replacement, text)
        count = n

    pbx.write_text(text, encoding="utf-8")
    print(f"替换引擎路径 {count} 处 -> {replacement}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
