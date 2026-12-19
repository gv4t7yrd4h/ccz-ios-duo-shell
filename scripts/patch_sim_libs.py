#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 Cocos Creator 2.4 iOS 静态库的 arm64 slice 改写成 iOS Simulator 平台。

仅用于 CI 模拟器自测，不进入正式 IPA。vtool 会因 LC_VERSION_MIN_IPHONEOS(16B)
扩成 LC_BUILD_VERSION(24B) 空间不足而失败，所以这里直接改写 Mach-O 负载命令：
  - 已有 LC_BUILD_VERSION：直接把 platform 改成 iossim(7)
  - 只有 LC_VERSION_MIN_IPHONEOS：把一个 24B 的 LC_UUID 换成 LC_BUILD_VERSION，
    并把原来的 version-min 命令 cmd 改成已废弃、链接器会忽略的 LC_IDENT(8)
  - 两者都没有：保持原样（链接器会按 simulator 推断）
"""
import os
import struct
import subprocess
import sys
import tempfile

AR_MAGIC = b"!<arch>\n"
LC_IDENT = 0x08
LC_UUID = 0x1B
LC_VERSION_MIN_IPHONEOS = 0x25
LC_SOURCE_VERSION = 0x2A
LC_BUILD_VERSION = 0x32
PLATFORM_IOSSIM = 7
MINOS_150 = 0x000F0000  # 15.0


def patch_macho(data: bytes):
    if len(data) < 32:
        return data, False
    if struct.unpack_from("<I", data, 0)[0] != 0xFEEDFACF:  # 64-bit LE
        return data, False
    if struct.unpack_from("<i", data, 4)[0] != 0x0100000C:  # arm64
        return data, False

    buf = bytearray(data)
    ncmds, sizeofcmds = struct.unpack_from("<II", buf, 16)
    off, end = 32, 32 + sizeofcmds
    cmds = []
    for _ in range(ncmds):
        if off + 8 > end:
            break
        cmd, cmdsize = struct.unpack_from("<II", buf, off)
        if cmdsize < 8 or off + cmdsize > end:
            break
        cmds.append((off, cmd, cmdsize))
        off += cmdsize

    build = next((o for o, c, s in cmds if c == LC_BUILD_VERSION and s >= 24), None)
    if build is not None:
        struct.pack_into("<I", buf, build + 8, PLATFORM_IOSSIM)
        return bytes(buf), True

    vermin = next(((o, s) for o, c, s in cmds if c == LC_VERSION_MIN_IPHONEOS), None)
    if vermin is None:
        return data, False

    uuid = next((o for o, c, s in cmds if c == LC_UUID and s == 24), None)
    if uuid is None:
        uuid = next((o for o, c, s in cmds if s == 24 and c in (LC_SOURCE_VERSION,)), None)
    if uuid is None:
        return data, False

    # 24B: cmd, cmdsize, platform, minos, sdk, ntools
    struct.pack_into("<IIIIII", buf, uuid,
                     LC_BUILD_VERSION, 24, PLATFORM_IOSSIM,
                     MINOS_150, MINOS_150, 0)
    # 旧 version-min 命令改成已废弃的 LC_IDENT，链接器忽略；cmdsize 仍是 16
    struct.pack_into("<I", buf, vermin[0], LC_IDENT)
    return bytes(buf), True


def patch_archive(path: str) -> int:
    with open(path, "rb") as f:
        raw = f.read()
    if not raw.startswith(AR_MAGIC):
        return 0

    out = bytearray(AR_MAGIC)
    pos = len(AR_MAGIC)
    patched = 0
    while pos + 60 <= len(raw):
        hdr = raw[pos:pos + 60]
        if hdr[58:60] != b"`\n":
            break
        try:
            size = int(hdr[48:58].decode("ascii").strip())
        except ValueError:
            break
        data = raw[pos + 60:pos + 60 + size]

        prefix = b""
        name = hdr[0:16].decode("ascii", "replace").strip()
        if name.startswith("#1/"):
            try:
                n = int(name[3:])
                prefix, data = data[:n], data[n:]
            except ValueError:
                pass

        new_body, changed = patch_macho(data)
        if changed:
            patched += 1
        new_data = prefix + new_body

        new_hdr = bytearray(hdr)
        new_hdr[48:58] = ("%-10d" % len(new_data)).encode("ascii")
        out += new_hdr + new_data
        if len(new_data) % 2:
            out += b"\n"
        pos += 60 + size + (size % 2)

    if patched:
        with open(path, "wb") as f:
            f.write(out)
    return patched


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: patch_sim_libs.py <cocos2d-x root>")
        return 2
    engine = sys.argv[1]
    libdir = os.path.join(engine, "external", "ios", "libs")
    if not os.path.isdir(libdir):
        print("library dir not found: " + libdir)
        return 2

    tmpdir = tempfile.mkdtemp(prefix="ccz-simlibs-")
    try:
        for name in sorted(os.listdir(libdir)):
            if not name.endswith(".a"):
                continue
            lib = os.path.join(libdir, name)
            thin = os.path.join(tmpdir, name)
            ret = subprocess.run(["lipo", "-thin", "arm64", lib, "-o", thin],
                                 stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            if ret.returncode != 0:
                print("[simlib] %s: no arm64 slice, skip" % name)
                continue
            n = patch_archive(thin)
            if n == 0:
                print("[simlib] %s: nothing patched" % name)
                continue
            os.replace(thin, lib)
            print("[simlib] %s: patched %d objects -> iossim" % (name, n))
    finally:
        import shutil
        shutil.rmtree(tmpdir, ignore_errors=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
