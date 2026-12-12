# 曹操传 iPhone Duo 版（全自动出 IPA）

一句话：**云端自动把 `ccz-remake` 编成原生 iOS App，关掉 JIT，套上 iPhone Duo 内外屏自适应，最后给你一个 IPA。**

---

## 你拿到的是什么

- 一个可直接自签安装的 `.ipa`
- 内容来自 `cereschen/ccz-remake`（完整曹操传工程：脚本、地图、音乐、美术都在里面）
- 运行时**不用 JIT**、不用 Wine、不用模拟器，是原生 App
- 适配 iPhone Duo：展开/折叠、内外屏切换、安全区都会实时重排
- 默认签名方式是 ad-hoc；你拿到后用自己的证书/方式自签即可（付费 Apple Developer 可签一年）

---

## 不用你做的事

- 不用装 Mac、不用装 Xcode、不用装 Cocos Creator
- 不用准备 `native/` 原生工程
- 不用配签名账号、证书、Bundle ID
- 不用管 Python、GUI、沙箱这些破事

CI 会自己完成：

1. 用 `xcode-27` runner（Xcode 27.2 + iOS 27.2 SDK）
2. 下载 Cocos Creator 2.4.15（2.x 最后维护版，修掉 2.4.11 的构建卡死）
3. 拉取 `ccz-remake`
4. 关掉 `ios_enable_jit`
5. 在 GUI 会话里生成 iOS Xcode 工程
6. 注入 `CCZDuoAdaptiveView` 和 `CC_IOS_FORCE_DISABLE_JIT=1`
7. `xcodebuild` 编译并导出 IPA

---

## 真正起作用的文件

```
.github/workflows/build-ipa.yml   # 全自动流水线
scripts/patch_cocos_py.py         # 修 Cocos 老脚本与 Python 3.15 不兼容
scripts/pycompat/sitecustomize.py # 解释器兼容层（双保险）
scripts/inject_duo.sh             # 注入适配层 + 关 JIT
scripts/inject_duo_patch.py       # 把 EAGLView 真正挂进 Duo 容器
scripts/patch_info_plist.sh       # 全屏 / 旋转 / 启动屏配置
Shell/Sources/CCZDuoAdaptiveView.h/.m
```

`native/` 目录已经不需要了，留着只是兼容旧结构。

---

## 为什么必须关 JIT

`ccz-remake` 原来的 `builder.json` 里 `ios_enable_jit: true`。这个值在 iOS 上会导致点图标启动直接闪退，因为第三方 App 不能 JIT，而且调试附加时才正常。

所以流水线里做了两处硬关：

- `settings/builder.json` → `ios_enable_jit = false`
- 引擎宏 → `CC_IOS_FORCE_DISABLE_JIT = 1`

代价是 JS 解释执行慢一些，但战棋是回合制，完全能玩；换来的是能自签、不闪退。

---

## iPhone Duo 怎么适配的

核心在 `Shell/Sources/CCZDuoAdaptiveView.m`，思路来自 D2R Mobile 的折叠屏方案：

- 屏幕比 16:9 更窄且是手机 → 判定为内屏 → 画面铺满安全区
- 外屏 / 普通 iPhone → 按 1280×800 设计比例居中留边
- 展开、折叠、旋转、安全区变化 → `layoutSubviews` 当场重排，不用重启游戏
- `debugLog = YES`，控制台能看到每次重排的尺寸日志

---

## 怎么拿 IPA

Actions 跑完后，在 Artifacts 下载：

> **曹操传-iPhoneDuo-IPA**

如果没配签名证书，产物是 ad-hoc 包；用你自己的方式自签后安装即可。

---

## 说明

- 版权归原权利人。请只在自有合法副本范围内使用，不要分发。
- 真机折叠动作最终以你手上的 iPhone Duo 实测为准；CI 只能验证编译和模拟器存在。
