//
//  CCZDuoAdaptiveView.m
//  曹操传 iOS 壳 — iPhone Duo 内外屏自适应容器实现
//
//  算法要点（对应 D2R front_ios.m 的 letterbox_rect / window_px / safeArea）：
//   - aspect = max(w,h)/min(w,h)；折叠屏内屏比 16:9 更窄 → trueFullscreen
//   - 真全屏时：游戏视图 frame 铺满「安全区内的物理窗口」；否则按设计比例居中留边
//   - 内外屏切换 → bounds/safeArea 改变 → layoutSubviews 重算（无需重启游戏）
//

#import "CCZDuoAdaptiveView.h"

@interface CCZDuoAdaptiveView ()
@property (nonatomic, assign) BOOL decidedFullscreen;
@property (nonatomic, assign) CGRect lastGameFrame;
@end

@implementation CCZDuoAdaptiveView

- (instancetype)initWithGameView:(UIView *)gameView designResolution:(CGSize)designResolution {
    self = [super initWithFrame:CGRectZero];
    if (self) {
        _gameView = gameView;
        _designResolution = designResolution.width > 0 && designResolution.height > 0
                            ? designResolution : CGSizeMake(1280, 800);
        _debugLog = YES;
        _decidedFullscreen = NO;
        self.backgroundColor = UIColor.blackColor;
        self.autoresizesSubviews = NO;

        if (gameView) {
            gameView.autoresizingMask = UIViewAutoresizingNone;
            gameView.contentMode = UIViewContentModeScaleToFill;
            [self addSubview:gameView];
        }

        // 屏幕/窗口参数变化（折叠、旋转、外接屏）都触发一次重排
        [[NSNotificationCenter defaultCenter] addObserver:self
                                                 selector:@selector(notifyScreenParametersChanged)
                                                     name:UIApplicationDidChangeStatusBarOrientationNotification
                                                   object:nil];
        [[NSNotificationCenter defaultCenter] addObserver:self
                                                 selector:@selector(notifyScreenParametersChanged)
                                                     name:UIApplicationDidBecomeActiveNotification
                                                   object:nil];
    }
    return self;
}

- (void)dealloc {
    [[NSNotificationCenter defaultCenter] removeObserver:self];
}

/// 首次按屏幕形状决定是否为「真全屏」模式：比 16:9 更窄的手机屏（折叠屏内屏 / iPad 4:3）走真全屏。
- (BOOL)shouldTrueFullscreen {
    if (self.decidedFullscreen) return self.trueFullscreen;
    CGRect nb = UIScreen.mainScreen.nativeBounds;  // 物理像素，转屏无关
    CGFloat w = nb.size.width, h = nb.size.height;
    CGFloat aspect = MAX(w, h) / MIN(w, h);
    BOOL phone = UIDevice.currentDevice.userInterfaceIdiom == UIUserInterfaceIdiomPhone;
    // 游戏是横屏 16:10。iPhone 各种屏幕比例（含 Duo 内外屏）都不是 16:10，
    // letterbox 会在上下/左右留黑边。手机上统一铺满可用区域，保证全屏显示。
    self.trueFullscreen = phone;
    self.decidedFullscreen = YES;
    if (self.debugLog) {
        NSLog(@"[CCZDuo] 屏幕原生 %@ 比 %.3f 手机=%d → 铺满=%d",
              NSStringFromCGSize(nb.size), aspect, phone, self.trueFullscreen);
    }
    return self.trueFullscreen;
}

/// 计算游戏视图在整个容器中的 frame。
/// 真全屏：铺满 safeArea 内的可用区域（保留灵动岛/圆角/底条），宽高按物理像素覆盖。
/// 普通屏：按设计分辨率比例居中，letterbox 黑边。
- (CGRect)gameFrameForBounds:(CGRect)bounds safeArea:(UIEdgeInsets)safe {
    if (bounds.size.width <= 0 || bounds.size.height <= 0) return bounds;

    if ([self shouldTrueFullscreen]) {
        // iPhone Duo：内外屏切换时 bounds 当场变化，这里跟着跑即可（等价 D2R window_px + letterbox_rect）
        CGRect avail = UIEdgeInsetsInsetRect(bounds, safe);
        // 让渲染层铺满安全区；3D/场景按此比例出图
        return avail;
    }

    // 普通 16:9 屏：按设计分辨率比例居中留边
    CGFloat ga = self.designResolution.width / self.designResolution.height;  // 1.6 (16:10)
    CGFloat wa = bounds.size.width / bounds.size.height;
    CGFloat gw = bounds.size.width, gh = bounds.size.height;
    if (wa > ga) {
        gw = floor(bounds.size.height * ga);
    } else {
        gh = floor(bounds.size.width / ga);
    }
    return CGRectMake(floor((bounds.size.width - gw) / 2),
                      floor((bounds.size.height - gh) / 2),
                      gw, gh);
}

- (void)layoutSubviews {
    [super layoutSubviews];
    UIEdgeInsets safe = self.safeAreaInsets;
    CGRect f = [self gameFrameForBounds:self.bounds safeArea:safe];

    if (!CGRectEqualToRect(f, self.lastGameFrame)) {
        self.lastGameFrame = f;
        self.gameView.frame = f;
        if (self.debugLog) {
            NSLog(@"[CCZDuo] 重排 → 容器 %@ safe{t%.0f,l%.0f,b%.0f,r%.0f} 游戏视图 %@",
                  NSStringFromCGSize(self.bounds.size),
                  safe.top, safe.left, safe.bottom, safe.right,
                  NSStringFromCGRect(f));
        }
    }
}

- (void)safeAreaInsetsDidChange {
    [super safeAreaInsetsDidChange];
    [self setNeedsLayout];
    [self layoutIfNeeded];
}

- (void)traitCollectionDidChange:(UITraitCollection *)previousTraitCollection {
    [super traitCollectionDidChange:previousTraitCollection];
    // iPhone Duo 展开/折叠会改变 size class / display 相关 trait
    self.decidedFullscreen = NO;   // 重新判定屏幕形状
    [self setNeedsLayout];
}

- (void)notifyScreenParametersChanged {
    self.decidedFullscreen = NO;
    [self setNeedsLayout];
    [self layoutIfNeeded];
}

@end
