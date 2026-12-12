#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 Cocos 生成的 iOS 模板真正挂上 CCZDuoAdaptiveView。

Cocos 2.4 生成的模板里，EAGLView 通常这样交给控制器：
    viewController.view = eaglView;
或者：
    self.view = eaglView;

本脚本把它改成：
    CCZDuoAdaptiveView *__cczDuoView = [[CCZDuoAdaptiveView alloc] initWithGameView:eaglView designResolution:CGSizeMake(1280, 800)];
    __cczDuoView.frame = [[UIScreen mainScreen] bounds];
    __cczDuoView.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    viewController.view = __cczDuoView;

这样 Cocos 仍然拿原来的 eaglView 做 GLViewImpl，只是 UI 展示层换成会随 iPhone Duo
内外屏实时重排的容器。脚本幂等，重复执行不会二次包裹。
"""

from pathlib import Path
import re
import sys


# 直接引入 .m，让它随 RootViewController.mm 一起编译，无需改 pbxproj。
IMPORT_LINE = '#import "CCZDuoAdaptiveView.m"'
ASSIGN_RE = re.compile(
    r"(?m)^(?P<indent>[ \t]*)(?P<target>"
    r"(?:self|viewController|_viewController)\s*\.\s*view|self\.view)"
    r"\s*=\s*(?P<expr>[^;]+);"
)


def patch_file(path: Path) -> bool:
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return False

    original = text
    did_wrap = False

    # 已经注入过就不再包一层。
    if "__cczDuoView" not in text:
        def wrap(match: re.Match) -> str:
            indent = match.group("indent")
            target = match.group("target")
            expr = match.group("expr").strip()
            return (
                f"{indent}CCZDuoAdaptiveView *__cczDuoView = "
                f"[[CCZDuoAdaptiveView alloc] initWithGameView:{expr} "
                f"designResolution:CGSizeMake(1280, 800)];\n"
                f"{indent}__cczDuoView.frame = [[UIScreen mainScreen] bounds];\n"
                f"{indent}__cczDuoView.autoresizingMask = "
                f"UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;\n"
                f"{indent}{target} = __cczDuoView;"
            )

        text, count = ASSIGN_RE.subn(wrap, text, count=1)
        did_wrap = count > 0
        if count == 0:
            print("warning: %s 没找到 view 赋值语句，跳过" % path)

    # 只有真正包裹视图的那个文件才 #import ".m"，否则多个 .mm 同时编译
    # CCZDuoAdaptiveView.m 会产生重复实现，链接失败。
    if did_wrap and IMPORT_LINE not in text:
        text = IMPORT_LINE + "\n" + text

    if text == original:
        return False

    path.write_text(text, encoding="utf-8")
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
