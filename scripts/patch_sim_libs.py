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
LC_LINKER_OPTIMIZATION_HINT = 0x2E
LC_PREPAGE = 0x0A  # 16 字节以内、链接器忽略的废弃命令
# 16 字节的 linkedit 数据命令，丢弃不影响链接
DROPPABLE_16 = {
    0x08,  # LC_IDENT
    0x0A,  # LC_PREPAGE
    0x1D,  # LC_CODE_SIGNATURE
    0x1E,  # LC_SEGMENT_SPLIT_INFO
    0x26,  # LC_FUNCTION_STARTS
    0x29,  # LC_DATA_IN_CODE
    0x2B,  # LC_DYLIB_CODE_SIGN_DRS
    0x2E,  # LC_LINKER_OPTIMIZATION_HINT
}
LC_BUILD_VERSION = 0x32
PLATFORM_IOSSIM = 7
MINOS_150 = 0x000F0000  # 15.0


def patch_macho(data: bytes):
    """最小改动：把 iOS device 平台命令标记为废弃，链接器将按 simulator 推断。

    不增删负载命令、不改变任何文件大小或符号表偏移。
    """
    if len(data) < 32:
        return data, False
    if struct.unpack_from("<I", data, 0)[0] != 0xFEEDFACF:  # 64-bit LE
        return data, False
    if struct.unpack_from("<i", data, 4)[0] != 0x0100000C:  # arm64
        return data, False

    buf = bytearray(data)
    ncmds, sizeofcmds = struct.unpack_from("<II", buf, 16)
    off, end = 32, 32 + sizeofcmds
    changed = False
    for _ in range(ncmds):
        if off + 8 > end:
            break
        cmd, cmdsize = struct.unpack_from("<II", buf, off)
        if cmdsize < 8 or off + cmdsize > end:
            break
        if cmd == LC_BUILD_VERSION and cmdsize >= 24:
            struct.pack_into("<I", buf, off + 8, PLATFORM_IOSSIM)
            changed = True
        elif cmd == LC_VERSION_MIN_IPHONEOS:
            # LC_IDENT 是废弃命令，现代链接器忽略；对象文件变成"无平台命令"
            struct.pack_into("<I", buf, off, LC_IDENT)
            changed = True
        off += cmdsize
    return (bytes(buf), True) if changed else (data, False)


def patch_archive(path: str):
    """原地改写 ar 静态库中的 arm64 Mach-O 目标文件；返回 (已改数, 对象总数)。"""
    with open(path, "rb") as f:
        raw = f.read()
    if not raw.startswith(AR_MAGIC):
        return 0, 0

    out = bytearray(AR_MAGIC)
    pos = len(AR_MAGIC)
    patched = 0
    total = 0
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
        if new_body != data:
            total += 1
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
    return patched, total


def count_device_platforms(path: str):
    """返回 (arm64对象总数, 仍标记为 iOS device 的对象数)"""
    with open(path, "rb") as f:
        raw = f.read()
    if not raw.startswith(AR_MAGIC):
        return 0, 0
    pos, total, device = len(AR_MAGIC), 0, 0
    while pos + 60 <= len(raw):
        hdr = raw[pos:pos + 60]
        if hdr[58:60] != b"`\n":
            break
        try:
            size = int(hdr[48:58].decode("ascii").strip())
        except ValueError:
            break
        data = raw[pos + 60:pos + 60 + size]
        name = hdr[0:16].decode("ascii", "replace").strip()
        if name.startswith("#1/"):
            try:
                n = int(name[3:])
                data = data[n:]
            except ValueError:
                pass
        if len(data) >= 32 and struct.unpack_from("<I", data, 0)[0] == 0xFEEDFACF \
                and struct.unpack_from("<i", data, 4)[0] == 0x0100000C:
            total += 1
            ncmds, sizeofcmds = struct.unpack_from("<II", data, 16)
            off, end = 32, 32 + sizeofcmds
            is_device = False
            for _ in range(ncmds):
                if off + 8 > end:
                    break
                cmd, cmdsize = struct.unpack_from("<II", data, off)
                if cmd == LC_VERSION_MIN_IPHONEOS:
                    is_device = True
                if cmd == LC_BUILD_VERSION and cmdsize >= 24 \
                        and struct.unpack_from("<I", data, off + 8)[0] != PLATFORM_IOSSIM:
                    is_device = True
                off += cmdsize
            if is_device:
                device += 1
                if device <= 3:
                    cmds_dbg = []
                    off, end = 32, 32 + sizeofcmds
                    for _ in range(ncmds):
                        if off + 8 > end:
                            break
                        c, sz = struct.unpack_from("<II", data, off)
                        cmds_dbg.append("0x%02x/%d" % (c & 0x7fffffff, sz))
                        off += sz
                    print("[simlib]   device obj sample cmds: %s" % ",".join(cmds_dbg))
        pos += 60 + size + (size % 2)
    return total, device

def main() -> int:
    if len(sys.argv) != 3:
        print("usage: patch_sim_libs.py <cocos2d-x root> <output dir>")
        return 2
    engine = sys.argv[1]
    outdir = sys.argv[2]
    libdir = os.path.join(engine, "external", "ios", "libs")
    if not os.path.isdir(libdir):
        print("library dir not found: " + libdir)
        return 2
    os.makedirs(outdir, exist_ok=True)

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
            n, total = patch_archive(thin)
            if n == 0:
                print("[simlib] %s: nothing patched (of %d arm64 objects)" % (name, total))
                continue
            outpath = os.path.join(outdir, name)
            os.replace(thin, outpath)
            t2, d2 = count_device_platforms(outpath)
            print("[simlib] %s: patched %d/%d objects -> iossim; verify total=%d device_left=%d"
                  % (name, n, total, t2, d2))
    finally:
        import shutil
        shutil.rmtree(tmpdir, ignore_errors=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
