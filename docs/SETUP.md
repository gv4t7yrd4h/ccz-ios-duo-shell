# 详细配置指南

## 1. 生成 base64 签名材料（在本机有证书的地方做）

```bash
# p12 → base64（一条长文本）
base64 -i Certificates.p12 -o p12.b64
cat p12.b64   # 复制全部内容 → GitHub Secret: SIGN_P12_BASE64

# mobileprovision → base64
base64 -i profile.mobileprovision -o prov.b64
cat prov.b64  # → GitHub Secret: SIGN_MOBILEPROVISION_BASE64
```

GitHub 仓库 → Settings → Secrets and variables → Actions → New repository secret：

| Secret | 值 |
|---|---|
| `SIGN_P12_BASE64` | 上一步 p12 base64 全文 |
| `SIGN_P12_PASSWORD` | p12 导入密码 |
| `SIGN_MOBILEPROVISION_BASE64` | 描述文件 base64 全文 |
| `DEVELOPMENT_TEAM` | Apple Developer Team ID（如 `A1B2C3D4E5`） |
| `KEYCHAIN_PASSWORD` | 自定义一串密码（CI 临时钥匙串用） |

Bundle ID 必须与描述文件里登记的 App ID 一致（可用 wildcard `com.yourname.*`）。

## 2. Cocos Creator 2.4.11 生成本地原生工程

1. 安装 Cocos Creator **2.4.11**（与 ccz-remake 的 `project.json` 版本一致）
2. 打开 `cereschen/ccz-remake`
3. 修改 `settings/builder.json`：
   - `ios.enable` 相关：`ios_enable_jit: false`
   - `packageName`（ios）→ 你的 Bundle ID
4. 菜单：项目 → 构建发布 → 平台 `iOS` → 构建
5. 产物目录默认：`build/jsb-link/frameworks/runtime-src/proj.ios_mac`
6. 整体拷入本仓库 `native/`，提交推送

命令行等价（如需自动化，仍需 GUI 会话）：
```bash
CocosCreator.app/Contents/MacOS/CocosCreator --path ./ccz-remake \
  --build "platform=ios;debug=false;buildPath=build"
```

> Windows 上构建 iOS 原生工程：Creator 2.4 允许生成 iOS 工程目录（编译需 Mac）。若 Windows 版无 iOS 选项，可临时把 `settings/builder.json` 的 `ios` 段配置好后用命令行 `--build platform=ios` 尝试；不行则用任一 Mac（含 CI 的 xcode-27 runner 手动跑一次）生成后提交。

## 3. 内容文件（可选：把资源做成外挂）

默认 Cocos 会把 `assets/` 资源打进 IPA。若想「薄壳 + 外挂内容」（改内容不重装壳）：

1. Cocos 构建时开启热更新：`builder.json` 里 `mainIsRemote: true`，配 `REMOTE_SERVER_ROOT`
2. 或构建后把 `assets` 对应资源放到 App 的 Documents（已开 `UIFileSharingEnabled`，可用「文件」App 拖入）
3. 壳启动时优先读 Documents 下的资源，缺失则用内置

具体热更新协议见 Cocos 2.4 文档 `docs/advanced/hot-update`。这一步是可选优化，不影响「壳+内容一体」的默认出包。

## 4. iPhone Duo 验证（CI 里可选）

在 workflow 里加一步跑模拟器：
```bash
xcrun simctl list devicetypes | grep -i Duo
DEVICE=$(xcrun simctl list devices available | grep -i 'Duo' | head -1 | sed -E 's/.*\((.*)\).*/\1/')
xcrun simctl boot "$DEVICE"
xcrun simctl install booted "$RUNNER_TEMP/out/曹操传.ipa"
xcrun simctl launch booted <bundle_id>
```
通过 `CCZDuoAdaptiveView` 的 `debugLog` 观察内外屏切换时的 frame 日志。真机折叠动作需你本地验证。

## 5. 常见问题

- **archive 报 sign 错误**：确认 Bundle ID / Team ID / 描述文件三者一致；Provisioning profile 要包含真机 UDID（development/ad-hoc）
- **启动黑屏**：多半是 JIT 没关干净；确认引擎宏 `CC_IOS_FORCE_DISABLE_JIT=1` 已生效
- **Xcode 27 编译引擎报错**：Cocos 2.4 引擎较老，个别 C++ 语法在新 clang 下告警；把日志发我，加编译参数即可
- **Duo 内屏 UI 太小**：`CCZDuoAdaptiveView` 里调 `designResolution` 或开 `trueFullscreen` 强制值
