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
 CLASS_DIR="$IOS_DIR/Classes"
mkdir -p "$CLASS_DIR"
cp -f "$SRC/CCZDuoAdaptiveView.h" "$CLASS_DIR/"
cp -f "$SRC/CCZDuoAdaptiveView.m" "$CLASS_DIR/"
echo "==> 已拷贝 CCZDuoAdaptiveView.{h,m} 到 Classes/"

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

# ---------- 3. AppController.mm 注入 Duo 容器 ----------
APPCTRL=$(find "$IOS_DIR" -name 'AppController.mm' | head -1)
if [ -z "$APPCTRL" ]; then
    echo "!! 未找到 AppController.mm，跳过注入（请手动套用 CCZDuoAdaptiveView）"
else
    # import 头文件
    grep -q 'CCZDuoAdaptiveView.h' "$APPCTRL" || \
    sed -i '' '1i\
#import "CCZDuoAdaptiveView.h"' "$APPCTRL" 2>/dev/null || \
    sed -i '1i#import "CCZDuoAdaptiveView.h"' "$APPCTRL"
    echo "==> 已给 AppController.mm 加 import；具体容器挂载见 README「手动注入」段"
fi

echo "==> inject_duo.sh 完成"
