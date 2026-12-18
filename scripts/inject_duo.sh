#!/usr/bin/env bash
#
# inject_duo.sh — 在 Cocos Creator 2.4.11 构建出 iOS 原生工程后执行：
#   1. 把 CCZDuoAdaptiveView.{h,m} 拷进构建产物
#   2. 关闭 iOS JIT（改引擎宏 CC_IOS_FORCE_DISABLE_JIT=1）
#   3. 给 AppController.mm 打补丁：把 Cocos 的 EAGLView 包进 Duo 自适应容器
#   4. 注入 Info.plist 键（UILaunchScreen / 全屏 / 游戏类目 / 旋转）
#
# 用法： bash scripts/inject_duo.sh <ios_build_dir>
#   ios_build_dir 例： build/jsb-link/frameworks/runtime-src/proj.ios_mac
#
set -euo pipefail

IOS_DIR="${1:?用法: inject_duo.sh <ios_build_dir>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/Shell/Sources"

echo "==> iOS 原生工程目录: $IOS_DIR"

# ---------- 1. 拷贝适配源码到工程 ----------
# 直接放进 ios/ 并与 RootViewController.mm 同目录，用 #import "CCZDuoAdaptiveView.m"
# 的方式参与编译，避免改动 pbxproj 的文件引用/编译源列表（更稳）。
IOS_SRC_DIR="$IOS_DIR/ios"
if [ ! -d "$IOS_SRC_DIR" ]; then IOS_SRC_DIR="$IOS_DIR"; fi
cp -f "$SRC/CCZDuoAdaptiveView.h" "$IOS_SRC_DIR/"
cp -f "$SRC/CCZDuoAdaptiveView.m" "$IOS_SRC_DIR/"
echo "==> 已拷贝 CCZDuoAdaptiveView.{h,m} 到 $IOS_SRC_DIR"

# iOS 27 UIScene 生命周期适配所需文件（由 AppController.mm 内联 #import 编译）
cp -f "$SRC/CCZSceneDelegate.h" "$IOS_SRC_DIR/"
cp -f "$SRC/CCZSceneDelegate.m" "$IOS_SRC_DIR/"
echo "==> 已拷贝 CCZSceneDelegate.{h,m} 到 $IOS_SRC_DIR"

# ★ iPhone Duo 折叠屏适配（真机验证方案移植）：CCZDuoAdapt.mm 由 AppController.mm
#   静态 #import 编译，SceneDelegate 会调用它。正式 IPA 与自测构建都需要。
cp -f "$SRC/CCZDuoAdapt.h" "$IOS_SRC_DIR/"
cp -f "$SRC/CCZDuoAdapt.mm" "$IOS_SRC_DIR/"
echo "==> 已拷贝 CCZDuoAdapt.{h,mm} 到 $IOS_SRC_DIR"

# ---------- 2. 关闭 JIT（必须：iOS 点图标启动 JIT 会闪退；Cocos 官方宏） ----------
# 引擎宏定义在 libs/cocos2d-x 的 ccConfig.h / 或构建配置里；两处都尝试
find "$IOS_DIR" -name 'ccConfig.h' -o -name 'CCPlatformConfig.h' | while read -r cfg; do
    if grep -q 'CC_IOS_FORCE_DISABLE_JIT' "$cfg"; then
        sed -i '' 's/#define CC_IOS_FORCE_DISABLE_JIT 0/#define CC_IOS_FORCE_DISABLE_JIT 1/g' "$cfg" 2>/dev/null || \
        sed -i 's/#define CC_IOS_FORCE_DISABLE_JIT 0/#define CC_IOS_FORCE_DISABLE_JIT 1/g' "$cfg"
        echo "==> 已关闭 JIT: $cfg"
    fi
done
# Xcode Build Settings 兜底：GCC_PREPROCESSOR_DEFINITIONS 追加宏
APP_PBX="$IOS_DIR/$(basename "$IOS_DIR" .ios_mac).xcodeproj/project.pbxproj"
if [ -f "$APP_PBX" ]; then
    sed -i '' 's/GCC_PREPROCESSOR_DEFINITIONS = (/GCC_PREPROCESSOR_DEFINITIONS = (\n\t\t\t\t\t"CC_IOS_FORCE_DISABLE_JIT=1",/' "$APP_PBX" 2>/dev/null || \
    sed -i 's/GCC_PREPROCESSOR_DEFINITIONS = (/GCC_PREPROCESSOR_DEFINITIONS = (\n\t\t\t\t\t"CC_IOS_FORCE_DISABLE_JIT=1",/' "$APP_PBX"
    echo "==> 已在 pbxproj 注入 CC_IOS_FORCE_DISABLE_JIT=1"
fi

# ---------- 3. 把 EAGLView 真正挂进 Duo 容器 ----------
# 老版本脚本只加 import，不会实际重排；这里用幂等 Python 补丁改 AppController /
# RootViewController 里的 view 赋值，展开/折叠时会走 CCZDuoAdaptiveView.layoutSubviews。
python3 "$ROOT/scripts/inject_duo_patch.py" "$IOS_DIR"

echo "==> inject_duo.sh 完成"
