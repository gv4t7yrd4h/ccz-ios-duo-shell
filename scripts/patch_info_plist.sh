#!/usr/bin/env bash
# 把 Shell/Resources/Info.plist.snippet 里的键合并到 Cocos 生成的 Info.plist
# 用法: bash scripts/patch_info_plist.sh <Info.plist>
set -euo pipefail
PLIST="${1:?用法: patch_info_plist.sh <Info.plist>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

command -v PlistBuddy >/dev/null 2>&1 || true
PB="/usr/libexec/PlistBuddy"

set_key() {
    local key="$1" type="$2" value="${3:-}"
    $PB -c "Delete :$key" "$PLIST" >/dev/null 2>&1 || true
    if [ -n "$value" ]; then
        $PB -c "Add :$key $type $value" "$PLIST"
    else
        $PB -c "Add :$key $type" "$PLIST"
    fi
}

# 模拟器安装需要明确的 CFBundleIdentifier（Xcode 的空 PRODUCT_BUNDLE_IDENTIFIER
# 会把 $(PRODUCT_BUNDLE_IDENTIFIER) 展开成空，导致 "Missing bundle ID"）
set_key "CFBundleIdentifier" string "${BUNDLE_ID:-com.yourname.cczduo}"

set_key "UILaunchScreen" dict
set_key "UIRequiresFullScreen" bool true
set_key "LSApplicationCategoryType" string "public.app-category.role-playing-games"
set_key "LSSupportsGameMode" bool true
set_key "UIStatusBarHidden" bool true
set_key "UIViewControllerBasedStatusBarAppearance" bool false
set_key "CADisableMinimumFrameDurationOnPhone" bool true
set_key "UIFileSharingEnabled" bool true
set_key "LSSupportsOpeningDocumentsInPlace" bool true
set_key "ITSAppUsesNonExemptEncryption" bool false
set_key "MinimumOSVersion" string "15.0"

# ---- iOS 27 UIScene 生命周期（关键：缺这个会启动即闪退）----
# 真机崩溃栈：___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption_block_invoke
# 用 iOS 27 SDK 编译且未声明 Scene Manifest 的 App，会被 UIKit 在启动阶段直接断点杀死。
$PB -c "Delete :UIApplicationSceneManifest" "$PLIST" >/dev/null 2>&1 || true
$PB -c "Add :UIApplicationSceneManifest dict" "$PLIST"
$PB -c "Add :UIApplicationSceneManifest:UIApplicationSupportsMultipleScenes bool false" "$PLIST"
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations dict" "$PLIST"
# 关键：UIWindowSceneSessionRoleApplication 必须是 array，配置字典是数组第 0 项。
# 写成 dict 会让 UIKit 在解析时对字典调用 firstObject 崩溃：
#   -[__NSDictionaryM firstObject]: unrecognized selector sent to instance
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication array" "$PLIST"
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0 dict" "$PLIST"
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0:UISceneConfigurationName string Default Configuration" "$PLIST"
$PB -c "Add :UIApplicationSceneManifest:UISceneConfigurations:UIWindowSceneSessionRoleApplication:0:UISceneDelegateClassName string CCZSceneDelegate" "$PLIST"
echo "==> 已写入 UIApplicationSceneManifest（array[0] / CCZSceneDelegate）"

$PB -c "Delete :UISupportedInterfaceOrientations" "$PLIST" >/dev/null 2>&1 || true
$PB -c "Add :UISupportedInterfaceOrientations array" "$PLIST"
$PB -c "Add :UISupportedInterfaceOrientations:0 string UIInterfaceOrientationLandscapeLeft" "$PLIST"
$PB -c "Add :UISupportedInterfaceOrientations:1 string UIInterfaceOrientationLandscapeRight" "$PLIST"

echo "==> Info.plist 已打补丁: $PLIST"
