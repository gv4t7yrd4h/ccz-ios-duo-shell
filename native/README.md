# native/ — 放 Cocos iOS 原生工程

此目录需放入用 **Cocos Creator 2.4.11** 对 `cereschen/ccz-remake` 执行「构建发布 → iOS」后生成的原生工程。

期望结构：
```
native/
└── proj.ios_mac/
    ├── Runtime.xcodeproj/        (或 .xcworkspace)
    ├── Classes/                  (AppController.mm 等)
    ├── Resources/                (启动图等)
    └── ... Cocos 引擎目录
```

CI 的 `locate` 步骤会在此目录下递归找 `*.xcodeproj` / `*.xcworkspace`。

**为什么需要这一步**：Cocos Creator 2.4 不预装于 GitHub runner，且 iOS 原生工程必须由 Creator 生成（`--build platform=ios` 也依赖 GUI 会话）。所以采用「本机生成一次 → 提交 → 之后全云端」的模式。

生成方法见 `docs/SETUP.md` 第 2 节。
