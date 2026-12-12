#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 proj.ios_mac 下 xcconfig 里的 cocos2d-x 路径换成占位符或实际路径。

用法:
  python3 patch_xcconfig.py <proj.ios_mac 目录>            # 本机：写占位符
  python3 patch_xcconfig.py <proj.ios_mac 目录> <引擎路径>  # CI：写实际路径
"""

import re
import sys
from pathlib import Path

PLACEHOLDER = "__COCOS2DX_ROOT__"
PATTERN = re.compile(r"[A-Za-z]:[\\/][^\"\s]*?[\\/]tools[\\/]resources[\\/]cocos2d-x")


def main() -> int:
    if len(sys.argv) not in (2, 3):
        print("用法: patch_xcconfig.py <proj.ios_mac> [引擎路径]", file=sys.stderr)
        return 2

    root = Path(sys.argv[1])
    replacement = sys.argv[2] if len(sys.argv) == 3 else PLACEHOLDER
    total = 0
    for f in root.rglob("*.xcconfig"):
        text = f.read_text(encoding="utf-8")
        new, n1 = PATTERN.subn(replacement, text)
        n2 = new.count(PLACEHOLDER)
        if replacement != PLACEHOLDER and n2:
            new = new.replace(PLACEHOLDER, replacement)
            total += n2
        total += n1
        if new != text:
            f.write_text(new, encoding="utf-8")
    print(f"xcconfig 替换 {total} 处 -> {replacement}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
