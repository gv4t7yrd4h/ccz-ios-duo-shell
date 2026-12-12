#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 Cocos Creator.app 内自带 console 脚本里少数 Python 2 写法改成兼容新 Python。

用法： python3 scripts/patch_cocos_py.py <CocosCreator.app/Contents/Resources/cocos2d-x/tools>

幂等；只改文本，不改二进制。和 scripts/pycompat/sitecustomize.py 双保险。
"""

from pathlib import Path
import re
import sys


JSON_KWARG_RE = re.compile(r",\s*encoding\s*=\s*(['\"])[^'\"]*\1\s*(?=\))")
HAS_KEY_RE = re.compile(
    r"(?P<obj>[A-Za-z_][A-Za-z0-9_\.\[\]'\"]*)\.has_key\((?P<key>[^()]*)\)"
)


def patch_file(path: Path) -> bool:
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return False

    original = text
    text = JSON_KWARG_RE.sub("", text)
    text = HAS_KEY_RE.sub(lambda m: "(%s in %s)" % (m.group("key"), m.group("obj")), text)

    if text == original:
        return False

    path.write_text(text, encoding="utf-8")
    return True


def main() -> int:
    if len(sys.argv) != 2:
        print("用法: patch_cocos_py.py <cocos2d-x/tools 目录>", file=sys.stderr)
        return 2

    root = Path(sys.argv[1])
    if not root.exists():
        print("目录不存在: %s" % root, file=sys.stderr)
        return 2

    changed = 0
    for path in root.rglob("*.py"):
        if patch_file(path):
            changed += 1
            print("patched: %s" % path)

    print("Cocos Python 兼容补丁完成，修改 %d 个文件。" % changed)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
