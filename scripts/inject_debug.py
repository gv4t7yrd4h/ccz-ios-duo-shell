#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把诊断 HUD 注入 iOS 原生工程（仅自测构建调用，正式 IPA 不调用）。

做两件事（幂等）：
  1. 复制 CCZDebugHUD.{h,mm} 到 ios/ 源码目录
  2. AppController.mm：
       - import CCZDebugHUD.mm（内联编译，无需改 pbxproj）
       - didFinishLaunching 末尾 app->start() 之后插入 [CCZDebugHUD install]
"""
from pathlib import Path
import shutil
import sys


def main() -> int:
    if len(sys.argv) != 2:
        print("用法: inject_debug.py <proj.ios_mac 目录>", file=sys.stderr)
        return 2
    ios_dir = Path(sys.argv[1])
    if not ios_dir.exists():
        print("目录不存在: %s" % ios_dir, file=sys.stderr)
        return 2

    repo = Path(__file__).resolve().parent.parent
    src = repo / "Shell" / "Sources"

    # 找 ios 源码目录
    ios_src = ios_dir / "ios"
    if not ios_src.is_dir():
        ios_src = ios_dir

    # 1) 复制 HUD 源码（DuoAdapt 由 inject_duo.sh 负责，正式/自测都会注入）
    for name in ("CCZDebugHUD.h", "CCZDebugHUD.mm"):
        shutil.copyfile(str(src / name), str(ios_src / name))
        print("copied %s -> %s" % (name, ios_src))

    # 2) 改 AppController.mm
    app = None
    for p in (ios_src / "AppController.mm", ios_src / "AppController.m"):
        if p.exists():
            app = p
            break
    if app is None:
        print("未找到 AppController.mm", file=sys.stderr)
        return 3

    text = app.read_text(encoding="utf-8")

    # DuoAdapt import 已在 AppController.mm 源码里静态存在（inject_duo.sh 复制文件）；
    # HUD import 放 SceneDelegate 之后注入。
    imp = '#import "CCZDebugHUD.mm"\n'
    if imp not in text:
        marker = '#import "CCZSceneDelegate.m"'
        if marker in text:
            text = text.replace(marker, marker + "\n" + imp, 1)
        else:
            text = imp + text
        print("inserted import: %s" % imp.strip())

    call = "    [CCZDebugHUD install];\n"
    if call not in text:
        marker = "    app->start();"
        if marker in text:
            text = text.replace(marker, marker + "\n" + call, 1)
            print("inserted HUD install call")
        else:
            print("warning: 未找到 app->start()，HUD 未装配调用", file=sys.stderr)

    app.write_text(text, encoding="utf-8")
    print("inject_debug.py 完成: %s" % app)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
