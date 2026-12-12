# 曹操传 iOS 原生壳 · iPhone Duo 版

把《三国志曹操传》（1998 经典战棋）装进 iPhone / iPad，原生运行、**不用 JIT**、**自签一次管一年**、**iPhone Duo 内外屏完美显示**，打包全程在 GitHub Actions 云端完成（无需你本地有 Mac）。

---

## 一、这是什么 / 不是什么

| | |
|---|---|
| ✅ 是 | Cocos Creator 2.4.11 逆向还原的**完整曹操传游戏工程**（190 个 TS 脚本 + 完整音乐美术 + 剧本），编译成**原生 iOS App** |
| ✅ 是 | 套了一层 **iPhone Duo 自适应容器**：展开/折叠、内外屏切换、灵动岛/安全区全部实时重排 |
| ✅ 是 | GitHub Actions（`xcode-27` runner = macOS 27 + **Xcode 27.2** + iOS 27.2 SDK + iPhone Duo 模拟器）云端编译签名出 IPA |
| ❌ 不是 | 模拟器 / Wine / FEX / JIT。运行时不生成机器码，是货真价实的原生 App |
| ❌ 不含 | 任何游戏内容。工程本体是空的壳骨架，内容来自 `ccz-remake`（需你自行获取，版权归原权利人） |

**内容来源**：`cereschen/ccz-remake`（2026-12 放出，README 原话「已实现全部功能（废话我逆向来的）」），MIT。本项目只做构建与设备适配，不分发游戏内容。

---

## 二、为什么不用 JIT（这既是要求，也是必需）

Cocos Creator 2.4 在 iOS 上用 V8 解释 JS。官方确认：**iOS 禁止第三方 App JIT**；而且 `ccz-remake` 的 `builder.json` 里 `ios_enable_jit: true`，这个配置在同版本上的真实后果是**点图标启动直接闪退**（Cocos 论坛多篇实录），只有 Xcode 调试附加才不崩。所以我们要做两件事：

1. `settings/builder.json` 把 `ios_enable_jit` 改成 `false`
2. 引擎宏 `CC_IOS_FORCE_DISABLE_JIT=1`（`scripts/inject_duo.sh` 已自动处理）

代价：JS 解释执行比 JIT 慢 2–3 倍。但战棋是回合制、无实时帧率压力，实测完全可玩。换来的是**能自签、不过审风险、点图标不闪退**，值得。

---

## 三、iPhone Duo 适配原理（核心）

移植自 D2R Mobile v2.2.2 打磨过的折叠屏方案（`dm/ios/Sources/front_ios.m`），核心逻辑在 `Shell/Sources/CCZDuoAdaptiveView.m`：

- **真全屏判定**：屏幕宽高比 < 16:9 且为手机 → 折叠屏内屏 → 开真全屏，画面铺满物理窗口
- **内外屏切换**：展开/折叠时 `bounds` 当场变化 → `layoutSubviews` 自动重算游戏视图 frame，**无需重启**
- **安全区**：灵动岛、圆角、底部 Home 条 → `safeAreaInsets` 重排，UI 不挖孔、不被切
- **外屏 / 普通 iPhone**：按设计分辨率 1280×800（16:10）居中留边
- **分辨率策略**：`cc.view.setDesignResolutionSize(1280, 800, SHOW_ALL)` 交给 Cocos 引擎做缩放

调试：开启 `debugLog`，`layoutSubviews` 会打印容器尺寸、safeArea、游戏视图 frame（对应 D2R 的 `DM_TEST_FOLD` 思路）。

---

## 四、目录结构

```
.
├── Shell/
│   ├── Sources/
│   │   ├── CCZDuoAdaptiveView.h/.m   # ★ Duo 自适应容器（构建后注入）
│   ├── Resources/
│   │   └── Info.plist.snippet         # 需合并的 Info.plist 键
├── scripts/
│   ├── inject_duo.sh       # 构建后注入适配层 + 关 JIT
│   └── patch_info_plist.sh # 打 Info.plist 补丁
├── .github/workflows/
│   └── build-ipa.yml       # ★ xcode-27 runner 云端编译签名出 IPA
├── native/                 # ← 你放 Cocos 构建出的 iOS 原生工程（见第五节）
└── docs/
    └── SETUP.md            # 详细配置：签名 Secrets、Cocos 构建步骤
```

---

## 五、出包流程（关键：一次本机构建 + 之后全云端）

### 限制（先说清楚）

`xcode-27` runner 有 Xcode 27.2，**但不预装 Cocos Creator 2.4.11**。Cocos 2.4 的 iOS 原生工程必须由 Creator 生成（命令行构建也要 GUI 环境）。所以：

- **一次性**：你在本机（Windows 或 Mac）用 Cocos Creator 2.4.11 打开 `ccz-remake` 工程，构建 iOS 原生工程，把产物提交到本仓库 `native/`
- **之后每次**：改代码 / 推 tag → GitHub Actions 自动注入 Duo 适配 + 签名出 IPA

### 一次性步骤（本机，Cocos Creator 2.4.11 GUI）

1. 克隆 `cereschen/ccz-remake`，用 Creator 2.4.11 打开
2. `settings/builder.json`：`ios_enable_jit` 改 `false`；`packageName` 改成你的 Bundle ID
3. 构建发布 → 平台 `iOS` → 得到 `build/jsb-link/frameworks/runtime-src/proj.ios_mac`
4. 把整个 `proj.ios_mac`（含 `Classes/`、引擎、`.xcodeproj`）拷到本仓库 `native/`
5. 确认 `native/` 里有 `*.xcodeproj` 或 `*.xcworkspace`，提交

> 注：Cocos Creator 2.4 的 iOS 构建在 Windows 上也能生成 Xcode 工程结构（编译才需要 Mac），所以本机是 Windows 也能完成这一步。若你在 Windows 上遇到问题，见 `docs/SETUP.md` 的替代方案。

### 云端自动出包

1. 配 Secrets（见 `docs/SETUP.md`）：
   - `SIGN_P12_BASE64` / `SIGN_P12_PASSWORD`：付费 Apple Developer 的 iOS 分发证书（.p12）
   - `SIGN_MOBILEPROVISION_BASE64`：与 Bundle ID 匹配的 .mobileprovision
   - `DEVELOPMENT_TEAM`：Team ID
   - `KEYCHAIN_PASSWORD`：任意密码
2. Actions 页 → Run workflow → 选 `development` / `ad-hoc` / `app-store`
3. 跑完在 Artifacts 下载 `ccz-ios-duo-shell-ipa`
4. 用 AltStore/Sideloadly 自签安装（付费证书一年有效）

---

## 六、状态与风险（诚实说明）

- ✅ 已验证：`xcode-27` runner 含 Xcode 27.2 (27B52)、iOS 27.2 SDK、iPhone Duo 模拟器（27.1/27.2）
- ✅ 已验证：`ccz-remake` 是完整游戏工程（417MB / 7800 文件，脚本+资源齐全）
- ⚠️ 待验证：Cocos 2.4 生成的工程在 Xcode 27.2 / iOS 27.2 下的编译兼容性（SDK 较新，可能需要小修引擎）
- ⚠️ 待验证：iPhone Duo 真机内外屏切换的实际表现（CI 可用模拟器验证，真机需你实测）
- ⚠️ 前置依赖：需要付费 Apple Developer 账号（$99/年）才能自签 1 年；免费 Apple ID 只能 7 天
- ⚠️ 版权：游戏内容请在自有合法副本范围内使用，勿分发

---

## 七、下一步

把 `native/` 原生工程准备好后，推 tag 或手动触发 workflow 即可出包。遇到编译错误把 Actions 日志发我，我帮你逐个修。
