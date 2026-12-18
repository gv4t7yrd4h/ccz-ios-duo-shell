//
//  CCZDuoAdapt.h
//  曹操传 iPhone Duo 折叠屏原生适配（真机验证方案移植自烟雨江湖 V59）
//
//  机制：hook CCEAGLView.layoutSubviews / setFrame: / UIWindow.initWithFrame:，
//        让引擎的 EAGL 帧缓冲、cocos2d viewSize、window 三者在【首帧前】就
//        对齐到当前物理屏（内屏 951x669 / 外屏 678x466），并随折叠切换跟随。
//  只用于诊断/正式 Duo 构建，通过 #import "CCZDuoAdapt.mm" 内联编译。
//

#import <Foundation/Foundation.h>
#import <CoreGraphics/CoreGraphics.h>

@interface CCZDuoAdapt : NSObject

// 由 SceneDelegate 在 willConnect / didUpdateCoordinateSpace 调用，更新目标屏尺寸
+ (void)setTargetFromScene:(CGRect)bounds reason:(const char *)reason;
// 主动请求刷新引擎尺寸（折叠切换 / 横屏完成后）
+ (void)refreshAfterDelay;

// 建窗时调用：返回已按当前物理屏纠正的 frame（避免全局 hook UIWindow）
+ (CGRect)adaptWindowFrame:(CGRect)frame;
// 记录主 window 供后续刷新用
+ (void)rememberWindow:(UIWindow *)w;

@end
