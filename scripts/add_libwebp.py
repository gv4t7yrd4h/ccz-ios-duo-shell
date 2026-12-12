#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""给 ccz.xcodeproj 的 iOS target 补上 libwebp.a（Cocos 2.4 模板漏链，导致 WebP 符号未定义）。"""
from pathlib import Path
import sys

PBX = Path(sys.argv[1])
BUILD_ID = "CCZWEBP01"
FILE_ID = "CCZWEBP02"
REF_LINE = (
    f'\t\t{FILE_ID} /* libwebp.a */ = {{isa = PBXFileReference; lastKnownFileType = "archive.ar"; '
    f'name = libwebp.a; path = "__COCOS2DX_ROOT__/external/ios/libs/libwebp.a"; sourceTree = "<absolute>"; }};\n'
)
BUILD_LINE = (
    f"\t\t{BUILD_ID} /* libwebp.a in Frameworks */ = {{isa = PBXBuildFile; "
    f"fileRef = {FILE_ID} /* libwebp.a */; }};\n"
)
PHASE_LINE = f"\t\t\t\t{BUILD_ID} /* libwebp.a in Frameworks */,\n"

text = PBX.read_text(encoding="utf-8")
if BUILD_ID in text:
    print("libwebp 已注入，跳过")
    raise SystemExit(0)

text = text.replace(
    "/* Begin PBXBuildFile section */\n",
    "/* Begin PBXBuildFile section */\n" + BUILD_LINE,
    1,
)
text = text.replace(
    "/* Begin PBXFileReference section */\n",
    "/* Begin PBXFileReference section */\n" + REF_LINE,
    1,
)
# 两个 frameworks phase，都加；Mac target 也无害（同引擎库目录有 mac 版，但路径用 ios 版也能链）
marker = "\t\tA922753A1517C094001B78AA /* Frameworks */ = {\n"
if marker in text:
    idx = text.index(marker)
    files_idx = text.index("\t\t\tfiles = (\n", idx) + len("\t\t\tfiles = (\n")
    text = text[:files_idx] + PHASE_LINE + text[files_idx:]
else:
    raise SystemExit("找不到 iOS Frameworks build phase")

PBX.write_text(text, encoding="utf-8")
print("已注入 libwebp.a")
