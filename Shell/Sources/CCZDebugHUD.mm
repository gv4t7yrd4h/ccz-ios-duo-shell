//
//  CCZDebugHUD.mm
//  曹操传自测诊断层（纯 UIKit，绕开 Cocos JS，截图直接可读）
//
//  显示/记录：SCREEN / WINDOW / SCENE / ROOTVIEW / EAGLVIEW / COCOS viewSize
//             + 预计 fit-height 内容宽度 + 触摸原始落点。
//  同时写沙盒 Documents/ccz_debug.log，CI 用 simctl get_app_container 拉出。
//  正式 IPA 不注入本文件。
//

#import "CCZDebugHUD.h"
#import <UIKit/UIKit.h>
#import <objc/runtime.h>

#include "cocos2d.h"
#include "platform/CCApplication.h"
#include "platform/ios/CCEAGLView-ios.h"

static UILabel *__hudLabel = nil;
static UIView *__hudPanel = nil;
static NSMutableString *__touchLog = nil;
static BOOL __installed = NO;

// ---- 触摸 swizzle：记录 CCEAGLView touchesBegan 的真实落点 ----
typedef void (*TouchesBeginIMP)(id, SEL, NSSet *, UIEvent *);
static TouchesBeginIMP __origTouchesBegin = NULL;

static void CCZSwizzledTouchesBegin(id self, SEL _cmd, NSSet *touches, UIEvent *event) {
    UITouch *t = [touches anyObject];
    if (t) {
        CGPoint p = [t locationInView:[t view]];
        CGRect vb = [t view].bounds;
        CGFloat sf = [t view].contentScaleFactor;
        NSString *line = [NSString stringWithFormat:@"TOUCH raw=(%.0f,%.0f) tv.bounds=(%.0f,%.0f) csf=%.1f\n",
                          p.x, p.y, vb.size.width, vb.size.height, sf];
        @synchronized ([CCZDebugHUD class]) {
            if (__touchLog) [__touchLog appendString:line];
        }
    }
    if (__origTouchesBegin) __origTouchesBegin(self, _cmd, touches, event);
}

@implementation CCZDebugHUD

+ (void)install {
    if (__installed) return;
    __installed = YES;
    // 工程为 MRC（Cocos 2.4 iOS 模板 CLANG_ENABLE_OBJC_ARC=NO）。
    // 这里必须 alloc/init 持有；用 [NSMutableString string] 会在 autoreleasepool
    // drain 后变野指针，2 秒后的 snapshot 访问即 SIGSEGV（已实测）。
    __touchLog = [[NSMutableString alloc] init];

    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(2.0 * NSEC_PER_SEC)),
                   dispatch_get_main_queue(), ^{
        [self installHUD];
        [self hookTouches];
        [NSTimer scheduledTimerWithTimeInterval:1.0 target:self
                                       selector:@selector(refresh) userInfo:nil repeats:YES];
        [self refresh];
    });
}

+ (UIWindow *)keyWindowModern {
    if (@available(iOS 13.0, *)) {
        for (UIScene *scene in [UIApplication sharedApplication].connectedScenes) {
            if ([scene isKindOfClass:[UIWindowScene class]] &&
                scene.activationState == UISceneActivationStateForegroundActive) {
                for (UIWindow *w in ((UIWindowScene *)scene).windows) {
                    if (w.isKeyWindow) return w;
                }
            }
        }
    }
    return [UIApplication sharedApplication].keyWindow;
}

+ (void)installHUD {
    UIWindow *win = [self keyWindowModern];
    if (!win) return;
    CGFloat panelH = 260;
    UIView *panel = [[UIView alloc] initWithFrame:CGRectMake(0, 0, win.bounds.size.width, panelH)];
    panel.backgroundColor = [[UIColor blackColor] colorWithAlphaComponent:0.66];
    panel.userInteractionEnabled = NO;
    panel.layer.zPosition = 9999;

    UILabel *label = [[UILabel alloc] initWithFrame:CGRectInset(panel.bounds, 8, 6)];
    label.numberOfLines = 0;
    label.font = [UIFont fontWithName:@"Menlo" size:9.0] ?: [UIFont systemFontOfSize:9.0];
    label.textColor = [UIColor greenColor];
    label.backgroundColor = [UIColor clearColor];
    label.lineBreakMode = NSLineBreakByClipping;
    [panel addSubview:label];

    [win addSubview:panel];
    __hudPanel = panel;
    __hudLabel = label;
}

+ (void)hookTouches {
    Class cls = NSClassFromString(@"CCEAGLView");
    if (!cls) { NSLog(@"[CCZHUD] CCEAGLView class not found"); return; }
    SEL sel = @selector(touchesBegan:withEvent:);
    Method m = class_getInstanceMethod(cls, sel);
    if (!m) { NSLog(@"[CCZHUD] touchesBegan method not found"); return; }
    __origTouchesBegin = (TouchesBeginIMP)method_getImplementation(m);
    method_setImplementation(m, (IMP)CCZSwizzledTouchesBegin);
    NSLog(@"[CCZHUD] touches hooked");
}

+ (NSString *)snapshot {
    NSMutableString *s = [NSMutableString string];

    CGRect scrB = [UIScreen mainScreen].bounds;
    CGRect native = [UIScreen mainScreen].nativeBounds;
    CGFloat scale = [UIScreen mainScreen].scale;
    [s appendFormat:@"SCREEN bounds=(%.0f,%.0f) native=(%.0f,%.0f) scale=%.1f\n",
     scrB.size.width, scrB.size.height, native.size.width, native.size.height, scale];

    UIWindow *win = [self keyWindowModern];
    if (win) {
        [s appendFormat:@"WINDOW bounds=(%.0f,%.0f) frame=(%.0f,%.0f) org=(%.0f,%.0f)\n",
         win.bounds.size.width, win.bounds.size.height,
         win.frame.size.width, win.frame.size.height,
         win.frame.origin.x, win.frame.origin.y];
        if (@available(iOS 13.0, *)) {
            if (win.windowScene) {
                CGRect cb = win.windowScene.coordinateSpace.bounds;
                [s appendFormat:@"SCENE coord=(%.0f,%.0f) iface=%ld\n",
                 cb.size.width, cb.size.height, (long)win.windowScene.interfaceOrientation];
            }
        }
        UIView *root = win.rootViewController.view;
        if (root) {
            [s appendFormat:@"ROOT %@ bounds=(%.0f,%.0f) frame=(%.0f,%.0f)\n",
             NSStringFromClass([root class]),
             root.bounds.size.width, root.bounds.size.height,
             root.frame.size.width, root.frame.size.height];
        }
    }

    CCEAGLView *eagl = (CCEAGLView *)cocos2d::Application::getInstance()->getView();
    if (eagl) {
        [s appendFormat:@"EAGL frame=(%.0f,%.0f) bounds=(%.0f,%.0f) org=(%.0f,%.0f) csf=%.1f\n",
         eagl.frame.size.width, eagl.frame.size.height,
         eagl.bounds.size.width, eagl.bounds.size.height,
         eagl.frame.origin.x, eagl.frame.origin.y, eagl.contentScaleFactor];
    }

    cocos2d::Vec2 vs = cocos2d::Application::getInstance()->getViewSize();
    [s appendFormat:@"COCOS viewSize=(%.0f,%.0f) design=(1280,800) fit=HEIGHT\n", vs.x, vs.y];
    if (vs.y > 0) {
        CGFloat contentW = 800.0f * (vs.x / vs.y);
        [s appendFormat:@"EXPECT fitH contentW=%.0f screenW=%.0fSide=%.0f\n",
         contentW, vs.x, (vs.x - contentW) / 2.0f];
    }

    @synchronized ([CCZDebugHUD class]) {
        [s appendFormat:@"TOUCHES=%lu\n%@", (unsigned long)[__touchLog length], __touchLog];
    }
    return s;
}

+ (void)refresh {
    NSString *text = [self snapshot];
    UIWindow *win = [self keyWindowModern];
    if (__hudLabel) {
        if (__hudPanel && win) {
            CGRect f = __hudPanel.frame;
            f.size.width = win.bounds.size.width;
            __hudPanel.frame = f;
            __hudLabel.frame = CGRectInset(__hudPanel.bounds, 8, 6);
        }
        __hudLabel.text = text;
    }
    NSArray *paths = NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES);
    if (paths.count) {
        NSString *p = [paths[0] stringByAppendingPathComponent:@"ccz_debug.log"];
        [text writeToFile:p atomically:YES encoding:NSUTF8StringEncoding error:nil];
    }
    NSLog(@"[CCZHUD]\n%@", text);
}

@end
