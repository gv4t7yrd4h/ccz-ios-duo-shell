#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把"屏幕诊断层"注入 native/jsb-link/main.js（明文引导脚本）。

真机卡在开场 LOGO、又拿不到 console 日志时，把 JS 运行错误、当前场景名、
主循环帧计数直接画到屏幕上，用户截屏即可定位卡点：
  - FPS 计数在涨 => 主循环正常，问题在场景切换/脚本逻辑
  - FPS 计数不动 => 主循环停了（渲染只有首帧）
  - 有 ERROR/ONERROR => 脚本抛异常，直接看错误内容

幂等：重复执行不会重复注入（用 __CCZ_DIAG__ 标记）。
"""

import sys
from pathlib import Path

MARKER = "__CCZ_DIAG__"

DIAG_CODE = r"""
// ===== __CCZ_DIAG__ 屏幕诊断层（排障用）=====
(function () {
    if (window.__CCZ_DIAG__) return;
    window.__CCZ_DIAG__ = true;
    window.__cczLog = [];
    window.__cczFrames = 0;
    function fmt(v) {
        try {
            if (v && v.stack) return String(v.message || v) + ' @ ' + String(v.stack).split('\n')[1];
        } catch (e) {}
        return String(v);
    }
    function rec(tag, args) {
        try {
            var s = tag + ':' + Array.prototype.slice.call(args).map(fmt).join(' ');
            window.__cczLog.push(s.slice(0, 180));
            if (window.__cczLog.length > 20) window.__cczLog.shift();
        } catch (e) {}
    }
    var _oe = window.onerror;
    window.onerror = function (msg, src, line, col, err) {
        rec('ONERROR[' + line + ':' + col + ']', [msg, err || '']);
        if (_oe) try { return _oe.apply(this, arguments); } catch (e) {}
    };
    ['error', 'warn'].forEach(function (lv) {
        var orig = console[lv] ? console[lv].bind(console) : function () {};
        console[lv] = function () { rec(lv.toUpperCase(), arguments); return orig.apply(null, arguments); };
    });
    window.__cczTick = function () {
        if (typeof cc === 'undefined' || !cc.director) return;
        try { window.__cczFrames++; } catch (e) {}
        var scene = cc.director.getScene();
        var sname = scene ? scene.getName() : '(no scene)';
        var head = 'SCENE=' + sname + ' FRAMES=' + window.__cczFrames;
        var lines = [head].concat(window.__cczLog.slice(-9));
        var label = window.__cczLabel;
        if (label && label.node && label.node.parent) {
            label.string = lines.join('\n');
            return;
        }
        if (!scene) return;
        var node = new cc.Node('__cczDiag');
        var lb = node.addComponent(cc.Label);
        lb.fontSize = 20;
        lb.lineHeight = 24;
        lb.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
        lb.verticalAlign = cc.Label.VerticalAlign.TOP;
        lb.overflow = cc.Label.Overflow.NONE;
        lb.string = lines.join('\n');
        node.color = cc.color(255, 70, 70, 255);
        node.setAnchorPoint(0, 1);
        var sz = cc.view.getVisibleSize();
        node.setPosition(-sz.width / 2 + 8, sz.height / 2 - 8);
        scene.addChild(node);
        window.__cczLabel = lb;
    };
    if (typeof setInterval === 'function') setInterval(window.__cczTick, 500);
    rec('DIAG', ['layer installed']);
})();
// ===== /__CCZ_DIAG__ =====
"""


def main() -> int:
    if len(sys.argv) != 2:
        print("用法: inject_diagnostic.py <native/jsb-link/main.js>", file=sys.stderr)
        return 2
    p = Path(sys.argv[1])
    if not p.exists():
        print("文件不存在: %s" % p, file=sys.stderr)
        return 2
    text = p.read_text(encoding="utf-8")
    if MARKER in text:
        print("诊断层已存在，跳过")
        return 0
    p.write_text(DIAG_CODE + "\n" + text, encoding="utf-8")
    print("诊断层已注入: %s" % p)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
