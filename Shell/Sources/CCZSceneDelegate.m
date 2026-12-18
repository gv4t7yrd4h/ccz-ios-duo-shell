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
        [UIViewController attemptRotationToDeviceOrientation];
        // 注意：不要补发 UIApplicationDidChangeStatusBarOrientationNotification。
        // Cocos 引擎收到该通知会用 [UIScreen mainScreen].bounds（iOS 8+ 恒为竖屏值）
        // 覆盖 _viewSize，把已正确的横屏尺寸改回竖屏。AppController 启动时已用横屏
        // 尺寸初始化引擎，iOS 27 Scene 下该通知本就不触发，保持横屏尺寸即可。
    }
}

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
