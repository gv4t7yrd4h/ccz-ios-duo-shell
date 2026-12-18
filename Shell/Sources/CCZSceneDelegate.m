//
//  CCZSceneDelegate.m
//  曹操传 iOS 壳 — iOS 27+ UIScene 生命周期适配
//
//  策略（同 openFrameworks / React Native 社区方案）：
//   - AppController 仍在 didFinishLaunching 里创建 window、初始化 Cocos、start()
//   - scene:willConnectToSession 里把那个 window 挂到新的 UIWindowScene 上并 makeKeyAndVisible
//   - 把场景的激活/失活/前后台回调转发给 AppController，保持 Cocos 的 pause/resume 正常
//   - 不做引擎重启，不碰 EAGLView，最小的改动满足 iOS 27 的强制要求
//

#import "CCZSceneDelegate.h"
#import "AppController.h"

@implementation CCZSceneDelegate

- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session
      options:(UISceneConnectionOptions *)connectionOptions API_AVAILABLE(ios(13.0)) {
    if (![scene isKindOfClass:[UIWindowScene class]]) {
        return;
    }
    UIWindowScene *windowScene = (UIWindowScene *)scene;

    // AppController 在 didFinishLaunching 里已经建好 window（旧生命周期代码）
    AppController *appDelegate = (AppController *)[UIApplication sharedApplication].delegate;
    UIWindow *appWindow = [appDelegate respondsToSelector:@selector(window)] ? [appDelegate window] : nil;

    if (!appWindow) {
        appWindow = [[UIWindow alloc] initWithFrame:windowScene.coordinateSpace.bounds];
    }
    // 关键：把旧 window 绑定到新 scene
    appWindow.windowScene = windowScene;
    appWindow.frame = windowScene.coordinateSpace.bounds;
    self.window = appWindow;
    [appWindow makeKeyAndVisible];

    // ★ iPhone Duo 折叠屏：scene.screen 才是当前物理屏（mainScreen 恒为外屏）。
    //   立即把目标尺寸设为 scene 的真实 bounds，并让 CCEAGLView/引擎对齐。
    CGRect scb = windowScene.coordinateSpace.bounds;
    NSLog(@"[CCZScene] willConnect scene.bounds=%gx%g scene.screen=%gx%g",
          scb.size.width, scb.size.height,
          windowScene.screen.bounds.size.width, windowScene.screen.bounds.size.height);
    [CCZDuoAdapt setTargetFromScene:windowScene.screen.bounds reason:"willConnect"];
    // 0.35s 后再用 coordinateSpace 校准一次（geometry 请求转横屏后尺寸才定）
    [self performSelector:@selector(calibrateDuoForScene:)
               withObject:windowScene afterDelay:0.35];

    // 游戏是横屏（1280x800）。iOS 16+ Scene 生命周期下，启动方向由 windowScene
    // geometry 决定，AppDelegate 的旋转设置不再生效。延迟到下一轮 runloop 再请求，
    // 确保 rootViewController 已挂载，否则请求会被系统忽略。
    [self performSelector:@selector(forceLandscapeForScene:) withObject:windowScene afterDelay:0.1];
    NSLog(@"[CCZScene] scene 已连接，window=%@ scene=%@", appWindow, windowScene);
}

- (void)forceLandscapeForScene:(UIWindowScene *)windowScene API_AVAILABLE(ios(13.0)) {
    if (@available(iOS 16.0, *)) {
        // 关键：先让根控制器重新上报支持的方向，系统才会接受 geometry 请求
        UIViewController *rootVC = windowScene.windows.firstObject.rootViewController;
        if (rootVC) {
            [rootVC setNeedsUpdateOfSupportedInterfaceOrientations];
        }
        UIWindowSceneGeometryPreferencesIOS *prefs = [[UIWindowSceneGeometryPreferencesIOS alloc]
            initWithInterfaceOrientations:UIInterfaceOrientationMaskLandscape];
        [windowScene requestGeometryUpdateWithPreferences:prefs errorHandler:^(NSError * _Nonnull error) {
            NSLog(@"[CCZScene] 请求横屏失败: %@", error);
        }];
        // ★ 不调 attemptRotationToDeviceOrientation：它让界面跟随设备当前方向，
        //   与纯横屏冲突（烟雨江湖 V55 真机实证：加了它会被转成竖屏）。
        // 注意：不要补发 UIApplicationDidChangeStatusBarOrientationNotification。
        // Cocos 引擎收到该通知会用 [UIScreen mainScreen].bounds（Duo 上是外屏）
        // 覆盖 _viewSize。尺寸统一由 CCZDuoAdapt 管理。
    }
}

// 0.35s 后用 coordinateSpace 校准（横屏 geometry 生效后尺寸才稳定）
- (void)calibrateDuoForScene:(UIWindowScene *)windowScene API_AVAILABLE(ios(13.0)) {
    CGRect cb = windowScene.coordinateSpace.bounds;
    NSLog(@"[CCZScene] calibrate coordinate=%gx%g", cb.size.width, cb.size.height);
    [CCZDuoAdapt setTargetFromScene:cb reason:"calibrate"];
}

// 注：折叠屏内外屏切换不保证走 scene 回调（烟雨江湖真机日志证实）。
// 当前物理屏的权威信号来自 CCEAGLView.layoutSubviews 收到的 frame，
// 由 CCZDuoAdapt 在 hook 里通过 syncFromEngineFrame 反推并跟随，无需在此处理。

// 转发场景生命周期给 AppController，Cocos 的 onPause/onResume 依赖这些
- (void)sceneDidBecomeActive:(UIScene *)scene API_AVAILABLE(ios(13.0)) {
    id<UIApplicationDelegate> appDelegate = [UIApplication sharedApplication].delegate;
    if ([appDelegate respondsToSelector:@selector(applicationDidBecomeActive:)]) {
        [appDelegate applicationDidBecomeActive:[UIApplication sharedApplication]];
    }
}

- (void)sceneWillResignActive:(UIScene *)scene API_AVAILABLE(ios(13.0)) {
    id<UIApplicationDelegate> appDelegate = [UIApplication sharedApplication].delegate;
    if ([appDelegate respondsToSelector:@selector(applicationWillResignActive:)]) {
        [appDelegate applicationWillResignActive:[UIApplication sharedApplication]];
    }
}

- (void)sceneWillEnterForeground:(UIScene *)scene API_AVAILABLE(ios(13.0)) {
    id<UIApplicationDelegate> appDelegate = [UIApplication sharedApplication].delegate;
    if ([appDelegate respondsToSelector:@selector(applicationWillEnterForeground:)]) {
        [appDelegate applicationWillEnterForeground:[UIApplication sharedApplication]];
    }
}

- (void)sceneDidEnterBackground:(UIScene *)scene API_AVAILABLE(ios(13.0)) {
    id<UIApplicationDelegate> appDelegate = [UIApplication sharedApplication].delegate;
    if ([appDelegate respondsToSelector:@selector(applicationDidEnterBackground:)]) {
        [appDelegate applicationDidEnterBackground:[UIApplication sharedApplication]];
    }
}

// 打开 URL（深链/文件），转发给旧 AppDelegate
- (void)scene:(UIScene *)scene openURLContexts:(NSSet<UIOpenURLContext *> *)URLContexts API_AVAILABLE(ios(13.0)) {
    id<UIApplicationDelegate> appDelegate = [UIApplication sharedApplication].delegate;
    for (UIOpenURLContext *ctx in URLContexts) {
        if ([appDelegate respondsToSelector:@selector(application:openURL:options:)]) {
            [appDelegate application:[UIApplication sharedApplication]
                             openURL:ctx.URL
                             options:@{}];
        }
    }
}

@end
