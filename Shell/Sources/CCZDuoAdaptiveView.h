//
//  CCZDuoAdaptiveView.h
//  曹操传 iOS 壳 — iPhone Duo 内外屏自适应容器
//
//  职责（移植自 D2R Mobile v2.2.2 的 dm/ios/Sources/front_ios.m，MIT 风格重写）：
//   1. 检测设备是「比 16:9 更窄」的折叠屏/平板屏 → 开启真全屏模式
//   2. 监听窗口尺寸变化（iPhone Duo 展开/折叠、内外屏切换）→ 实时重排游戏视图
//   3. 处理 safeArea（灵动岛/圆角/底部条），UI 落在安全区内
//   4. 分辨率策略：游戏逻辑按设计分辨率 1280x800 (16:10)，画面铺满物理窗口
//
//  用法：在 Cocos 生成的 iOS 工程里，把 rootViewController 的 view 替换/包裹本容器，
//        把 Cocos 的 GLView（EAGLView）作为 gameView 加进来。见 README「注入步骤」。
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface CCZDuoAdaptiveView : UIView

/// Cocos 引擎的渲染视图（EAGLView / CCView），由外部创建后传入
@property (nonatomic, strong) UIView *gameView;

/// 是否启用真全屏（画面铺满物理窗口，UI 按安全区/比例重排）。
/// 默认自动判定：屏幕宽高比 < 16:9 且为手机（折叠屏内屏）→ 开；否则关。
@property (nonatomic, assign) BOOL trueFullscreen;

/// 游戏设计分辨率（来自 settings/project.json），默认 1280x800
@property (nonatomic, assign) CGSize designResolution;

/// 调试开关：打印每次布局的尺寸/安全区日志（等价 D2R 的 LOG）
@property (nonatomic, assign) BOOL debugLog;

/// 用给定的游戏视图初始化容器
- (instancetype)initWithGameView:(UIView *)gameView
                designResolution:(CGSize)designResolution;

/// 由外部（AppDelegate / ViewController）在屏幕参数变化时调用，确保走一遍重排。
/// 一般无需手动调：本类已监听 UIApplicationDidChangeStatusBarOrientationNotification
/// 与 traitCollectionDidChange、layoutSubviews。
- (void)notifyScreenParametersChanged;

@end

NS_ASSUME_NONNULL_END
