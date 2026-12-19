//
//  CCZDuoAdapt.mm
//  曹操传 iPhone Duo 折叠屏原生适配
//
//  移植自烟雨江湖 iOS 壳 V56~V59（经真机反复验证）的核心机制，适配 Cocos2d-x 2.4 jsb：
//   - Duo 上 [UIScreen mainScreen].bounds 是【外屏】678x466，scene.screen 才是当前屏
//   - 引擎建 CCEAGLView 时若用错尺寸，winSize/投影/viewport 只在首帧算一次 → 画面错+触摸错位
//   - 必须在 layoutSubviews【原实现之前】把 frame 纠正成 TARGET，再让引擎 resize
//   - jsb 版刷新用 Application::updateViewSize(backingW, backingH) → jsb.onResize → cc.view
//
//  硬编码 Duo 两屏兜底：内屏 951x669pt，外屏 678x466pt（用户实测）。
//

#import "CCZDuoAdapt.h"
#import <UIKit/UIKit.h>
#import <objc/runtime.h>
#import <math.h>

#include "cocos2d.h"
#include "platform/CCApplication.h"

#define CCZ_TAG @"[CCZDuo]"

// ---------------- 目标屏状态 ----------------
static CGRect  g_target = {{0,0},{0,0}};
static int     g_targetReady = 0;
static UIWindow *g_keptWindow = nil;

// 已知 Duo 屏（横屏归一：长x短）
static CGSize g_known[4];
static int    g_knownCount = 0;
static int    g_knownSeeded = 0;

static void seedKnown(void) {
    if (g_knownSeeded) return;
    g_knownSeeded = 1;
    // 用户实测的 Duo 两块屏（横屏 长x短）
    g_known[g_knownCount++] = CGSizeMake(951, 669); // 内屏
    g_known[g_knownCount++] = CGSizeMake(678, 466); // 外屏
}

// 归一成横屏（长边 x 短边）
static CGSize landscape(CGSize s) {
    return (s.width >= s.height) ? CGSizeMake(s.width, s.height)
                                 : CGSizeMake(s.height, s.width);
}

// 面积相对误差是否命中某已知屏 (<6%)
static BOOL matchesKnown(CGSize f) {
    CGSize n = landscape(f);
    double fa = (double)n.width * (double)n.height;
    if (fa <= 0) return NO;
    seedKnown();
    for (int i = 0; i < g_knownCount; i++) {
        double sa = (double)g_known[i].width * (double)g_known[i].height;
        if (sa <= 0) continue;
        double rel = (fa >= sa) ? (fa - sa) / sa : (sa - fa) / sa;
        if (rel < 0.06) return YES;
    }
    return NO;
}

static void setTarget(CGSize sz, const char *why) {
    CGSize n = landscape(sz); // 游戏纯横屏
    if (n.width < 2 || n.height < 2) return;
    if (g_targetReady && (int)n.width == (int)g_target.size.width &&
        (int)n.height == (int)g_target.size.height) return;
    g_target = CGRectMake(0, 0, floor(n.width), floor(n.height));
    g_targetReady = 1;
    NSLog(@"%@ TARGET=%gx%g (%s)", CCZ_TAG, n.width, n.height, why);
}

// 用引擎传进来的 frame 反推当前物理屏（折叠切换唯一权威信号，不走 scene 回调）
static void syncFromEngineFrame(CGRect f) {
    if (f.size.width <= 1 || f.size.height <= 1) return;
    // 竖屏瞬态（高>宽）一律忽略，避免把 TARGET 带错
    if (f.size.height > f.size.width + 1) return;
    if (!matchesKnown(f.size)) return; // 转场动画中间态忽略
    setTarget(f.size, "engineFrame");
}

// ---------------- swizzle 的函数指针 ----------------
typedef void (*VoidImp)(id, SEL);
typedef void (*SetFrameImp)(id, SEL, CGRect);
static VoidImp    g_origLayout = NULL;
static SetFrameImp g_origSetFrame = NULL;

// 刷新引擎 viewSize：参数 = EAGL backing 像素 = frame.size * contentScaleFactor
static void refreshEngine(UIView *eagl) {
    if (!eagl) return;
    CGFloat sf = eagl.contentScaleFactor > 0 ? eagl.contentScaleFactor : 1.0;
    CGSize b = eagl.bounds.size;
    int w = (int)round(b.width * sf);
    int h = (int)round(b.height * sf);
    if (w > 0 && h > 0) {
        cocos2d::Application::getInstance()->updateViewSize(w, h);
        NSLog(@"%@ updateViewSize=%dx%d (bounds %gx%g sf=%g)", CCZ_TAG, w, h, b.width, b.height, sf);
    }
}

// hook: CCEAGLView.layoutSubviews
static void CCZLayout(id self, SEL _cmd) {
    UIView *v = (UIView *)self;
    // 原实现之前：先按引擎刚设进来的 frame 判定当前屏，再把 frame 纠正成 TARGET
    syncFromEngineFrame(v.frame);
    if (g_targetReady &&
        (v.frame.size.width != g_target.size.width ||
         v.frame.size.height != g_target.size.height ||
         v.frame.origin.x != 0 || v.frame.origin.y != 0)) {
        NSLog(@"%@ frame %gx%g -> TARGET %gx%g", CCZ_TAG,
              v.frame.size.width, v.frame.size.height,
              g_target.size.width, g_target.size.height);
        v.frame = g_target; // 会走我们 hook 的 setFrame:
    }
    if (g_origLayout) g_origLayout(self, _cmd);
    // 原实现已把新 backing 写入层，刷新 cocos2d viewSize / 投影
    refreshEngine(v);
}

// hook: CCEAGLView.setFrame: —— 钉子，任何系统改 frame 都纠正成 TARGET
static void CCZSetFrame(id self, SEL _cmd, CGRect frame) {
    UIView *v = (UIView *)self;
    if (g_targetReady &&
        (frame.size.width != g_target.size.width ||
         frame.size.height != g_target.size.height)) {
        frame = g_target;
    }
    if (g_origSetFrame) g_origSetFrame(self, _cmd, frame);
}

// ---------------- 安装 ----------------
static void install(void) {
    static int done = 0;
    if (done) return;
    seedKnown();

    // 不预设尺寸：scene 连上后给出真实 bounds，或由引擎首帧 frame 反推。
    // 早期预设 951x669 会在外屏启动时强行套用内屏尺寸，导致黑边/错位。

    // hook CCEAGLView.layoutSubviews
    Class eagl = objc_getClass("CCEAGLView");
    if (eagl) {
        done = 1; // 类已注册，视为安装成功（即使某个方法没找到也不再重试）
        SEL ls = NSSelectorFromString(@"layoutSubviews");
        Method m = class_getInstanceMethod(eagl, ls);
        if (m) {
            g_origLayout = (VoidImp)method_getImplementation(m);
            method_setImplementation(m, (IMP)CCZLayout);
            NSLog(@"%@ hooked CCEAGLView.layoutSubviews", CCZ_TAG);
        }
        SEL sf = NSSelectorFromString(@"setFrame:");
        Method sm = class_getInstanceMethod(eagl, sf);
        if (sm) {
            g_origSetFrame = (SetFrameImp)method_getImplementation(sm);
            if (!class_addMethod(eagl, sf, (IMP)CCZSetFrame, method_getTypeEncoding(sm))) {
                method_setImplementation(sm, (IMP)CCZSetFrame);
            }
            NSLog(@"%@ hooked CCEAGLView.setFrame:", CCZ_TAG);
        }
    } else {
        NSLog(@"%@ WARN CCEAGLView class not found at install", CCZ_TAG);
    }
    // 注意：不 hook UIWindow.initWithFrame:（会影响系统键盘等所有窗口）。
    // 自己的 window 在 AppController 里用 +adaptWindowFrame: 纠正即可。
}

@implementation CCZDuoAdapt

+ (CGRect)adaptWindowFrame:(CGRect)frame {
    install();
    if (g_targetReady &&
        (frame.size.width != g_target.size.width ||
         frame.size.height != g_target.size.height)) {
        NSLog(@"%@ window frame %gx%g -> TARGET %gx%g", CCZ_TAG,
              frame.size.width, frame.size.height,
              g_target.size.width, g_target.size.height);
        return g_target;
    }
    return frame;
}

+ (void)rememberWindow:(UIWindow *)w {
    g_keptWindow = w;
}

+ (void)setTargetFromScene:(CGRect)bounds reason:(const char *)reason {
    install();
    setTarget(bounds.size, reason);
    // TARGET 变了，延迟把引擎刷新一遍（等布局稳定）
    [self refreshAfterDelay];
}

+ (void)refreshAfterDelay {
    // 延迟若干拍反复压，覆盖引擎首帧断言回旧尺寸的时序
    double delays[] = {0.05, 0.15, 0.4, 0.9, 1.6};
    for (int i = 0; i < 5; i++) {
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(delays[i] * NSEC_PER_SEC)),
                       dispatch_get_main_queue(), ^{
            UIWindow *w = g_keptWindow;
            UIView *root = w.rootViewController.view;
            if (root && g_targetReady) {
                root.frame = w.bounds;
                // 递归找 CCEAGLView
                UIView *eagl = nil;
                if ([NSStringFromClass([root class]) isEqualToString:@"CCEAGLView"]) {
                    eagl = root;
                } else {
                    for (UIView *sv in root.subviews) {
                        if ([NSStringFromClass([sv class]) isEqualToString:@"CCEAGLView"]) { eagl = sv; break; }
                    }
                }
                if (eagl) {
                    eagl.frame = g_target;
                    [eagl setNeedsLayout];
                    [eagl layoutIfNeeded];
                    refreshEngine(eagl);
                }
            }
        });
    }
}

@end

// 构造早于 UIApplicationMain；+load 作为 ObjC runtime 就绪后的第二保险
__attribute__((constructor))
static void CCZDuoCtor(void) { install(); }

@interface CCZDuoInstaller : NSObject @end
@implementation CCZDuoInstaller
+ (void)load { install(); }
@end
