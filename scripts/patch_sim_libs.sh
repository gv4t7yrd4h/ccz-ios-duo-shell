#!/bin/bash
# 把 Cocos Creator 2.4 自带的 iOS 第三方静态库（arm64 slice 是 device 版）
# 改写成 iOS Simulator arm64 版，仅供 CI 模拟器自测使用；不进入正式 IPA 构建。
#
# 原理：vtool -set-build-version iossim 只能处理 Mach-O 文件，不能直接处理 .a。
#       所以：lipo -thin arm64 -> ar x -> 逐个 vtool -> ar rcs 重新封装。
set -euo pipefail

ENGINE="${1:?usage: patch_sim_libs.sh <cocos2d-x root>}"
LIBDIR="$ENGINE/external/ios/libs"
test -d "$LIBDIR"

TMPROOT="$(mktemp -d)"
trap 'rm -rf "$TMPROOT"' EXIT

echo "[simlib] LIBDIR=$LIBDIR"
for lib in "$LIBDIR"/*.a; do
  name="$(basename "$lib")"
  echo "[simlib] BEGIN $name"
  thin="$TMPROOT/$name"
  if ! lipo -thin arm64 "$lib" -o "$thin" 2>/dev/null; then
    echo "[simlib] $name: 无 arm64 slice，跳过"
    continue
  fi

  work="$TMPROOT/${name%.a}"
  mkdir -p "$work"
  (cd "$work" && ar x "$thin")

  count=0
  for obj in "$work"/*; do
    [ -f "$obj" ] || continue
    # ar 成员一般是 .o；BSD 长名字成员也可能是无扩展名 Mach-O
    if ! file "$obj" 2>/dev/null | grep -q 'Mach-O'; then
      continue
    fi
    if ! vtool -arch arm64 -replace -set-build-version iossim 15.0 15.0 \
      -output "$obj.iossim" "$obj"; then
      echo "[simlib] vtool FAILED: $obj" >&2
      exit 1
    fi
    mv "$obj.iossim" "$obj"
    count=$((count + 1))
  done

  if [ "$count" -eq 0 ]; then
    echo "[simlib] $name: 未找到可改写目标文件，跳过"
    continue
  fi

  patched="$TMPROOT/${name}.patched"
  rm -f "$patched"
  (cd "$work" && ar rcs "$patched" *)
  mv "$patched" "$LIBDIR/$name"
  echo "[simlib] $name: 已改写 $count 个 arm64 目标文件为 iossim"
done

echo "[simlib] 完成：$LIBDIR"
