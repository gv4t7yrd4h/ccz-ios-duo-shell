#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Cocos 2.4 iOS 启动方向断言修复。

iOS 27 Scene 生命周期下，AppDelegate 构造阶段 statusBarOrientation 可能是
UIInterfaceOrientationUnknown，CCDevice::getDeviceRotation() 的 default 分支
直接 assert(false)，导致启动即 SIGABRT。游戏是纯横屏，这里把未知方向兜底为
LandscapeRight（_90）。
"""
import sys
from pathlib import Path


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: patch_rotation.py <cocos2d-x root>")
        return 2
    path = Path(sys.argv[1]) / "cocos" / "platform" / "ios" / "CCDevice-ios.mm"
    if not path.exists():
        print("not found: %s" % path)
        return 2
    text = path.read_text(encoding="utf-8", errors="surrogateescape")
    old = """        default:
            assert(false);
            break;"""
    new = """        default:
            // iOS 27 Scene 启动阶段可能返回 Unknown；游戏为纯横屏，兜底为横屏
            ret = Device::Rotation::_90;
            break;"""
    if old in text:
        path.write_text(text.replace(old, new, 1), encoding="utf-8", errors="surrogateescape")
        print("patched rotation fallback: %s" % path)
    elif "iOS 27 Scene 启动阶段可能返回 Unknown" in text:
        print("rotation fallback already patched")
    else:
        print("warning: rotation default pattern not found")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
