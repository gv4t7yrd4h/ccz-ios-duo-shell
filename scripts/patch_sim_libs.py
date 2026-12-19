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

    # 优先找 24B 可替换命令（UUID / SOURCE_VERSION）
    uuid = next((o for o, c, s in cmds if c == LC_UUID and s == 24), None)
    if uuid is None:
        uuid = next((o for o, c, s in cmds if s == 24 and c in (LC_SOURCE_VERSION,)), None)
    if uuid is not None:
        # 24B: cmd, cmdsize, platform, minos, sdk, ntools
        struct.pack_into("<IIIIII", buf, uuid,
                         LC_BUILD_VERSION, 24, PLATFORM_IOSSIM,
                         MINOS_150, MINOS_150, 0)
        # 旧 version-min 命令改成已废弃的 LC_IDENT，链接器忽略；cmdsize 仍是 16
        struct.pack_into("<I", buf, vermin[0], LC_IDENT)
        return bytes(buf), True

    # 没有 24B 命令时：把紧随其后的 16B 链接器提示命令一起吃掉。
    # 两条 16B = 32B，重写成 LC_BUILD_VERSION(24B) + LC_PREPAGE(8B)。
    # ncmds 与 sizeofcmds 都不变，不需要移动任何段数据。
    idx = next((i for i, (o, c, s) in enumerate(cmds) if o == vermin[0]), -1)
    if idx < 0:
        return data, False

    # 优先使用后一条 16B 命令
    if idx + 1 < len(cmds):
        nxt = cmds[idx + 1]
        if nxt[2] == 16 and nxt[1] in DROPPABLE_16:
            struct.pack_into("<IIIIII", buf, vermin[0],
                             LC_BUILD_VERSION, 24, PLATFORM_IOSSIM,
                             MINOS_150, MINOS_150, 0)
            struct.pack_into("<II", buf, vermin[0] + 24, LC_PREPAGE, 8)
            return bytes(buf), True

    # 丢弃紧随其后的可选命令（如 LC_DYSYMTAB），用其前 24B 写 LC_BUILD_VERSION。
    # 段/符号数据都在数据区，负载命令区缩短不影响文件偏移。
    DROPPABLE_ENTIRE = {
        0x0B,  # LC_DYSYMTAB
        0x1D,  # LC_CODE_SIGNATURE
        0x1E,  # LC_SEGMENT_SPLIT_INFO
        0x26,  # LC_FUNCTION_STARTS
        0x29,  # LC_DATA_IN_CODE
        0x2B,  # LC_DYLIB_CODE_SIGN_DRS
        0x2E,  # LC_LINKER_OPTIMIZATION_HINT
        LC_UUID, LC_SOURCE_VERSION,
    }
    droppable = next((c for c in cmds[idx + 1:]
                      if c[1] in DROPPABLE_ENTIRE and c[2] >= 24), None)
    if droppable is not None:
        region = bytearray(data[32:end])
        nr, ns = droppable[0] - 32, droppable[2]
        new_region = bytearray(region[:nr])
        new_region += struct.pack("<IIIIII", LC_BUILD_VERSION, 24,
                                  PLATFORM_IOSSIM, MINOS_150, MINOS_150, 0)
        new_region += region[nr + ns:]
        buf[32:32 + len(new_region)] = new_region
        struct.pack_into("<I", buf, 20, len(new_region))
        # vermin 改成废弃命令，避免链接器仍看到 iOS device 平台
        struct.pack_into("<I", buf, vermin[0], LC_IDENT)
        # 文件总长度不变：负载命令区缩短后空出的字节留作填充，数据区偏移不动
        return bytes(buf), True

    # 兜底：用前一条 16B 可丢弃命令拼接
    if idx > 0:
        prv = cmds[idx - 1]
        if prv[2] == 16 and prv[1] in DROPPABLE_16:
            struct.pack_into("<IIIIII", buf, prv[0],
                             LC_BUILD_VERSION, 24, PLATFORM_IOSSIM,
                             MINOS_150, MINOS_150, 0)
            struct.pack_into("<II", buf, prv[0] + 24, LC_PREPAGE, 8)
            return bytes(buf), True

    return data, False


def patch_archive(path: str) -> int:
    with open(path, "rb") as f:
        raw = f.read()
    if not raw.startswith(AR_MAGIC):
        return 0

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

        probe, _ = patch_macho(data)
        if probe != data:
            total += 1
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
