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
set_key "MinimumOSVersion" string "12.0"

$PB -c "Delete :UISupportedInterfaceOrientations" "$PLIST" >/dev/null 2>&1 || true
$PB -c "Add :UISupportedInterfaceOrientations array" "$PLIST"
$PB -c "Add :UISupportedInterfaceOrientations:0 string UIInterfaceOrientationLandscapeLeft" "$PLIST"
$PB -c "Add :UISupportedInterfaceOrientations:1 string UIInterfaceOrientationLandscapeRight" "$PLIST"

echo "==> Info.plist 已打补丁: $PLIST"
