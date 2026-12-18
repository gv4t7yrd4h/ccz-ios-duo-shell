#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
让 Cocos 的 EAGLView 直接作为根视图铺满屏幕（原生方式）。

历史：曾尝试用 CCZDuoAdaptiveView 容器包裹 EAGLView 做内外屏适配，但容器改变了
EAGLView 的 frame/坐标系，与 Cocos 内部记录的分辨率不一致，导致：
  - 触摸坐标错位（点 A 触发 B）
  - 画面偏移、留大黑边、不铺满
Cocos 引擎自身按 fit-height + 1280x800 处理分辨率适配和触摸换算，只要 EAGLView
直接铺满 rootViewController.view，全屏和触摸都由引擎原生正确处理。
因此本脚本负责：撤销任何 CCZDuoAdaptiveView 包裹，恢复 EAGLView 直挂。
脚本幂等。
"""

from pathlib import Path
import re
import sys


# 需要撤销的容器 import（历史注入）
IMPORT_LINE = '#import "CCZDuoAdaptiveView.m"'

# 撤销曾经的三行容器赋值，恢复成一句 self.view = <eaglView>;
WRAP_RE = re.compile(
    r"(?m)^(?P<indent>[ \t]*)CCZDuoAdaptiveView \*__cczDuoView = "
    r"\[\[CCZDuoAdaptiveView alloc\] initWithGameView:(?P<expr>[^\]]+?) "
    r"designResolution:CGSizeMake\([^\n]*\)\];\n"
    r"(?:[ \t]*__cczDuoView\.frame[^\n]*\n)?"
    r"(?:[ \t]*__cczDuoView\.autoresizingMask[^\n]*\n)?"
    r"(?P=indent)(?:self|viewController|_viewController)\s*\.\s*view\s*=\s*__cczDuoView;"
)


def patch_file(path: Path) -> bool:
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return False

    original = text

    # 1) 撤销容器包裹 -> 直接把 eaglView 交给 self.view，铺满、可伸缩
    def unwrap(match: re.Match) -> str:
        indent = match.group("indent")
        expr = match.group("expr").strip()
        # expr 原本是 initWithGameView: 的参数，通常已含 (__bridge CCEAGLView *)。
        # 若已带桥接转换就直接用，避免重复转换导致编译错误。
        rhs = expr if "__bridge" in expr else f"(__bridge CCEAGLView *){expr}"
        return (
            f"{indent}CCEAGLView *__cczEaglView = {rhs};\n"
            f"{indent}__cczEaglView.frame = [[UIScreen mainScreen] bounds];\n"
            f"{indent}__cczEaglView.autoresizingMask = "
            f"UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;\n"
            f"{indent}self.view = __cczEaglView;"
        )

    text, n = WRAP_RE.subn(unwrap, text)

    # 2) 移除历史容器 import（撤销后不再需要 CCZDuoAdaptiveView.m）
    text = text.replace(IMPORT_LINE + "\n", "")

    if text == original:
        return False

    path.write_text(text, encoding="utf-8")
    print("restored native EAGLView: %s (解包裹 %d 处)" % (path, n))
    return True


def main() -> int:
    if len(sys.argv) != 2:
        print("用法: inject_duo_patch.py <proj.ios_mac 目录>", file=sys.stderr)
        return 2

    ios_dir = Path(sys.argv[1])
    if not ios_dir.exists():
        print("目录不存在: %s" % ios_dir, file=sys.stderr)
        return 2

    candidates = []
    for name in ("AppController.mm", "AppController.m", "RootViewController.mm", "RootViewController.m"):
        candidates.extend(ios_dir.rglob(name))

    changed = 0
    for path in candidates:
        if patch_file(path):
            changed += 1
            print("patched: %s" % path)

    if not candidates:
        print("warning: 未找到 AppController/RootViewController 源文件")

    print("Duo 容器注入完成，修改 %d 个文件。" % changed)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
