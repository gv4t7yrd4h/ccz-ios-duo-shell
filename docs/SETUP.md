# 说明（不用你操作）

## 默认流程

什么都不用配。触发 GitHub Actions 后，流水线会自动：

1. 下载 Cocos Creator 2.4.15（兼容 2.4.11 工程）
2. 拉取 `cereschen/ccz-remake`
3. 关闭 iOS JIT
4. 生成 Xcode 工程
5. 注入 iPhone Duo 适配
6. 编译导出 IPA

产物在 Artifacts：**曹操传-iPhoneDuo-IPA**。

---

## 签名

默认没有证书时，CI 会产出 ad-hoc IPA。你拿到后用自己的方式自签安装即可。

如果以后想让 CI 直接签好，可以可选地加这些 Secrets：

| Secret | 用途 |
|---|---|
| `SIGN_P12_BASE64` | 证书 p12 的 base64 |
| `SIGN_P12_PASSWORD` | p12 密码 |
| `SIGN_MOBILEPROVISION_BASE64` | 描述文件 base64 |
| `DEVELOPMENT_TEAM` | Team ID |
| `KEYCHAIN_PASSWORD` | CI 临时钥匙串密码 |

这些不是前置条件。不加也能出包。

---

## iPhone Duo 验证

CI 里会确认 `xcode-27` runner 有 Xcode 27.2 和 iPhone Duo 运行时。

真正折叠动作需要在真机上看。`CCZDuoAdaptiveView` 里有日志：

```objc
self.debugLog = YES;
```

展开/折叠时会打印容器尺寸、安全区和游戏视图 frame。

---

## 常见问题

- **启动黑屏**：检查 `CC_IOS_FORCE_DISABLE_JIT=1` 是否生效。
- **Xcode 27 编译引擎报错**：Cocos 2.4 引擎较老，个别 C++ 语法在新 clang 下可能报警，改编译参数即可。
- **Duo 内屏 UI 太小**：调 `CCZDuoAdaptiveView` 的 `designResolution`，或强制 `trueFullscreen`。
