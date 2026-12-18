//
//  CCZDebugHUD.h
//  曹操传自测诊断层（原生 UIKit，绕开 Cocos JS 层）
//
//  用途：在 iOS 模拟器里自动跑起来后，截图直接可读关键尺寸/坐标；
//        同时把同样内容写到沙盒 Documents/ccz_debug.log，CI 拉出供离线分析。
//  发布正式 IPA 时不注入本文件。
//

#import <Foundation/Foundation.h>

@interface CCZDebugHUD : NSObject

// 在 AppController didFinishLaunching 末尾调用（内部延迟到 scene 挂载后）
+ (void)install;

@end
