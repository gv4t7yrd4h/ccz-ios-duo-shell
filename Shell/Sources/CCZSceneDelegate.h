//
//  CCZSceneDelegate.h
//  曹操传 iOS 壳 — 适配 iOS 27+ 强制的 UIScene 生命周期
//
//  iOS 27 起，用 iOS 27 SDK 编译的 App 必须采用 UIScene 生命周期，
//  否则启动即被 UIKit 断点杀死（___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption）。
//  Cocos 2.4 生成的是老式 AppDelegate 工程，本类把 AppController 已经创建好的
//  window 接管给新的 UIWindowScene，AppController 代码一行不用改。
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface CCZSceneDelegate : UIResponder <UIWindowSceneDelegate>

@property (nonatomic, strong) UIWindow *window;

@end

NS_ASSUME_NONNULL_END
