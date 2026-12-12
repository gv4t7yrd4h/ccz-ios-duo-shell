window.__require = function t(e, r, n) {
function a(o, s) {
if (!r[o]) {
if (!e[o]) {
var c = o.split("/");
c = c[c.length - 1];
if (!e[c]) {
var l = "function" == typeof __require && __require;
if (!s && l) return l(c, !0);
if (i) return i(c, !0);
throw new Error("Cannot find module '" + o + "'");
}
o = c;
}
var u = r[o] = {
exports: {}
};
e[o][0].call(u.exports, function(t) {
return a(e[o][1][t] || t);
}, u, u.exports, t, e, r, n);
}
return r[o].exports;
}
for (var i = "function" == typeof __require && __require, o = 0; o < n.length; o++) a(n[o]);
return a;
}({
BattleConfg: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "9efc4CDqnJF9roaZO5OpzrD", "BattleConfg");
Object.defineProperty(r, "__esModule", {
value: !0
});
r.SAY_FLAG = r.CHARACTER_ACTION = r.UNIT_STATUS_LIFT = r.BATTLE_UNIT_STATUS = r.AI = r.BATTLE_ACTION = r.NOTIFY_CHANGE_FLAG = r.MEFF_ANIME_FLAG = r.HITAREA_INDEX = r.WEATHER = r.HIDE_TYPE = r.ATTACK_FLAG = r.CTRL_TYPE = void 0;
(function(t) {
t[t.EMPTY = 0] = "EMPTY";
t[t.SEL_POINT = 1] = "SEL_POINT";
t[t.SEL_UNIT = 2] = "SEL_UNIT";
t[t.END_ROUND = 3] = "END_ROUND";
})(r.CTRL_TYPE || (r.CTRL_TYPE = {}));
(function(t) {
t[t.EMPTY = 0] = "EMPTY";
t[t.LIANJI = 1] = "LIANJI";
t[t.WEIGONG = 2] = "WEIGONG";
t[t.ZHUDONG = 4] = "ZHUDONG";
t[t.CRIT = 8] = "CRIT";
t[t.FAN_JI = 16] = "FAN_JI";
t[t.CTGJ = 32] = "CTGJ";
t[t.HAVE_CT = 64] = "HAVE_CT";
t[t.CHANGE_DIR = 128] = "CHANGE_DIR";
t[t.YDGJ = 256] = "YDGJ";
t[t.FZGJ = 512] = "FZGJ";
})(r.ATTACK_FLAG || (r.ATTACK_FLAG = {}));
(function(t) {
t[t.CHE_LI = 0] = "CHE_LI";
t[t.BAI_TUI = 1] = "BAI_TUI";
t[t.SI_WANG = 2] = "SI_WANG";
})(r.HIDE_TYPE || (r.HIDE_TYPE = {}));
(function(t) {
t[t.QING = 0] = "QING";
t[t.YIN = 1] = "YIN";
t[t.FENG = 2] = "FENG";
t[t.HAO_YU = 3] = "HAO_YU";
t[t.XUE = 4] = "XUE";
})(r.WEATHER || (r.WEATHER = {}));
(function(t) {
t[t.RED = 0] = "RED";
t[t.GREEN = 1] = "GREEN";
t[t.BLUE = 2] = "BLUE";
t[t.RED_BOX = 3] = "RED_BOX";
t[t.GREEN_BOX = 4] = "GREEN_BOX";
})(r.HITAREA_INDEX || (r.HITAREA_INDEX = {}));
(function(t) {
t[t.OFFSET = 1] = "OFFSET";
t[t.INVERSE = 2] = "INVERSE";
})(r.MEFF_ANIME_FLAG || (r.MEFF_ANIME_FLAG = {}));
(function(t) {
t[t.VISIBLE = 1] = "VISIBLE";
t[t.POS = 2] = "POS";
t[t.ACTION = 4] = "ACTION";
t[t.CTRL = 8] = "CTRL";
t[t.MOVE = 16] = "MOVE";
})(r.NOTIFY_CHANGE_FLAG || (r.NOTIFY_CHANGE_FLAG = {}));
(function(t) {
t[t.UNKNOW = -1] = "UNKNOW";
t[t.STAND = 0] = "STAND";
t[t.JU_QI_WU_QI = 1] = "JU_QI_WU_QI";
t[t.FANG_YU2 = 2] = "FANG_YU2";
t[t.SHOU_GONG_JI2 = 3] = "SHOU_GONG_JI2";
t[t.XU_RUO2 = 4] = "XU_RUO2";
t[t.GONG_JI_YU_BEI = 5] = "GONG_JI_YU_BEI";
t[t.GONG_JI = 6] = "GONG_JI";
t[t.ER_CI_GONG_JI = 7] = "ER_CI_GONG_JI";
t[t.HUN_LUAN_ZHUAN_QUAN = 8] = "HUN_LUAN_ZHUAN_QUAN";
t[t.CHUAN_QI = 9] = "CHUAN_QI";
t[t.YUN_DAO = 10] = "YUN_DAO";
t[t.ZHUAN_QUAN_JU_DAO = 11] = "ZHUAN_QUAN_JU_DAO";
t[t.ZHUAN_YI_QUAN = 12] = "ZHUAN_YI_QUAN";
t[t.MOVE = 20] = "MOVE";
t[t.HIT_ATTACK = 21] = "HIT_ATTACK";
t[t.STAND_UP = 22] = "STAND_UP";
t[t.RETREAT = 23] = "RETREAT";
t[t.DEATH = 24] = "DEATH";
t[t.GONG_JI2 = 25] = "GONG_JI2";
t[t.FANG_YU = 26] = "FANG_YU";
t[t.SHOU_GONG_JI = 27] = "SHOU_GONG_JI";
t[t.CHE_TUI = 28] = "CHE_TUI";
t[t.XU_RUO = 29] = "XU_RUO";
t[t.ZHUAN_YI_QUAN_FANGYU = 30] = "ZHUAN_YI_QUAN_FANGYU";
t[t.HIT_GONG_JI_YU_BEI = 31] = "HIT_GONG_JI_YU_BEI";
t[t.SHOU_GONG_JI3 = 32] = "SHOU_GONG_JI3";
t[t.FANGYU_LC = 33] = "FANGYU_LC";
t[t.JUDAO_HL_IN = 34] = "JUDAO_HL_IN";
t[t.JUDAO_HL_OUT = 35] = "JUDAO_HL_OUT";
t[t.STAND_ZD = 36] = "STAND_ZD";
t[t.STAND_MB = 37] = "STAND_MB";
t[t.STAND_ZD_MB = 38] = "STAND_ZD_MB";
t[t.STAND_UP_ACTION = 39] = "STAND_UP_ACTION";
t[t.STAND_UP_ZD = 40] = "STAND_UP_ZD";
t[t.CHUAN_QI_ZD = 41] = "CHUAN_QI_ZD";
t[t.CHUAN_QI_MB = 42] = "CHUAN_QI_MB";
t[t.CHUAN_QI_ZD_MB = 43] = "CHUAN_QI_ZD_MB";
t[t.XU_RUO_ACTION = 44] = "XU_RUO_ACTION";
t[t.XU_RUO_ZD = 45] = "XU_RUO_ZD";
t[t.FU_HUO = 46] = "FU_HUO";
t[t.CHETUI = 47] = "CHETUI";
t[t.GONG_JI_DELAY = 48] = "GONG_JI_DELAY";
t[t.HIT_ATTACK_DELAY = 49] = "HIT_ATTACK_DELAY";
})(r.BATTLE_ACTION || (r.BATTLE_ACTION = {}));
(function(t) {
t[t.BEI_DONG_CHU_JI = 0] = "BEI_DONG_CHU_JI";
t[t.ZHU_DONG_CHU_JI = 1] = "ZHU_DONG_CHU_JI";
t[t.JIAN_SHOU_YUAN_DI = 2] = "JIAN_SHOU_YUAN_DI";
t[t.GONG_JI_WU_JIANG = 3] = "GONG_JI_WU_JIANG";
t[t.DAO_ZHI_DING_DIAN = 4] = "DAO_ZHI_DING_DIAN";
t[t.GEN_SUI_WU_JIANG = 5] = "GEN_SUI_WU_JIANG";
t[t.TAO_ZHI_ZHI_DING_DIAN = 6] = "TAO_ZHI_ZHI_DING_DIAN";
})(r.AI || (r.AI = {}));
(function(t) {
t[t.ATT_STATUS = 0] = "ATT_STATUS";
t[t.DEF_STATUS = 1] = "DEF_STATUS";
t[t.SPR_STATUS = 2] = "SPR_STATUS";
t[t.CRI_STATUS = 3] = "CRI_STATUS";
t[t.MOR_STATUS = 4] = "MOR_STATUS";
t[t.MOV_STATUS = 5] = "MOV_STATUS";
t[t.ZD_STATUS = 6] = "ZD_STATUS";
t[t.MB_STATUS = 7] = "MB_STATUS";
t[t.FZ_STATUS = 8] = "FZ_STATUS";
t[t.HL_STATUS = 9] = "HL_STATUS";
t[t.MS_STATUS = 10] = "MS_STATUS";
t[t.XD_STATUS = 11] = "XD_STATUS";
t[t.HP = 12] = "HP";
t[t.MP = 13] = "MP";
})(r.BATTLE_UNIT_STATUS || (r.BATTLE_UNIT_STATUS = {}));
(function(t) {
t[t.DOWN = 0] = "DOWN";
t[t.NORMAL = 1] = "NORMAL";
t[t.UP = 2] = "UP";
})(r.UNIT_STATUS_LIFT || (r.UNIT_STATUS_LIFT = {}));
(function(t) {
t[t.STAND = 0] = "STAND";
t[t.HOU_ZHUAN = 1] = "HOU_ZHUAN";
t[t.QIAN_YI = 2] = "QIAN_YI";
t[t.XIAO_BU_QIAN_YI = 3] = "XIAO_BU_QIAN_YI";
t[t.XIAO_BU_HOU_TUI = 4] = "XIAO_BU_HOU_TUI";
t[t.JU_QI_WU_QI = 5] = "JU_QI_WU_QI";
t[t.FANG_YU = 6] = "FANG_YU";
t[t.SHOU_GONG_JI = 7] = "SHOU_GONG_JI";
t[t.GONG_JI_YU_BEI = 8] = "GONG_JI_YU_BEI";
t[t.GONG_JI = 9] = "GONG_JI";
t[t.ER_CI_GONG_JI = 10] = "ER_CI_GONG_JI";
t[t.YUN_DAO = 11] = "YUN_DAO";
t[t.CHUAN_QI = 12] = "CHUAN_QI";
t[t.CHE_TUI = 13] = "CHE_TUI";
t[t.TIAO_WU1 = 14] = "TIAO_WU1";
t[t.TIAO_WU2 = 15] = "TIAO_WU2";
t[t.YUAN_DI_GONGJI = 16] = "YUAN_DI_GONGJI";
t[t.YIDONG_GONGJI = 17] = "YIDONG_GONGJI";
t[t.HUXIANG_CHONGFENG = 18] = "HUXIANG_CHONGFENG";
t[t.GONG_JI3 = 19] = "GONG_JI3";
t[t.YUAN_DI_GONGJI_FANGYU = 20] = "YUAN_DI_GONGJI_FANGYU";
t[t.YUAN_DI_GONGJI_SHOUSHANG = 21] = "YUAN_DI_GONGJI_SHOUSHANG";
t[t.GE_DANG_HOU_TUI = 22] = "GE_DANG_HOU_TUI";
t[t.SHAN_DUO_RAO_QIAN = 23] = "SHAN_DUO_RAO_QIAN";
t[t.XULI_GONGJI = 24] = "XULI_GONGJI";
t[t.SHOU_GONG_JI2 = 25] = "SHOU_GONG_JI2";
t[t.FANG_YU2 = 26] = "FANG_YU2";
t[t.HOU_TUI = 27] = "HOU_TUI";
t[t.DEATH = 28] = "DEATH";
t[t.ENTER = 29] = "ENTER";
})(r.CHARACTER_ACTION || (r.CHARACTER_ACTION = {}));
(function(t) {
t[t.CAN_CLOSE = 1] = "CAN_CLOSE";
t[t.ARROW = 2] = "ARROW";
t[t.CENTER = 4] = "CENTER";
})(r.SAY_FLAG || (r.SAY_FLAG = {}));
cc._RF.pop();
}, {} ],
BattleInitLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "51705j/QodFV4RnJcjxI1CU", "BattleInitLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Sound"), c = t("./Config"), l = t("./Model"), u = cc._decorator, f = u.ccclass, _ = (u.property, 
function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._flag = 0;
return e;
}
e.prototype.onCreate = function(t) {
this._flag = t;
this._ref();
this.playSoundEffect(c.SOUND_INDEX.INIT_BATTLE);
this.addEventListener("STAGE_NAME_CHANGE", this._ref.bind(this));
this.dispatchEventOnce("BATTLE_INIT_START");
this.node.zIndex = 1;
};
e.prototype.releaseSelf = function() {
s.default.getInstance().stopAllEffects(!0);
};
e.prototype._ref = function() {
this.seekCompByName(cc.Label, "bg/label").string = 1 & this._flag ? "训练" : l.default.instance().battleName();
};
return i([ f ], e);
}(o.default));
r.default = _;
cc._RF.pop();
}, {
"./Config": "Config",
"./Model": "Model",
"./Sound": "Sound",
"./UILayer": "UILayer"
} ],
BattleLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0ccddmEgp9C1J837L6QRpe7", "BattleLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
}, o = this && this.__awaiter || function(t, e, r, n) {
return new (r || (r = Promise))(function(a, i) {
function o(t) {
try {
c(n.next(t));
} catch (t) {
i(t);
}
}
function s(t) {
try {
c(n.throw(t));
} catch (t) {
i(t);
}
}
function c(t) {
t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r(function(t) {
t(e);
})).then(o, s);
var e;
}
c((n = n.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var c, l, u, f, _ = t("./Instance"), h = t("./StageLayer"), p = t("./Tool"), d = t("./Unit"), y = t("./Battle"), v = t("./BattleUnit"), A = t("./Model"), T = t("./ControlScript"), m = t("./Config"), E = t("./RControlScript"), I = t("./Manager"), g = t("./BattleConfg"), b = t("./UIFrame"), N = t("./GLoger"), L = t("./CoroutineHelper"), S = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
(function(t) {
t[t.SHOW_N = 0] = "SHOW_N";
t[t.FRAME_N = 1] = "FRAME_N";
t[t.DELAY = 2] = "DELAY";
t[t.FRAME_W = 3] = "FRAME_W";
t[t.FRAME_H = 4] = "FRAME_H";
t[t.SOUND = 5] = "SOUND";
t[t.FRAME = 6] = "FRAME";
})(c || (c = {}));
(function(t) {
t[t.IDX = 0] = "IDX";
t[t.DEPTH = 1] = "DEPTH";
t[t.ALPHA = 2] = "ALPHA";
t[t.X = 3] = "X";
t[t.Y = 4] = "Y";
t[t.KEY = 5] = "KEY";
})(l || (l = {}));
(function(t) {
t[t.FRIEND = 1] = "FRIEND";
t[t.ENEMY_NEAR = 2] = "ENEMY_NEAR";
t[t.ENEMY = 4] = "ENEMY";
})(u || (u = {}));
(function(t) {
t[t.LOSE = 1] = "LOSE";
t[t.COLLOCATION = 2] = "COLLOCATION";
t[t.TRAIN = 4] = "TRAIN";
})(f || (f = {}));
function U(t) {
return o(this, void 0, void 0, function() {
var e, r, n, a, i, o, c, l, u, f, _, h, p, y, T, m, E, I, g, b, N, L, S;
return s(this, function(U) {
switch (U.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = U.sent();
r = e.delegate;
t = e.helper;
n = e.data;
a = n.units;
i = a.length;
o = {};
c = A.default.instance().units();
for (l = 0, u = c; l < u.length; l++) {
f = u[l];
o[String(f.id())] = f;
}
_ = function(e) {
var n = e.id, a = o.hasOwnProperty(String(n)) ? o[String(n)] : d.default.createWithData(e.unit), s = e.s_avatar;
r._loadUnitRes(s, function(n) {
var o = v.default.createWithData(a, r, e, n);
r.pushUnit(o);
--i < 1 && t.next();
});
};
for (h = 0, p = a; h < p.length; h++) {
y = p[h];
_(y);
}
return [ 4, t.wait() ];

case 2:
U.sent();
r.startOper();
r.loadBg2(n.bgIndex, function() {
t.next();
});
return [ 4, t.wait() ];

case 3:
U.sent();
if (!n.hasOwnProperty("objects")) return [ 3, 8 ];
T = n.objects;
m = {};
E = function(e) {
var n, a, i, o, c;
return s(this, function(s) {
switch (s.label) {
case 0:
n = e[0];
a = e[1];
i = e[2];
o = e[3];
c = {
idx: n,
x: a,
y: i,
terrain: o
};
m[a + "_" + i] = c;
r._setObject(n, a, i, function(e) {
c.node = e;
t.next();
});
return [ 4, t.wait() ];

case 1:
s.sent();
return [ 2 ];
}
});
};
I = 0, g = T;
U.label = 4;

case 4:
if (!(I < g.length)) return [ 3, 7 ];
b = g[I];
return [ 5, E(b) ];

case 5:
U.sent();
U.label = 6;

case 6:
I++;
return [ 3, 4 ];

case 7:
r._objects = m;
U.label = 8;

case 8:
if (n.hasOwnProperty("special_units")) {
N = r.curUnit();
L = n.special_units;
for (S in L) N[S] = r.unit(L[S]);
}
r.draw();
e.func && e.func();
return [ 2 ];
}
});
});
}
function O(t) {
return o(this, void 0, void 0, function() {
var e, r, n, a, i, o;
return s(this, function(s) {
switch (s.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = s.sent();
r = e.delegate;
t = e.helper;
r.cursorVisible(!1);
n = e.data;
r.addLayer(y.default.LAYER.WinConBoxLayer, {
info: n.txt,
func: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 2:
s.sent();
if (!n.hasOwnProperty("rects")) return [ 3, 6 ];
a = 0, i = n.rects;
s.label = 3;

case 3:
if (!(a < i.length)) return [ 3, 6 ];
o = i[a];
r.hightLight2(o[0], o[1], o[2], o[3], function() {
t.next();
});
return [ 4, t.wait() ];

case 4:
s.sent();
s.label = 5;

case 5:
a++;
return [ 3, 3 ];

case 6:
r.cursorVisible(!0);
return [ 2 ];
}
});
});
}
var M = cc._decorator, C = M.ccclass, R = M.property, P = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.map = null;
e.areas = [];
e.partic = [];
e.particImg = [];
e.filterColor = null;
e.heighLight = null;
e.defMater = null;
e.hpbars = [];
e.chuan = null;
e.chuan_atlas = null;
e.BRAnime = null;
e.qipao = null;
e._round = 1;
e._units = [];
e._unitSet = {};
e._unitLayout = {};
e._curCamp = 0;
e._startOper = !1;
e._noActionIndex = 0;
e._nodePool = {};
e._flag = 0;
e._cur_unit = {};
e.enableNotify = !1;
return e;
}
e.prototype.curUnit = function() {
return this._cur_unit;
};
e.prototype.getWinConditions = function() {
return this._winConditions;
};
e.prototype._unHandle = function() {
if (this._handle) {
this.unschedule(this._handle);
this._handle = void 0;
}
};
e.prototype.isCollocation = function() {
return 0 != (this._flag & f.COLLOCATION);
};
e.prototype.save = function(e) {
var r, n, a, i;
t.prototype.save.call(this, e);
do {
var o = A.default.instance().stageName(), s = void 0;
s = this._flag & f.TRAIN ? "训练" : [ "休闲", "简单", "普通", "困难", "噩梦" ][A.default.instance().lv()];
var c = !this._isEnd;
if (c) {
var l = String(this._round);
1 == l.length && (l = " " + l);
o = s + " - " + o + " - (第" + l + "回合)";
} else o = s + " - " + o + " - (战斗结束)";
e.name = o;
e.time = Math.floor(new Date().getTime() / 1e3);
e.battle = c ? 1 : 2;
if (!c) break;
e.round = this._round;
e.maxRound = this._maxRound;
e.levelOffset = this._levelOffset;
e.enemyMaster = this._enemyMaster;
e.selfMaster = this._selfMaster;
e.weatherType = this._weatherType;
e.weather = this._weather;
e.winConditions = this._winConditions;
e.bgIndex = this._bgIndex;
e.beginWeather = this._beginWeather;
e.flag = this._flag;
e.unitAverageLv = this._unitAverageLv;
e.mineFirstIdx = this._mineFirstIdx;
var u = [], _ = new Set(), h = A.default.instance().units();
try {
for (var d = (r = void 0, S(h)), y = d.next(); !y.done; y = d.next()) {
var v = y.value;
_.add(v.id());
}
} catch (t) {
r = {
error: t
};
} finally {
try {
y && !y.done && (n = d.return) && n.call(d);
} finally {
if (r) throw r.error;
}
}
try {
for (var T = (a = void 0, S(this._units)), m = T.next(); !m.done; m = T.next()) {
var E = m.value, I = {};
if (!_.has(E.unit().id())) {
var g = {};
E.unit().save(g);
I.unit = g;
}
E.save(I);
u.push(I);
}
} catch (t) {
a = {
error: t
};
} finally {
try {
m && !m.done && (i = T.return) && i.call(T);
} finally {
if (a) throw a.error;
}
}
e.units = u;
if (this._objects) {
var b = [];
for (var N in this._objects) {
var L = this._objects[N];
b.push([ L.idx, L.x, L.y, L.terrain ]);
}
e.objects = b;
}
var U = {};
for (var N in this._cur_unit) U[N] = this._cur_unit[N].unit().id();
p.default.len(U) > 0 && (e.special_units = U);
} while (0);
};
e.prototype.loadGame = function(e) {
t.prototype.loadGame.call(this, e);
this._round = e.round;
this._maxRound = e.maxRound;
this._levelOffset = e.levelOffset;
this._enemyMaster = e.enemyMaster;
this._selfMaster = e.selfMaster;
this._weatherType = e.weatherType;
this.setWeather(e.weather);
this._winConditions = e.winConditions;
this._beginWeather = e.beginWeather;
this._flag = e.flag;
this._flag & f.COLLOCATION && (this._flag &= ~f.COLLOCATION);
this._unitAverageLv = e.unitAverageLv;
this._mineFirstIdx = e.mineFirstIdx;
var r = L.createCoroutine();
U(r);
r.next({
delegate: this,
helper: r,
data: e,
func: this._loadOver.bind(this)
});
};
e.prototype.resetCursorPos = function() {
var t = this.getFirstLiveUnit(m.UNIT_TYPE.MINE);
if (t) {
this._cursor.node.position = t.node().position;
this.centerCursor();
}
};
e.prototype._loadOver = function() {
this.removeLayer(y.default.LAYER.BattleInitLayer);
this.playBackgroundSound(this._soundIdx);
this.resetCursorPos();
this._execControlScript(!0);
};
e.prototype._loadOver2 = function() {
this.resetCursorPos();
this._execControlScript(!1);
};
e.prototype.mapW = function() {
return this._mapW;
};
e.prototype.mapH = function() {
return this._mapH;
};
e.prototype.releaseSelf = function() {
var e, r;
t.prototype.releaseSelf.call(this);
for (var n in this._nodePool) this._nodePool[n].clear();
try {
for (var a = S(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
o.unit().setExSkill(void 0);
o.unit().clsSkillTemp();
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
};
e.prototype.isTrain = function() {
return 0 != (this._flag & f.TRAIN);
};
e.prototype.unitAvarageLv = function() {
return this._unitAverageLv;
};
e.prototype.testGuangHuan = function(t, e, r) {
var n;
do {
var a = A.default.instance().getSkill(e);
if (!a.hasOwnProperty("hitarea")) break;
var i = !1;
a.hasOwnProperty("include_self") && (i = a.include_self);
for (var o = a.hitarea, s = A.default.instance().hitareaPoints(o), c = t.pos(), l = t.isMine(), u = 0; u <= s.length; u++) {
var f = c.x, _ = c.y;
if (0 == u) {
if (!i) continue;
} else {
var h = s[u - 1];
f += h[0];
_ += h[1];
}
var p = this.searchUnitByPos(f, _, 1);
if (p) {
if (0 != r) {
var d = p.isMine();
1 & r && (d = !d);
if (l == d) continue;
}
var y = p.unit().skill(e);
if (y) {
if (4 & r) {
n = {
v: y,
c: p
};
break;
}
n = y;
break;
}
}
}
} while (0);
return n;
};
e.prototype.onCreate = function(e) {
var r = this;
t.prototype.onCreate.call(this, e);
if (e && e.hasOwnProperty("isTrain")) {
e.isTrain && (this._flag |= f.TRAIN);
e = null;
}
this.isTrain() && (this._unitAverageLv = A.default.instance().averageLv());
this._controlPanel = this.seekNodeByName("control");
this.addEventListener("CANCEL_TUOGUAN", function() {
r._flag &= ~f.COLLOCATION;
});
this.addEventListener("CHARACTER_CHANGE", function(t) {
var e = t.c;
if (t.flag & g.NOTIFY_CHANGE_FLAG.POS) do {
if (!e.visible()) break;
var n = e.pos();
if (t.hasOwnProperty("old_pos")) {
var a = t.old_pos;
if (n.x == a.x && n.y == a.y) break;
var i = a.x + "_" + a.y;
delete r._unitLayout[i];
}
r._unitLayout[n.x + "_" + n.y] = e;
} while (0);
if (t.flag & g.NOTIFY_CHANGE_FLAG.VISIBLE) do {
i = e.x() + "_" + e.y();
if (e.visible()) r._unitLayout[i] = e; else {
if (!r._unitLayout.hasOwnProperty(i)) break;
delete r._unitLayout[i];
}
} while (0);
});
this.addEventListener("END_ROUND", function() {
r.addLayer(_.default.LAYER.MsgBox4, {
txt: "结束所有部队的命令吗？",
fn: function(t) {
if (0 == (1 & t) && r._ctrlHelper) {
var e = r._ctrlHelper;
r._ctrlHelper = void 0;
if (2 & t) {
r._flag |= f.COLLOCATION;
r.addLayer(y.default.LAYER.TuoGuanLayer);
}
e.next({
cmd: g.CTRL_TYPE.END_ROUND
});
}
}
});
});
var n = this.seekCompByName(cc.Button, "menu_button");
this._menu_button = n;
this.setMenuVisible(!1);
this.addTouchEventListener(n, function(t, e) {
2 == e && r.addLayer(y.default.LAYER.MenuLayer, {
weather: r._weather,
round: r._round,
max_round: r._maxRound
});
});
this.addEventListener("CHANGE_MENU_STATE", function(t) {
r._menu_button.node.active = t;
});
this._cursor = this.seekCompByName(cc.Sprite, "cursor", this.map.node);
this._cursor.node.zIndex = 1;
this._scrollView = this.seekCompByName(cc.ScrollView, "ScrollView");
this._scrollView.inertia = !1;
var a = new cc.Component.EventHandler();
a.target = this.node;
a.component = "BattleLayer";
a.handler = "scrolling";
this._scrollView.scrollEvents.push(a);
this.addTouchEventListener(this.map, this._touchProcess.bind(this));
this.addEventListener("WIN_CONDITION", function() {
var t = L.createCoroutine();
O(t);
t.next({
delegate: r,
helper: t,
data: r.getWinConditions(),
func: r._loadOver.bind(r)
});
});
this.addEventListener("NOACTION_INDEX", function() {
var t, e;
do {
var n = [];
try {
for (var a = (t = void 0, S(r._units)), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
o.type() == m.UNIT_TYPE.MINE && o.visible() && !o.isDeath() && (o.isAction() || n.push(o));
}
} catch (e) {
t = {
error: e
};
} finally {
try {
i && !i.done && (e = a.return) && e.call(a);
} finally {
if (t) throw t.error;
}
}
if (n.length < 1) {
r.dispatchEvent("END_ROUND");
break;
}
var s = n[r._noActionIndex % n.length];
r._cursor.node.position = s.finalPos();
r.centerUnit(s);
r._noActionIndex++;
} while (0);
});
this.addEventListener("MINIMAP_INIT_OVER", function() {
var t, e;
try {
for (var n = S(r._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
i.isExist() && i.notifyChange(g.NOTIFY_CHANGE_FLAG.VISIBLE);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
});
this.addEventListener("HIDE_SAY", function() {
r._qipao && (r._qipao.active = !1);
});
this.addEventListener("SHOW_SAY", function(t) {
r.centerUnit(t, 0);
var e;
if (r._qipao) {
e = r._qipao;
r._qipao.active = !0;
} else {
(e = new cc.Node()).parent = r.map.node;
e.zIndex = 1e3;
var n = e.addComponent(cc.Sprite);
n.trim = !1;
n.type = cc.Sprite.Type.SIMPLE;
n.sizeMode = cc.Sprite.SizeMode.RAW;
n.spriteFrame = r.qipao;
r._qipao = e;
}
var a = t.node().position;
a.x += 24;
a.y += 24;
e.position = a;
});
this.addEventListener("DONT_ADD_EQUIP_EXP", function(t) {
var e = t.unit, n = t.lv, a = t.type;
r.notify(1, e.name() + "无法获得" + [ "武器", "护具" ][a] + "经验，等级需到" + n + "级");
});
this.addEventListener("WEATHER_CHANGE", function(t) {
var e = r.seekNodeByName("particle");
switch (t) {
case g.WEATHER.HAO_YU:
(n = e.addComponent(cc.ParticleSystem)).file = r.partic[0];
n.spriteFrame = r.particImg[0];
break;

case g.WEATHER.XUE:
var n;
(n = e.addComponent(cc.ParticleSystem)).file = r.partic[1];
n.spriteFrame = r.particImg[1];
break;

default:
e.removeComponent(cc.ParticleSystem);
}
});
if (e) {
this.addEventListener("BATTLE_INIT_START", function() {
r.loadGame(e);
});
this.addLayer(y.default.LAYER.MiniMapLayer);
this.addLayer(y.default.LAYER.NoticeInfoLayer);
var i = 0;
e.flag & f.TRAIN && (i = 1);
this.addLayer(y.default.LAYER.BattleInitLayer, i);
} else this._run_battleHelper(this._loadOver2.bind(this));
this.cursorVisible(!1);
};
e.prototype.waitCommand = function(t) {
this._ctrlHelper = t;
};
e.prototype.addTerrainLayer = function(t, e) {
this.addLayer(y.default.LAYER.TerrainInfoLayer, {
idx: this.getBattleTerrain(t, e),
node: this._cursor.node
});
};
e.prototype.testUnit = function(t, e, r) {
void 0 === r && (r = 0);
var n, a = 0;
if (1 & r) {
n = this.enableNotify;
this.enableNotify = !1;
}
do {
if (!t.isExist() || t.isHunLuan()) {
a = 1;
break;
}
if (!t.isInAttackRange(e) || !e.isExist()) {
a = 2;
break;
}
} while (0);
1 & r && (this.enableNotify = n);
return a;
};
e.prototype._touchProcess = function(t, e, r) {
var n = this;
if (1 != e) {
var a, i, o, s, c, l = m.TITLE_SIZE << 1;
if (0 == e || 2 == e) {
var u = this._scrollView.content.convertToNodeSpaceAR(r.getLocation()), f = u.x + this._mapW * m.TITLE_SIZE, h = u.y + this._mapH * m.TITLE_SIZE, p = Math.floor(f / l), d = Math.floor(h / l);
a = p;
i = d;
o = p;
s = d = this._mapH - (d + 1);
c = this.searchUnitByPos(p, d, 1);
}
switch (e) {
case 0:
do {
this._cursor.node.position = cc.v3(a * m.TITLE_SIZE - this._mapW * m.TITLE_SIZE / 2 + 24, i * m.TITLE_SIZE - this._mapH * m.TITLE_SIZE / 2 + 24);
if (!this._menuVisible) break;
this.removeLayer(y.default.LAYER.BattleUnitInfoLayer);
this.removeLayer(y.default.LAYER.TerrainInfoLayer);
this._unHandle();
if (c && !c.isDeath()) {
this.addLayer(y.default.LAYER.BattleUnitInfoLayer, {
unit: c
});
this.scheduleOnce(this._handle = function() {
var t, e;
n._handle = void 0;
var r, a = 0, i = [];
try {
for (var o = (t = void 0, S(n._units)), s = o.next(); !s.done; s = o.next()) {
var l = s.value;
if (l.visible() && !l.isDeath()) {
c == l && (r = a);
i.push(l);
a++;
}
}
} catch (e) {
t = {
error: e
};
} finally {
try {
s && !s.done && (e = o.return) && e.call(o);
} finally {
if (t) throw t.error;
}
}
n.addLayer(_.default.LAYER.UnitInfoLayer, {
index: r,
units: i,
flag: 1
});
}, 1);
break;
}
this.scheduleOnce(this._handle = function() {
n._handle = void 0;
n.dispatchEvent("END_ROUND");
}, 1);
} while (0);
break;

case 2:
if (this._menuVisible && !this._handle) return;
this._unHandle();
this._scrollView.stopAutoScroll();
if (this._ctrlHelper) {
var v = this._ctrlHelper;
this._ctrlHelper = void 0;
c ? v.next({
cmd: g.CTRL_TYPE.SEL_UNIT,
unit: c
}) : v.next({
cmd: g.CTRL_TYPE.SEL_POINT,
pos: cc.v2(o, s)
});
}
break;

case 3:
this._unHandle();
}
}
};
e.prototype.scrolling = function(t) {
this.dispatchEvent("MAP_SCROLLING", t.content.position);
};
e.prototype._center = function(t, e) {
var r = t * m.TITLE_SIZE * 2, n = e * m.TITLE_SIZE * 2, a = this._scrollView.node.getContentSize(), i = this.map.node.getContentSize();
i.width *= 2;
i.height *= 2;
r = i.width / 2 - r;
n -= i.height / 2;
var o = (i.width - a.width) / 2, s = (i.height - a.height) / 2;
r = _.default.range(r, -o, o);
n = _.default.range(n, -s, s);
var c = cc.v3(r, n);
this._scrollView.content.position = c;
this.dispatchEvent("MAP_SCROLLING", c);
};
e.prototype.setPyManager = function(e) {
t.prototype.setPyManager.call(this, e);
e.add_var("stage", this);
};
e.prototype.canEquip = function(t, e) {
return this.unit(t).unit().canEquip(e);
};
e.prototype.filterRectUnits = function(t, e, r, n, a) {
var i, o, s = [];
n = Math.min(this._mapW, n);
a = Math.min(this._mapH, a);
try {
for (var c = S(this._units), l = c.next(); !l.done; l = c.next()) {
var u = l.value, f = u.x();
if (f >= e && f <= n) {
var _ = u.y();
_ >= r && _ <= a && this._fliterUnit2(u, t) && s.push(u.unit().id());
}
}
} catch (t) {
i = {
error: t
};
} finally {
try {
l && !l.done && (o = c.return) && o.call(c);
} finally {
if (i) throw i.error;
}
}
return s;
};
e.prototype._fliterUnit2 = function(t, e) {
var r = !1;
do {
if (0 == (e & 1 << t.type())) break;
if (16 & e && t.visible()) break;
if (32 & e && !t.visible()) break;
if (64 & e && t.hp_cur() > 0) break;
if (128 & e && t.hp_cur() <= 0) break;
if (256 & e && t.unit().isFamous()) break;
if (512 & e && !t.unit().isFamous()) break;
r = !0;
} while (0);
return r;
};
e.prototype.filterUnits = function(t) {
var e, r, n, a, i = [];
try {
for (var o = S(this._units), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
this._fliterUnit2(c, t) && i.push(c);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
i.sort(function(t, e) {
var r = t.type(), n = e.type();
return r != n ? r - n : t.index() - e.index();
});
if (1024 & t) return i;
var l = [];
try {
for (var u = S(i), f = u.next(); !f.done; f = u.next()) {
var _ = f.value;
l.push(_.unit().id());
}
} catch (t) {
n = {
error: t
};
} finally {
try {
f && !f.done && (a = u.return) && a.call(u);
} finally {
if (n) throw n.error;
}
}
return l;
};
e.prototype.specialUnitId = function(t) {
return this._cur_unit[String(t - 1024)].unit().id();
};
e.prototype.isInRect = function(t, e, r, n, a) {
var i, o, s = !1;
do {
if (t < 1024) {
var c = this.unit(t);
if (!c) break;
if (!c.visible()) break;
var l = c.pos(), u = l.x, f = l.y;
s = e <= u && u <= n && r <= f && f <= a;
break;
}
var _ = [];
try {
for (var h = (i = void 0, S(this._units)), p = h.next(); !p.done; p = h.next()) {
var d = p.value;
u = d.x(), f = d.y();
u >= e && u <= n && f >= r && f <= a && _.push(d);
}
} catch (t) {
i = {
error: t
};
} finally {
try {
p && !p.done && (o = h.return) && o.call(h);
} finally {
if (i) throw i.error;
}
}
this._filterUnit(_, t) && (s = !0);
} while (0);
return s;
};
e.prototype.unitByIdx = function(t) {
return this._units[t];
};
e.prototype.idxToId = function(t) {
var e = -1;
do {
var r = this._units[this._mineFirstIdx + t];
if (!r) break;
if (r.type() != m.UNIT_TYPE.MINE) break;
e = r.unit().id();
} while (0);
return e;
};
e.prototype.isInPos = function(t, e, r) {
var n = !1, a = this.searchUnitByPos(e, r, 0);
a && this._filterUnit([ a ], t) && (n = !0);
return n;
};
e.prototype.countDir = function(t, e) {
var r = -1;
do {
var n = this.unit(t);
if (!n) break;
var a = this.unit(e);
if (!a) break;
r = n.countDir(a);
} while (0);
return r;
};
e.prototype.filterUnit = function(t) {
var e, r, n = [];
try {
for (var a = S(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
0 != (t & 1 << o.type(!0)) && (16 & t && o.isDeath() || 32 & t && !o.visible() || 64 & t && o.unit().isFamous() || 128 & t && !o.unit().isFamous() || 256 & t && !o.isDeath() || 512 & t && o.visible() || n.push(o.unit().id()));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
return n;
};
e.prototype.attackAction = function(t, e, r) {
void 0 === r && (r = 0);
do {
var n = this.unit(t);
if (!n || n.isDeath() || !n.visible()) break;
var a = this.unit(e);
if (!a || a.isDeath() || !a.visible()) break;
this.pause();
var i = L.createCoroutine();
T.playAtkAnime(i);
i.next({
delegate: this,
unit: n,
target: a,
helper: i,
flag: r,
func: this.resume.bind(this)
});
} while (0);
};
e.prototype.maxRound = function() {
return this._maxRound;
};
e.prototype.setMaxRound = function(t) {
this._maxRound = t;
};
e.prototype._setObject = function(t, e, r, n) {
var a = new cc.Node();
a.parent = this.map.node;
a.position = cc.v3(this._countPos(e, r));
if (t < 3) {
a.setContentSize(cc.size(m.TITLE_SIZE, m.TITLE_SIZE));
this.loadByUrl(function(t) {
if (!t.err) {
b.default.CreateAnime2(a, t.ret, 48, 8, 2);
n(a);
}
}, "Global/texture/Mark/" + [ "huo", "chuan", "huo_chuan" ][t], cc.Texture2D);
} else if (t > 3) {
a.setContentSize(cc.size(3 * m.TITLE_SIZE, 3 * m.TITLE_SIZE));
var i = "Global/texture/Gate/Gate_" + (t = 2 * (t -= 4) + 1) + "-1";
this.loadByUrl(function(t) {
if (!t.err) {
var e = a.addComponent(cc.Sprite);
e.trim = !1;
e.type = cc.Sprite.Type.SIMPLE;
e.sizeMode = cc.Sprite.SizeMode.RAW;
e.spriteFrame = t.ret;
n(a);
}
}, i, cc.SpriteFrame);
}
};
e.prototype.setFire = function(t, e, r) {
this.setObject2(0, t, m.TERRAIN.HUO, e, r, !0);
};
e.prototype.setFires = function(t, e) {
var r, n;
try {
for (var a = S(e), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
this.setObject2(0, t, m.TERRAIN.HUO, o[0], o[1], !0);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
};
e.prototype.setObject2 = function(t, e, r, n, a, i) {
var o = this;
void 0 === i && (i = !1);
var s = function() {
var s = n + "_" + a;
if (t < 4) {
if (c._objects && c._objects.hasOwnProperty(s)) {
c._objects[s].node.destroy();
delete c._objects[s];
}
if (!e) return "break";
var l = {
idx: t,
x: n,
y: a,
terrain: r
};
c._objects || (c._objects = {});
c._objects[s] = l;
c.pause();
c._setObject(t, n, a, function(e) {
l.node = e;
do {
if (!o._isDraw) {
o.resume();
break;
}
o._center(n, a);
!i || 0 != t && 2 != t || o.playSoundEffect(m.SOUND_INDEX.QI_HUO);
o.scheduleOnce(o.resume.bind(o), 1);
} while (0);
});
return "break";
}
if (!e) {
if (c._objects && c._objects.hasOwnProperty(s)) {
var u = !1, f = c._objects[s].node;
do {
if (!c._isDraw) break;
c._center(n, a);
c.pause();
cc.tween(f).delay(1).call(function() {
o.playSoundEffect(m.SOUND_INDEX.MEN_KAIGUAN);
}).delay(1.5).call(function() {
f.opacity = 0;
}).delay(1).call(function(t) {
t.destroy();
delete o._objects[s];
o.resume();
}).start();
u = !0;
} while (0);
if (!u) {
f.destroy();
delete c._objects[s];
}
}
return "break";
}
c._objects || (c._objects = {});
var _ = {
idx: t,
x: n,
y: a,
terrain: r
};
c._objects[s] = _;
c.pause();
c._setObject(t, n, a, function(t) {
_.node = t;
var e = !1;
do {
if (!o._isDraw) break;
o._center(n, a);
t.opacity = 0;
cc.tween(t).delay(1).call(function() {
i && o.playSoundEffect(m.SOUND_INDEX.MEN_KAIGUAN);
}).delay(1.5).call(function(t) {
t.opacity = 255;
}).delay(1).call(function() {
o.resume();
}).start();
e = !0;
} while (0);
e || o.resume();
});
}, c = this;
do {
if ("break" === s()) break;
} while (0);
};
e.prototype.setObject = function(t, e, r, n, a) {
r < 3 && (e = [ m.TERRAIN.HUO, m.TERRAIN.CHUAN, m.TERRAIN.HUO ][r]);
this.setObject2(r, t, e, n, a, !0);
};
e.prototype.setObjects = function(t, e, r) {
var n, a, i = !0;
try {
for (var o = S(r), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
this.setObject2(c[0], t, e, c[1], c[2], i);
i && (i = !1);
}
} catch (t) {
n = {
error: t
};
} finally {
try {
s && !s.done && (a = o.return) && a.call(o);
} finally {
if (n) throw n.error;
}
}
};
e.prototype.setTerrainSprite = function(t, e, r) {
var n, a = !1;
do {
var i = e + "_" + r;
if (this._objects && this._objects.hasOwnProperty(i)) {
var o = this._objects[i];
if (o.idx < 4) break;
var s = (_ = o.node.getComponent(cc.Sprite)).spriteFrame, c = s.getRect();
c.x += m.TITLE_SIZE;
c.y += m.TITLE_SIZE;
c.width = m.TITLE_SIZE;
c.height = m.TITLE_SIZE;
n = new cc.SpriteFrame(s.getTexture(), c, s.isRotated(), s.getOffset(), cc.size(m.TITLE_SIZE, m.TITLE_SIZE));
a = !0;
break;
}
n = new cc.SpriteFrame(this.map.spriteFrame.getTexture(), cc.rect(48 * e, 48 * r, 48, 48), !1, cc.v2(0, 0), cc.size(48, 48));
} while (0);
t.spriteFrame = n;
do {
if (!this._objects || a) break;
for (var l = 0; l < 3; l++) {
i = e + "_" + r;
if (this._objects.hasOwnProperty(i)) {
var u = new cc.Node();
u.parent = t.node;
u.setContentSize(t.node.getContentSize());
var f = u.addComponent(cc.Sprite);
f.sizeMode = cc.Sprite.SizeMode.CUSTOM;
f.trim = !1;
var _ = this._objects[i].node.getComponent(cc.Sprite);
f.spriteFrame = _.spriteFrame;
}
}
} while (0);
return n;
};
e.prototype.hightLight2 = function(t, e, r, n, a) {
var i = new cc.Node();
i.parent = this.map.node;
i.setAnchorPoint(cc.v2(0, 1));
var o = this._countPos(t, e), s = m.TITLE_SIZE / 2;
o.x -= s;
o.y += s;
i.position = cc.v3(o);
var c = Math.min(this._mapW, r - t + 1), l = Math.min(this._mapH, n - e + 1), u = c * m.TITLE_SIZE, f = l * m.TITLE_SIZE;
i.setContentSize(u, f);
var _ = i.addComponent(cc.Sprite);
_.type = cc.Sprite.Type.SLICED;
_.sizeMode = cc.Sprite.SizeMode.CUSTOM;
_.spriteFrame = this.areas[g.HITAREA_INDEX.RED];
this._center(t + Math.floor(c / 2), e + Math.floor(l / 2));
this.dispatchEvent("BATTLE_HIGHT_LIGHT", {
x: o.x,
y: o.y,
w: u,
h: f
});
for (var h = cc.tween(i), p = 0; p < 4; p++) {
h.delay(.3);
h.hide();
h.delay(.3);
h.show();
}
h.call(function(t) {
t.destroy();
a();
}).start();
};
e.prototype.heightLight = function(t, e, r, n) {
var a = this;
this.pause();
this.hightLight2(t, e, r, n, function() {
a.resume();
});
};
e.prototype.choice = function(t, e) {
var r = this;
this.pause();
this.choiceBox2(t, e, function(t) {
r.scriptPush(t);
r.resume();
});
return null;
};
e.prototype.choiceBox2 = function(t, e, r) {
-1 == e && (e = 0);
var n = A.default.instance().unitData(e, m.UNIT_ATTR_NAME.FACE);
this.addLayer(_.default.LAYER.ChooseLayer, {
face: n,
info: t,
fn: function(t) {
r(t);
}
});
};
e.prototype.retreatConfirm = function() {};
e.prototype.msgBox2 = function(t, e) {
this.addLayer(_.default.LAYER.MsgBox, {
fn: function(t) {
e(t);
}
});
};
e.prototype.mapSprite = function() {
return this.map;
};
e.prototype.beginWeather = function() {
return this._beginWeather;
};
e.prototype.setCurCamp = function(t) {
this._curCamp = t;
};
e.prototype.curCamp = function() {
return this._curCamp;
};
e.prototype.hasNotActionAIUnit = function(t) {
var e, r, n = !1;
try {
for (var a = S(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (o.type() == t && o.isExist() && !o.isAction()) {
n = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
return n;
};
e.prototype.nextNotOperUnit = function(t) {
var e, r, n = !1;
do {
if (this.isCollocation()) break;
if (t != m.UNIT_TYPE.MINE) break;
try {
for (var a = (e = void 0, S(this._units)), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (o.control() && !o.isDeath() && o.visible() && !o.isAction()) {
n = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
} while (0);
return n;
};
e.prototype._process = function(t) {
var e = {
unit: t
}, r = this.canMovePoints(t);
e.psHash = r.psHash;
var n = r.psAry;
e.psAry = n;
e.tileds = this._showMoveArea(t, n);
this._ref_hit_area(t, e.tileds);
return e;
};
e.prototype._ref_hit_area = function(t, e) {
var r, n, a = this._showHitArea(t.pos(), t.hitareaIdx(), !1, !0);
try {
for (var i = S(a), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
e.push(s);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (r) throw r.error;
}
}
};
e.prototype._contains = function(t) {
var e = this._scrollView.node.getContentSize(), r = t.x + e.width / 2, n = t.y + e.height / 2, a = [ 0, 0, 0, 0 ], i = 0;
if (r - 48 < 96) {
i |= 1;
a[0] = 96 - (r - 48);
} else if (r + 48 > e.width - 96) {
i |= 2;
a[1] = r + 48 - (e.width - 96);
}
if (n - 48 < 96) {
i |= 4;
a[2] = 96 - (n - 48);
} else if (n + 48 > e.height - 96) {
i |= 8;
a[3] = n + 48 - (e.height - 96);
}
if (0 != i) {
var o = this._scrollView.content.getContentSize(), s = this._scrollView.content.position;
if (3 & i) {
var c = (o.width - e.width) / 2;
if (1 & i) {
s.x += a[0];
s.x = Math.min(s.x, c);
} else if (2 & i) {
s.x -= a[1];
s.x = Math.max(s.x, -c);
}
}
if (12 & i) {
var l = (o.height - e.height) / 2;
if (4 & i) {
s.y += a[2];
s.y = Math.min(s.y, l);
} else if (8 & i) {
s.y -= a[3];
s.y = Math.max(s.y, -l);
}
}
this._scrollView.content.position = s;
this.dispatchEvent("MAP_SCROLLING", s);
}
};
e.prototype.centerCursor = function() {
var t = this.convertToWorldSpaceAR(this._cursor.node);
this._contains(t);
};
e.prototype.centerUnit = function(t, e) {
void 0 === e && (e = 0);
if (t) if (1 & e) {
var r = t.pos();
this._center(r.x, r.y);
} else this._contains(this.convertToWorldSpaceAR(t.node()));
};
e.prototype.cursorVisible = function(t) {
this._cursor.node.active = t;
this._controlPanel.active = !t;
};
e.prototype.s_AISelAttackTarget = function(t, e) {
var r = this;
this.scheduleOnce(function() {
var n = r.searchUnitByPos(t.x, t.y, 1);
e(n);
}, .3);
};
e.prototype.s_AISortUnit = function(t) {
var e, r, n, a, i, o, s, c, l, u, f = [];
try {
for (var _ = S(this._units), h = _.next(); !h.done; h = _.next()) (v = h.value).isExist() && (v.isAction() || v.type() == t && f.push(v));
} catch (t) {
e = {
error: t
};
} finally {
try {
h && !h.done && (r = _.return) && r.call(_);
} finally {
if (e) throw e.error;
}
}
var p = [];
try {
for (var d = S(f), y = d.next(); !y.done; y = d.next()) {
var v, T = {
c: v = y.value,
v: 0
};
p.push(T);
do {
var E = v.pos();
if (A.default.instance().terrainResume(this.getBattleTerrain(E.x, E.y)).hp > 0) {
T.v = 0;
break;
}
if (v.isCanXue()) {
T.v = 1;
break;
}
if (v.unit().armType() == m.ARM_TYPE.WEN_GUAN) {
T.v = v.unit().magicFlag() & m.MAGIC_FLAG.ATTACK ? 2 : 5;
break;
}
T.v = v.unit().hitarea() <= m.ATTACK_RANGE.BU_BING ? 4 : 3;
} while (0);
v.isHunLuan() && (T.v += 6);
v.isMaBi() && (T.v += 5);
if (v.unit().magicFlag() & m.MAGIC_FLAG.RESUME_HP) {
var I = v.unit().magics();
if (I.length > 0) try {
for (var g = (i = void 0, S(I)), b = g.next(); !b.done; b = g.next()) {
var N = b.value;
if (A.default.instance().magicData(N, m.MAGIC_ATTR_NAME.BELONG_CLASS) == m.MAGIC_CLASS.HUIXUE) {
var L = A.default.instance().magicData(N, m.MAGIC_ATTR_NAME.HITAREA), U = this.filterHitAreaUnit(v, L, 1);
if (U && !(U.length < 1)) {
var O = !1;
try {
for (var M = (s = void 0, S(U)), C = M.next(); !C.done; C = M.next()) if (C.value.isCanXue()) {
O = !0;
break;
}
} catch (t) {
s = {
error: t
};
} finally {
try {
C && !C.done && (c = M.return) && c.call(M);
} finally {
if (s) throw s.error;
}
}
if (O) {
T.v = -1;
break;
}
}
}
}
} catch (t) {
i = {
error: t
};
} finally {
try {
b && !b.done && (o = g.return) && o.call(g);
} finally {
if (i) throw i.error;
}
}
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
y && !y.done && (a = d.return) && a.call(d);
} finally {
if (n) throw n.error;
}
}
p.sort(function(t, e) {
var r = t.v, n = e.v;
if (r != n) return r - n;
var a = t.c;
return e.c.def() - a.def();
});
var R = [];
try {
for (var P = S(p), x = P.next(); !x.done; x = P.next()) {
var k = x.value;
R.push(k.c);
}
} catch (t) {
l = {
error: t
};
} finally {
try {
x && !x.done && (u = P.return) && u.call(P);
} finally {
if (l) throw l.error;
}
}
return R;
};
e.prototype.unitMove = function(t, e, r, n) {
var a, i, o, s = [], c = e.x, l = e.y, u = void 0, f = {};
try {
for (var _ = (a = void 0, S(r)), h = _.next(); !h.done; h = _.next()) {
var p = h.value;
f[(A = p.x) + "_" + (T = p.y)] = p.parent;
if (A == c && T == l) {
s.push(cc.v2(A, T));
u = p.parent;
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
h && !h.done && (i = _.return) && i.call(_);
} finally {
if (a) throw a.error;
}
}
for (var d = t.pos(), y = d.x, v = d.y; ;) {
var A = u[0], T = u[1];
s.unshift(cc.v2(A, T));
if (A == y && T == v) break;
u = f[A + "_" + T];
}
o = s.length;
t.move2(s, n);
return o;
};
e.prototype.sel_command = function(t, e) {
var r;
this.checkCanAttack(t) && (r |= 1);
this.checkCanMagick(t) && (r |= 2);
this.checkCanUsePro(t) && (r |= 4);
this.checkCanSwap(t) && (r |= 8);
this.checkCanSiege(t) && (r |= 16);
this.addLayer(y.default.LAYER.CommandLayer, {
func: function(t) {
e(t);
},
flag: r,
c: t
});
};
e.prototype.getCanAttackMeUnits = function(t) {
var e, r, n = 160;
t.isMine() ? n |= 12 : n |= 3;
var a = this.filterUnits(n), i = [];
try {
for (var o = S(a), s = o.next(); !s.done; s = o.next()) {
var c = s.value, l = this.unit(c);
l.isHunLuan() || l.isInAttackRange(t) && i.push(l);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
return i;
};
e.prototype.getTCDKUnits = function(t, e) {
var r, n, a = this.enableNotify;
this.enableNotify = !1;
var i = [];
do {
if (!e.isExist()) break;
var o = this.getCanAttackMeUnits(e);
if (o.length < 1) break;
try {
for (var s = (r = void 0, S(o)), c = s.next(); !c.done; c = s.next()) {
var l = c.value, u = l.unit().skill(m.SKILL_TYPE.TCDK);
if (u) {
var f = 0;
u.hasOwnProperty("temp") && (f = u.temp);
f > u.v || l != t && i.push(l);
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
c && !c.done && (n = s.return) && n.call(s);
} finally {
if (r) throw r.error;
}
}
} while (0);
this.enableNotify = a;
return i;
};
e.prototype._countMagicValue = function(t, e, r, n) {
var a, i, o = 0, s = "magic_" + e.unit().id() + "_" + r.unit().id() + "_" + t;
if (n.hasOwnProperty(s)) o = n[s]; else {
var c = A.default.instance().magicData(t, m.MAGIC_ATTR_NAME.TYPE), l = void 0;
switch (c) {
case m.MAGIC_TYPE.GONG_HUO:
case m.MAGIC_TYPE.GONG_SHUI:
case m.MAGIC_TYPE.GONG_DI:
case m.MAGIC_TYPE.GONG_FENG:
case m.MAGIC_TYPE.LEI_JI:
if (r.hp_cur() < 1) break;
var u = e.count_magic_hitRate(r, t);
l = e.count_magicHarm(t, r);
o = (l = _.default.range(l, 1, r.hp_cur())) >= r.hp_cur() ? 100 : 100 * l / r.hp();
100 != u && (o = o * u / 100);
break;

case m.MAGIC_TYPE.XISHOU_MP:
if (!e.isCanLan()) break;
if (r.mp_cur() < 1) break;
u = e.count_magic_hitRate(r, t);
l = e.count_magicHarm(t, r);
o = 100 * (l = _.default.range(l, 1, e.mp_cur())) / r.mp();
o = (o += 100 * l / e.mp()) * u / 100;
break;

case m.MAGIC_TYPE.XI_XUE:
if (r.hp_cur() < 1) break;
u = e.count_magic_hitRate(r, t);
l = Math.abs(e.count_magicHarm(t, r));
o = (l = _.default.range(l, 1, r.hp_cur())) >= r.hp_cur() ? 100 : 100 * l / r.hp();
o = (o += 100 * Math.min(l, e.hp() - e.hp_cur()) / e.hp()) * u / 100;
break;

case m.MAGIC_TYPE.NENGLI_XJ:
case m.MAGIC_TYPE.MABI:
case m.MAGIC_TYPE.SHUAIQI:
case m.MAGIC_TYPE.FENGZHOU:
case m.MAGIC_TYPE.ZHONGDU:
case m.MAGIC_TYPE.HUNLUAN:
case m.MAGIC_TYPE.FANGYU_XJ:
case m.MAGIC_TYPE.QIANGXING:
case m.MAGIC_TYPE.MEIHUO:
case m.MAGIC_TYPE.HUIGUI:
case m.MAGIC_TYPE.JUEXING:
var f = [];
switch (c) {
case m.MAGIC_TYPE.JUEXING:
for (var h = g.BATTLE_UNIT_STATUS.ZD_STATUS; h <= g.BATTLE_UNIT_STATUS.HL_STATUS; h++) f.push({
state: h,
remove: !0
});
break;

case m.MAGIC_TYPE.NENGLI_XJ:
f.push({
state: r.unit().armType() == m.ARM_TYPE.WEN_GUAN ? g.BATTLE_UNIT_STATUS.SPR_STATUS : g.BATTLE_UNIT_STATUS.ATT_STATUS,
lift: 0
});
break;

case m.MAGIC_TYPE.FANGYU_XJ:
f.push({
state: g.BATTLE_UNIT_STATUS.DEF_STATUS,
lift: 0
});
break;

case m.MAGIC_TYPE.SHUAIQI:
for (h = g.BATTLE_UNIT_STATUS.ATT_STATUS; h <= g.BATTLE_UNIT_STATUS.MOV_STATUS; h++) f.push({
state: h,
lift: 0
});
break;

case m.MAGIC_TYPE.MABI:
if (r.hp_cur() > 0) {
l = e.count_magicHarm(t, r);
o = (l = _.default.range(l, 1, r.hp_cur())) >= r.hp_cur() ? 100 : 100 * l / r.hp();
}
f.push({
state: g.BATTLE_UNIT_STATUS.MB_STATUS
});
break;

case m.MAGIC_TYPE.FENGZHOU:
f.push({
state: g.BATTLE_UNIT_STATUS.FZ_STATUS
});
break;

case m.MAGIC_TYPE.HUNLUAN:
f.push({
state: g.BATTLE_UNIT_STATUS.HL_STATUS
});
break;

case m.MAGIC_TYPE.ZHONGDU:
r.hp_cur() > 0 && (o = (l = e.count_magicHarm(t, r)) >= r.hp_cur() ? 100 : 100 * l / r.hp());
f.push({
state: g.BATTLE_UNIT_STATUS.ZD_STATUS
});
break;

case m.MAGIC_TYPE.MEIHUO:
f.push({
state: g.BATTLE_UNIT_STATUS.MS_STATUS
});
break;

case m.MAGIC_TYPE.HUIGUI:
f.push({
state: g.BATTLE_UNIT_STATUS.XD_STATUS,
remove: !0
});
break;

case m.MAGIC_TYPE.QIANGXING:
r.AI() >= g.AI.GONG_JI_WU_JIANG && f.push({
state: g.BATTLE_UNIT_STATUS.MOV_STATUS,
lift: g.UNIT_STATUS_LIFT.UP
});
}
var p = r.unit().skill(m.SKILL_TYPE.JIANTI), d = !1;
try {
for (var y = S(f), v = y.next(); !v.done; v = y.next()) {
var T = v.value, E = !1;
T.hasOwnProperty("remove") && (E = T.remove);
var I = 0;
T.hasOwnProperty("lift") && (I = T.lift);
if (E) {
if (r.status(T.state) != I) continue;
} else if (r.status(T.state) == I) continue;
switch (T) {
case g.BATTLE_UNIT_STATUS.MB_STATUS:
if (p) {
d = !0;
break;
}
if (r.AI() == g.AI.JIAN_SHOU_YUAN_DI) break;
o += 30;
break;

case g.BATTLE_UNIT_STATUS.FZ_STATUS:
if (p) {
d = !0;
break;
}
if (r.unit().armType() == m.ARM_TYPE.WEN_GUAN && 100 * r.mp_cur() / r.mp() > 20) {
o += 50;
break;
}
o += 10;
break;

case g.BATTLE_UNIT_STATUS.HL_STATUS:
if (p) {
d = !0;
break;
}
o += 20;
break;

case g.BATTLE_UNIT_STATUS.ZD_STATUS:
if (p) {
d = !0;
break;
}
o += 30;
break;

case g.BATTLE_UNIT_STATUS.XD_STATUS:
r.AI() != g.AI.JIAN_SHOU_YUAN_DI && (o += r.unit().isFamous() ? 20 : 10);
break;

case "ms":
o += 40;
break;

default:
o += 10;
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
v && !v.done && (i = y.return) && i.call(y);
} finally {
if (a) throw a.error;
}
}
d && f.length > 0 && p && this.notify(3, r.unit().name() + " 发动【" + p.name + "】特技，不受异常");
o = o * (u = e.count_magic_hitRate(r, t)) / 100;
break;

case m.MAGIC_TYPE.HUIFU_MP:
if (!r.isCanLan()) break;
if (r.isMine(!0) != e.isMine(!0)) break;
if (A.default.instance().magicData(t, m.MAGIC_ATTR_NAME.HITAREA) == m.ATTACK_RANGE.SELF) {
l = A.default.instance().magicData(t, m.MAGIC_ATTR_NAME.EFFECT) || 40;
if (e.hp_cur() <= l) break;
o = -100 * l / e.hp();
l = Math.min(Math.floor(l / 1.6), r.mp_lose());
} else l = e.count_magicHarm(t, r);
o += 100 * l / r.mp();
r.unit().isFamous() && (o += 1);
r == e && (o += 1);
break;

case m.MAGIC_TYPE.HUIFU_HP:
if (!r.isCanXue()) break;
if (r.isMine(!0) != e.isMine(!0)) break;
l = e.count_magicHarm(t, r);
o = 100 * (l = _.default.range(l, 1, e.hp_lose())) / r.hp();
o += r.unit().isFamous() ? 110 : 60;
r == e && (o += 10);
o *= 2;
}
n[s] = Math.floor(o);
}
return o;
};
e.prototype._countAttackValue = function(t, e, r) {
var n = "attack_" + t.unit().id() + "_" + e.unit().id();
if (!r.hasOwnProperty(n)) {
var a = t.count_attackHarm(e, 0), i = void 0;
i = a >= e.hp_cur() ? 100 : 100 * a / e.hp();
var o = t.count_hitRate2(e);
100 != o && (i = i * o / 100);
r[n] = Math.max(1, Math.floor(i));
}
return r[n];
};
e.prototype._fastSetUnitPos = function(t, e) {
do {
var r = t.x(), n = t.y();
if (r == e.x && n == e.y) break;
delete this._unitLayout[r + "_" + n];
t.setPosFast(e.x, e.y);
this._unitLayout[e.x + "_" + e.y] = t;
} while (0);
};
e.prototype._ai = function(t, e, r, n) {
var a, i, o, s, c, l, u, f, _, h, p, d, y, v, T;
void 0 === n && (n = 0);
var E = r.ai, I = {}, b = t.isCanXue(), N = t.unit().skill(m.SKILL_TYPE.WEISHE), L = 0;
N || (L = t.unit().skill(m.SKILL_TYPE.HUANJI) || t.unit().skill(m.SKILL_TYPE.GANGLIE));
var U = !1;
0 == n && (t.unit().skill(m.SKILL_TYPE.YDGJ) || t.unit().skill(m.SKILL_TYPE.FZGJ) || t.unit().skill(m.SKILL_TYPE.TCDK)) && (U = !0);
var O = t.pos(), M = !t.unit().isRemoteArm();
M && t.unit().armType() == m.ARM_TYPE.WEN_GUAN && (M = !1);
var C = t.isMine(), R = void 0, P = void 0;
try {
for (var x = (a = void 0, S(e)), k = x.next(); !k.done; k = x.next()) {
var w = k.value;
R = w.x;
P = w.y;
var G = this.searchUnitByPos(R, P, 0);
if (G) {
if (G != t) continue;
} else this._fastSetUnitPos(t, cc.v2(R, P));
var B = {
value: 0,
x: R,
y: P
};
E != g.AI.DAO_ZHI_DING_DIAN && E != g.AI.TAO_ZHI_ZHI_DING_DIAN || R == r.x && P == r.y && (B.value += 101);
for (var D = A.default.instance().hitareaPoints(m.ATTACK_RANGE.MO_YU_JIAN3), H = 0; H <= D.length; H++) {
var F = R, Y = P;
if (H > 0) {
var j = D[H - 1];
F += j[0];
Y += j[1];
}
if (q = this.searchUnitByPos(F, Y, 1)) {
var J = Math.abs(R - F), K = Math.abs(P - Y), W = J + K - 1;
W = 2 - Math.floor(W / 2);
var X = void 0;
if (q.isMine() == C) X = W; else {
M || (W *= 2);
X = U && Math.max(J, K) < 2 ? 2 : -W;
}
B.value += X;
}
}
b && (B.value += A.default.instance().terrainResume(this.getBattleTerrain(R, P)).hp);
if (!(1 & n)) {
if (t.unit().skill(m.SKILL_TYPE.YUDUNG)) break;
do {
if (!(ft = this.filterHitAreaUnit(t, t.hitareaIdx(), 2)) || ft.length < 1) break;
var Z = void 0, V = t.effarea();
try {
for (var Q = (o = void 0, S(ft)), z = Q.next(); !z.done; z = Q.next()) {
var q = z.value, $ = this._countAttackValue(t, q, I);
if (!($ <= 0)) {
$ += Math.abs(t.x() - q.x()) + Math.abs(t.y() - q.y());
var tt = void 0;
tt = !N && q.isInAttackRange(t);
if (!(2 & n && b && tt)) {
L && (tt = !tt);
tt || ($ += 4);
if (vt = this.filterEffAreaUnit(t, q, V, 42)) try {
for (var et = (c = void 0, S(vt)), rt = et.next(); !rt.done; rt = et.next()) {
var nt = rt.value;
$ += Math.max(3, this._countAttackValue(t, nt, I));
}
} catch (t) {
c = {
error: t
};
} finally {
try {
rt && !rt.done && (l = et.return) && l.call(et);
} finally {
if (c) throw c.error;
}
}
E == g.AI.GONG_JI_WU_JIANG && -1 != (Et = r.ids).indexOf(q.unit().id()) && ($ += 101);
$ += 10;
(!Z || $ > Z.value) && (Z = {
value: $,
id: q.unit().id(),
t: "attack"
});
}
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
z && !z.done && (s = Q.return) && s.call(Q);
} finally {
if (o) throw o.error;
}
}
if (!Z) break;
if (B.hasOwnProperty("info") && Z.value <= B.info.value) break;
B.info = Z;
} while (0);
do {
var at = t.magics();
if (at.length < 1) break;
if (t.isFengZhou()) break;
var it = void 0;
try {
for (var ot = (u = void 0, S(at)), st = ot.next(); !st.done; st = ot.next()) {
var ct = st.value;
if (!(t.getMagicRate(ct, 0, 1).weather < 1)) {
var lt = void 0, ut = A.default.instance().magicData(ct, m.MAGIC_ATTR_NAME.EXPEND_MP);
if (!(t.mp_cur() < ut)) {
var ft = this.filterMagicHitareaUnit(t, ct), _t = Math.floor(100 * ut / t.mp()), ht = t.terrainImpact();
try {
for (var pt = (_ = void 0, S(ft)), dt = pt.next(); !dt.done; dt = pt.next()) {
q = dt.value;
var yt = this._countMagicValue(ct, t, q, I);
if (!(yt <= 0)) {
yt += Math.abs(t.x() - q.x()) + Math.abs(t.y() - q.y());
yt -= _t;
do {
var vt;
if (!(vt = this.filterMagicEffareaUnit(t, q, ct))) break;
if (vt.length < 1) {
yt -= 10;
break;
}
try {
for (var At = (p = void 0, S(vt)), Tt = At.next(); !Tt.done; Tt = At.next()) {
var mt = Tt.value;
yt += this._countMagicValue(ct, t, mt, I);
}
} catch (t) {
p = {
error: t
};
} finally {
try {
Tt && !Tt.done && (d = At.return) && d.call(At);
} finally {
if (p) throw p.error;
}
}
} while (0);
100 != ht && (yt = Math.floor(100 * yt / ht));
if (!(yt < 1)) {
yt++;
if (E == g.AI.GONG_JI_WU_JIANG) {
var Et = r.ids, It = q.unit().id(), gt = !1;
try {
for (var bt = (y = void 0, S(Et)), Nt = bt.next(); !Nt.done; Nt = bt.next()) if (It == Nt.value) {
gt = !0;
break;
}
} catch (t) {
y = {
error: t
};
} finally {
try {
Nt && !Nt.done && (v = bt.return) && v.call(bt);
} finally {
if (y) throw y.error;
}
}
if (gt) {
if (null == lt) switch (A.default.instance().magicData(ct, m.MAGIC_ATTR_NAME.BELONG_CLASS)) {
case m.MAGIC_CLASS.HUO:
case m.MAGIC_CLASS.SHUI:
case m.MAGIC_CLASS.FENG:
case m.MAGIC_CLASS.TU:
case m.MAGIC_CLASS.LEI:
case m.MAGIC_CLASS.YISHANG:
case m.MAGIC_CLASS.GANRAO:
case m.MAGIC_CLASS.TESHU:
lt = !0;
break;

default:
lt = !1;
}
lt && (yt += 101);
}
}
yt += 10;
(!it || yt > it.value) && (it = {
value: yt,
id: q.unit().id(),
magic: ct,
t: "magic"
});
}
}
}
} catch (t) {
_ = {
error: t
};
} finally {
try {
dt && !dt.done && (h = pt.return) && h.call(pt);
} finally {
if (_) throw _.error;
}
}
}
}
}
} catch (t) {
u = {
error: t
};
} finally {
try {
st && !st.done && (f = ot.return) && f.call(ot);
} finally {
if (u) throw u.error;
}
}
if (!it) break;
if (B.hasOwnProperty("info") && it.value <= B.info.value) break;
B.info = it;
} while (0);
}
do {
if (T) {
var Lt = B.value;
B.hasOwnProperty("info") && (Lt += B.info.value);
var St = T.value;
T.hasOwnProperty("info") && (St += T.info.value);
if (Lt <= St) break;
}
T = B;
} while (0);
}
} catch (t) {
a = {
error: t
};
} finally {
try {
k && !k.done && (i = x.return) && i.call(x);
} finally {
if (a) throw a.error;
}
}
this._fastSetUnitPos(t, O);
return T;
};
e.prototype._aiSearchNearTarget = function(t) {
var e, r, n, a = t.isMine(), i = t.pos(), o = -1;
try {
for (var s = (e = void 0, S(this._units)), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
if (!l.isDeath() && l.visible() && l.isMine() != a) {
var u = l.pos(), f = Math.abs(u.x - i.x) + Math.abs(u.y - i.y);
if (-1 == o || f < o) {
o = f;
n = l;
}
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
return n;
};
e.prototype._aiHaveAttackTarget = function(t, e, r) {
var n, a, i, o, s, c, l = !1;
do {
var u = A.default.instance().hitarea(t.hitareaIdx());
if (u.hasOwnProperty("self")) break;
var f = t.isMine();
if (u.hasOwnProperty("all_screen")) {
try {
for (var _ = (n = void 0, S(this._units)), h = _.next(); !h.done; h = _.next()) {
var p = h.value;
if (p.isExist()) {
p.isMine() == f && (l = !0);
break;
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
h && !h.done && (a = _.return) && a.call(_);
} finally {
if (n) throw n.error;
}
}
break;
}
var d = u.data;
try {
for (var y = (i = void 0, S(e)), v = y.next(); !v.done; v = y.next()) {
var T = v.value;
try {
for (var m = (s = void 0, S(d)), E = m.next(); !E.done; E = m.next()) {
var I = E.value, g = this.searchUnitByPos(T.x + I[0], T.y + I[1], 1);
if (g && g == r) {
l = !0;
break;
}
}
} catch (t) {
s = {
error: t
};
} finally {
try {
E && !E.done && (c = m.return) && c.call(m);
} finally {
if (s) throw s.error;
}
}
if (l) break;
}
} catch (t) {
i = {
error: t
};
} finally {
try {
v && !v.done && (o = y.return) && o.call(y);
} finally {
if (i) throw i.error;
}
}
} while (0);
return l;
};
e.prototype._aiHaveAttackTargets = function(t, e) {
var r, n, a, i, o, s, c = !1;
do {
var l = A.default.instance().hitarea(t.hitareaIdx());
if (l.hasOwnProperty("self")) break;
var u = t.isMine();
if (l.hasOwnProperty("all_screen")) {
try {
for (var f = (r = void 0, S(this._units)), _ = f.next(); !_.done; _ = f.next()) {
var h = _.value;
if (h.isExist()) {
h.isMine() == u && (c = !0);
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
_ && !_.done && (n = f.return) && n.call(f);
} finally {
if (r) throw r.error;
}
}
break;
}
var p = l.data;
try {
for (var d = (a = void 0, S(e)), y = d.next(); !y.done; y = d.next()) {
var v = y.value;
try {
for (var T = (o = void 0, S(p)), m = T.next(); !m.done; m = T.next()) {
var E = m.value, I = this.searchUnitByPos(v.x + E[0], v.y + E[1], 1);
if (I && I.isMine() != u) {
c = !0;
break;
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
m && !m.done && (s = T.return) && s.call(T);
} finally {
if (o) throw o.error;
}
}
if (c) break;
}
} catch (t) {
a = {
error: t
};
} finally {
try {
y && !y.done && (i = d.return) && i.call(d);
} finally {
if (a) throw a.error;
}
}
} while (0);
return c;
};
e.prototype.s_AISelectMovePoint = function(t) {
var e, r, n, a, i = t.unit, o = i.pos(), s = {
x: o.x,
y: o.y
}, c = t.psAry, l = t.psHash, u = i.AI(), f = i.targetId(), _ = i.targetXPos(), h = i.targetYPos();
i.isMaBi() ? u = g.AI.JIAN_SHOU_YUAN_DI : i.control() && u == g.AI.JIAN_SHOU_YUAN_DI && (u = g.AI.ZHU_DONG_CHU_JI);
for (;;) if (u != g.AI.DAO_ZHI_DING_DIAN || _ != o.x || h != o.y) {
if (u != g.AI.TAO_ZHI_ZHI_DING_DIAN || _ != o.x || h != o.y) {
if ((u == g.AI.BEI_DONG_CHU_JI || u == g.AI.ZHU_DONG_CHU_JI || u == g.AI.GONG_JI_WU_JIANG || u == g.AI.DAO_ZHI_DING_DIAN) && i.isCanXue()) {
var p = !1;
try {
for (var d = (e = void 0, S(c)), y = d.next(); !y.done; y = d.next()) {
var v = (b = y.value).x, T = b.y, E = this.getBattleTerrain(v, T);
if (-1 != E && A.default.instance().terrainResume(E).hp > 0) {
if (_ == v && h == T) u = g.AI.JIAN_SHOU_YUAN_DI; else {
u = g.AI.DAO_ZHI_DING_DIAN;
_ = v;
h = T;
}
p = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
y && !y.done && (r = d.return) && r.call(d);
} finally {
if (e) throw e.error;
}
}
if (p) break;
if ((x = this.getFirstLiveUnit(i.type(!0))) && x != i) {
if (x.isDeath() || !x.visible()) break;
u = g.AI.GEN_SUI_WU_JIANG;
f = x.unit().id();
_ = (I = x.pos()).x;
h = I.y;
break;
}
}
if (u == g.AI.GEN_SUI_WU_JIANG || u == g.AI.GONG_JI_WU_JIANG) {
var I;
if (!(x = this.unit(f)) || !x.isExist()) {
u = g.AI.ZHU_DONG_CHU_JI;
i.setAI(u);
continue;
}
_ = (I = x.pos()).x;
h = I.y;
u = g.AI.DAO_ZHI_DING_DIAN;
}
break;
}
u = g.AI.JIAN_SHOU_YUAN_DI;
i.setAI(u);
} else {
u = g.AI.BEI_DONG_CHU_JI;
i.setAI(u);
}
for (;;) {
switch (u) {
case g.AI.BEI_DONG_CHU_JI:
s = this._aiHaveAttackTargets(i, c) ? this._ai(i, c, {
ai: u
}) : this._ai(i, [ o ], {
ai: u
});
break;

case g.AI.ZHU_DONG_CHU_JI:
if (this._aiHaveAttackTargets(i, c)) s = this._ai(i, c, {
ai: u
}); else {
if (!(x = this._aiSearchNearTarget(i))) break;
var b = x.pos();
if (!(k = this.AStar2(i, b.x, b.y, l))) break;
s = this._ai(i, [ cc.v2(k.x, k.y) ], {
ai: u
});
}
break;

case g.AI.JIAN_SHOU_YUAN_DI:
s = this._ai(i, [ o ], {
ai: u
});
break;

case g.AI.GONG_JI_WU_JIANG:
_ = (b = (x = this.unit(f)).pos()).x;
h = b.y;

case g.AI.DAO_ZHI_DING_DIAN:
if (x = this.searchUnitByPos(_, h, 0)) if (x.isMine() != i.isMine()) {
if (this._aiHaveAttackTarget(i, c, x)) {
s = this._ai(i, c, {
ai: u,
ids: [ f ]
});
break;
}
} else if (b = this.findEmptyPos(i, cc.v2(_, h))) {
_ = b.x;
h = b.y;
}
if (l.hasOwnProperty(_ + "_" + h)) {
s = this._ai(i, c, {
ai: g.AI.DAO_ZHI_DING_DIAN,
x: _,
y: h
});
break;
}
if (Math.abs(o.x - _) + Math.abs(o.y - h) > 1 && (k = this.AStar2(i, _, h, l))) {
var N = A.default.instance().hitareaPoints(m.ATTACK_RANGE.QUN_XIONG), L = k.x, U = k.y, O = i.isMine(), M = [];
try {
for (var C = (n = void 0, S(N)), R = C.next(); !R.done; R = C.next()) {
b = R.value;
var P = this.searchUnitByPos(b[0] + L, b[1] + U, 1);
P && P.isMine() != O && M.push(P.unit().id());
}
} catch (t) {
n = {
error: t
};
} finally {
try {
R && !R.done && (a = C.return) && a.call(C);
} finally {
if (n) throw n.error;
}
}
s = M.length > 0 ? this._ai(i, c, {
ai: g.AI.GONG_JI_WU_JIANG,
ids: M
}) : this._ai(i, [ cc.v2(k.x, k.y) ], {
ai: g.AI.ZHU_DONG_CHU_JI
});
break;
}
s = this._ai(i, c, {
ai: g.AI.ZHU_DONG_CHU_JI
});
break;

case g.AI.GEN_SUI_WU_JIANG:
_ = (b = this.unit(f).pos()).x;
h = b.y;

case g.AI.TAO_ZHI_ZHI_DING_DIAN:
var x;
if (x = this.searchUnitByPos(_, h, 0)) if (x.isMine() != i.isMine()) {
if (this._aiHaveAttackTarget(i, c, x)) {
s = this._ai(i, c, {
ai: u,
ids: [ f ]
});
break;
}
} else if (b = this.findEmptyPos(i, cc.v2(_, h))) {
_ = b.x;
h = b.y;
}
if (l.hasOwnProperty(_ + "_" + h)) {
s = this._ai(i, c, {
ai: g.AI.TAO_ZHI_ZHI_DING_DIAN,
x: _,
y: h
}, 2);
break;
}
var k = this.AStar2(i, _, h, l, 1), w = {
ai: g.AI.TAO_ZHI_ZHI_DING_DIAN,
x: _,
y: h
};
if (k) {
s = this._ai(i, [ k ], w, 2);
break;
}
s = this._ai(i, c, {
ai: g.AI.ZHU_DONG_CHU_JI
});
}
break;
}
s || (s = {
x: o.x,
y: o.y
});
return s;
};
e.prototype.setCurUnit2 = function(t) {
this._cur_unit[0] = t;
switch (t.type(!0)) {
case m.UNIT_TYPE.MINE:
this._cur_unit[3] = t;

case m.UNIT_TYPE.FRIEND:
this._cur_unit[1] = t;
break;

case m.UNIT_TYPE.ENEMY:
this._cur_unit[2] = t;
}
};
e.prototype.searchUnitByPos = function(t, e, r) {
var n;
do {
var a = t + "_" + e;
if (!this._unitLayout.hasOwnProperty(a)) break;
var i = this._unitLayout[a];
if (1 & r && i.isDeath()) break;
n = i;
} while (0);
return n;
};
e.prototype.turnPos = function(t, e) {
var r = t * m.TITLE_SIZE, n = e * m.TITLE_SIZE, a = m.TITLE_SIZE / 2;
r += a;
n += a;
var i = this.map.node.getContentSize();
r -= i.width / 2;
n -= i.height / 2;
n *= -1;
return cc.v3(r, n, 0);
};
e.prototype.setBattleTerrain = function(t, e, r) {
this._battleTerrain[e][t] = r;
};
e.prototype.getBattleTerrain = function(t, e) {
if (!this._battleTerrain) return m.TERRAIN.UNKNOW;
var r = this._battleTerrain[e][t];
do {
if (!this._objects) break;
var n = t + "_" + e;
if (!this._objects.hasOwnProperty(n)) break;
r = this._objects[n].terrain;
} while (0);
return r;
};
e.prototype.loadBg2 = function(t, e) {
var r = this;
this._bgIndex = t;
this.dispatchEvent("CHANGE_MAP", t + 1);
this.loadByUrl(function(n) {
if (!n.err) {
var a = n.ret.json;
r.loadByUrl(function(t) {
var n, i;
if (!t.err) {
r.map.spriteFrame = new cc.SpriteFrame(t.ret);
r._battleTerrain = a.data;
r._mapW = a.width;
r._mapH = a.height;
if (r._objects) for (var o in r._objects) (f = r._objects[o]).node.position = cc.v3(0, 0, 0);
r.seekCompByName(cc.ScrollView, "ScrollView").content.getComponent(cc.Layout).updateLayout();
try {
for (var s = S(r._units), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
if (l.visible()) {
var u = l.pos();
l.setPosFast(-1, -1);
u = r.findEmptyPos(l, u);
l.setPos(u.x, u.y);
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
c && !c.done && (i = s.return) && i.call(s);
} finally {
if (n) throw n.error;
}
}
if (r._objects) for (var o in r._objects) {
var f;
(f = r._objects[o]).node.position = cc.v3(r._countPos(f.x, f.y));
}
e();
}
}, "Global/texture/HM/HM_" + (t + 1) + "-1", cc.Texture2D);
}
}, "Global/data/Hexzmap/Hexzmap_" + t, cc.JsonAsset);
};
e.prototype.loadBg = function(t) {
this.pause();
this.loadBg2(t, this.resume.bind(this));
};
e.prototype.draw = function() {
if (!this._isDraw) {
this._isDraw = !0;
this.removeLayer(y.default.LAYER.BattleInitLayer);
}
};
e.prototype.units = function() {
return this._units;
};
e.prototype.onUnitClick = function(t, e) {
2 == e && this.cmdToast("角色被点击");
};
e.prototype.getDyingUnits = function() {
var t, e, r = [];
try {
for (var n = S(this._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
i.isDying() && r.push(i);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
r.length > 1 && this.sortUnits(r);
return r;
};
e.prototype.sortUnits = function(t) {
t.sort(function(t, e) {
var r = t.pos(), n = e.pos();
return 100 * r.y + r.x - (100 * n.y + n.x);
});
};
e.prototype.getRound = function() {
return this._round;
};
e.prototype.showRoundLayer = function(t) {
this.addLayer(y.default.LAYER.RoundLayer, {
end: this._round >= this._maxRound,
round: this._round,
fn: t
});
};
e.prototype.addRound = function() {
this._round++;
};
e.prototype._execControlScript = function(t) {
var e = L.createCoroutine();
T.ctrl_mine(e);
e.next({
delegate: this,
helper: e,
isLoad: t
});
};
e.prototype.showEnemyRound = function(t) {
this.addLayer(y.default.LAYER.RoundLayer, {
fn: function() {
t();
}
});
};
e.prototype.run_script = function(t) {
var e = this;
this.nextFrameExec(function() {
e._run_battleHelper(t);
});
};
e.prototype._run_battleHelper = function(t) {
var e = this, r = L.createCoroutine();
E.RControlScript(r);
var n = {
delegate: this,
helper: r,
filename: this._flag & f.TRAIN ? "Global/data/PyScript/train" : "Global/data/PyScript/S/S_" + A.default.instance().stage(),
func: function() {
var r, n;
try {
for (var a = S(e._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
o.isExist() && o.dir() != o.lastDir() && o.defaultAction(o.lastDir());
}
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
t && t();
}
};
r.next(n);
};
e.prototype._showTargetMagicHitInfo = function(t, e, r) {
var n = {
hit_rate: t.count_magic_hitRate(e, r)
};
do {
var a = t.count_magicHarm(r, e);
if (null == a) break;
var i = void 0;
switch (A.default.instance().magicData(r, m.MAGIC_ATTR_NAME.TYPE)) {
case m.MAGIC_TYPE.GONG_HUO:
case m.MAGIC_TYPE.GONG_SHUI:
case m.MAGIC_TYPE.GONG_DI:
case m.MAGIC_TYPE.GONG_FENG:
case m.MAGIC_TYPE.LEI_JI:
case m.MAGIC_TYPE.XI_XUE:
case m.MAGIC_TYPE.ZHONGDU:
case m.MAGIC_TYPE.MABI:
a = -_.default.range(a, 1, e.hp_cur());
i = "hp_add";
break;

case m.MAGIC_TYPE.HUIFU_HP:
a = _.default.range(a, 1, e.hp_lose());
i = "hp_add";
break;

case m.MAGIC_TYPE.XISHOU_MP:
a = -_.default.range(a, 1, e.mp_cur());
i = "mp_add";
break;

case m.MAGIC_TYPE.HUIFU_MP:
a = _.default.range(a, 1, e.mp_lose());
i = "mp_add";
}
if (null == i) break;
n[i] = a;
} while (0);
e.showHarmBar(n);
};
e.prototype.filterMagicHitareaUnit = function(t, e) {
var r, n, a = A.default.instance().magicData(e, m.MAGIC_ATTR_NAME.HITAREA), i = 8;
A.default.instance().magicData(e, m.MAGIC_ATTR_NAME.TARGET) == m.MAGIC_TARGET.MINE ? i |= 129 : i |= 2;
var o = this.filterHitAreaUnit(t, a, i), s = [];
try {
for (var c = S(o), l = c.next(); !l.done; l = c.next()) {
var u = l.value, f = this.getBattleTerrain(u.x(), u.y()), _ = t.getMagicRate(e, f);
_.weather < 1 || _.terrain < 1 || s.push(u);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = c.return) && n.call(c);
} finally {
if (r) throw r.error;
}
}
return s;
};
e.prototype.filterEffAreaUnit = function(t, e, r, n) {
var a, i, o, s, c = [];
do {
var l = void 0;
do {
var u = A.default.instance().effarea(r), f = void 0;
do {
if (u.hasOwnProperty("data")) {
f = u.data;
break;
}
if (u.hasOwnProperty("len")) {
if (!e) break;
if (t == e) break;
var _ = t.pos();
0 != (T = (E = e.pos()).x - _.x) && (T = T > 0 ? 1 : -1);
0 != (m = E.y - _.y) && (m = m > 0 ? 1 : -1);
var h = T, p = m, d = u.len;
f = [];
for (var y = 0; y < d; y++) {
f.push([ h, p ]);
h += T;
p += m;
}
break;
}
var v = !1;
u.hasOwnProperty("hengsao") && (v = u.hengsao);
if (v) {
if (!e) break;
_ = t.pos();
var T, m, E = e.pos();
h = 0, p = 0;
0 != (T = _.x - E.x) && (h = T > 0 ? 1 : -1);
0 != (m = _.y - E.y) && (p = m > 0 ? 1 : -1);
if (0 == h && 0 == p) break;
f = [];
if (0 == h) {
f.push([ -1, 0 ]);
f.push([ 1, 0 ]);
} else if (0 == p) {
f.push([ 0, -1 ]);
f.push([ 0, 1 ]);
} else {
f.push([ h, 0 ]);
f.push([ 0, p ]);
}
break;
}
} while (0);
if (!f) break;
var I = void 0;
do {
if (e) {
var g = !1;
u.hasOwnProperty("self") && (g = u.self);
if (!g) {
I = e.pos();
break;
}
}
I = t.pos();
} while (0);
l = [];
try {
for (var b = (a = void 0, S(f)), N = b.next(); !N.done; N = b.next()) {
var L = N.value, U = this.searchUnitByPos(L[0] + I.x, L[1] + I.y, 1);
U && l.push(U);
}
} catch (t) {
a = {
error: t
};
} finally {
try {
N && !N.done && (i = b.return) && i.call(b);
} finally {
if (a) throw a.error;
}
}
} while (0);
if (16 & n) {
l || (l = []);
l.unshift(e);
}
if (!l || l.length < 1) break;
if (32 & n) {
var O = l.indexOf(e);
-1 != O && l.splice(O, 1);
}
var M = void 0;
if (3 & n) {
M = t.isMine();
2 & n && (M = !M);
}
try {
for (var C = (o = void 0, S(l)), R = C.next(); !R.done; R = C.next()) {
var P = R.value;
if ((null == M || P.isMine() == M) && (!(8 & n) || P.isExist())) {
c.push(P);
if (4 & n) break;
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
R && !R.done && (s = C.return) && s.call(C);
} finally {
if (o) throw o.error;
}
}
} while (0);
return c;
};
e.prototype.filterMagicEffareaUnit = function(t, e, r, n) {
var a, i, o;
void 0 === n && (n = 0);
do {
var s = A.default.instance().magicData(r, m.MAGIC_ATTR_NAME.EFFAREA), c = 8;
A.default.instance().magicData(r, m.MAGIC_ATTR_NAME.IGNORE_UNIT_TYPE) || (c |= (_ = A.default.instance().magicData(r, m.MAGIC_ATTR_NAME.TARGET)) == m.MAGIC_TARGET.ENEMY ? 2 : 1);
1 & n && (c |= 16);
var l = this.filterEffAreaUnit(t, e, s, c);
if (!l || l.length < 1) break;
o = [];
try {
for (var u = (a = void 0, S(l)), f = u.next(); !f.done; f = u.next()) {
var _, h = (_ = f.value).pos(), p = t.getMagicRate(r, this.getBattleTerrain(h.x, h.y));
p.weather < 1 || p.terrain < 1 || o.push(_);
}
} catch (t) {
a = {
error: t
};
} finally {
try {
f && !f.done && (i = u.return) && i.call(u);
} finally {
if (a) throw a.error;
}
}
} while (0);
return o;
};
e.prototype._showMoveArea = function(t, e) {
var r, n, a = [], i = t.control() ? g.HITAREA_INDEX.BLUE : g.HITAREA_INDEX.GREEN, o = String(i), s = void 0;
this._nodePool.hasOwnProperty(o) && (s = this._nodePool[o]);
try {
for (var c = (r = void 0, S(e)), l = c.next(); !l.done; l = c.next()) {
var u = l.value, f = void 0, _ = void 0;
if (s && s.size() > 0) {
(f = s.get()).parent = this.map.node;
f.active = !0;
_ = (h = this.seekNodeByName("node2", f)).getComponent(cc.Label);
} else {
(f = new cc.Node()).parent = this.map.node;
f.tag2 = i;
f.setContentSize(48, 48);
var h;
f.addComponent(cc.Sprite).spriteFrame = this.areas[i];
(h = new cc.Node()).parent = f;
h.name = "node2";
h.setContentSize(48, 15);
h.setAnchorPoint(0, 0);
h.setPosition(cc.v3(-24, -24));
(_ = h.addComponent(cc.Label)).horizontalAlign = cc.Label.HorizontalAlign.LEFT;
_.verticalAlign = cc.Label.VerticalAlign.BOTTOM;
_.fontSize = 12;
_.lineHeight = 12;
}
f.position = this.turnPos(u.x, u.y);
var p = t.terrainImpact(cc.v2(u.x, u.y));
_.string = String(p);
a.push(f);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = c.return) && n.call(c);
} finally {
if (r) throw r.error;
}
}
return a;
};
e.prototype._showHitArea = function(t, e, r, n) {
var a, i, o = [];
do {
var s = A.default.instance().hitarea(e), c = void 0;
if (s.hasOwnProperty("all_screen") && s.all_screen) {
(T = new cc.Node()).parent = this.map.node;
(E = T.addComponent(cc.Sprite)).spriteFrame = this.areas[g.HITAREA_INDEX.RED];
E.sizeMode = cc.Sprite.SizeMode.CUSTOM;
T.setContentSize(this._mapW * m.TITLE_SIZE, this._mapH * m.TITLE_SIZE);
o.push(T);
break;
}
do {
if (s.hasOwnProperty("self") && s.self) {
c = [ [ 0, 0 ] ];
break;
}
s.hasOwnProperty("data") && (r ? (c = p.default.clone(s.data)).unshift([ 0, 0 ]) : c = s.data);
} while (0);
var l = n ? g.HITAREA_INDEX.RED_BOX : g.HITAREA_INDEX.RED, u = String(l), f = void 0;
this._nodePool.hasOwnProperty(u) && (f = this._nodePool[u]);
try {
for (var _ = (a = void 0, S(c)), h = _.next(); !h.done; h = _.next()) {
var d = h.value, y = t.x + d[0], v = t.y + d[1], T = void 0;
if (f && f.size() > 0) {
(T = f.get()).parent = this.map.node;
T.active = !0;
} else {
(T = new cc.Node()).parent = this.map.node;
T.tag2 = l;
var E;
(E = T.addComponent(cc.Sprite)).spriteFrame = this.areas[l];
}
T.position = this.turnPos(y, v);
o.push(T);
}
} catch (t) {
a = {
error: t
};
} finally {
try {
h && !h.done && (i = _.return) && i.call(_);
} finally {
if (a) throw a.error;
}
}
} while (0);
return o;
};
e.prototype._showEffArea = function(t) {
var e, r, n = [];
do {
var a = A.default.instance().effarea(t);
if (!a.hasOwnProperty("data")) break;
if (a.hasOwnProperty("self") && a.self) break;
var i = g.HITAREA_INDEX.GREEN_BOX, o = String(i), s = void 0;
this._nodePool.hasOwnProperty(o) && (s = this._nodePool[o]);
var c = a.data;
try {
for (var l = (e = void 0, S(c)), u = l.next(); !u.done; u = l.next()) {
var f = u.value, _ = f[0] * m.TITLE_SIZE, h = f[1] * m.TITLE_SIZE, p = void 0;
if (s && s.size() > 0) {
(p = s.get()).parent = this._cursor.node;
p.active = !0;
} else {
(p = new cc.Node()).zIndex = 1;
p.parent = this._cursor.node;
p.tag2 = i;
p.addComponent(cc.Sprite).spriteFrame = this.areas[i];
}
p.position = cc.v3(_, h);
n.push(p);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
u && !u.done && (r = l.return) && r.call(l);
} finally {
if (e) throw e.error;
}
}
} while (0);
return n;
};
e.prototype.showMagickRange = function(t, e) {
var r, n, a, i, o = {}, s = A.default.instance().magicData(e, m.MAGIC_ATTR_NAME.TARGET), c = A.default.instance().magicData(e, m.MAGIC_ATTR_NAME.HITAREA);
o.tileds = this._showHitArea(t.pos(), c, s == m.MAGIC_TARGET.MINE, !1);
var l = A.default.instance().magicData(e, m.MAGIC_ATTR_NAME.EFFAREA);
l != m.EFFECT_RANGE.ZHUORE && A.default.instance().magicData(e, m.MAGIC_ATTR_NAME.RANDOM_TARGET) && (l = m.EFFECT_RANGE.ZHUORE);
var u = this._showEffArea(l);
try {
for (var f = (r = void 0, S(u)), _ = f.next(); !_.done; _ = f.next()) {
var h = _.value;
o.tileds.push(h);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
_ && !_.done && (n = f.return) && n.call(f);
} finally {
if (r) throw r.error;
}
}
var p = this.filterMagicHitareaUnit(t, e);
try {
for (var d = (a = void 0, S(p)), y = d.next(); !y.done; y = d.next()) {
var v = y.value;
this._showTargetMagicHitInfo(t, v, e);
}
} catch (t) {
a = {
error: t
};
} finally {
try {
y && !y.done && (i = d.return) && i.call(d);
} finally {
if (a) throw a.error;
}
}
o.targets = p;
return o;
};
e.prototype.showSwapRange = function(t) {
return {
tileds: this._showHitArea(t.pos(), m.ATTACK_RANGE.BU_BING, !1, !1),
targets: this.filterHitAreaUnit(t, m.ATTACK_RANGE.BU_BING, 1)
};
};
e.prototype.showUsePropertyRange = function(t, e) {
var r, n, a = {
tileds: [],
targets: {},
points: {}
};
do {
a.tileds = this._showHitArea(t.pos(), m.ATTACK_RANGE.BU_BING, !0, !1);
var i = this.filterHitAreaUnit(t, m.ATTACK_RANGE.BU_BING, 129);
a.targets = i;
if (!e) break;
var o = e.skills()[0], s = o.i, c = o.v;
try {
for (var l = (r = void 0, S(i)), u = l.next(); !u.done; u = l.next()) {
var f = u.value, _ = void 0;
switch (s) {
case m.SKILL_TYPE.HUIFUHP:
_ = {
hp_add: c > 0 ? c : f.hp()
};
break;

case m.SKILL_TYPE.HUIFUMP:
_ = {
mp_add: c > 0 ? c : f.mp()
};
break;

case m.SKILL_TYPE.BZSS:
if (f.unit().canUpgreadArm() < 1) continue;
_ = {
hp_add: 1
};
break;

default:
continue;
}
f.showHarmBar(_);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
u && !u.done && (n = l.return) && n.call(l);
} finally {
if (r) throw r.error;
}
}
} while (0);
return a;
};
e.prototype.showAttackRange = function(t, e) {
var r, n, a, i;
void 0 === e && (e = null);
var o = {}, s = t.hitareaIdx();
o.tileds = this._showHitArea(t.pos(), s, !1, !1);
var c = this._showEffArea(t.effarea());
try {
for (var l = (r = void 0, S(c)), u = l.next(); !u.done; u = l.next()) {
var f = u.value;
o.tileds.push(f);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
u && !u.done && (n = l.return) && n.call(l);
} finally {
if (r) throw r.error;
}
}
var _ = this.filterHitAreaUnit(t, s, 2), h = [];
try {
for (var p = (a = void 0, S(_)), d = p.next(); !d.done; d = p.next()) {
var y = d.value;
if (!e || e(y)) {
y.showHarmBar({
hp_add: -t.count_attackHarm(y, 0),
hit_rate: t.count_hitRate2(y)
});
h.push(y);
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
d && !d.done && (i = p.return) && i.call(p);
} finally {
if (a) throw a.error;
}
}
o.targets = h;
return o;
};
e.prototype.checkCanUsePro = function() {
return A.default.instance().itemStore().hasProperty();
};
e.prototype.checkCanSwap = function(t) {
var e, r, n = !1;
do {
if (t.type() != m.UNIT_TYPE.MINE) break;
var a = t.pos(), i = A.default.instance().hitareaPoints(m.ATTACK_RANGE.BU_BING);
try {
for (var o = (e = void 0, S(i)), s = o.next(); !s.done; s = o.next()) {
var c = s.value, l = this.searchUnitByPos(a.x + c[0], a.y + c[1], 1);
l && l.type() == m.UNIT_TYPE.MINE && (n = !0);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
} while (0);
return n;
};
e.prototype.checkCanSiege = function(t, e) {
var r, n, a, i, o, s, c, l;
void 0 === e && (e = null);
var u = !1;
do {
if (!t.unit().canSiegle()) break;
var f = [];
if (e) f.push(e); else if ((f = this.filterHitAreaUnit(t, t.hitareaIdx(), 14)).length < 1) break;
if (t.control()) {
var _ = this.filterHitAreaUnit(t, m.ATTACK_RANGE.ALL_SCREEN, 121);
try {
for (var h = (r = void 0, S(_)), p = h.next(); !p.done; p = h.next()) if ((b = p.value) != t) try {
for (var d = (a = void 0, S(f)), y = d.next(); !y.done; y = d.next()) {
var v = y.value;
if (b.isInAttackRange(v)) {
u = !0;
break;
}
if (u) break;
}
} catch (t) {
a = {
error: t
};
} finally {
try {
y && !y.done && (i = d.return) && i.call(d);
} finally {
if (a) throw a.error;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
p && !p.done && (n = h.return) && n.call(h);
} finally {
if (r) throw r.error;
}
}
} else try {
for (var A = (o = void 0, S(f)), T = A.next(); !T.done; T = A.next()) {
var E = T.value;
_ = this.filterHitAreaUnit(E, E.hitareaIdx(), 122);
try {
for (var I = (c = void 0, S(_)), g = I.next(); !g.done; g = I.next()) {
var b;
if ((b = g.value) != t) {
if (b.isInAttackRange(E)) {
u = !0;
break;
}
if (u) break;
}
}
} catch (t) {
c = {
error: t
};
} finally {
try {
g && !g.done && (l = I.return) && l.call(I);
} finally {
if (c) throw c.error;
}
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
T && !T.done && (s = A.return) && s.call(A);
} finally {
if (o) throw o.error;
}
}
} while (0);
return u;
};
e.prototype.checkCanAttack = function(t) {
var e, r, n = !1;
do {
if (t.unit().skill(m.SKILL_TYPE.YUDUNG)) break;
var a = A.default.instance().hitarea(t.hitareaIdx());
if (a.hasOwnProperty("self")) break;
if (a.hasOwnProperty("all_screen")) {
n = !0;
break;
}
if (a.hasOwnProperty("data")) {
var i = a.data, o = t.pos(), s = t.isMine();
try {
for (var c = (e = void 0, S(i)), l = c.next(); !l.done; l = c.next()) {
var u = l.value, f = this.searchUnitByPos(u[0] + o.x, u[1] + o.y, 1);
if (f && s != f.isMine()) {
n = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
l && !l.done && (r = c.return) && r.call(c);
} finally {
if (e) throw e.error;
}
}
}
} while (0);
return n;
};
e.prototype.itemUpgradeInfo = function(t) {
this.addLayer(_.default.LAYER.ItemUpgradeLayer, t);
};
e.prototype.playWeaponLevelUpAnime = function(t, e) {
t.setAction2(g.BATTLE_ACTION.ZHUAN_YI_QUAN, {
loop: !1,
func: function() {
t.setAction2(g.BATTLE_ACTION.ER_CI_GONG_JI, {
loop: !1,
func: function() {
t.defaultAction();
e();
}
});
}
});
};
e.prototype.playArmorLevelUpAnime = function(t, e) {
t.setAction2(g.BATTLE_ACTION.ZHUAN_YI_QUAN, {
func: function() {
t.setAction2(g.BATTLE_ACTION.FANGYU_LC, {
func: function() {
t.defaultAction();
e();
}
});
}
});
};
e.prototype.checkCanMagick = function(t) {
return !t.unit().skill(m.SKILL_TYPE.YUDUNG) && t.magics().length > 0;
};
e.prototype.mineForceBattle = function(t) {
var e, r, n = [];
try {
for (var a = S(t), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
n.push(A.default.instance().unit(o));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
A.default.instance().setBattleUnits(n);
};
e.prototype.pushUnit = function(t) {
this._units[t.index()] = t;
var e = String(t.unit().id());
this._unitSet[e] = t;
};
e.prototype.createFriend = function(t) {
var e, r, n = this, a = this._units.length, i = function(t) {
var e = t.id, r = 0;
if (t.hasOwnProperty("lv")) {
(r = t.lv) < 0 && (r = 0);
r > 50 && (r = -1 * (r - 50));
}
var i = 2;
t.hasOwnProperty("arm_limit") && (i = t.arm_limit);
var s = d.default.createWithId(!1, e, o._levelOffset + r, i), c = v.default.countBattleAvatar(s, m.UNIT_TYPE.FRIEND), l = a;
a++;
o.pause();
o._loadUnitRes(c, function(e) {
var r = 2;
t.hasOwnProperty("dir") && (r = t.dir);
var a = !0;
t.hasOwnProperty("hide") && (a = 1 != t.hide);
var i = -1;
t.hasOwnProperty("belong") && (i = t.belong);
var o = v.default.createWithIndex(s, n, l, e, c, m.UNIT_TYPE.FRIEND, cc.v2(t.x, t.y), r, a, i, !1), u = g.AI.JIAN_SHOU_YUAN_DI;
t.hasOwnProperty("ai") && (u = t.ai);
var f = -1;
t.hasOwnProperty("targetId") && (f = t.targetId);
var _ = -1;
t.hasOwnProperty("targetX") && (_ = t.targetX);
var h = -1;
t.hasOwnProperty("targetY") && (h = t.targetY);
o.setAI(u, f, _, h);
n.pushUnit(o);
n.setCurUnit2(o);
n.resume();
});
}, o = this;
try {
for (var s = S(t), c = s.next(); !c.done; c = s.next()) i(c.value);
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
};
e.prototype._loadUnitRes = function(t, e) {
var r = this, n = "Global/texture/Unit_atk/" + t, a = "Global/texture/Unit_mov/" + t, i = "Global/texture/Unit_spc/" + t;
this.loadByUrl(function(t) {
t.err || r.loadByUrl(function(n) {
n.err || r.loadByUrl(function(r) {
r.err || e([ t.ret, n.ret, r.ret ]);
}, i, cc.Texture2D);
}, a, cc.Texture2D);
}, n, cc.Texture2D);
};
e.prototype._countPos = function(t, e) {
var r = t * m.TITLE_SIZE, n = e * m.TITLE_SIZE, a = m.TITLE_SIZE / 2;
r += a;
n += a;
var i = this.map.node.getContentSize();
r -= i.width / 2;
n -= i.height / 2;
n *= -1;
return cc.v2(r, n);
};
e.prototype._countPos2 = function(t) {
var e = t.x, r = t.y, n = this.map.node.getContentSize();
r += n.height / 2;
e += n.width / 2;
r = n.height - r;
e = Math.floor(e / m.TITLE_SIZE);
r = Math.floor(r / m.TITLE_SIZE);
return cc.v2(e, r);
};
e.prototype.createEnemy2 = function(t) {
var e, r, n, a, i, o, s = this, c = this._units.length, l = A.default.instance().getBattleUnits(), u = new Set();
try {
for (var f = S(l), _ = f.next(); !_.done; _ = f.next()) {
var h = _.value;
u.add(h.id());
}
} catch (t) {
e = {
error: t
};
} finally {
try {
_ && !_.done && (r = f.return) && r.call(f);
} finally {
if (e) throw e.error;
}
}
var p = A.default.instance().units(), d = [];
try {
for (var y = S(p), T = y.next(); !T.done; T = y.next()) {
h = T.value;
u.has(h.id()) || d.push(h);
}
} catch (t) {
n = {
error: t
};
} finally {
try {
T && !T.done && (a = y.return) && a.call(y);
} finally {
if (n) throw n.error;
}
}
var E = 0, I = function(e) {
if (E >= t.length) return "break";
var r = t[E];
E++;
var n = v.default.countBattleAvatar(e, m.UNIT_TYPE.MINE);
b.pause();
var a = c;
c++;
b._loadUnitRes(n, function(t) {
var i = v.default.createWithIndex(e, s, a, t, n, m.UNIT_TYPE.ENEMY, cc.v2(r[0], r[1]), r[2], !0, -1, !0);
i.setAI(g.AI.ZHU_DONG_CHU_JI);
s.pushUnit(i);
s.setCurUnit2(i);
s.resume();
});
}, b = this;
try {
for (var N = S(d), L = N.next(); !L.done && "break" !== I(L.value); L = N.next()) ;
} catch (t) {
i = {
error: t
};
} finally {
try {
L && !L.done && (o = N.return) && o.call(N);
} finally {
if (i) throw i.error;
}
}
};
e.prototype.createEnemy = function(t) {
var e, r, n = this, a = this._units.length, i = function(t) {
var e = t.id, r = 0;
t.hasOwnProperty("yj") && (r = t.yj);
var i = 1 == r ? m.UNIT_TYPE.AID : m.UNIT_TYPE.ENEMY, s = 0;
t.hasOwnProperty("lv") && (s = t.lv);
s < 0 && (s = 0);
s > 50 && (s = -1 * (s - 50));
var c = 2;
t.hasOwnProperty("arm_limit") && (c = t.arm_limit);
var l = d.default.createWithId(!1, e, o._levelOffset + s, c), u = v.default.countBattleAvatar(l, i);
o.pause();
var f = a;
a++;
o._loadUnitRes(u, function(e) {
var r = -1;
t.hasOwnProperty("dir") && (r = t.dir);
var a = !0;
t.hasOwnProperty("hide") && (a = 1 != t.hide);
var o = -1;
t.hasOwnProperty("belong") && (o = t.belong);
var s = v.default.createWithIndex(l, n, f, e, u, i, cc.v2(t.x, t.y), r, a, o, !1), c = g.AI.JIAN_SHOU_YUAN_DI;
t.hasOwnProperty("ai") && (c = t.ai);
var _ = -1;
t.hasOwnProperty("targetId") && (_ = t.targetId);
var h = 0;
t.hasOwnProperty("targetX") && (h = t.targetX);
var p = 0;
t.hasOwnProperty("targetY") && (p = t.targetY);
s.setAI(c, _, h, p);
n.pushUnit(s);
n.setCurUnit2(s);
n.resume();
});
}, o = this;
try {
for (var s = S(t), c = s.next(); !c.done; c = s.next()) i(c.value);
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
};
e.prototype.showMineunitInfo = function(t, e) {
this.addLayer(y.default.LAYER.MineUnitInfoLayer, {
func: e,
node: t.c.node(),
data: t
});
};
e.prototype.showOtherunitInfo = function(t, e) {
this.addLayer(y.default.LAYER.OtherUnitInfoLayer, {
data: t,
func: e
});
};
e.prototype.setMine = function(t, e, r, n, a) {
var i = this;
null == this._mineFirstIdx && (this._mineFirstIdx = this._units.length);
var o = t + this._mineFirstIdx, s = function() {
c._flag & f.TRAIN && (a = !0);
var s = c._units[o];
if (s) {
s.setDirFast(n);
if (!a || !c._isDraw) {
s.setPosFast(e, r);
return "break";
}
s.setVisible(!0);
s.defaultAction();
var l = c.findEmptyPos(s, s.pos());
s.setPos(l.x, l.y);
return "break";
}
var u = A.default.instance().getBattleUnits();
if (t < u.length) {
var _ = u[t];
c.isTrain() || _.incEnter();
var h = v.default.countBattleAvatar(_, m.UNIT_TYPE.MINE);
c.pause();
c._loadUnitRes(h, function(t) {
var s = v.default.createWithIndex(_, i, o, t, h, m.UNIT_TYPE.MINE, cc.v2(e, r), n, a, -1, !0);
i.pushUnit(s);
i.setCurUnit2(s);
i.resume();
});
}
}, c = this;
do {
if ("break" === s()) break;
} while (0);
};
e.prototype.setGlobalData = function(t, e, r, n, a) {
this._maxRound = t;
this._levelOffset = A.default.instance().averageLv() + e;
this._enemyMaster = r;
this._selfMaster = n;
this._weatherType = a;
this._weatherType += A.default.instance().gvars[353];
switch (a) {
case 0:
this._beginWeather = [ g.WEATHER.QING, g.WEATHER.YIN, g.WEATHER.FENG, g.WEATHER.FENG, g.WEATHER.FENG, g.WEATHER.HAO_YU ];
break;

case 1:
this._beginWeather = [ g.WEATHER.QING, g.WEATHER.QING, g.WEATHER.QING, g.WEATHER.YIN, g.WEATHER.FENG, g.WEATHER.HAO_YU ];
break;

case 2:
this._beginWeather = [ g.WEATHER.QING, g.WEATHER.YIN, g.WEATHER.FENG, g.WEATHER.HAO_YU, g.WEATHER.HAO_YU, g.WEATHER.HAO_YU ];
break;

case 3:
this._beginWeather = [ g.WEATHER.QING, g.WEATHER.YIN, g.WEATHER.YIN, g.WEATHER.YIN, g.WEATHER.FENG, g.WEATHER.HAO_YU ];
break;

case 4:
this._beginWeather = [ g.WEATHER.QING, g.WEATHER.YIN, g.WEATHER.FENG, g.WEATHER.XUE, g.WEATHER.XUE, g.WEATHER.XUE ];
break;

case 5:
this._beginWeather = [ g.WEATHER.FENG ];
break;

case 6:
this._beginWeather = [ g.WEATHER.QING ];
break;

case 7:
this._beginWeather = [ g.WEATHER.HAO_YU ];
break;

case 8:
this._beginWeather = [ g.WEATHER.YIN ];
break;

case 9:
this._beginWeather = [ g.WEATHER.XUE ];
}
this.setWeather(this._beginWeather[0]);
};
e.prototype.selfMasterId = function() {
return this._selfMaster;
};
e.prototype.AStar2 = function(t, e, r, n, a) {
var i, o, s, c, l;
void 0 === a && (a = 0);
do {
var u = this.AStar(t, e, r, a);
if (!u) break;
var f = 0;
try {
for (var _ = (i = void 0, S(u)), h = _.next(); !h.done; h = _.next()) {
var p = h.value;
if (!n.hasOwnProperty(p.x + "_" + p.y)) break;
f++;
}
} catch (t) {
i = {
error: t
};
} finally {
try {
h && !h.done && (o = _.return) && o.call(_);
} finally {
if (i) throw i.error;
}
}
var d = u[Math.min(f, u.length - 1)], y = t.pos();
t.setPosFast(d.x, d.y);
var v = this.canMovePoints(t).psAry;
t.setPosFast(y.x, y.y);
try {
for (var A = (s = void 0, S(v)), T = A.next(); !T.done; T = A.next()) {
var m = T.value;
if (!this.searchUnitByPos(m.x, m.y, 0) && n.hasOwnProperty(m.x + "_" + m.y)) {
l = cc.v2(m.x, m.y);
break;
}
}
} catch (t) {
s = {
error: t
};
} finally {
try {
T && !T.done && (c = A.return) && c.call(A);
} finally {
if (s) throw s.error;
}
}
} while (0);
return l;
};
e.prototype.AStar = function(t, e, r, n) {
var a, i, o, s, c;
do {
var l = t.pos().x, u = t.pos().y, f = {}, _ = [ {
x: l,
y: u,
total_expend: 0
} ], h = [], p = void 0, d = void 0;
f[l + "_" + u] = 1;
for (var y = t.unit().skill(m.SKILL_TYPE.ELYD), v = A.default.instance().hitareaPoints(m.ATTACK_RANGE.QUN_XIONG), T = void 0, E = 1 & n, I = t.isMine(), g = 1; _.length > 0; ) {
var b = _.shift();
p = b.x;
d = b.y;
T = b.total_expend;
h.unshift({
x: p,
y: d,
parent: b.parent
});
if (p == e && d == r) {
g = 0;
break;
}
var N = 0;
try {
for (var L = (a = void 0, S(v)), U = L.next(); !U.done; U = L.next()) {
var O = U.value, M = p + O[0], C = d + O[1], R = M + "_" + C;
if (!f.hasOwnProperty(R)) {
f[R] = 1;
if (!(M < 0 || C < 0 || M >= this._mapW || C >= this._mapH)) {
var P = this.getBattleTerrain(M, C), x = t.getArmTerrain(P).expend;
if (!(x >= 255)) {
if (y) do {
if (y.hasOwnProperty("terrains") && -1 == y.terrains.indexOf(P)) break;
x = 1;
} while (0);
if (E) {
var k = this.searchUnitByPos(M, C, 1);
if (k && k.isMine() != I) continue;
}
var w = Math.floor((Math.abs(e - M) + Math.abs(r - C)) / 2) + T;
_.push({
x: M,
y: C,
fnc: w,
parent: [ p, d ],
total_expend: T + x
});
N++;
}
}
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
U && !U.done && (i = L.return) && i.call(L);
} finally {
if (a) throw a.error;
}
}
N < 1 || _.sort(function(t, e) {
return t.fnc - e.fnc;
});
}
if (g) break;
var G = {};
try {
for (var B = (o = void 0, S(h)), D = B.next(); !D.done; D = B.next()) {
var H = D.value;
G[H.x + "_" + H.y] = H;
}
} catch (t) {
o = {
error: t
};
} finally {
try {
D && !D.done && (s = B.return) && s.call(B);
} finally {
if (o) throw o.error;
}
}
c = [];
for (var F = h[0]; ;) {
c.unshift(cc.v2(F.x, F.y));
var Y = F.parent;
if (!Y) break;
F = G[Y[0] + "_" + Y[1]];
}
} while (0);
return c;
};
e.prototype.allUnit = function() {
var t, e, r = [];
try {
for (var n = S(this._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
i.isExist() && r.push(i);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
return r;
};
e.prototype.getFirstLiveUnit = function(t) {
var e, r, n;
try {
for (var a = S(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (o.isExist() && o.type() == t) {
n = o;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
return n;
};
e.prototype.unit = function(t) {
return this._unitSet[String(t)];
};
e.prototype._testUnitType = function(t, e) {
var r = !1;
switch (e) {
case 0:
r = t.type() == m.UNIT_TYPE.MINE;
break;

case 1:
r = t.type() == m.UNIT_TYPE.FRIEND;
break;

case 2:
r = t.type() == m.UNIT_TYPE.ENEMY;
break;

case 3:
r = t.type() == m.UNIT_TYPE.AID;
break;

case 4:
r = t.type() <= m.UNIT_TYPE.FRIEND;
break;

case 5:
r = t.type() >= m.UNIT_TYPE.ENEMY;
break;

case 6:
r = !0;
}
return r;
};
e.prototype.searchUnitByRect = function(t, e, r, n, a) {
var i = [];
t = Math.max(0, t);
e = Math.max(0, e);
r = Math.min(this._mapW, r);
n = Math.min(this._mapH, n);
for (var o = t; o <= r; o++) for (var s = e; s <= n; s++) {
var c = this.searchUnitByPos(o, s, 0);
c && this._testUnitType(c, a) && i.push(c);
}
return i;
};
e.prototype.checkRoundArm = function(t, e, r) {
var n, a, i = 0;
do {
var o = t.isMine(), s = this.searchUnitByPos(e, r, 1);
if (s) {
if (s.isMine() != o) {
i |= u.ENEMY;
break;
}
i |= u.FRIEND;
}
var c = A.default.instance().hitareaPoints(m.ATTACK_RANGE.QUN_XIONG);
try {
for (var l = (n = void 0, S(c)), f = l.next(); !f.done; f = l.next()) {
var _ = f.value, h = this.searchUnitByPos(e + _[0], r + _[1], 1);
if (h && h.isMine() != o) {
i |= u.ENEMY_NEAR;
break;
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
f && !f.done && (a = l.return) && a.call(l);
} finally {
if (n) throw n.error;
}
}
} while (0);
return i;
};
e.prototype.isLose = function() {
return 0 != (this._flag & f.LOSE);
};
e.prototype.canMovePoints = function(t) {
var e, r, n = [], a = {};
do {
if (t.isMaBi()) break;
var i = t.unit(), o = t.pos().x, s = t.pos().y, c = [], l = t.mov_final();
a[o + "_" + s] = l;
n.push(t.pos());
for (var f = {}, _ = o, h = s, p = i.skill(m.SKILL_TYPE.ELYD), d = i.skill(m.SKILL_TYPE.TJYD); ;) {
var y = 0;
if (l > 0) {
var v = A.default.instance().hitareaPoints(m.ATTACK_RANGE.QUN_XIONG);
try {
for (var T = (e = void 0, S(v)), E = T.next(); !E.done; E = T.next()) {
var I = E.value, g = _ + I[0], b = h + I[1];
if (!(g < 0 || b < 0 || g >= this._mapW || b >= this._mapH)) {
var N = this.getBattleTerrain(g, b), L = t.getArmTerrain(N).expend;
if (255 != L) {
if (p) do {
if (p.hasOwnProperty("terrains") && -1 == p.terrains.indexOf(N)) break;
L = 1;
} while (0);
if (!(l < L)) {
var U = g + "_" + b, O = l - L;
if (!(a.hasOwnProperty(U) && O <= a[U])) {
var M = this.checkRoundArm(t, g, b);
if (!(M & u.ENEMY)) {
d || M & u.ENEMY_NEAR && (O = 0);
a[U] = O;
c.push([ g, b, O, [ _, h ] ]);
y++;
}
}
}
}
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
E && !E.done && (r = T.return) && r.call(T);
} finally {
if (e) throw e.error;
}
}
}
if (0 == y && 0 == c.length) break;
var C = c.shift();
_ = C[0];
h = C[1];
l = C[2];
var R = _ + "_" + h;
if (!f.hasOwnProperty(R)) {
f[R] = !0;
n.push({
x: _,
y: h,
parent: C[3]
});
}
}
} while (0);
return {
psAry: n,
psHash: a
};
};
e.prototype.setUnitStatus = function(t, e, r, n, a, i) {
var o, s, c, l;
do {
var u = this.searchUnitByRect(t, e, r, n, a);
if (u.length < 1) break;
u.length > 0 && this.sortUnits(u);
var f = [], _ = 0, h = 0;
try {
for (var p = (o = void 0, S(i)), d = p.next(); !d.done; d = p.next()) {
var y = d.value, v = y[0], A = y[1];
v <= g.BATTLE_UNIT_STATUS.MOV_STATUS ? f.push({
state: v,
lift: A
}) : v <= g.BATTLE_UNIT_STATUS.MS_STATUS ? f.push({
state: v,
remove: !A
}) : v != g.BATTLE_UNIT_STATUS.HP ? v != g.BATTLE_UNIT_STATUS.MP || (h = A) : _ = A;
}
} catch (t) {
o = {
error: t
};
} finally {
try {
d && !d.done && (s = p.return) && s.call(p);
} finally {
if (o) throw o.error;
}
}
var m = {};
try {
for (var E = (c = void 0, S(u)), I = E.next(); !I.done; I = E.next()) {
var b = I.value;
f.length > 0 && T.setCharInfoBykey(m, b, "states", f);
if (0 != _) {
T.setCharInfoBykey(m, b, "hp", b.hp_cur());
b.addHpCur(_);
}
if (0 != h) {
T.setCharInfoBykey(m, b, "mp", b.mp_cur());
b.addMpCur(h);
}
}
} catch (t) {
c = {
error: t
};
} finally {
try {
I && !I.done && (l = E.return) && l.call(E);
} finally {
if (c) throw c.error;
}
}
if (m.hasOwnProperty("index")) {
this.pause();
var N = L.createCoroutine();
T.jiesuan(N);
N.next({
delegate: this,
datas: m,
helper: N,
func: this.resume.bind(this)
});
}
} while (0);
};
e.prototype.meff = function(t, e, r, n) {
var a = this, i = I.getManager().getMeff(e - 1);
r && this.playSoundEffect(100 + i[c.SOUND]);
this.loadByUrl(function(e) {
if (!e.err) {
var o = e.ret, s = new cc.Node();
s.name = "meff";
s.parent = a.map.node;
s.zIndex = 1e3;
s.setContentSize(cc.size(m.TITLE_SIZE, m.TITLE_SIZE));
s.setAnchorPoint(.5, .5);
s.addComponent(cc.Sprite).sizeMode = cc.Sprite.SizeMode.TRIMMED;
var u = i[c.FRAME_W], f = i[c.FRAME_H];
s.position = t;
r && a._contains(a.convertToWorldSpaceAR(s));
for (var _, h = [], p = i[c.FRAME], d = i[c.SHOW_N], y = 1 == i[c.DELAY] ? 24 : 12, v = 1 / y, A = [], T = [], E = {
opacity: T,
position: A
}, I = 0, g = 0; g < d; g++) {
var b = p[g], N = b[l.IDX];
if (-1 != N) {
var L = N * f, S = new cc.SpriteFrame(o, cc.rect(0, L, u, f));
h.push(S);
}
A.push({
frame: I,
value: [ t.x + b[l.X], t.y - b[l.Y], 0 ],
curve: "constant"
});
T.push({
frame: I,
value: (b[l.ALPHA] + 24) / 32 * 255,
curve: "constant"
});
0 != b[l.KEY] && (_ || (_ = [ {
frame: I,
func: "__hitFrame",
params: []
} ]));
I += v;
}
var U = s.addComponent(cc.Animation), O = cc.AnimationClip.createWithSpriteFrames(h, y);
O.name = "anime";
O.speed = 1.5;
O.wrapMode = cc.WrapMode.Normal;
O.curveData.props = E;
_ && (O.events = _);
U.addClip(O);
n && (U.__hitFrame = function() {
n();
});
U.once(cc.Animation.EventType.FINISHED, function() {
s.destroy();
r && r();
});
U.play("anime");
}
}, "Global/texture/Meff/Meff_" + e + "-1", cc.Texture2D);
};
e.prototype.showNodes = function(t, e) {
var r, n;
try {
for (var a = S(t), i = a.next(); !i.done; i = a.next()) i.value.active = e;
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
};
e.prototype.destoryNodes = function(t) {
for (;t.length > 0; ) {
var e = t.shift();
if (e.hasOwnProperty("tag2")) {
var r = e.tag2, n = String(r), a = void 0;
if (this._nodePool.hasOwnProperty(n)) a = this._nodePool[n]; else {
a = new cc.NodePool();
this._nodePool[n] = a;
}
e.active = !1;
a.put(e);
} else e.destroy();
}
};
e.prototype.hideUnitAttackInfo = function(t) {
for (var e in t) t[e].hideHarmInfo();
};
e.prototype.weather = function() {
return this._weather;
};
e.prototype.setWeather = function(t) {
if (this._weather != t) {
this._weather = t;
this.dispatchEvent("WEATHER_CHANGE", t);
}
};
e.prototype.showMagickLayer = function(t, e) {
this.addLayer(y.default.LAYER.MagickListLayer, {
c: t,
weather: this._weather,
fn: function(t) {
e(t);
}
});
};
e.prototype.showUseProperty = function(t, e) {
this.addLayer(y.default.LAYER.UsePropertyLayer, {
func: e,
data: {
c: t
}
});
};
e.prototype.count_exp = function(t, e) {
var r = 8, n = t.unit().lv(), a = e.unit().lv(), i = Math.abs(a - n);
a >= n ? r += Math.max(1, 2 * i) : r = Math.max(1, r - i);
if (e.isDeath()) {
r *= 4;
e.unit().id() == this._enemyMaster && (r *= 2);
}
return r;
};
e.prototype.count_skill = function(t, e) {
return t.unit().lv() <= e.unit().lv() ? 20 : 15;
};
e.prototype.count_wqExp = function(t, e, r) {
var n = 1;
0 != r && (n = t.unit().lv() <= e.unit().lv() ? 3 : 2);
return n;
};
e.prototype.count_hjExp = function(t, e, r) {
var n = 1;
0 != r && (n = t.unit().lv() <= e.unit().lv() ? 4 : 3);
return n;
};
e.prototype.lose = function() {
this._flag |= f.LOSE;
var t = this._selfMaster;
if (-1 != t) {
var e = this.unit(t);
e && e.isExist() && e.hide(g.HIDE_TYPE.SI_WANG);
}
};
e.prototype.playMagicMeff = function(t, e, r) {
var n = this;
do {
if (r < 100) {
this.pause();
var a = this.turnPos(t, e);
this.meff(a, r, function() {
n.resume();
}, null);
break;
}
} while (0);
};
e.prototype.MCall = function(t, e, r) {
var n = this, a = "data/Mcall/Mcall" + t;
this.loadByUrl(function(a) {
if (!a.err) for (var i = a.ret.json, o = i.count, s = [], c = 0; c < o; c++) {
var l = "Global/texture/Mcall/Mcall" + t + "_" + (c + 1) + "-1";
n.loadByUrl(function(t) {
if (!t.err) {
s.push(t.ret);
if (s.length == o) {
s.sort(function(t, e) {
var r = t._name, n = e._name;
return Number(r.substring(r.lastIndexOf("_") + 1, r.lastIndexOf("-"))) - Number(n.substring(n.lastIndexOf("_") + 1, n.lastIndexOf("-")));
});
var a = new cc.Node();
a.name = "MCall";
var c = i.width, l = i.height;
a.parent = n.node.parent;
a.zIndex = 1e3;
a.setContentSize(cc.size(2 * c, 2 * l));
a.setAnchorPoint(.5, .5);
var u = a.addComponent(cc.Sprite);
u.setMaterial(0, cc.Material.create(n.filterColor));
u.sizeMode = cc.Sprite.SizeMode.CUSTOM;
u.trim = !1;
a.position = e;
for (var f = [], _ = i.frames, h = i.count, p = [], d = [], y = {
opacity: d,
position: p
}, v = 0, A = 0; A < h; A++) {
var T = _[A], m = s[T.idx];
f.push(m);
p.push({
frame: v,
value: [ e.x + 2 * T.x, e.y - 2 * T.y, 0 ],
curve: "constant"
});
d.push({
frame: v,
value: (T.arg2 + 0) / 16 * 255,
curve: "constant"
});
v += 1 / 24;
}
var E = a.addComponent(cc.Animation), I = cc.AnimationClip.createWithSpriteFrames(f, 24);
I.name = "anime";
I.wrapMode = cc.WrapMode.Normal;
I.curveData.props = y;
E.addClip(I);
n.playSoundEffect(100 + i.sound);
E.once(cc.Animation.EventType.FINISHED, function() {
E.node.destroy();
r && r();
});
E.play("anime");
}
}
}, l, cc.SpriteFrame);
}
}, a, cc.JsonAsset);
};
e.prototype.showUnitInfo = function(t) {
this.addLayer(y.default.LAYER.BattleUnitInfoLayer, {
unit: t
});
};
e.prototype.notify = function(t, e, r) {
void 0 === r && (r = !0);
do {
if (!r && !this.enableNotify) break;
if (t - 1 < this.m_ud.getIntegerForKey("NOTIFY_LV", 1)) break;
this.dispatchEvent("NOTICE_MSG", {
txt: e
});
} while (0);
};
e.prototype.winTest = function() {
var t, e, r, n, a = !0;
do {
var i = this._enemyMaster;
if (-1 != i) {
try {
for (var o = (t = void 0, S(this._units)), s = o.next(); !s.done; s = o.next()) if ((u = s.value).unit().id() == i) {
a = !u.isExist();
break;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
s && !s.done && (e = o.return) && e.call(o);
} finally {
if (t) throw t.error;
}
}
break;
}
try {
for (var c = (r = void 0, S(this._units)), l = c.next(); !l.done; l = c.next()) {
var u;
if (!(u = l.value).isMine(!0) && u.visible()) {
a = !1;
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = c.return) && n.call(c);
} finally {
if (r) throw r.error;
}
}
} while (0);
return a;
};
e.prototype.loseTest = function() {
var t, e, r = !0;
do {
if (this._round > this._maxRound) {
this.pause();
this.info2("因战斗时间过长，撤退", this.resume.bind(this));
break;
}
var n = this._selfMaster;
if (-1 != n) {
r = this.unit(n).isDeath();
break;
}
try {
for (var a = (t = void 0, S(this._units)), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (o.type(!0) == m.UNIT_TYPE.MINE && !o.isDeath()) {
r = !1;
break;
}
}
} catch (e) {
t = {
error: e
};
} finally {
try {
i && !i.done && (e = a.return) && e.call(a);
} finally {
if (t) throw t.error;
}
}
} while (0);
return r;
};
e.prototype.setWinCondition = function(t, e) {
void 0 === e && (e = void 0);
this._winConditions = {
txt: t
};
e && (this._winConditions.rects = e);
};
e.prototype.say = function(t) {
this.pause();
"&" == t.charAt(0) ? this.addLayer(y.default.LAYER.SayLayer, {
fn: this.resume.bind(this),
txt: t
}) : this.info2(t, this.resume.bind(this));
};
e.prototype.talk = function(t, e, r) {
r = "&" + t + "\n" + r;
this.pause();
this.addLayer(y.default.LAYER.SayLayer, {
fn: this.resume.bind(this),
txt: r,
flag: g.SAY_FLAG.CENTER | g.SAY_FLAG.CAN_CLOSE
});
};
e.prototype.showWinCondition = function(t) {
this.pause();
this.addLayer(y.default.LAYER.WinConditionsLayer, {
txt: t,
fn: this.resume.bind(this),
round: this._maxRound
});
};
e.prototype.round = function() {
return this._round;
};
e.prototype.startOper = function() {
this._startOper = !0;
};
e.prototype.setAI = function(t, e, r, n, a, i, o, s, c) {
var l, u;
void 0 === o && (o = -1);
void 0 === s && (s = 0);
void 0 === c && (c = 0);
for (var f = [], _ = t; _ <= r; _++) for (var h = e; h <= n; h++) {
var p = this.searchUnitByPos(_, h, 1);
if (p) switch (a) {
case 0:
if (p.type() != m.UNIT_TYPE.MINE) continue;
f.push(p);
break;

case 1:
if (p.type() != m.UNIT_TYPE.FRIEND) continue;
f.push(p);
break;

case 2:
if (p.type() != m.UNIT_TYPE.ENEMY) continue;
f.push(p);
break;

case 3:
if (p.type() != m.UNIT_TYPE.AID) continue;
f.push(p);
break;

case 4:
if (!p.isMine()) continue;
f.push(p);
break;

case 5:
if (p.isMine()) continue;
f.push(p);
break;

case 6:
f.push(p);
}
}
try {
for (var d = (l = void 0, S(f)), y = d.next(); !y.done; y = d.next()) y.value.setAI(i, o, s, c);
} catch (t) {
l = {
error: t
};
} finally {
try {
y && !y.done && (u = d.return) && u.call(d);
} finally {
if (l) throw l.error;
}
}
};
e.prototype._filterUnit = function(t, e) {
var r, n, a;
try {
for (var i = S(t), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
if (s.visible()) {
var c = e;
if (c >= 1024 && c <= 1027) {
var l = !1;
0 == (c -= 1024) ? l = !0 : 1 == c ? s.isMine() && (l = !0) : 2 == c ? s.isMine() || (l = !0) : 3 == c && s == this._cur_unit[3] && (l = !0);
if (l) {
this._cur_unit[String(c)] = s;
a = s;
break;
}
} else if (s.unit().id() == c) {
a = s;
break;
}
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (r) throw r.error;
}
}
return a;
};
e.prototype.getItem = function(t, e, r, n) {
var a = this;
void 0 === e && (e = !0);
void 0 === r && (r = 0);
void 0 === n && (n = g.BATTLE_ACTION.JU_QI_WU_QI);
N.default.debug("getItem", 1, e);
var i = function() {
e && A.default.instance().itemStore().push(t);
if (n < 0 || r < 0) return "break";
if (n > 0) {
var i = o.unit(r);
if (!i) return "break";
o.pause();
o.centerUnit(i);
i.setAction2(n, {
func: function() {
a.loadByUrl(function(e) {
if (!e.err) {
a.playSoundEffect(m.SOUND_INDEX.GET_ITEM);
var r = new cc.Node();
r.parent = a.map.node;
r.zIndex = 1e3;
var n = i.finalPos();
n.y -= 8;
r.position = n;
r.setContentSize(m.TITLE_SIZE, m.TITLE_SIZE);
r.addComponent(cc.Sprite).spriteFrame = e.ret;
var o = cc.tween(r);
o.by(.3, {
x: 0,
y: 16
});
o.delay(.5);
o.call(function(e) {
i.defaultAction();
e.destroy();
a.info2("得到了" + t.name() + "!", function() {
a.resume();
});
}).start();
}
}, "Global/texture/Item/" + t.icon() + "-1", cc.SpriteFrame);
}
});
}
}, o = this;
do {
if ("break" === i()) break;
} while (0);
};
e.prototype.resumeCtrl = function() {
var t, e;
try {
for (var r = S(this._units), n = r.next(); !n.done; n = r.next()) {
var a = n.value;
if (a.isExist() && a.isAction()) {
a.setStateRound({
state: g.BATTLE_UNIT_STATUS.XD_STATUS,
remove: !0
});
a.defaultAction();
}
}
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
};
e.prototype.reward = function(t, e, r) {
var n, a, i = this;
void 0 === r && (r = 0);
A.default.instance().getGVars(352) && (t *= 1.4);
t += 600 * (this._maxRound - this._round);
A.default.instance().addMoney(t);
if (e) try {
for (var o = S(e), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
A.default.instance().itemStore().push(c);
}
} catch (t) {
n = {
error: t
};
} finally {
try {
s && !s.done && (a = o.return) && a.call(o);
} finally {
if (n) throw n.error;
}
}
this.pause();
this.addLayer(y.default.LAYER.RewardLayer, {
money: t,
items: e,
end: 1 == r,
func: function() {
i.resume();
}
});
};
e.prototype.isNear = function(t, e, r) {
var n, a, i, o, s = !1;
do {
var c = this.unit(t);
if (!c) break;
if (!c.isExist()) break;
var l = c.pos(), u = A.default.instance().hitareaPoints(r ? m.ATTACK_RANGE.BU_BING : m.ATTACK_RANGE.QUN_XIONG);
if (e < 1024) {
try {
for (var f = (n = void 0, S(u)), _ = f.next(); !_.done; _ = f.next()) {
var h = _.value, p = l.x + h[0], d = l.y + h[1];
if ((T = this.searchUnitByPos(p, d, 1)) && T.unit().id() == e) {
s = !0;
break;
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
_ && !_.done && (a = f.return) && a.call(f);
} finally {
if (n) throw n.error;
}
}
break;
}
e -= 1024;
try {
for (var y = (i = void 0, S(u)), v = y.next(); !v.done; v = y.next()) {
var T;
h = v.value, p = l.x + h[0], d = l.y + h[1];
if (T = this.searchUnitByPos(p, d, 1)) {
switch (e) {
case 1:
if (!T.isMine()) continue;
break;

case 2:
if (T.isMine()) continue;
}
s = !0;
break;
}
}
} catch (t) {
i = {
error: t
};
} finally {
try {
v && !v.done && (o = y.return) && o.call(y);
} finally {
if (i) throw i.error;
}
}
} while (0);
return s;
};
e.prototype.totalRectUnit = function(t, e, r, n, a) {
var i, o, s = 0;
try {
for (var c = S(this._units), l = c.next(); !l.done; l = c.next()) {
var u = l.value;
if (u.visible() && this._testUnitType(u, t)) {
var f = u.x(), _ = u.y();
f >= e && _ >= r && f <= n && _ <= a && s++;
}
}
} catch (t) {
i = {
error: t
};
} finally {
try {
l && !l.done && (o = c.return) && o.call(c);
} finally {
if (i) throw i.error;
}
}
return s;
};
e.prototype.totalUnit = function(t) {
var e, r, n = 0;
try {
for (var a = S(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
o.visible() && this._testUnitType(o, t) && n++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
return n;
};
e.prototype.startFight = function(t, e) {
var r = this, n = this.unit(t);
this.setCurUnit2(n);
var a = this.unit(e);
this.setCurUnit2(a);
this.playBackgroundSound(m.BG_SOUND_IDX.ENTER_DANTIAO);
this.pause();
this.addLayer(y.default.LAYER.FightLayer, {
c1: n,
c2: a,
func: function() {
r.scriptPush(r.getLayer(y.default.LAYER.FightLayer));
r.resume();
}
});
return null;
};
e.prototype.filterHitAreaUnit = function(t, e, r) {
var n, a, i, o, s, c = [], l = A.default.instance().hitarea(e);
do {
if (l.hasOwnProperty("all_screen") && l.all_screen) {
s = this._units;
break;
}
s = [];
var u = new Set();
if (!l.hasOwnProperty("self") || !l.self) {
var f = t.x(), _ = t.y();
try {
for (var h = (n = void 0, S(l.data)), p = h.next(); !p.done; p = h.next()) {
var d = p.value;
if (m = this.searchUnitByPos(f + d[0], _ + d[1], 0)) {
s.push(m);
u.add(m.unit().id());
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
p && !p.done && (a = h.return) && a.call(h);
} finally {
if (n) throw n.error;
}
}
}
128 & r && !u.has(t.unit().id()) && s.push(t);
} while (0);
var y = t.isMine();
try {
for (var v = S(s), T = v.next(); !T.done; T = v.next()) {
var m = T.value;
if (!(1 & r && m.isMine() != y) && !(2 & r && m.isMine() == y) && (!(8 & r) || m.isExist()) && !(16 & r && m.isAction()) && (!(32 & r) || m.unit().canSiegle()) && !(64 & r && m.isHunLuan())) {
c.push(m);
if (4 & r) break;
}
}
} catch (t) {
i = {
error: t
};
} finally {
try {
T && !T.done && (o = v.return) && o.call(v);
} finally {
if (i) throw i.error;
}
}
return c;
};
e.prototype.findEmptyPos = function(t, e) {
var r, n, a, i = void 0;
if (!this._tempPs) {
this._tempPs = [];
for (var o = -5; o <= 5; o++) for (var s = -5; s <= 5; s++) this._tempPs.push([ s, o, Math.abs(s) + Math.abs(o) ]);
this._tempPs.sort(function(t, e) {
return t[2] - e[2];
});
}
try {
for (var c = (r = void 0, S(this._tempPs)), l = c.next(); !l.done; l = c.next()) {
var u = l.value, f = e.x + u[0], _ = e.y + u[1];
if (f >= 0 && _ >= 0 && f < this._mapW && _ < this._mapH && 255 != t.getArmTerrain(this.getBattleTerrain(f, _)).expend && (!(i = this.searchUnitByPos(f, _, 0)) || i == t)) {
a = cc.v2(f, _);
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = c.return) && n.call(c);
} finally {
if (r) throw r.error;
}
}
return a;
};
e.prototype.say4 = function(t, e) {
this.addLayer(y.default.LAYER.SayLayer, {
fn: e,
txt: t
});
};
e.prototype.initFight = function(t) {
void 0 === t && (t = 0);
this.addLayer(y.default.LAYER.MiniMapLayer);
this.addLayer(y.default.LAYER.NoticeInfoLayer);
this.addLayer(y.default.LAYER.BattleInitLayer, t);
};
e.prototype.setRectUnitHide = function(t, e, r, n, a, i) {
void 0 === i && (i = 0);
var o = this.searchUnitByRect(t, e, r, n, a);
o.length > 1 && this.sortUnits(o);
if (!(o.length < 1)) {
this.pause();
var s = L.createCoroutine();
T.ctrlUnitHide(s);
s.next({
delegate: this,
units: o,
helper: s,
flag: i,
func: this.resume.bind(this)
});
}
};
e.prototype.switchWeather = function(t, e) {
this.addLayer(y.default.LAYER.MenuLayer, {
round: this._round,
max_round: this._maxRound,
weather: this._weather,
switch_weather: t,
fn: e
});
this.setWeather(t);
switch (t) {
case g.WEATHER.QING:
this.notify(1, "晴天：法术恢复HP附加20%");
break;

case g.WEATHER.YIN:
this.notify(1, "阴天：中毒状态扣血增加5%");
break;

case g.WEATHER.FENG:
this.notify(1, "风天：移动力-1");
break;

case g.WEATHER.HAO_YU:
this.notify(1, "雨天：移动力-1，地形效果-5%，下限90");
break;

case g.WEATHER.XUE:
this.notify(1, "雪天：法术恢复HP降低20%");
}
};
i([ R(cc.Sprite) ], e.prototype, "map", void 0);
i([ R(cc.SpriteFrame) ], e.prototype, "areas", void 0);
i([ R(cc.ParticleAsset) ], e.prototype, "partic", void 0);
i([ R(cc.SpriteFrame) ], e.prototype, "particImg", void 0);
i([ R(cc.EffectAsset) ], e.prototype, "filterColor", void 0);
i([ R(cc.Material) ], e.prototype, "heighLight", void 0);
i([ R(cc.Material) ], e.prototype, "defMater", void 0);
i([ R(cc.SpriteFrame) ], e.prototype, "hpbars", void 0);
i([ R(cc.JsonAsset) ], e.prototype, "chuan", void 0);
i([ R(cc.Texture2D) ], e.prototype, "chuan_atlas", void 0);
i([ R(cc.JsonAsset) ], e.prototype, "BRAnime", void 0);
i([ R(cc.SpriteFrame) ], e.prototype, "qipao", void 0);
return i([ C ], e);
}(h.default);
r.default = P;
cc._RF.pop();
}, {
"./Battle": "Battle",
"./BattleConfg": "BattleConfg",
"./BattleUnit": "BattleUnit",
"./Config": "Config",
"./ControlScript": "ControlScript",
"./CoroutineHelper": "CoroutineHelper",
"./GLoger": "GLoger",
"./Instance": "Instance",
"./Manager": "Manager",
"./Model": "Model",
"./RControlScript": "RControlScript",
"./StageLayer": "StageLayer",
"./Tool": "Tool",
"./UIFrame": "UIFrame",
"./Unit": "Unit"
} ],
BattleSortLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "216b3c9VoRN6oeCvoGLGPi1", "BattleSortLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this, r = t.func, n = t.pos, a = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(a, function(t, r) {
2 == r && e.removeFromParent();
});
var i = this.seekNodeByName("menu");
i.setPosition(n);
for (var o = 0; o < 5; o++) {
var s = this.seekCompByName(cc.Button, "button1_" + o, i);
s.node.tag2 = o;
this.addTouchEventListener(s, function(t, n) {
if (2 == n) {
e.removeFromParent();
r && r(t.node.tag2);
}
});
}
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
BattleUnitInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "49645PsWfdB5bgEkybVgieL", "BattleUnitInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Model"), l = cc._decorator, u = l.ccclass, f = (l.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype._setpos = function(t) {
var e = this.convertToWorldSpaceAR(t), r = this.seekNodeByName("bg"), n = r.getContentSize(), a = cc.v2(e.x + 48 + n.width / 2, e.y - n.height / 2 + 48), i = this.node.getContentSize(), o = i.width / 2, s = i.height / 2, c = n.width / 2, l = n.height / 2;
-a.y + l > s && (a.y += n.height - 96);
a.x + c > o && (a.x -= n.width + 96);
a.y = Math.min(a.y, s - l);
a.y = Math.max(a.y, -(s - l));
r.position = cc.v3(a);
};
e.prototype.onCreate = function(t) {
var e = this, r = 1;
t.hasOwnProperty("flag") && (r = t.flag);
1 & r && this.createTime(function() {
e.removeFromParent();
}, 3, !0);
var n = t.unit, a = n.terrain();
this._setpos(n.node());
var i = this.seekNodeByName("bg"), o = n.unit(), l = Math.min(2, n.type()), u = c.default.EXP_LIMIT, f = o.exp(), _ = f;
_ == u && (_ = "MAX");
for (var h = [ o.name(), o.armName(), o.lv(), [ "我军", "友军", "敌军" ][l], c.default.instance().getTerrainName(a), 10 * n.getArmTerrain(a).effect + "%", _ ], p = [], d = 0; d < h.length; d++) {
var y = this.seekCompByName(cc.Label, "label" + d, i);
y.string = String(h[d]);
p.push(y);
}
for (var v = [ [ n.hp_cur(), n.hp() ], [ n.mp_cur(), n.mp() ] ], A = 0; A < 2; A++) {
var T = this.seekCompByName(cc.ProgressBar, "bg/p" + A), m = v[A];
T.progress = m[0] / m[1];
for (var E = 0; E < 2; E++) this.seekCompByName(cc.Label, "label" + E, T.node).string = String(m[E]);
}
var I = [ [ 12582912, 0, 0 ], [ 4208, 53488, 488824 ], [ 12670215, 15765536, 8411152 ] ][Math.min(2, l)];
p[0].node.getComponent(cc.LabelOutline).color = cc.color(I[0]);
p[3].node.color = cc.color(I[1]);
p[3].node.getComponent(cc.LabelOutline).color = cc.color(I[2]);
var g = l == s.UNIT_TYPE.MINE;
p[3].node.active = !g;
p[6].node.active = g;
g && f == u && (p[6].node.color = cc.color(0, 204, 255));
this.seekNodeByName("bg/labelx").active = g;
};
return i([ u ], e);
}(o.default));
r.default = f;
cc._RF.pop();
}, {
"./Config": "Config",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
BattleUnit: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "490c4ltrMVA3a7GBP6dNwbN", "BattleUnit");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = t("./Model"), a = t("./ControlScript"), i = t("./Battle"), o = t("./Config"), s = t("./Manager"), c = t("./Tool"), l = t("./Instance"), u = t("./BattleConfg"), f = t("./UIFrame"), _ = t("./GLoger"), h = t("./CoroutineHelper"), p = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, d = function() {
function t() {
this._rootNode = null;
this._mask_node = null;
this._node = null;
this._lastRefState = 0;
this._moveCount = 0;
this._lastDir = -1;
this._critN = 0;
this._type = o.UNIT_TYPE.MINE;
this._x = 0;
this._y = 0;
this._AI = u.AI.ZHU_DONG_CHU_JI;
this._targetId = -1;
this._targetX = -1;
this._targetY = -1;
this._control = !1;
this._status = {};
this._enabledRetreatInfo = !1;
this._belong = -1;
}
t.prototype.belong = function() {
return this._belong;
};
t.prototype.avatar = function() {
return this._avatar;
};
t.prototype.setOhterNodeVisible = function(t) {
var e, r;
try {
for (var n = p(this._rootNode.children), a = n.next(); !a.done; a = n.next()) {
var i = a.value, o = i.name;
"info" != o && "status" != o || (i.active = t);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
a && !a.done && (r = n.return) && r.call(n);
} finally {
if (e) throw e.error;
}
}
};
t.prototype.canAddExp = function() {
var t = !1;
do {
var e = this._battleLayer, r = this._unit;
if (e.isTrain()) {
var n = e.unitAvarageLv();
if (r.lv() >= n) {
e.notify(1, "训练模式下，" + r.name() + "无法获得经验，等级需小于" + n + " 级（我军等级最高三人的平均等级）");
break;
}
}
t = r.canAddExp();
} while (0);
return t;
};
t.prototype.healthState = function() {
var t = 0;
this._status.hasOwnProperty(u.BATTLE_UNIT_STATUS.MB_STATUS) && (t |= 2);
this._status.hasOwnProperty(u.BATTLE_UNIT_STATUS.FZ_STATUS) && (t |= 4);
this._status.hasOwnProperty(u.BATTLE_UNIT_STATUS.HL_STATUS) && (t |= 8);
this._status.hasOwnProperty(u.BATTLE_UNIT_STATUS.ZD_STATUS) && (t |= 16);
return t;
};
t.prototype.enabledRetreatTxt = function(t) {
this._enabledRetreatInfo = t;
};
t.prototype.save = function(t) {
t.id = this._unit.id();
t[String(o.UNIT_ATTR_NAME.INDEX)] = this._index;
t[String(o.UNIT_ATTR_NAME.DIR)] = this._dir;
t[String(o.UNIT_ATTR_NAME.X)] = this._x;
t[String(o.UNIT_ATTR_NAME.Y)] = this._y;
t[String(o.UNIT_ATTR_NAME.CUR_HP)] = this._hp;
t[String(o.UNIT_ATTR_NAME.CUR_MP)] = this._mp;
-1 != this._belong && (t.belong = this._belong);
t.s_avatar = this._avatar;
this._enabledRetreatInfo && (t.hideretreat_txt = !0);
this._type != o.UNIT_TYPE.MINE && (t.type = this._type);
this._AI != u.AI.ZHU_DONG_CHU_JI && (t.ai = this._AI);
-1 != this._targetId && (t.ai_id = this._targetId);
-1 != this._targetX && (t.ai_x = this._targetX);
-1 != this._targetY && (t.ai_y = this._targetY);
this.visible() || (t.visible = !1);
this._control && (t.ctrl = !0);
c.default.len(this._status) > 0 && (t.status = this._status);
this._add_attr && c.default.len(this._add_attr) > 0 && (t.add_attr = this._add_attr);
};
t.prototype.camp = function() {
return this._type;
};
t.createWithData = function(e, r, n, a) {
var i = new t();
i._unit = e;
i._battleLayer = r;
i._index = n[String(o.UNIT_ATTR_NAME.INDEX)];
n.hasOwnProperty("type") && (i._type = n.type);
i._dir = n[String(o.UNIT_ATTR_NAME.DIR)];
i._x = n[String(o.UNIT_ATTR_NAME.X)];
i._y = n[String(o.UNIT_ATTR_NAME.Y)];
i._hp = n[String(o.UNIT_ATTR_NAME.CUR_HP)];
i._mp = n[String(o.UNIT_ATTR_NAME.CUR_MP)];
n.hasOwnProperty("belong") && (i._belong = n.belong);
n.hasOwnProperty("hideretreat_txt") && (i._enabledRetreatInfo = n.hideretreat_txt);
n.hasOwnProperty("ai") && (i._AI = n.ai);
n.hasOwnProperty("ai_id") && (i._targetId = n.ai_id);
n.hasOwnProperty("ai_x") && (i._targetX = n.ai_x);
n.hasOwnProperty("ai_y") && (i._targetY = n.ai_y);
var s = !0;
n.hasOwnProperty("visible") && (s = n.visible);
n.hasOwnProperty("ctrl") && (i._control = n.ctrl);
n.hasOwnProperty("add_attr") && (i._add_attr = n.add_attr);
n.hasOwnProperty("status") && (i._status = n.status);
i._setAvater(r.map.node, n.s_avatar, a);
i.createInfoNode();
i._refHpBar();
i.setVisible(s);
if (i._rootNode.active) {
i.defaultAction(Math.max(0, i.dir()));
i.refStateAnime();
}
i._refProperty();
return i;
};
t.prototype._refProperty = function() {
var t, e, r = this.unit(), a = s.getManager().callPyScript("battle_unit", {
model: n.default.instance()
}, [ this ]);
a.hasOwnProperty("skills") && r.setExSkill(a.skills);
var i = {};
i[String(o.UNIT_ATTR_NAME.ATT)] = 0;
i[String(o.UNIT_ATTR_NAME.DEF)] = 0;
i[String(o.UNIT_ATTR_NAME.SPR)] = 0;
i[String(o.UNIT_ATTR_NAME.CRI)] = 0;
i[String(o.UNIT_ATTR_NAME.MOR)] = 0;
i[String(o.UNIT_ATTR_NAME.MOV)] = 0;
var c = a.attrs;
if (c) try {
for (var l = p(c), u = l.next(); !u.done; u = l.next()) {
var f = u.value, _ = String(f.i);
i.hasOwnProperty(_) && (i[_] += f.v);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
u && !u.done && (e = l.return) && e.call(l);
} finally {
if (t) throw t.error;
}
}
this._base_attr = i;
};
t.createWithIndex = function(e, r, n, a, i, s, c, l, u, f, _) {
var h = new t();
h._belong = f;
h._unit = e;
h._hp = h.hp();
h._mp = h.mp();
h._battleLayer = r;
h._index = n;
h._type = s;
h.setDirFast(l);
h._x = c.x;
h._y = c.y;
h.setCtrl(s == o.UNIT_TYPE.MINE);
h.enabledRetreatTxt(_);
h._setAvater(r.map.node, i, a);
h.createInfoNode();
h._refHpBar();
h.setVisible(u);
h.defaultAction();
h._refProperty();
return h;
};
t.prototype.lastDir = function() {
var t = this._lastDir;
this._lastDir = -1;
return t;
};
t.prototype.setCtrl = function(t) {
this._control = t;
this.notifyChange(u.NOTIFY_CHANGE_FLAG.CTRL);
};
t.prototype.control = function() {
return this._control;
};
t.prototype.setLastDir = function(t) {
-1 == this._lastDir && (this._lastDir = t);
};
t.prototype.moveSound = function() {
var t = n.default.instance().armData(this._unit.arm(), o.ARM_ATTR_NAME.MOVE_SOUND), e = [ o.SOUND_INDEX.MATISHEN, o.SOUND_INDEX.LUNZI, o.SOUND_INDEX.XINGZOU ];
return e[l.default.range(t, 0, e.length)];
};
t.prototype.moveSpeed = function() {
return n.default.instance().armData(this._unit.arm(), o.ARM_ATTR_NAME.MOVE_SPEED);
};
t.prototype.targetId = function() {
return this._targetId;
};
t.prototype.targetXPos = function() {
return this._targetX;
};
t.prototype.targetYPos = function() {
return this._targetY;
};
t.prototype.changeAvatar = function(t, e) {
var r, n, a, i;
if (this._avatar != t) {
this._avatar = t;
var o = this._node.getComponent(cc.Animation)._clips;
try {
for (var s = p(o), c = s.next(); !c.done; c = s.next()) {
var l = c.value.curveData.comps["cc.Sprite"].spriteFrame;
try {
for (var u = (a = void 0, p(l)), f = u.next(); !f.done; f = u.next()) {
var _ = f.value.value, h = Number(_.name), d = h >> 24 & 255, y = h >> 16 & 255, v = h >> 8 & 255, A = 255 & h;
_.setTexture(e[y], cc.rect(0, d * (A + 2) + 1, v, A), !1, cc.v2(0, 0), cc.size(v, A));
}
} catch (t) {
a = {
error: t
};
} finally {
try {
f && !f.done && (i = u.return) && i.call(u);
} finally {
if (a) throw a.error;
}
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
c && !c.done && (n = s.return) && n.call(s);
} finally {
if (r) throw r.error;
}
}
}
};
t.prototype._x1 = function(t) {
if ("juqiwuqi" == t) {
t = o.SOUND_INDEX.YUBEI_GUEN_QIANG;
do {
var e = this._unit.equip(o.ITEM_CATEGORY.WEAPONS);
if (!e) break;
t = e.effsound_XuLi();
} while (0);
}
this._battleLayer.playSoundEffect(t);
};
t.prototype._x3 = function(t) {
if (0 == t) this._rootNode.removeComponent(cc.Mask); else {
var e = this._rootNode.addComponent(cc.Mask);
e.type = cc.Mask.Type.RECT;
e.inverted = !1;
}
};
t.prototype._setAvater = function(t, e, r) {
var n = this;
if (this._avatar != e) {
this._avatar = e;
var a = new cc.Node();
this._rootNode = a;
a.parent = t;
a.setContentSize(48, 48);
var i = new cc.Node();
this._mask_node = i;
i.parent = a;
i.setContentSize(80, 80);
a = new cc.Node();
this._node = a;
a.parent = i;
a.setContentSize(64, 64);
var o = f.default.CreateAnime(a, this._battleLayer.BRAnime, r, [ 16448, 12336, 12336 ], 1, 3);
o.__cb1 = this._x1.bind(this);
o.__cb2 = function(t) {
do {
var e = a.getComponent(cc.Sprite);
if (0 == t) {
e.setMaterial(0, n._battleLayer.defMater);
break;
}
if (t >= 100) {
e.setMaterial(0, n._battleLayer.heighLight);
t -= 100;
}
e.getMaterial(0).setProperty("u_value", t / 10);
} while (0);
};
o.__cb3 = this._x3.bind(this);
o.__cb4 = function(t) {
"simple" == t ? o.node.getComponent(cc.Sprite).type = cc.Sprite.Type.SIMPLE : "filled" == t && (o.node.getComponent(cc.Sprite).type = cc.Sprite.Type.FILLED);
};
}
};
t.prototype.terrain = function() {
return this._terrain;
};
t.prototype.index = function() {
return this._index;
};
t.prototype.AI = function() {
return this._AI;
};
t.prototype.setAI = function(t, e, r, n) {
void 0 === e && (e = -1);
void 0 === r && (r = -1);
void 0 === n && (n = -1);
(t < 0 || t > u.AI.TAO_ZHI_ZHI_DING_DIAN) && (t = u.AI.ZHU_DONG_CHU_JI);
this._AI = t;
this._targetId = e;
this._targetX = r;
this._targetY = n;
};
t.prototype.dir = function() {
return this._dir;
};
t.prototype.hp_cur = function() {
return this._hp;
};
t.prototype.mp_cur = function() {
return this._mp;
};
t.prototype.hp_lose = function() {
return this.hp() - this.hp_cur();
};
t.prototype.mp_lose = function() {
return this.mp() - this.mp_cur();
};
t.prototype.addHpCur = function(t) {
this._hp = l.default.range(this._hp + t, 0, this._unit.hp());
this._refHpBar();
};
t.prototype.addMpCur = function(t) {
this._mp = l.default.range(this._mp + t, 0, this._unit.mp());
};
t.prototype._refHpBar = function() {
this._battleLayer.seekCompByName(cc.ProgressBar, "info/bar2", this._rootNode).progress = this.hp_cur() / this.hp();
};
t.prototype.setCurHp = function(t) {
var e = l.default.range(t, 0, this.hp());
if (this._hp != e) {
this._hp = e;
this._refHpBar();
}
};
t.prototype.setCurMp = function(t) {
this._mp = l.default.range(t, 0, this.mp());
};
t.prototype.stateInfo = function() {
for (var t = "", e = u.BATTLE_UNIT_STATUS.ATT_STATUS; e <= u.BATTLE_UNIT_STATUS.XD_STATUS; e++) {
var r = String(e);
if (this._status.hasOwnProperty(r)) {
var a = this._status[r], i = n.default.instance().stateExInfoByIdx(e);
do {
var o = i.name;
if (a.hasOwnProperty("lift")) if (0 == a.lift) o += "下降 "; else {
if (2 != a.lift) break;
o += "上升 ";
}
t += o + " ";
} while (0);
}
}
0 == t.length && (t = "正常");
return t;
};
t.prototype.isDying = function() {
return this.visible() && this.isDeath();
};
t.prototype.isExist = function() {
return this.visible() && !this.isDeath();
};
t.prototype.isDeath = function() {
return this.hp_cur() < 1;
};
t.prototype.isInAttackRange = function(t) {
return this.isInAttackRange2(t, this.hitareaIdx());
};
t.prototype.isInAttackRange2 = function(t, e) {
var r, a, i = !1;
do {
var o = n.default.instance().hitarea(e);
if (o.hasOwnProperty("all_screen")) {
i = !0;
break;
}
if (o.hasOwnProperty("self")) break;
if (o.hasOwnProperty("data")) {
var s = o.data, c = t.pos(), l = this.pos();
try {
for (var u = (r = void 0, p(s)), f = u.next(); !f.done; f = u.next()) {
var _ = f.value, h = _[0] + l.x, d = _[1] + l.y;
if (c.x == h && c.y == d) {
i = !0;
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
f && !f.done && (a = u.return) && a.call(u);
} finally {
if (r) throw r.error;
}
}
}
} while (0);
return i;
};
t.prototype.type = function(t) {
void 0 === t && (t = !1);
var e = this._type;
return !t && this.isMiShi() ? e < o.UNIT_TYPE.ENEMY ? o.UNIT_TYPE.AID : o.UNIT_TYPE.FRIEND : e;
};
t.prototype.isMine = function(t) {
void 0 === t && (t = !1);
return this.type(t) < o.UNIT_TYPE.ENEMY;
};
t.prototype.unit = function() {
return this._unit;
};
t.countBattleAvatar = function(e, r) {
return t.countBattleAvatar2(e, e.armPhase(), r);
};
t.countBattleAvatar2 = function(t, e, r) {
var a;
do {
var i = n.default.instance().fAvatarGroup(t.id());
if (i) {
a = i[Math.min(e, i.length - 1)];
break;
}
var s = n.default.instance().armData(t.arm(), o.ARM_ATTR_NAME.S_AVATAR_GROUP);
a = s[l.default.range(e, 0, s.length - 1)];
n.default.instance().armData(t.arm(), o.ARM_ATTR_NAME.ONLY_S_AVATAR) || (a += Math.min(2, r));
} while (0);
return a;
};
t.prototype.cloneNode = function() {
return cc.instantiate(this._node);
};
t.prototype.showHarmBar = function(t) {
do {
var e = void 0, r = 0, n = void 0, a = void 0;
if (t.hasOwnProperty("hp_add")) {
n = this.hp_cur();
a = this.hp();
e = t.hp_add;
r |= 1;
}
if (t.hasOwnProperty("mp_add")) {
n = this.mp_cur();
a = this.mp();
e = t.mp_add;
r |= 1;
}
t.hasOwnProperty("hit_rate") && (r |= 2);
if (0 == r) break;
if (1 & r) {
for (var i = [], o = 0; o < 3; o++) {
var s = this._battleLayer.seekCompByName(cc.ProgressBar, "info/bar" + o, this._rootNode);
i.push(s);
s.node.active = !1;
}
var c = void 0;
if (e >= 0) {
c = [ i[2], i[1] ];
e = Math.min(a - n, e);
} else {
c = [ i[0], i[2] ];
e = Math.max(-n, e);
}
for (var l = 0; l < 2; l++) {
(s = c[l]).node.active = !0;
s.progress = 0 == l ? n / a : (n + e) / a;
}
var u = this._battleLayer.seekCompByName(cc.Label, "info/label1", this._rootNode);
u.node.active = !0;
u.string = String(Math.abs(e));
}
if (2 & r) {
var f = this._battleLayer.seekCompByName(cc.Label, "info/label0", this._rootNode);
f.node.active = !0;
f.string = Math.floor(t.hit_rate) + "%";
}
} while (0);
};
t.prototype.terrainImpact = function(t) {
void 0 === t && (t = null);
var e, r = this._x, n = this._y;
if (t) {
this._x = t.x;
this._y = t.y;
}
do {
if (c = this._unit.skill(o.SKILL_TYPE.DUNZOU)) {
e = c.v;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + c.name + "】，所有地形适性强制变为" + e + "%", !1);
break;
}
t || (t = cc.v2(this.x(), this.y()));
var a = this._battleLayer.getBattleTerrain(t.x, t.y);
e = 10 * this.getArmTerrain(a).effect;
var i = this._unit.skill(o.SKILL_TYPE.LINGDI);
if (i) {
_.default.debug("xxxxxxxxxxxxxxxxx", i);
var s = 0;
i.hasOwnProperty("terrains") && -1 != i.terrains.indexOf(a) && (s |= 1);
if (1 & s && e < i.v) {
this._battleLayer.notify(3, this.unit().name() + " 发动【" + i.name + "】，地形适性强制变为" + i.v + "%", !1);
e = i.v;
}
}
} while (0);
if (this._battleLayer.weather() == u.WEATHER.HAO_YU) {
var c;
(c = this.unit().skill(o.SKILL_TYPE.NENGZHENG)) ? this._battleLayer.notify(3, this.unit().name() + " 发动【" + c.name + "】，大雨天气时保持地形", !1) : e = Math.max(90, e - 5);
}
var l = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.RLPD, 5);
if (l) {
var f = l.c;
l = l.v;
e = Math.max(l.v, e);
this._battleLayer.notify(2, this.unit().name() + "处于" + f.unit().name() + "的【" + l.name + "】光环内，地形适性至少" + l.v + "%", !1);
}
this._x = r;
this._y = n;
return e;
};
t.prototype.getArmTerrain = function(t) {
var e;
do {
var r = n.default.instance().armData(this._unit.arm(), o.ARM_ATTR_NAME.TERRAIN), a = String(t);
if (!r.hasOwnProperty(a)) {
e = {
effect: 10,
expend: 255
};
break;
}
var i = r[a];
e = {
expend: (65280 & i) >> 8,
effect: 255 & i
};
} while (0);
return e;
};
t.prototype.count_magic_hitRate = function(t, e) {
var r = 0;
do {
var a = this.unit().skill(o.SKILL_TYPE.SHENSUAN);
if (a) {
r = 100;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术必定命中", !1);
break;
}
if ((a = this.unit().skill(o.SKILL_TYPE.TIANXUAN)) && this.isMine() == this._battleLayer.curCamp() < o.UNIT_TYPE.ENEMY) {
r = 100;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，本方回合法术" + a.v + "%命中", !1);
break;
}
if (n.default.instance().magicData(e, o.MAGIC_ATTR_NAME.MAST_SUCC)) r = 100; else {
do {
var i = t.unit().skill(o.SKILL_TYPE.FSMY);
if (i) {
r = 0;
this._battleLayer.notify(3, t._unit.name() + " 发动【" + i.name + "】，使得法术无法命中自己", !1);
break;
}
var s = this.mor_final(), c = t.mor_final(), u = this.spr_final() + s, f = t.spr_final() + c;
if (u >= 2 * f) {
r = 100;
break;
}
if (u >= f) {
r = 10 * (u - f) / f + 90;
break;
}
if (u >= f / 2) {
r = 30 * (u - f / 2) / (f / 2) + 60;
break;
}
r = 30 * (u - f / 3) / (f / 3) + 30;
} while (0);
var _ = this.unit().skill(o.SKILL_TYPE.JINGMIAO);
if (_) {
var h = n.default.instance().magicData(e, o.MAGIC_ATTR_NAME.BELONG_CLASS);
if (-1 != _.magics_class.indexOf(h)) {
r += _.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + _.name + "】，法术命中率增加" + _.v + "%", !1);
}
}
if (_ = t.unit().skill(o.SKILL_TYPE.JDFSMZ)) {
r -= _.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + _.name + "】，法术命中减少" + _.v, !1);
}
r = l.default.range(Math.floor(r), 25, 100);
}
} while (0);
return r;
};
t.prototype.count_hitRate = function(t, e) {
var r = !1;
do {
var n = t.unit().skill(o.SKILL_TYPE.WUSHUANG);
if (n && this._battleLayer.curCamp() < o.UNIT_TYPE.ENEMY == t.isMine()) {
this._battleLayer.notify(3, t.unit().name() + " 发动【" + n.name + "】，本方阶段必不格挡", !1);
r = !0;
break;
}
if (e & u.ATTACK_FLAG.CRIT) {
var a = t.unit().skill(o.SKILL_TYPE.JINGGANG);
if (a) {
this._battleLayer.notify(3, t.unit().name() + " 发动【" + a.name + "】，格挡了致命一击", !1);
var i = this.unit().skill(o.SKILL_TYPE.HUXI);
if (!i) break;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + i.name + "】，无视了" + t.unit().name() + "的防暴击", !1);
}
}
if (e & u.ATTACK_FLAG.LIANJI) {
var s = t.unit().skill(o.SKILL_TYPE.WUWEI);
if (s) {
this._battleLayer.notify(3, t.unit().name() + " 发动【" + s.name + "】，格挡了连击", !1);
break;
}
}
r = c.default.random(0, 100) <= this.count_hitRate2(t);
} while (0);
return r;
};
t.prototype.status = function(t) {
var e = u.UNIT_STATUS_LIFT.NORMAL;
do {
var r = String(t);
if (!this._status.hasOwnProperty(r)) break;
e = t <= u.BATTLE_UNIT_STATUS.MOV_STATUS ? this._status[r].lift : u.UNIT_STATUS_LIFT.DOWN;
} while (0);
return e;
};
t.prototype.count_hitRate2 = function(t) {
var e = 0;
do {
var r = this.unit().skill(o.SKILL_TYPE.LIEGONG);
if (r) {
e = 100;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，攻击必中。", !1);
break;
}
if ((r = this.unit().skill(o.SKILL_TYPE.TIANXUAN)) && this.isMine() == this._battleLayer.curCamp() < o.UNIT_TYPE.ENEMY) {
e = 100;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，本方回合" + r.v + "%命中", !1);
break;
}
if (t.isHunLuan()) {
e = 100;
this._battleLayer.notify(3, t._unit.name() + " 混乱，100%被命中", !1);
break;
}
do {
var n = this.cri_final(), a = t.cri_final();
if (n >= 2 * a) {
e = 100;
break;
}
if (n >= a) {
e = 10 * (n - a) / a + 90;
break;
}
if (n >= a / 2) {
e = 30 * (n - a / 2) / (a / 2) + 60;
break;
}
e = 30 * (n - a / 3) / (a / 3) + 30;
} while (0);
if (r = t.unit().skill(o.SKILL_TYPE.YAOYAN)) {
e -= r.v;
this._battleLayer.notify(3, t._unit.name() + " 发动【" + r.name + "】，受到攻击时，减少攻击方的命中率" + r.v + "%", !1);
}
e = Math.floor(e);
} while (0);
this._battleLayer.notify(3, this.unit().name() + "攻击" + t.unit().name() + "的命中率为" + e + "%; 最低命中率为:25%", !1);
return Math.max(e, 25);
};
t.prototype.count_sjl = function(t) {
var e = 0;
do {
var r = this._unit.skill(o.SKILL_TYPE.GUIQI);
if (r) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，攻击必定双击", !1);
e = 100;
break;
}
var n = this.cri_final(), a = t.cri_final();
if (n >= 3 * a) {
e = 100;
break;
}
do {
if (n >= 2 * a) {
e = n / a;
e *= .8;
e -= 1.4;
e *= 100;
break;
}
if (n >= a) {
e = n / a;
e *= .18;
e -= .16;
e *= 100;
break;
}
} while (0);
if (r = this.unit().skill(o.SKILL_TYPE.FEN_XUN)) {
e += r.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，双击率增加" + r.v + "%", !1);
}
e = l.default.range(Math.floor(e), 0, 100);
} while (0);
return c.default.random(0, 100) <= e;
};
t.prototype.getMagicRate = function(t, e, r) {
void 0 === r && (r = 3);
var a = 100;
do {
if (!(1 & r)) break;
if (!(l = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.WEATHER_RATE))) break;
var i = String(this._battleLayer.weather());
if (!l.hasOwnProperty(i)) break;
a = l[i];
} while (0);
var s = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.BELONG_CLASS), c = 100;
do {
if (!(2 & r)) break;
if (s <= o.MAGIC_CLASS.TU && 0 == (n.default.instance().magicTerrain(e) & 1 << s)) {
c = 0;
break;
}
var l;
if (!(l = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.TERRAIN_RATE))) break;
i = String(e);
if (!l.hasOwnProperty(i)) break;
c = l[i];
} while (0);
do {
var u = this._unit.skill(o.SKILL_TYPE.HUANSHU);
if (!u) break;
var f = !1;
do {
var _ = 0;
if (u.hasOwnProperty("magics")) {
_ |= 1;
if (-1 != u.magics.indexOf(t)) {
f = !0;
break;
}
}
if (u.hasOwnProperty("magics_class")) {
_ |= 2;
if (-1 != u.magics_class.indexOf(s)) {
f = !0;
break;
}
}
0 == _ && (f = !0);
} while (0);
if (!f) break;
var h = 0;
u.hasOwnProperty("flag") && (h = u.flag);
if (1 & r && h & o.HUANSHU_FLAG.WEATHER && u.hasOwnProperty("weathers") && -1 == u.weathers.indexOf(this._battleLayer.weather())) break;
if (2 & r && h & o.HUANSHU_FLAG.TERRAIN && u.hasOwnProperty("terrains") && -1 == u.terrains.indexOf(e)) break;
1 & r && a < 1 && (a = u.hasOwnProperty("weather_rate") ? u.weather_rate : 100);
2 & r && c < 1 && (c = u.hasOwnProperty("terrain_rate") ? u.terrain_rate : 100);
} while (0);
return {
weather: a,
terrain: c
};
};
t.prototype.count_magicHarm = function(t, e) {
var r = 0, a = this.spr_final(), i = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.TYPE), s = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.NAME), c = e.pos(), l = this.getMagicRate(t, this._battleLayer.getBattleTerrain(c.x, c.y)), u = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.HARM_RATE) || 100;
switch (i) {
case o.MAGIC_TYPE.HUIFU_MP:
r = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.EXPEND_MP);
break;

case o.MAGIC_TYPE.HUIFU_HP:
var f = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.EFFECT) || 0, _ = Math.floor(a * u / 100) + f, h = 100, p = this._unit.skill(o.SKILL_TYPE.QUANYONG);
if (p) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + p.name + "】, '" + s + "'法术恢复能力增加" + p.v + "%", !1);
h += p.v;
}
r = Math.floor(_ * h / 100);
r = Math.floor(r * l.weather / 100);
r = Math.floor(r * l.terrain / 100);
this._battleLayer.notify(1, this._unit.name() + " 法术基础恢复:" + _ + "; 恢复比例:" + u + "%; 恢复加成:" + (h - 100) + "%; 天气适性:" + (l.weather - 100) + "%; 地形适性:" + (l.terrain - 100) + "%; 恢复效果:" + r, !1);
break;

case o.MAGIC_TYPE.GONG_HUO:
case o.MAGIC_TYPE.GONG_SHUI:
case o.MAGIC_TYPE.GONG_FENG:
case o.MAGIC_TYPE.GONG_DI:
case o.MAGIC_TYPE.LEI_JI:
case o.MAGIC_TYPE.XISHOU_MP:
case o.MAGIC_TYPE.XI_XUE:
case o.MAGIC_TYPE.ZHONGDU:
case o.MAGIC_TYPE.MABI:
var d = n.default.instance().magicData(t, o.MAGIC_ATTR_NAME.PO_JIA) || 0;
if (d < 1) {
var y = this.unit().skill(o.SKILL_TYPE.FSPJ);
if (y) {
d = y.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + y.name + "】, 法术攻击时无视精神差距，对目标造成破甲伤害", !1);
}
}
if (d > 0) {
f = Math.floor(e.hp() * (d / 1e3));
r = Math.min(d, f);
this._battleLayer.notify(3, this._unit.name() + " 对目标造成" + Math.floor(d / 10) + "%的法术破甲伤害(" + f + "); 最高伤害:" + d, !1);
break;
}
var v = Math.floor((a - e.spr_final()) / 3 + 25 + this.unit().lv()), A = Math.floor(v * u / 100), T = this._count_magic_rate(e, t), m = this._count_magic_add(e, t), E = n.default.instance().armData(e._unit.arm(), o.ARM_ATTR_NAME.MAGIC_HARM) || 100, I = Math.floor(A * E / 100);
I += m;
var g = Math.floor(I * T / 100), b = Math.floor(g * l.weather / 100), N = Math.floor(b * l.terrain / 100), L = 1;
this.isMine() || (L = Math.floor(this.unit().lv() * (n.default.instance().lv() + 1) * .2));
this._battleLayer.notify(1, this._unit.name() + "对" + e.unit().name() + "基础法术伤害为:" + v + "; 伤害系数:" + u + "%(" + A + "); 兵种适性:" + (E - 100) + "%(" + I + "); 伤害增加:" + m + "; 伤害加成:" + (T - 100) + "%(" + g + "); 天气适性:" + (l.weather - 100) + "%; 地形适性:" + (l.terrain - 100) + "%(" + N + "); 最低伤害:" + L, !1);
r = Math.max(L, N);
}
return r;
};
t.prototype._count_magic_add = function(t, e) {
var r = 0, a = this.unit().skill(o.SKILL_TYPE.GUIMOU);
if (a) {
var i = !1;
do {
if (a.hasOwnProperty("magics") && (i = -1 != a.magics.indexOf(e))) break;
if (a.hasOwnProperty("magics_class")) {
var s = n.default.instance().magicData(e, o.MAGIC_ATTR_NAME.BELONG_CLASS);
i = -1 != a.magics_class.indexOf(s);
}
} while (0);
if (i) {
var c = this._battleLayer.filterHitAreaUnit(this, a.hitarea, 8).length;
if (c > 0) {
var l = a.v * c;
r += l;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + l, !1);
}
}
}
return r;
};
t.prototype._count_magic_rate = function(t, e) {
var r = 100, a = this.unit().skill(o.SKILL_TYPE.CCFY);
if (a) {
var i = this._battleLayer.weather();
if (-1 == a.weathers.indexOf(i)) {
r += a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + a.v + "%", !1);
}
}
if (a = this._unit.skill(o.SKILL_TYPE.JINGWEI)) {
r += a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + a.v + "%", !1);
}
if (a = t.unit().skill(o.SKILL_TYPE.FAKANG)) {
r -= a.v;
this._battleLayer.notify(3, t._unit.name() + " 发动【" + a.name + "】，法术减伤" + a.v + "%", !1);
}
if (a = this.unit().skill(o.SKILL_TYPE.GUIDAO)) {
var s = !1;
do {
if (a.hasOwnProperty("magics") && (s = -1 != a.magics.indexOf(e))) break;
if (a.hasOwnProperty("magics_class")) {
var c = n.default.instance().magicData(e, o.MAGIC_ATTR_NAME.BELONG_CLASS);
s = -1 != a.magics_class.indexOf(c);
}
} while (0);
if (s) {
r += a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + a.v + "%", !1);
}
}
if (a = this._unit.skill(o.SKILL_TYPE.LRHY)) {
var l = !1;
a.hasOwnProperty("temp") && (l = a.temp);
if (l) {
r += a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + a.v + "%", !1);
}
}
do {
if (!(f = this._unit.skill(o.SKILL_TYPE.QUANCAI))) break;
var u = this._unit.equip(o.ITEM_CATEGORY.WEAPONS);
if (!u) break;
if (-1 != f.item1.indexOf(u.id()) || -1 != f.item2.indexOf(u.id())) {
r += f.v0;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + f.name + "】，法术增伤" + f.v0 + "%", !1);
}
} while (0);
do {
var f;
if (!(f = this._unit.skill(o.SKILL_TYPE.ZHUOYUE))) break;
var _ = 2 * (f.v1 - (5 - this._battleLayer.weather()) * f.v2);
if (_ < 1) break;
r += _;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + f.name + "】，法术增伤" + _ + "%", !1);
} while (0);
if (a = this.unit().skill(o.SKILL_TYPE.JINGMIAO)) {
var h = n.default.instance().magicData(e, o.MAGIC_ATTR_NAME.BELONG_CLASS);
if (-1 != a.magics_class.indexOf(h)) {
r += a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + a.v + "%", !1);
}
}
do {
if (!(a = this.unit().skill(o.SKILL_TYPE.MAIDONG))) break;
if (this.hp_cur() < Math.floor(this.mp() / 2)) break;
r += a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，法术增伤" + a.v + "%", !1);
} while (0);
if (a = this._battleLayer.testGuangHuan(t, o.SKILL_TYPE.JUNHUENG, 5)) {
var p = a.c;
r -= (a = a.v).v;
this._battleLayer.notify(3, t.unit().name() + " 处于" + p.unit().name() + "的【" + a.name + "】光环内，法术减伤" + a.v + "%", !1);
}
return r;
};
t.prototype.x = function() {
return this._x;
};
t.prototype.y = function() {
return this._y;
};
t.prototype.pos = function() {
return cc.v2(this._x, this._y);
};
t.prototype._count_base_harm = function(t) {
var e = this.terrainImpact(), r = t.terrainImpact(), n = this.unit().skill(o.SKILL_TYPE.WEIYA);
if (n) {
r = Math.max(n.v1, r - n.v);
this._battleLayer.notify(3, this.unit().name() + " 发动【" + n.name + "】，" + t.unit().name() + "地形适性减少" + n.v + "%; 最低适性" + n.v1 + "%; (" + r + ")", !1);
}
var a = 0, i = t.unit().skill(o.SKILL_TYPE.BISHI);
if (i) {
a -= i.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + i.name + "】，" + this.unit().name() + "攻击力减少" + i.v + "%", !1);
}
var s = this.att_final(a), c = Math.floor(s * e / 100);
100 != e && this._battleLayer.notify(3, this.unit().name() + " 地形适性" + (e - 100) + "%; 攻击力为: (" + c + ")", !1);
a = 0;
if (i = this.unit().skill(o.SKILL_TYPE.JIE_WEI)) {
a -= i.v;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + i.name + "】，" + t.unit().name() + "防御力减少" + i.v + "%", !1);
}
var l = t.def_final(a), u = Math.floor(l * r / 100);
100 != r && this._battleLayer.notify(3, t.unit().name() + " 地形适性" + (r - 100) + "%; 防御力为：(" + u + ")", !1);
return Math.floor((c - u) / 2) + 25 + this.unit().lv();
};
t.prototype._count_atk_bzsx = function(t) {
var e = 100;
do {
var r = this.unit().skill(o.SKILL_TYPE.JDKZ);
if (r) {
e = 100 + r.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，" + this._unit.name() + "攻击" + t._unit.name() + "，兵种克制为" + (100 + r.v) + "%", !1);
break;
}
if (r = t.unit().skill(o.SKILL_TYPE.JDKZ)) {
e = 100 - r.v;
this._battleLayer.notify(3, t._unit.name() + " 发动【" + r.name + "】，" + this._unit.name() + "攻击" + t._unit.name() + "，兵种克制为" + (100 - r.v) + "%", !1);
break;
}
var a = n.default.instance().armData(this._unit.arm(), o.ARM_ATTR_NAME.ARM_RESTRAIN);
if (null != a) {
var i = String(t.unit().armCategory());
if (!a.hasOwnProperty(i)) break;
100 != (e = a[i]) && this._battleLayer.notify(2, this._unit.name() + "攻击" + t._unit.name() + "，兵种克制为" + (e - 100) + "%", !1);
}
} while (0);
return e;
};
t.prototype.distance = function(t) {
var e = this.pos(), r = t.pos();
return Math.abs(e.x - r.x) + Math.abs(e.y - r.y);
};
t.prototype._count_atk_harm_bonus = function(t, e) {
var r, a, i = 100;
if (t.isHunLuan()) {
i += 10;
this._battleLayer.notify(3, "由于" + t.unit().name() + "混乱中，攻击增伤10%", !1);
}
if (e & u.ATTACK_FLAG.WEIGONG) {
var s = this._battleLayer.unit_attack;
do {
if (s == this) {
var c = s.unit().skill(o.SKILL_TYPE.ZHANGSHI);
if (c) {
i += c.v;
this._battleLayer.notify(3, s.unit().name() + " 发动【" + c.name + "】，" + this._unit.name() + "围攻增伤" + c.v + "%", !1);
break;
}
}
var l = s.unit().skill(o.SKILL_TYPE.HEJI);
if (l) {
i += l.v;
this._battleLayer.notify(3, s.unit().name() + " 发动【" + l.name + "】，" + this._unit.name() + "围攻伤害" + l.v + "%", !1);
}
} while (0);
}
var f, _, h = this._unit.skill(o.SKILL_TYPE.QIANGGONG);
if (h) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
}
if (h = this._unit.skill(o.SKILL_TYPE.CCFY)) {
var d = this._battleLayer.weather();
if (-1 != h.weathers.indexOf(d)) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
}
}
if (h = this._unit.skill(o.SKILL_TYPE.HUNU)) {
for (var y = !1, v = u.BATTLE_UNIT_STATUS.ZD_STATUS; v <= u.BATTLE_UNIT_STATUS.HL_STATUS; v++) if (this.status(h) != u.UNIT_STATUS_LIFT.NORMAL) {
y = !0;
break;
}
if (y) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
}
}
if (h = this._unit.skill(o.SKILL_TYPE.JFGJ)) {
var A = Math.floor((14 - t.mov_final()) * h.v);
i += A;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + A + "%", !1);
}
if ((h = this._unit.skill(o.SKILL_TYPE.JUMA)) && n.default.instance().armData(t.unit().arm(), o.ARM_ATTR_NAME.RIDE)) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
}
if (h = this._unit.skill(o.SKILL_TYPE.JUMIE)) {
var T = this.pos(), m = t.pos(), E = Math.abs(T.x - m.x) + Math.abs(T.y - m.y), I = h.v2 + (h.v1 - E) * h.v0;
i += I;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + I + "%", !1);
}
if ((h = this._unit.skill(o.SKILL_TYPE.QILING)) && 0 == this._battleLayer.filterHitAreaUnit(t, h.hitarea, 13).length) {
var g = h.v;
i += g;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + g + "%", !1);
}
if (h = this._unit.skill(o.SKILL_TYPE.HWYX)) {
var b = 0;
h.hasOwnProperty("temp") && (b = h.temp);
if (0 == b) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
}
}
if (h = this._unit.skill(o.SKILL_TYPE.LRHY)) {
b = !1;
h.hasOwnProperty("temp") && (b = h.temp);
if (!b) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
}
}
if (h = this.unit().skill(o.SKILL_TYPE.BADAO)) {
T = this.pos(), m = t.pos();
if (T.x == m.x || T.y == m.y) {
i += h.v;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + h.name + "】，直线方向攻击增伤" + h.v + "%", !1);
}
}
if ((h = this.unit().skill(o.SKILL_TYPE.GSDN)) && !this.isInAttackRange2(t, h.hitarea)) {
this._battleLayer.notify(3, this.unit().name() + " 发动【" + h.name + "】，远距攻击增伤" + h.v + "%", !1);
i += h.v;
}
if ((h = this.unit().skill(o.SKILL_TYPE.ROUBO)) && this.isInAttackRange2(t, h.hitarea)) {
this._battleLayer.notify(3, this.unit().name() + " 发动【" + h.name + "】，近距攻击增伤" + h.v + "%", !1);
i += h.v;
}
if (h = this.unit().skill(o.SKILL_TYPE.SHENWEI)) {
var N = this.distance(t) * h.v;
i += N;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + h.name + "】，攻击增伤" + N + "%", !1);
}
do {
if (!(h = this._unit.skill(o.SKILL_TYPE.HMGJ))) break;
if (e & (u.ATTACK_FLAG.FZGJ | u.ATTACK_FLAG.YDGJ)) {
this._battleLayer.notify(1, this._unit.name() + " 奋战攻击、引导攻击无法发动【" + h.name + "】", !1);
break;
}
var L = h.v, S = "已转向";
if (0 == (e & u.ATTACK_FLAG.CHANGE_DIR)) {
L = Math.floor(L / 2);
S = "未转向，伤害减半";
}
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，" + S + "，攻击增伤" + L + "%", !1);
i += L;
} while (0);
do {
if (!(h = this._unit.skill(o.SKILL_TYPE.TJGJ))) break;
if (e & u.ATTACK_FLAG.HAVE_CT) break;
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，无可穿透单位时，攻击增伤" + h.v + "%", !1);
} while (0);
do {
if (!(h = this._unit.skill(o.SKILL_TYPE.WUWEI2))) break;
var U = t.hp(), O = t.hp_cur();
if (!(O < Math.floor(U * h.v1 / 100) || O > Math.floor(U * h.v2 / 100))) break;
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v + "%", !1);
} while (0);
do {
var M = this.unit().skill(o.SKILL_TYPE.TPGJ), C = t.unit().skill(o.SKILL_TYPE.LBWB);
if (!M && !C) break;
var R = t.canBack(this.pos());
if (M) {
var P = M.v, x = "不可后退";
if (R) {
x = "可后退，伤害减半";
P = Math.floor(P / 2);
}
this._battleLayer.notify(3, this.unit().name() + " 发动【" + M.name + "】，" + t.unit().name() + x + "，攻击增伤" + P + "%", !1);
i += P;
}
if (C && R) {
this._battleLayer.notify(3, t.unit().name() + " 发动【" + C.name + "】，可后退，攻击减伤" + C.v1 + "%", !1);
i -= C.v1;
}
} while (0);
if (h = this._unit.skill(o.SKILL_TYPE.WUBIAN)) {
T = this.pos(), m = t.pos();
if ((T.x == m.x || T.y == m.y) && this.distance(t) < 3) {
i += h.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，加强四向2格，攻击增伤" + h.v + "%", !1);
}
}
do {
if (!(h = this._unit.skill(o.SKILL_TYPE.CFGJ))) break;
if (!h.hasOwnProperty("temp")) break;
if (0 == (e & u.ATTACK_FLAG.ZHUDONG)) {
this._battleLayer.notify(3, this._unit.name() + " 非主动攻击无法发动【" + h.name + "】", !1);
break;
}
if (e & (u.ATTACK_FLAG.YDGJ | u.ATTACK_FLAG.FZGJ)) {
this._battleLayer.notify(3, this._unit.name() + " 奋战攻击、引导攻击时无法发动【" + h.name + "】", !1);
break;
}
var k = h.v, w = h.temp;
if (w > 1) {
k *= w - 1;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】, 移动距离为" + (w - 1) + ", 攻击增伤" + k + "%", !1);
var G = t.unit().skill(o.SKILL_TYPE.TAZHENG);
if (G) {
var B = Math.min(G.v0, (w - 1) * G.v1);
k = Math.max(0, k - B);
this._battleLayer.notify(3, t._unit.name() + " 发动【" + G.name + "】，反冲锋攻击减伤" + B + "%(" + k + ")", !1);
}
i += k;
}
} while (0);
do {
var D = this._unit.skill(o.SKILL_TYPE.KUANG_ZHAN);
if (!D) break;
if (e & u.ATTACK_FLAG.ZHUDONG && !(e & u.ATTACK_FLAG.CTGJ)) {
var H = t.unit().id();
if (D.hasOwnProperty("temp") && (4294901760 & (b = D.temp)) >> 16 != H) {
delete D.temp;
this._battleLayer.notify(2, this.unit().name() + "由于改变了主动攻击目标，【" + D.name + "】被重置", !1);
}
if (!D.hasOwnProperty("temp")) {
D.temp = H << 16;
break;
}
var F = 65535 & (b = D.temp);
if (F < D.v0) {
F++;
D.temp = H << 16 | F;
this._battleLayer.notify(3, this.unit().name() + "主动攻击目标和上次相同，【" + D.name + "】效果叠加(" + F + "/" + D.v0 + ")", !1);
}
}
if (!D.hasOwnProperty("temp")) break;
var Y = 65535 & D.temp;
if (Y < 1) break;
var j = D.v2;
Y > 1 && (j += (Y - 1) * D.v1);
i += j;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + D.name + "】，攻击增伤" + j + "%", !1);
} while (0);
h = this._unit.skill(o.SKILL_TYPE.XUSHI);
do {
if (!h) break;
if (!h.hasOwnProperty("temp")) break;
var J = h.temp * h.v;
i += J;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + J + "%", !1);
} while (0);
do {
if (!(h = this._unit.skill(o.SKILL_TYPE.QUANCAI))) break;
var K = this._unit.equip(o.ITEM_CATEGORY.WEAPONS);
if (!K) break;
if (-1 != h.item1.indexOf(K.id())) break;
i += h.v1;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + h.v1 + "%", !1);
} while (0);
do {
if (!(h = this._unit.skill(o.SKILL_TYPE.NIZHAN))) break;
var W = this.mp_cur() > 0 ? h.v1 : h.v0;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + h.name + "】，攻击增伤" + W + "%", !1);
i += W;
} while (0);
if (h = t.unit().skill(o.SKILL_TYPE.BUQU)) {
var X = 100 - Math.floor(this.hp_cur() / this.hp() * 100);
i -= X;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，攻击减伤" + X + "%", !1);
}
if (h = t.unit().skill(o.SKILL_TYPE.JIANGU)) {
i -= h.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，攻击减伤" + h.v + "%", !1);
}
if (h = t.unit().skill(o.SKILL_TYPE.JUANWU)) {
T = this.pos(), m = t.pos();
if (1 == Math.abs(T.x - m.x) && 1 == Math.abs(T.y - m.y)) {
i -= h.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，攻击攻击减伤" + h.v + "%", !1);
}
}
if (h = t.unit().skill(o.SKILL_TYPE.POSHI)) {
T = this.pos(), m = t.pos(), y = !1;
var Z = n.default.instance().hitareaPoints(h.hitarea);
try {
for (var V = p(Z), Q = V.next(); !Q.done; Q = V.next()) {
var z = Q.value, q = T.x + z[0], $ = T.y + z[1];
if (q == m.x && $ == m.y) {
y = !0;
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
Q && !Q.done && (a = V.return) && a.call(V);
} finally {
if (r) throw r.error;
}
}
if (!y) {
i -= h.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，远距攻击减伤" + h.v + "%", !1);
}
}
if ((h = t.unit().skill(o.SKILL_TYPE.TIEQI)) && n.default.instance().armData(this._unit.arm(), o.ARM_ATTR_NAME.REMOTE_ARM)) {
i -= h.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，远程攻击减伤" + h.v + "%", !1);
}
if (h = t.unit().skill(o.SKILL_TYPE.ZHONGZHUANG)) {
do {
var tt = this.countDir(t), et = t.dir();
if (tt == et) {
_ = Math.floor(h.v / 3);
f = "背面";
break;
}
if (2 == Math.abs(tt - et)) {
_ = h.v;
f = "正面";
break;
}
f = "侧面";
_ = Math.floor(2 * h.v / 3);
} while (0);
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，被" + f + "攻击减伤" + _ + "%", !1);
i -= _;
}
if (h = t.unit().skill(o.SKILL_TYPE.HWYX)) {
b = 0;
h.hasOwnProperty("temp") && (b = h.temp);
if (1 == b) {
i -= h.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，攻击减伤" + h.v + "%", !1);
}
}
if (h = t.unit().skill(o.SKILL_TYPE.FANGZHEN)) {
T = this.pos(), m = t.pos();
if (T.x == m.x || T.y == m.y) {
i -= h.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + h.name + "】，直线方向减伤" + h.v + "%", !1);
}
}
return i;
};
t.prototype._count_atk_harm_add = function(t) {
var e, r, a = 0, i = this._unit.skill(o.SKILL_TYPE.JDGJ);
if (i) {
var s = this.pos(), c = 0, l = n.default.instance().hitareaPoints(i.hitarea);
try {
for (var u = p(l), f = u.next(); !f.done; f = u.next()) {
var _ = f.value;
this._battleLayer.searchUnitByPos(s.x + _[0], s.y + _[1], 1) && c++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
f && !f.done && (r = u.return) && r.call(u);
} finally {
if (e) throw e.error;
}
}
if (c > 0) {
a += h = i.v * c;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击增伤" + h, !1);
}
}
if (i = this._unit.skill(o.SKILL_TYPE.CUIXIN)) {
a += i.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击增伤" + i.v, !1);
}
if (i = this._unit.skill(o.SKILL_TYPE.BIAOHAN)) {
a += h = Math.floor(this.hp() * i.v / 100);
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击增伤" + h, !1);
}
if ((i = this._unit.skill(o.SKILL_TYPE.DIFA)) && (h = Math.floor(t.mp() * i.v / 100)) > 0) {
a += h;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击增伤" + h, !1);
}
if (i = this._unit.skill(o.SKILL_TYPE.HUANGJIAN)) {
var h;
a += h = i.v - this.terrainImpact();
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击增伤" + h, !1);
}
return a;
};
t.prototype._count_atk_crit = function(t, e) {
var r = 100;
if (e & u.ATTACK_FLAG.CRIT) {
this._battleLayer.notify(1, this._unit.name() + "暴击，攻击增伤50%", !1);
r += 50;
}
if (e & u.ATTACK_FLAG.FAN_JI) {
var n = this.unit().skill(o.SKILL_TYPE.JINGWU);
if (n) this._battleLayer.notify(3, this._unit.name() + " 发动【" + n.name + "】，反击不减伤", !1); else {
this._battleLayer.notify(1, this._unit.name() + " 反击，攻击减伤25%", !1);
r -= 25;
}
var a = this._unit.skill(o.SKILL_TYPE.FANSHI);
if (a && a.hasOwnProperty("temp")) {
delete a.temp;
var i = a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，攻击增伤" + i + "%", !1);
r += i;
}
}
if (e & u.ATTACK_FLAG.LIANJI) {
this._battleLayer.notify(1, this._unit.name() + "连击，攻击减伤25%", !1);
r -= 25;
}
if (e & u.ATTACK_FLAG.CTGJ) {
this._battleLayer.notify(1, this._unit.name() + "穿透攻击" + t.unit().name() + "，攻击减伤20%", !1);
r -= 20;
}
do {
if (!(i = this._unit.skill(o.SKILL_TYPE.TXGJ))) break;
if (e & (u.ATTACK_FLAG.FZGJ | u.ATTACK_FLAG.YDGJ)) {
this._battleLayer.notify(1, this._unit.name() + " 引导攻击、奋战攻击无法发动【" + i.name + "】", !1);
break;
}
var s = void 0, c = void 0;
do {
var l = this.countDir(t), f = t.dir();
if (l == f) {
c = i.v;
s = "背面";
break;
}
if (2 == Math.abs(l - f)) {
c = Math.floor(.5 * i.v);
s = "正面";
break;
}
s = "侧面";
c = Math.floor(.75 * i.v);
} while (0);
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击" + s + "伤害加成" + c + "%", !1);
r += c;
} while (0);
return r;
};
t.prototype.count_attackHarm = function(t, e) {
var r = 0;
do {
var a = t.unit().skill(o.SKILL_TYPE.WUSHUANG);
if (a && this._battleLayer.curCamp() < o.UNIT_TYPE.ENEMY == t.isMine()) {
r = a.v;
this._battleLayer.notify(3, t.unit().name() + " 发动【" + a.name + "】，本方阶段，受到伤害强制为" + a.v, !1);
break;
}
r = this._count_base_harm(t);
var i = this._count_atk_bzsx(t), s = this._count_atk_harm_bonus(t, e), c = this._count_atk_harm_add(t), l = this._count_atk_crit(t, e), u = r;
r = Math.floor(r * i / 100);
r = Math.floor(r * s / 100);
r += c;
if ((a = this._unit.skill(o.SKILL_TYPE.PJGJ)) && r < a.v) {
r = a.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】,将该伤害强制转变为" + a.v, !1);
}
var f = t.unit().skill(o.SKILL_TYPE.JIANWEN);
if (f && r > f.v) {
this._battleLayer.notify(3, t.unit().name() + " 发动【" + f.name + "】，伤害从" + r + "降低为" + f.v, !1);
r = f.v;
}
var _ = r;
r = Math.floor(r * l / 100);
var h = 1;
if (!this.isMine()) {
var p = 20 * (n.default.instance().lv() + 2);
h = Math.max(1, Math.floor(this.unit().lv() * p / 100));
}
this._battleLayer.notify(1, this._unit.name() + "攻击" + t.unit().name() + "(" + u + "); 兵种适性" + (i - 100) + "%; 伤害加成:" + (s - 100) + "%; 增伤:" + c + "(" + _ + "); 特攻加成:" + (l - 100) + "%(" + r + "); 最低伤害为:" + h, !1);
r = Math.max(h, r);
var d = this.unit().skill(o.SKILL_TYPE.RZGJ);
if (!d) break;
r = Math.min(t.hp_cur() - 1, r);
this._battleLayer.notify(3, this._unit.name() + " 发动【" + d.name + "】,至少给敌人留 1 血", !1);
} while (0);
return r;
};
t.prototype._attr = function(t) {
var e = 0;
do {
if (!this._add_attr) break;
var r = String(t);
if (!this._add_attr.hasOwnProperty(r)) break;
e = this._add_attr[r];
} while (0);
return e;
};
t.prototype._addAttr = function(t, e) {
this._add_attr || (this._add_attr = {});
var r = String(t);
this._add_attr.hasOwnProperty(r) || (this._add_attr[r] = 0);
this._add_attr[r] += e;
0 == this._add_attr[r] && delete this._add_attr[r];
c.default.len(this._add_attr) < 1 && (this._add_attr = void 0);
};
t.prototype.att_base = function() {
return this._unit.att() + this._base_attr[String(o.UNIT_ATTR_NAME.ATT)] + this._attr(o.UNIT_ATTR_NAME.ATT);
};
t.prototype.def_base = function() {
return this.unit().def1() + this._base_attr[String(o.UNIT_ATTR_NAME.DEF)] + this._attr(o.UNIT_ATTR_NAME.DEF);
};
t.prototype.spr_base = function() {
return this.unit().spr() + this._base_attr[String(o.UNIT_ATTR_NAME.SPR)] + this._attr(o.UNIT_ATTR_NAME.SPR);
};
t.prototype.cri_base = function() {
return this.unit().cri() + this._base_attr[String(o.UNIT_ATTR_NAME.CRI)] + this._attr(o.UNIT_ATTR_NAME.CRI);
};
t.prototype.mor_base = function() {
return this.unit().mor() + this._base_attr[String(o.UNIT_ATTR_NAME.MOR)] + this._attr(o.UNIT_ATTR_NAME.MOR);
};
t.prototype.mov_base = function() {
return this.unit().mov() + this._base_attr[String(o.UNIT_ATTR_NAME.MOV)];
};
t.prototype.att = function() {
var t = 0, e = this.status(u.BATTLE_UNIT_STATUS.ATT_STATUS);
if (e == u.UNIT_STATUS_LIFT.UP) {
t += 10;
this._battleLayer.notify(3, this._unit.name() + "攻击力提升，增加10%", !1);
} else if (e == u.UNIT_STATUS_LIFT.DOWN) {
t -= 7;
this._battleLayer.notify(3, this._unit.name() + "攻击力降低，减少7%", !1);
}
var r = this.att_base();
0 != t && (r = Math.max(0, Math.floor(r * (t + 100) / 100)));
return r;
};
t.prototype.def = function() {
var t = 0, e = this.status(u.BATTLE_UNIT_STATUS.DEF_STATUS);
if (e == u.UNIT_STATUS_LIFT.UP) {
t += 10;
this._battleLayer.notify(3, this._unit.name() + "防御力提升，增加10%", !1);
} else if (e == u.UNIT_STATUS_LIFT.DOWN) {
t -= 10;
this._battleLayer.notify(3, this._unit.name() + "防御力降低，减少10%", !1);
}
var r = this.def_base();
0 != t && (r = Math.max(0, Math.floor(r * (t + 100) / 100)));
return r;
};
t.prototype.spr = function() {
var t = 0, e = this.status(u.BATTLE_UNIT_STATUS.SPR_STATUS);
if (e == u.UNIT_STATUS_LIFT.UP) {
t += 20;
this._battleLayer.notify(3, this._unit.name() + "精神力提升，增加20%", !1);
} else if (e == u.UNIT_STATUS_LIFT.DOWN) {
t -= 20;
this._battleLayer.notify(3, this._unit.name() + "精神力降低，减少20%", !1);
}
var r = this.spr_base();
0 != t && (r = Math.max(0, Math.floor(r * (t + 100) / 100)));
return r;
};
t.prototype.cri = function() {
var t = 0, e = this.status(u.BATTLE_UNIT_STATUS.CRI_STATUS);
if (e == u.UNIT_STATUS_LIFT.UP) {
t += 20;
this._battleLayer.notify(3, this._unit.name() + "爆发力提升，增加20%", !1);
} else if (e == u.UNIT_STATUS_LIFT.DOWN) {
t -= 20;
this._battleLayer.notify(3, this._unit.name() + "爆发力降低，减少20%", !1);
}
var r = this.cri_base();
0 != t && (r = Math.max(0, Math.floor(r * (t + 100) / 100)));
return r;
};
t.prototype.mor = function() {
var t = 0, e = this.status(u.BATTLE_UNIT_STATUS.MOR_STATUS);
if (e == u.UNIT_STATUS_LIFT.UP) {
t += 20;
this._battleLayer.notify(3, this._unit.name() + "士气提升，增加20%", !1);
} else if (e == u.UNIT_STATUS_LIFT.DOWN) {
t -= 20;
this._battleLayer.notify(3, this._unit.name() + "士气降低，减少20%", !1);
}
var r = this.mor_base();
0 != t && (r = Math.max(0, Math.floor(r * (t + 100) / 100)));
return r;
};
t.prototype.mov = function() {
var t = 0, e = this.status(u.BATTLE_UNIT_STATUS.MOV_STATUS);
if (e == u.UNIT_STATUS_LIFT.UP) {
this._battleLayer.notify(3, this._unit.name() + "移动力提升，增加2", !1);
t += 2;
} else if (e == u.UNIT_STATUS_LIFT.DOWN) {
this._battleLayer.notify(3, this._unit.name() + "移动力降低，减少2", !1);
t -= 2;
}
var r = this.mov_base();
0 != t && (r += t);
return r;
};
t.prototype.att_final = function(t) {
var e, r, a = 0, i = this._unit.skill(o.SKILL_TYPE.HHGJ);
if (i) do {
var s = 0;
i.hasOwnProperty("temp") && (s = i.temp);
if (s < 1) break;
var c = i.v3 * s;
a += c;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + c, !1);
} while (0);
if ((i = this._unit.skill(o.SKILL_TYPE.FANGYUAN)) && this._battleLayer.curCamp() == Math.min(this.type(), 2)) {
a += i.v1;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + i.v1, !1);
}
if (i = this._unit.skill(o.SKILL_TYPE.NIFAN)) {
var l = this.mp_cur();
if (l > 0) {
a += l;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + l, !1);
}
}
if (i = this._unit.skill(o.SKILL_TYPE.ZHENGDANG)) do {
s = 0;
i.hasOwnProperty("temp") && (s = i.temp);
if (s < 1) break;
var u = i.v * s;
a += u;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + u, !1);
} while (0);
if (i = this._unit.skill(o.SKILL_TYPE.JIANG)) {
a += i.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + i.v, !1);
}
do {
if (!(i = this._unit.skill(o.SKILL_TYPE.ZHANGCHI))) break;
if (this.hp_cur() < Math.floor(this.hp() / 2)) break;
a += i.v1;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + i.v1, !1);
} while (0);
if (i = this._unit.skill(o.SKILL_TYPE.SGGW)) {
var f = 10 - Math.floor(10 * this.hp_cur() / this.hp());
t += f = i.v - f;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + f + "%", !1);
}
do {
var _ = this._unit.skill(o.SKILL_TYPE.ZHUOYUE);
if (!_) break;
if ((L = _.v1 - this._battleLayer.weather() * _.v2) < 1) break;
t += L;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + _.name + "】，攻击力增加" + L + "%", !1);
} while (0);
if (i = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.ZCCZ, 5)) {
var h = i.c;
t += (i = i.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + h.unit().name() + "的【" + i.name + "】光环内，攻击力增加" + i.v + "%", !1);
}
do {
if (!(i = this._unit.skill(o.SKILL_TYPE.MAIDONG))) break;
if (this.mp_cur() >= Math.floor(this.mp() / 2)) break;
t += i.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + i.v + "%", !1);
} while (0);
if (i = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.ZCCZ, 6)) {
h = i.c;
t -= (i = i.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + h.unit().name() + "【" + i.name + "】光环内，攻击力减少" + i.v + "%", !1);
}
var d = this._unit.skill(o.SKILL_TYPE.YINGHUN);
if (d && this.mp_cur() > 0) {
t += d.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + d.name + "】，攻击力增加" + d.v + "%", !1);
}
if (d = this.unit().skill(o.SKILL_TYPE.YFDG)) {
var y = this.isMine(), v = !1, A = this.pos(), T = n.default.instance().hitareaPoints(d.hitarea);
try {
for (var m = p(T), E = m.next(); !E.done; E = m.next()) {
var I = E.value, g = this._battleLayer.searchUnitByPos(A.x + I[0], A.y + I[1], 1);
if (g && g.isMine() == y) {
v = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
E && !E.done && (r = m.return) && r.call(m);
} finally {
if (e) throw e.error;
}
}
var b = d.v, N = "身边无友军";
if (v) {
N = "身边存在友军，减半";
b = Math.floor(b / 2);
}
t += b;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + d.name + "】, " + N + ", 攻击力增加" + b + "%", !1);
}
do {
if (!(i = this._unit.skill(o.SKILL_TYPE.XIONGWEI))) break;
var L;
if ((L = (10 - Math.floor(this.hp_cur() / this.hp() * 10)) * i.v) < 1) break;
t += L;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + i.name + "】，攻击力增加" + L + "%", !1);
} while (0);
var S = this.att(), U = S;
if (0 != a || 0 != t) {
var O = S + a;
U = Math.floor(O * (t + 100) / 100);
this._battleLayer.notify(3, this.unit().name() + " 攻击力(" + S + "); 增加" + a + "(" + O + "); 加成" + t + "%(" + U + ")", !1);
}
return U;
};
t.prototype.def_final = function(t) {
var e, r;
void 0 === t && (t = 0);
var a = t, i = 0, s = this.unit().skill(o.SKILL_TYPE.YINGHUN);
if (s && this.mp_cur() > 0) {
a += s.v;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + s.name + "】，防御力增加" + s.v + "%", !1);
}
if (s = this.unit().skill(o.SKILL_TYPE.YFDG)) {
var c = this.isMine(), l = !1, u = this.pos(), f = n.default.instance().hitareaPoints(s.hitarea);
try {
for (var _ = p(f), h = _.next(); !h.done; h = _.next()) {
var d = h.value, y = this._battleLayer.searchUnitByPos(u.x + d[0], u.y + d[1], 1);
if (y && y.isMine() == c) {
l = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
h && !h.done && (r = _.return) && r.call(_);
} finally {
if (e) throw e.error;
}
}
var v = s.v, A = "身边无友军";
if (l) {
A = "身边存在友军，减半";
v = Math.floor(v / 2);
}
a += v;
this._battleLayer.notify(3, this.unit().name() + " 发动【" + s.name + "】, " + A + ", 防御力增加" + v + "%", !1);
}
do {
var T = this._unit.skill(o.SKILL_TYPE.ZHANGCHI);
if (!T) break;
if (this.hp_cur() > Math.floor(this.hp() / 2)) break;
a += T.v0;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + T.name + "】，防御力增加" + T.v1, !1);
} while (0);
var m, E = this._unit.skill(o.SKILL_TYPE.FANGYUAN);
if (E && this._battleLayer.curCamp() == Math.min(this.type(), 2)) {
i -= E.v0;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + E.name + "】，防御力减少" + E.v0, !1);
}
if (E = this._unit.skill(o.SKILL_TYPE.SGGW)) {
var I = 10 - Math.floor(10 * this.hp_cur() / this.hp());
if (I > 0) {
a += I;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + E.name + "】，防御力增加" + I + "%", !1);
}
}
do {
if (!(E = this._unit.skill(o.SKILL_TYPE.ZHUOYUE))) break;
var g = E.v1 - this._battleLayer.weather() * E.v2;
if (g < 1) break;
a += g;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + E.name + "】，防御力增加" + g + "%", !1);
} while (0);
if (E = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.ZCCZ, 5)) {
var b = E.c;
a += (E = E.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + b.unit().name() + "的【" + E.name + "】光环内，防御力增加" + E.v + "%", !1);
}
if (E = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.ZCCZ, 6)) {
b = E.c;
a -= (E = E.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + b.unit().name() + "的【" + E.name + "】光环内，防御力减少" + E.v + "%", !1);
}
if (E = this._unit.skill(o.SKILL_TYPE.YOULING)) {
var N = this._battleLayer.filterHitAreaUnit(this, E.hitarea, 2).length;
if (N > 0) {
a += v = E.v * N;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + E.name + "】，防御力增加" + v + "%", !1);
}
}
do {
if (!(E = this._unit.skill(o.SKILL_TYPE.MAIDONG))) break;
if (this.mp_cur() >= Math.floor(this.mp() / 2)) break;
a += E.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + E.name + "】，防御力增加" + E.v + "%", !1);
} while (0);
do {
var L = this.unit().skill(o.SKILL_TYPE.SHUANGFEI);
if (L) {
var S = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.BIYI, 5);
if (S) {
m = (b = S.c).def_base() - b.unit().lv();
this._battleLayer.notify(3, this._unit.name() + " 发动【" + L.name + "】，防御力等于" + b.unit().name() + "的防御减其等级", !1);
break;
}
}
m = this.def();
} while (0);
var U = m;
if (0 != i || 0 != a) {
U = Math.floor((m + i) * (a + 100) / 100);
this._battleLayer.notify(3, this._unit.name() + " 防御力(" + m + "); 增加" + i + "; 加成" + a + "%(" + U + ")", !1);
}
return U;
};
t.prototype.spr_final = function() {
var t = 0, e = 0, r = this._unit.skill(o.SKILL_TYPE.HHGJ);
if (r) do {
if (0 == r.v0) break;
var n = 0;
r.hasOwnProperty("temp") && (n = r.temp);
if (n < 1) break;
var a = 2 * r.v3 * n;
e += a;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，精神力增加" + a, !1);
} while (0);
if (r = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.ZCCZ, 5)) {
var i = r.c;
t += (r = r.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + i.unit().name() + "的【" + r.name + "】光环内，精神力增加" + r.v + "%", !1);
}
if (r = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.ZCCZ, 6)) {
i = r.c;
t -= (r = r.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + i.unit().name() + "的【" + r.name + "】光环内，精神力减少" + r.v + "%", !1);
}
var s = 0;
do {
if (this._unit.skill(o.SKILL_TYPE.BIYI)) {
var c = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.SHUANGFEI, 5);
if (c) {
i = c.c;
c = c.v;
s = i.spr_base() - 2 * i.unit().lv();
this._battleLayer.notify(3, this._unit.name() + " 处于" + i.unit().name() + "的【" + c.name + "】光环内，精神力等于" + i.unit().name() + "的精神减其等级*2", !1);
break;
}
}
s = this.spr_base();
} while (0);
var l = s;
if (0 != e || 0 != t) {
l = Math.max(0, Math.floor((s + e) * (t + 100) / 100));
this._battleLayer.notify(3, this._unit.name() + " 精神力(" + s + "); 增加" + e + "; 加成" + t + "%(" + l + ")", !1);
}
return l;
};
t.prototype.cri_final = function() {
var t = 0, e = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.JILI, 6);
if (e) {
var r = e.c;
t -= (e = e.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + r.unit().name() + "的【" + e.name + "】光环内，爆发减少" + e.v + "%", !1);
}
if (e = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.JILI, 5)) {
r = e.c;
t += (e = e.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + r.unit().name() + "的【" + e.name + "】光环内，爆发增加" + e.v + "%", !1);
}
var n = this.cri(), a = n;
if (0 != t) {
a = Math.max(0, Math.floor((n + 0) * (t + 100) / 100));
this._battleLayer.notify(3, this._unit.name() + " 爆发力(" + n + "); 增加0; 加成" + t + "%(" + a + ")", !1);
}
return a;
};
t.prototype.mor_final = function() {
var t = this.unit().skill(o.SKILL_TYPE.XIAOJI);
if (t) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + t.name + "】，士气强制为0", !1);
return 0;
}
var e = 0, r = 0, n = this._unit.skill(o.SKILL_TYPE.HHGJ);
if (n) do {
if (0 == n.v0) break;
var a = 0;
n.hasOwnProperty("temp") && (a = n.temp);
if (a < 1) break;
var i = 2 * n.v3 * a;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + n.name + "】，士气增加" + i, !1);
e += i;
} while (0);
var s = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.JILI, 6);
if (s) {
var c = s.c;
r -= (s = s.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + c.unit().name() + "的【" + s.name + "】光环内，士气减少" + s.v + "%", !1);
}
if (s = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.JILI, 5)) {
c = s.c;
r += (s = s.v).v;
this._battleLayer.notify(3, this._unit.name() + " 处于" + c.unit().name() + "的【" + s.name + "】光环内，士气增加" + s.v + "%", !1);
}
var l = this.mor_base(), u = l;
if (0 != e || 0 != r) {
u = Math.max(0, Math.floor((l + e) * (r + 100) / 100));
this._battleLayer.notify(3, this._unit.name() + " 士气(" + l + "); 增加" + e + "; 加成" + r + "%(" + u + ")", !1);
}
return u;
};
t.prototype.mov_final = function() {
var t = this.mov(), e = this._battleLayer.weather();
if (e == u.WEATHER.FENG || e == u.WEATHER.HAO_YU) {
this._battleLayer.notify(3, "风、雨天，" + this._unit.name() + "移动力降低1", !1);
t -= 1;
}
return Math.max(0, t);
};
t.prototype.addAtt = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.ATT, t);
};
t.prototype.addDef = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.DEF, t);
};
t.prototype.addSpr = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.SPR, t);
};
t.prototype.addCri = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.CRI, t);
};
t.prototype.addMor = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.MOR, t);
};
t.prototype.addHp = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.HP, t);
this.setCurHp(Math.min(this.hp_cur(), this.hp()));
};
t.prototype.addMp = function(t) {
this._addAttr(o.UNIT_ATTR_NAME.MP, t);
this.setCurMp(Math.min(this.mp_cur(), this.mp()));
};
t.prototype.magics = function() {
var t, e, r, a, i, s, c, l, u, f, _;
do {
var h = this.unit().magics(), d = this.unit().skill(o.SKILL_TYPE.FSMF);
if (d) {
var y = new Set();
try {
for (var v = (t = void 0, p(h)), A = v.next(); !A.done; A = v.next()) {
var T = A.value;
y.add(T);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
A && !A.done && (e = v.return) && e.call(v);
} finally {
if (t) throw t.error;
}
}
var m = y.size, E = n.default.instance().hitareaPoints(d.hitarea), I = {};
try {
for (var g = (r = void 0, p(E)), b = g.next(); !b.done; b = g.next()) {
var N = b.value, L = this._battleLayer.searchUnitByPos(N[0] + this.x(), N[1] + this.y(), 1);
if (L) {
var S = L.unit().magics();
if (!(S.length < 1)) try {
for (var U = (i = void 0, p(S)), O = U.next(); !O.done; O = U.next()) {
T = O.value;
I[String(T)] = T;
}
} catch (t) {
i = {
error: t
};
} finally {
try {
O && !O.done && (s = U.return) && s.call(U);
} finally {
if (i) throw i.error;
}
}
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
b && !b.done && (a = g.return) && a.call(g);
} finally {
if (r) throw r.error;
}
}
var M = d.magics;
try {
for (var C = (c = void 0, p(M)), R = C.next(); !R.done; R = C.next()) {
var P = R.value;
delete I[String(P)];
}
} catch (t) {
c = {
error: t
};
} finally {
try {
R && !R.done && (l = C.return) && l.call(C);
} finally {
if (c) throw c.error;
}
}
for (var x in I) y.add(I[x]);
if (y.size > m) {
_ = [];
try {
for (var k = (u = void 0, p(y)), w = k.next(); !w.done; w = k.next()) {
T = w.value;
_.push(T);
}
} catch (t) {
u = {
error: t
};
} finally {
try {
w && !w.done && (f = k.return) && f.call(k);
} finally {
if (u) throw u.error;
}
}
_.sort(function(t, e) {
return t - e;
});
break;
}
}
_ = h;
} while (0);
return _;
};
t.prototype.checkCrit = function() {
var t = this._critN % 2 == 0;
this._critN++;
return t;
};
t.prototype.count_crit_rate = function(t) {
var e = !1;
do {
var r = this.unit().skill(o.SKILL_TYPE.WEIFENG);
if (r) {
e = !0;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，攻击必定暴击", !1);
break;
}
var n = this.mor_final(), a = t.mor_final();
if (n >= 3 * a) {
e = !0;
break;
}
var i = 0;
do {
if (n >= 2 * a) {
i = n / a * .8;
i -= 1.4;
i *= 100;
break;
}
if (n >= a) {
i = n / a * .18;
i -= .16;
i *= 100;
break;
}
} while (0);
if (r = this.unit().skill(o.SKILL_TYPE.DONGCHA)) {
i += r.v;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，暴击概率增加" + r.v + "%", !1);
}
i = l.default.range(Math.floor(i), 0, 100);
(e = c.default.random(0, 99) < i) && this._battleLayer.notify(3, this._unit.name() + " 暴击", !1);
} while (0);
do {
if (!e) break;
var s = this.unit().skill(o.SKILL_TYPE.SQGJ);
if (s) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + s.name + "】，无法发动暴击", !1);
e = !1;
break;
}
var u = t.unit().skill(o.SKILL_TYPE.FEILONG);
if (u) {
this._battleLayer.notify(3, t._unit.name() + " 发动【" + u.name + "】，将" + this.unit().name() + "的暴击转化为普通攻击", !1);
e = !1;
break;
}
} while (0);
return e;
};
t.prototype.hideHarmInfo = function() {
for (var t = 0; t < 2; t++) (r = this._battleLayer.seekCompByName(cc.ProgressBar, "info/bar" + t, this._rootNode)).node.active = !1;
for (var e = 0; e < 2; e++) {
var r = this._battleLayer.seekCompByName(cc.ProgressBar, "info/bar2", this._rootNode);
this._battleLayer.seekCompByName(cc.Label, "info/label" + e, this._rootNode).node.active = !1;
1 == e && (r.progress = this.hp_cur() / this.hp());
}
};
t.prototype.createInfoNode = function() {
var t = new cc.Node();
t.name = "info";
t.setAnchorPoint(0, 1);
t.setContentSize(64, 64);
t.position = cc.v3(0, 0);
t.zIndex = 1;
t.parent = this._rootNode;
var e = [ 3, 5 ];
switch (this.type(!0)) {
case o.UNIT_TYPE.MINE:
e.push(2);
break;

case o.UNIT_TYPE.FRIEND:
e.push(0);
break;

default:
e.push(this._unit.isFamous() ? 4 : 1);
}
for (var r = 0; r < 3; r++) {
var n = new cc.Node();
n.name = "bar" + r;
n.parent = t;
n.position = cc.v3(0, -23);
var a = n.addComponent(cc.ProgressBar);
a.mode = cc.ProgressBar.Mode.HORIZONTAL;
var i = new cc.Node();
i.parent = n;
var s = i.addComponent(cc.Sprite);
s.sizeMode = cc.Sprite.SizeMode.CUSTOM;
s.type = cc.Sprite.Type.SLICED;
s.spriteFrame = this._battleLayer.hpbars[e[r]];
i.setContentSize(44, 3);
a.barSprite = s;
a.totalLength = 44;
a.progress = 1;
i.position = cc.v3(-22, 0, 0);
2 != r && (n.active = !1);
}
for (r = 0; r < 2; r++) {
var c = new cc.Node();
c.parent = t;
c.name = "label" + r;
c.setContentSize(48, 15);
if (0 == r) {
c.setAnchorPoint(1, 1);
c.position = cc.v3(24, 20);
} else {
c.setAnchorPoint(1, 0);
c.position = cc.v3(24, -24);
}
var l = c.addComponent(cc.Label);
l.fontSize = 12;
l.lineHeight = 12;
l.horizontalAlign = cc.Label.HorizontalAlign.RIGHT;
if (0 == r) {
l.verticalAlign = cc.Label.VerticalAlign.TOP;
l.string = "100%";
} else {
l.verticalAlign = cc.Label.VerticalAlign.BOTTOM;
l.string = "45";
}
c.active = !1;
}
};
t.prototype.refMask = function(t) {
void 0 === t && (t = null);
do {
t || (t = this.pos());
var e = this._battleLayer.getBattleTerrain(t.x, t.y);
if (e == o.TERRAIN.UNKNOW) break;
if (this._terrain == e) break;
this._terrain = e;
var r = -1, a = n.default.instance().getTerrainInfo(e);
a && a.hasOwnProperty("mask") && (r = a.mask);
if (r != this._maskIndex) {
this._maskIndex = r;
var i = this._mask_node.getComponent(cc.Mask);
if (!i) {
(i = this._mask_node.addComponent(cc.Mask)).enabled = !0;
i.alphaThreshold = .5;
i.inverted = !0;
i.type = cc.Mask.Type.IMAGE_STENCIL;
}
var c = -1 != r;
i.enabled = c;
c && (i.spriteFrame = s.getManager().getCurScene().mask[r]);
}
var l = !1;
a && a.hasOwnProperty("ship") && (l = a.ship);
l ? this._createShip() : this._chuan && (this._chuan.node.active = !1);
} while (0);
};
t.prototype._createShip = function() {
if (this._chuan) this._chuan.node.active = !0; else {
var t = new cc.Node();
t.parent = this._rootNode;
var e = f.default.CreateAnime(t, this._battleLayer.chuan, [ this._battleLayer.chuan_atlas ], [ 12336 ], 0, 3);
this._chuan = e;
e.play("anime_" + this.dir()).wrapMode = cc.WrapMode.Loop;
}
};
t.prototype.setPosFast = function(t, e) {
this._x = t;
this._y = e;
};
t.prototype.setDirFast = function(t) {
this._dir = t >= o.DIR.UP && t <= o.DIR.LEFT ? t : o.DIR.DOWN;
};
t.prototype.setPos = function(t, e) {
do {
if (this.x() == t && this.y() == e) break;
var r = this.pos();
this.setPosFast(t, e);
this._rootNode.zIndex = e + 1;
var n = this._battleLayer._countPos(t, e);
this._rootNode.position = cc.v3(n.x, n.y);
this.refMask();
this.notifyChange(u.NOTIFY_CHANGE_FLAG.POS, {
old_pos: r
});
} while (0);
};
t.prototype.addChild = function(t) {
t.parent = this._rootNode;
};
t.prototype.finalPos = function() {
return this._rootNode.position;
};
t.prototype.notifyChange = function(t, e) {
void 0 === e && (e = void 0);
e || (e = {});
e.c = this;
e.flag = t;
s.getManager().dispatchEvent("CHARACTER_CHANGE", e, !0);
};
t.prototype.node = function() {
return this._rootNode;
};
t.prototype.getArmature = function() {
return this._node.getComponent(cc.Animation);
};
t.prototype.anime = function() {
return this._anime;
};
t.prototype.setDir = function(t) {
this._dir = t;
this.defaultAction(t);
};
t.prototype.setAction = function(t, e, r) {
var n = this;
void 0 === e && (e = -1);
void 0 === r && (r = !1);
do {
if (!this.isExist()) break;
if (t == u.BATTLE_ACTION.STAND) {
this.defaultAction(e);
return;
}
if (this.setAction2(t, {
dir: e,
loop: r,
func: function() {
n._battleLayer.resume();
}
})) {
this._battleLayer.centerUnit(this);
this._battleLayer.pause();
}
} while (0);
};
t.prototype.setAction2 = function(t, e) {
void 0 === e && (e = null);
var r = !1, n = function() {
var n, i = -1, o = !1;
if (e) {
e.hasOwnProperty("dir") && (i = e.dir);
e.hasOwnProperty("loop") && (o = e.loop);
}
if (t == u.BATTLE_ACTION.UNKNOW) {
t = a._anime;
o = a._isLoop;
}
i < 0 && (i = a.dir());
if (o && t == a._anime && i == a.dir()) return "break";
var s, c = !1;
if (a.dir() != i) {
a.setDirFast(i);
c = !0;
}
a._anime = t;
a._isLoop = o;
n = a._node.getComponent(cc.Animation);
c && a._chuan && (a._chuan.play("anime_" + a.dir()).wrapMode = cc.WrapMode.Loop);
s = a._battleLayer.BRAnime.json.hasOwnProperty("anime" + t + "_0") ? "anime" + a._anime + "_" + a.dir() : "anime" + a._anime;
n.play(s).wrapMode = o ? cc.WrapMode.Loop : cc.WrapMode.Normal;
e && e.hasOwnProperty("func") && !o && n.once(cc.Animation.EventType.FINISHED, function() {
e.func();
});
e && e.hasOwnProperty("hit") && (n.__cb0 = function(t) {
if ("hit" == t) {
n.__cb0 = void 0;
e.hit();
}
});
r = !0;
}, a = this;
do {
if ("break" === n()) break;
} while (0);
return r;
};
t.prototype.backMove = function(t) {
var e = this, r = this.pos(), a = r.x - t.x, i = r.y - t.y;
a < 0 ? a = -1 : a > 0 && (a = 1);
i < 0 ? i = -1 : i > 0 && (i = 1);
var o = cc.v2(r.x + a, r.y + i);
this._rootNode.runAction(cc.sequence(cc.moveTo(.08, this._battleLayer._countPos(o.x, o.y)), cc.callFunc(function() {
e.notifyChange(u.NOTIFY_CHANGE_FLAG.POS, {
old_pos: o
});
e._rootNode.zIndex = o.y + 1;
e.refMask(o);
var t;
do {
var r = n.default.instance().getTerrainInfo(e._terrain);
if (r && r.hasOwnProperty("sound")) {
t = r.sound;
break;
}
t = e.moveSound();
} while (0);
e._battleLayer.playSoundEffect(t);
e.setPos(o.x, o.y);
})));
};
t.prototype.move = function(t, e, r) {
var n = this;
do {
if (!this.isExist()) break;
var a = this._battleLayer.findEmptyPos(this, cc.v2(t, e));
t = a.x;
e = a.y;
if (!this._battleLayer.isDraw()) {
this.setPos(t, e);
break;
}
var i = this._battleLayer.AStar(this, t, e, 1);
if (!i) break;
this._battleLayer.pause();
this.move2(i, function() {
n.defaultAction(r);
n._battleLayer.resume();
});
} while (0);
};
t.prototype.move2 = function(t, e) {
var r = this;
this._lastDir = -1;
var a = this._unit.skill(o.SKILL_TYPE.TJYD);
a && this._battleLayer.notify(3, this._unit.name() + " 发动【" + a.name + "】，移动时无视对方ZOC", !1);
a = .08;
this.moveSpeed() || (a *= 2);
for (var i = a, s = t[0], c = t.length, l = -1, f = 0, _ = [], h = function(e) {
var n, a = t[e];
n = a.x == s.x ? a.y > s.y ? 2 : 0 : a.x > s.x ? 1 : 3;
if (l == n) f++; else {
-1 != l && _.push(cc.moveTo(f * i, p._battleLayer._countPos(s.x, s.y)));
_.push(cc.callFunc(function() {
r.setAction2(u.BATTLE_ACTION.MOVE, {
dir: n,
loop: !0
});
}, n));
l = n;
f = 1;
}
s = a;
}, p = this, d = 1; d < c; d++) h(d);
_.push(cc.moveTo(f * i, this._battleLayer._countPos(s.x, s.y)));
_.push(cc.delayTime(.1));
_.push(cc.callFunc(function() {
r.defaultAction();
if (r._handle) {
r._node.getComponent(cc.Animation).unschedule(r._handle);
r._handle = null;
}
var t = r._battleLayer._countPos2(r._rootNode.position);
r.setPos(t.x, t.y);
e();
}));
this._moveCount = 0;
var y = this._node.getComponent(cc.Animation), v = this.moveSpeed() ? 4 : 2;
y.schedule(this._handle = function() {
r._battleLayer.centerUnit(r);
var t, e = r._rootNode.position, a = r._battleLayer._countPos2(e);
r.notifyChange(u.NOTIFY_CHANGE_FLAG.MOVE, {
pos: a
});
r._rootNode.zIndex = a.y + 1;
r.refMask(a);
do {
var i = n.default.instance().getTerrainInfo(r._terrain);
if (i && i.hasOwnProperty("sound")) {
t = i.sound;
break;
}
t = r.moveSound();
} while (0);
if (0 == r._moveCount || r._lastSound != t) {
r._lastSound = t;
r._battleLayer.playSoundEffect(t);
r._moveCount = 0;
}
r._moveCount++;
r._moveCount %= v;
}, i, c - 2, i);
this._rootNode.runAction(cc.sequence(_));
};
t.prototype.setVisible = function(t) {
this._rootNode.active = t;
this.notifyChange(u.NOTIFY_CHANGE_FLAG.VISIBLE);
};
t.prototype.visible = function() {
return this._rootNode.active;
};
t.prototype.clearAllState = function() {
this._status = {};
};
t.prototype.isAction = function() {
return this.status(u.BATTLE_UNIT_STATUS.XD_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.isMeihuo = function() {
return this.status(u.BATTLE_UNIT_STATUS.MS_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.isZhongDu = function() {
return this.status(u.BATTLE_UNIT_STATUS.ZD_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.isFengZhou = function() {
return this.status(u.BATTLE_UNIT_STATUS.FZ_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.isMaBi = function() {
return this.status(u.BATTLE_UNIT_STATUS.MB_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.isHunLuan = function() {
return this.status(u.BATTLE_UNIT_STATUS.HL_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.isMiShi = function() {
return this.status(u.BATTLE_UNIT_STATUS.MS_STATUS) != u.UNIT_STATUS_LIFT.NORMAL;
};
t.prototype.subStateRound = function() {
for (var t = [], e = 0; e <= u.BATTLE_UNIT_STATUS.MS_STATUS; e++) {
var r = String(e);
if (this._status.hasOwnProperty(r)) {
var n = this._status[r];
n.round--;
n.round < 1 && t.push({
state: e,
remove: !0
});
}
}
return t;
};
t.prototype.setStateRound = function(t) {
var e = !1, r = t.state;
do {
if (t.hasOwnProperty("lift") && 1 == t.lift && this._status.hasOwnProperty(r)) {
delete this._status[r];
e = !0;
break;
}
if (t.hasOwnProperty("remove") && t.remove) {
if (this.status(r) == u.UNIT_STATUS_LIFT.NORMAL) break;
delete this._status[r];
e = !0;
break;
}
var a = n.default.instance().stateExInfoByIdx(r), i = void 0;
do {
if (a.hasOwnProperty("round")) {
i = a.round;
break;
}
i = c.default.random(1, 3);
} while (0);
t.hasOwnProperty("round") && (i += t.round);
do {
var s = this.unit().skill(o.SKILL_TYPE.GUILV);
if (!s) break;
if (r == u.BATTLE_UNIT_STATUS.HL_STATUS) {
this._battleLayer.notify(2, this.unit().name() + " 发动【" + s.name + "】，混乱状态只持续一回合");
i = 1;
break;
}
if (r == u.BATTLE_UNIT_STATUS.MB_STATUS || r == u.BATTLE_UNIT_STATUS.FZ_STATUS) {
this._battleLayer.notify(2, this.unit().name() + " 发动【" + s.name + "】，麻痹、禁咒状态只持续两回合");
i = 2;
break;
}
} while (0);
this._status.hasOwnProperty(r) || (e = !0);
var l = {
state: r,
round: i
};
t.hasOwnProperty("lift") && (l.lift = t.lift);
this._status[r] = l;
} while (0);
!e || r != u.BATTLE_UNIT_STATUS.XD_STATUS && r != u.BATTLE_UNIT_STATUS.MS_STATUS || this.notifyChange(u.NOTIFY_CHANGE_FLAG.ACTION);
};
t.prototype.retireMessage = function() {
var t = null;
this._enabledRetreatInfo && (t = this.unit().retireMessage());
return t;
};
t.prototype.countDir = function(t) {
if (this == t) return this._dir;
var e = this.pos(), r = t.pos(), n = Math.abs(r.x - e.x);
return Math.abs(r.y - e.y) > n ? e.y > r.y ? 0 : 2 : e.x > r.x ? 3 : 1;
};
t.prototype.showHarmNum = function(t) {
do {
var e = !0, r = void 0;
if (t.hasOwnProperty("mp_add")) {
e = !1;
r = t.mp_add;
} else t.hasOwnProperty("hp_add") && (r = t.hp_add);
if (null == r) break;
this.clsHarmNum();
var n = new cc.Node();
n.parent = this._rootNode.parent;
n.name = "harmNum";
n.zIndex = 999;
var a = this._rootNode.position;
n.setContentSize(48, 24);
e ? n.setPosition(cc.v3(a.x - 24, a.y + 24)) : n.setPosition(cc.v3(a.x + 24, a.y + 24));
var i = n.addComponent(cc.Label);
i.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
i.verticalAlign = cc.Label.VerticalAlign.TOP;
i.enableBold = !0;
i.fontSize = 24;
i.lineHeight = 24;
i.string = String(Math.abs(r));
e || (i.node.color = cc.color(224, 224, 0));
var o = n.addComponent(cc.LabelOutline);
o.color = cc.color(9212044);
o.width = 1;
this._harmNum = n;
} while (0);
};
t.prototype.clsHarmNum = function() {
if (this._harmNum) {
this._harmNum.destroy();
this._harmNum = void 0;
}
};
t.prototype.hitareaIdx = function() {
var t;
do {
do {
var e = this.unit().skill(o.SKILL_TYPE.WUSHENG);
if (e) {
t = e.hitareas[this._battleLayer.weather()];
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，攻击范围变为'" + n.default.instance().attackRangeName(t) + "'", !1);
break;
}
if (e = this.unit().skill(o.SKILL_TYPE.BINI)) {
t = e.hitarea;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，攻击范围变为'" + n.default.instance().attackRangeName(t) + "'", !1);
break;
}
t = this._unit.hitarea();
} while (0);
var r = this.unit().skill(o.SKILL_TYPE.YUNLIE);
if (r) {
if ((a = n.default.instance().atkAreaUpgrade(t)) == t) break;
t = a;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + r.name + "】，攻击范围变为'" + n.default.instance().attackRangeName(t) + "'", !1);
break;
}
if (r = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.FUZUO, 5)) {
var a, i = r.c;
r = r.v;
if ((a = n.default.instance().atkAreaUpgrade(t)) == t) break;
t = a;
this._battleLayer.notify(3, this._unit.name() + " 处于" + i.unit().name() + "【" + r.name + "】光环内，攻击范围增益为'" + n.default.instance().attackRangeName(t) + "'", !1);
break;
}
if (r = this._battleLayer.testGuangHuan(this, o.SKILL_TYPE.SXLZ, 6)) {
i = r.c;
t = (r = r.v).hitarea1;
this._battleLayer.notify(3, this._unit.name() + " 处于" + i.unit().name() + "的【" + r.name + "】光环内，攻击范围变为'" + n.default.instance().attackRangeName(t) + "'", !1);
}
} while (0);
return t;
};
t.prototype.effarea = function() {
var t = o.EFFECT_RANGE.ZHUORE, e = this.unit().skill(o.SKILL_TYPE.CTGJ);
if (e) {
t = e.effarea;
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，攻击效果范围为'" + n.default.instance().getAttEffAreaName(t) + "'", !1);
}
return t;
};
t.prototype.defaultAction = function(t) {
void 0 === t && (t = -1);
var e = u.BATTLE_ACTION.STAND, r = !0;
do {
if (!this.visible()) break;
var n = this.isZhongDu();
if (this.hp_cur() < .2 * this.hp()) {
if (this.isAction()) {
if (n) {
e = u.BATTLE_ACTION.XU_RUO_ZD;
break;
}
e = u.BATTLE_ACTION.XU_RUO_ACTION;
r = !1;
break;
}
var a = this.isMaBi();
if (n && a) {
e = u.BATTLE_ACTION.CHUAN_QI_ZD_MB;
break;
}
if (n) {
e = u.BATTLE_ACTION.CHUAN_QI_ZD;
break;
}
if (a) {
e = u.BATTLE_ACTION.CHUAN_QI_MB;
break;
}
e = u.BATTLE_ACTION.CHUAN_QI;
} else {
if (this.isAction()) {
if (n) {
e = u.BATTLE_ACTION.STAND_UP_ZD;
break;
}
e = u.BATTLE_ACTION.STAND_UP_ACTION;
r = !1;
break;
}
a = this.isMaBi();
if (n && a) {
e = u.BATTLE_ACTION.STAND_ZD_MB;
break;
}
if (n) {
e = u.BATTLE_ACTION.STAND_ZD;
break;
}
if (a) {
e = u.BATTLE_ACTION.STAND_MB;
break;
}
e = u.BATTLE_ACTION.STAND;
}
} while (0);
this.setAction2(e, {
dir: t,
loop: r
});
};
t.prototype.setStateAnimeVisible = function(t) {
this._state_meff && (this._state_meff.active = t);
};
t.prototype.refStateAnime = function() {
do {
for (var t = [], e = 0, r = 0, n = u.BATTLE_UNIT_STATUS.ZD_STATUS; n <= u.BATTLE_UNIT_STATUS.HL_STATUS; n++) {
if (this.status(n) != u.UNIT_STATUS_LIFT.NORMAL) {
r |= 1 << e;
t.push(e);
if (t.length > 1) break;
}
e++;
}
if (r == this._lastRefState) {
this._state_meff && !this._state_meff.active && (this._state_meff.active = !0);
break;
}
this._lastRefState = r;
if (this._state_meff) {
this._state_meff.destroy();
this._state_meff = void 0;
}
if (t.length < 1) break;
var a = new cc.Node();
a.name = "status";
a.parent = this._rootNode;
a.setContentSize(cc.size(48, 48));
a.addComponent(cc.Sprite);
this._state_meff = a;
var i = [], o = s.getManager().getCurScene(), c = o.state_texture[t[0]];
if (1 == t.length) {
i.push(new cc.SpriteFrame(c, cc.rect(0, 0, 16, 16)));
i.push(new cc.SpriteFrame(c, cc.rect(0, 0, 16, 16)));
} else {
var l = o.state_texture[t[1]];
i.push(new cc.SpriteFrame(c, cc.rect(0, 0, 16, 16)));
i.push(new cc.SpriteFrame(l, cc.rect(0, 0, 16, 16)));
}
for (var f = [], _ = [ [ -16, 16 ], [ 16, 16 ] ], h = 0, p = 0; p < 2; p++) {
f.push({
frame: h,
curve: "constant",
value: _[p]
});
h += 1 / 3;
}
var d = cc.AnimationClip.createWithSpriteFrames(i, 3);
d.curveData.props = {
position: f
};
d.name = "anime_state";
d.wrapMode = cc.WrapMode.Loop;
var y = a.addComponent(cc.Animation);
y.addClip(d);
y.play("anime_state");
} while (0);
};
t.prototype.isCanLan = function() {
return this.mp_cur() < Math.floor(this.mp() * (this.unit().isFamous() ? .4 : .2));
};
t.prototype.isCanXue = function() {
return this.hp_cur() < Math.floor(this.hp() * (this.unit().isFamous() ? .4 : .2));
};
t.prototype.canBack = function(t) {
var e = !1;
do {
var r = this.pos(), n = 0;
r.x != t.x && (n = r.x - t.x < 0 ? -1 : 1);
var a = 0;
r.y != t.y && (a = r.y - t.y < 0 ? -1 : 1);
var i = r.x + n;
if (!(i >= 0 && i < this._battleLayer.mapW())) break;
var o = r.y + a;
if (!(o >= 0 && o < this._battleLayer.mapH())) break;
if (this._battleLayer.searchUnitByPos(i, o, 0)) break;
if (255 == this.getArmTerrain(this._battleLayer.getBattleTerrain(i, o)).expend) break;
e = !0;
} while (0);
return e;
};
t.prototype.hp = function() {
var t = this._unit.hp() + this._attr(o.UNIT_ATTR_NAME.HP);
return Math.max(0, t);
};
t.prototype.mp = function() {
var t = this._unit.mp() + this._attr(o.UNIT_ATTR_NAME.MP);
return Math.max(0, t);
};
t.prototype.show = function(t, e, r, n) {
var a = this;
void 0 === t && (t = -1);
void 0 === e && (e = -1);
void 0 === r && (r = -1);
void 0 === n && (n = 0);
do {
if (this.visible()) break;
t < 0 && (t = this.x());
e < 0 && (e = this.y());
var i = this._battleLayer.findEmptyPos(this, cc.v2(t, e));
this.setPosFast(-1, -1);
this.setVisible(!0);
if (this.hp_cur() < 1) {
this.setCurHp(this.hp());
this.setCurMp(this.mp());
this.clearAllState();
this.refStateAnime();
}
this.setPos(i.x, i.y);
this._battleLayer.centerUnit(this);
if (1 & n) {
this._battleLayer.pause();
this.setAction2(u.BATTLE_ACTION.FU_HUO, {
dir: r,
func: function() {
a.setOhterNodeVisible(!0);
a.defaultAction();
a._battleLayer.resume();
}
});
} else {
this.setOhterNodeVisible(!0);
this.defaultAction(r);
this._battleLayer.playSoundEffect(o.SOUND_INDEX.UNIT_SHOW);
this._battleLayer.pause();
this._battleLayer.scheduleOnce(function() {
a._battleLayer.resume();
}, .2);
}
} while (0);
};
t.prototype.hide = function(t) {
void 0 === t && (t = u.HIDE_TYPE.CHE_LI);
if (this.visible()) {
this._battleLayer.pause();
var e = h.createCoroutine();
a.ctrlUnitHide(e);
e.next({
delegate: this._battleLayer,
units: [ this ],
helper: e,
flag: t,
func: this._battleLayer.resume.bind(this._battleLayer)
});
}
};
t.prototype.setArm = function(e) {
var r = this, n = function() {
a._unit.setArm(e);
var n = t.countBattleAvatar(a._unit, a.type());
if (a._avatar == n) return "break";
a._battleLayer.pause();
a._battleLayer._loadUnitRes(n, function(t) {
r.changeAvatar(n, t);
r._battleLayer.resume();
});
}, a = this;
do {
if ("break" === n()) break;
} while (0);
};
t.prototype.setStatus = function(t) {
var e, r;
do {
if (!this.isExist()) break;
var n = [], i = 0, o = 0;
try {
for (var s = (e = void 0, p(t)), c = s.next(); !c.done; c = s.next()) {
var l = c.value, f = l[0], _ = l[1];
f <= u.BATTLE_UNIT_STATUS.MOV_STATUS ? n.push({
state: f,
lift: _
}) : f <= u.BATTLE_UNIT_STATUS.XD_STATUS ? n.push({
state: f,
remove: !_
}) : f != u.BATTLE_UNIT_STATUS.HP ? f != u.BATTLE_UNIT_STATUS.MP || (o = _) : i = _;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
var d = {};
n.length > 0 && a.setCharInfoBykey(d, this, "states", n);
if (0 != i) {
a.setCharInfoBykey(d, this, "hp", this.hp_cur());
this.addHpCur(i);
}
if (0 != o) {
a.setCharInfoBykey(d, this, "mp", this.mp_cur());
this.addMpCur(o);
}
if (d.hasOwnProperty("index")) {
this._battleLayer.pause();
var y = h.createCoroutine();
a.jiesuan(y);
y.next({
delegate: this._battleLayer,
datas: d,
helper: y,
func: this._battleLayer.resume.bind(this._battleLayer)
});
}
} while (0);
};
t.prototype.heightLight = function() {
var t = this, e = this;
(function() {
e._battleLayer.centerUnit(e);
e._battleLayer.pause();
e._battleLayer.addLayer(i.default.LAYER.BattleUnitInfoLayer, {
unit: e,
flag: 0
});
var r = new cc.Node();
r.parent = e._battleLayer.map.node;
r.position = e.finalPos();
r.setContentSize(o.TITLE_SIZE, o.TITLE_SIZE);
r.addComponent(cc.Sprite).spriteFrame = e._battleLayer.areas[u.HITAREA_INDEX.RED];
for (var n = [], a = 0; a < 4; a++) {
n.push(cc.delayTime(.3));
n.push(cc.hide());
n.push(cc.delayTime(.3));
n.push(cc.show());
}
n.push(cc.callFunc(function() {
r.destroy();
t._battleLayer.removeLayer(i.default.LAYER.BattleUnitInfoLayer);
t._battleLayer.resume();
}));
r.runAction(cc.sequence(n));
})();
};
t.prototype.getAtkStatus = function() {
var t = [], e = this._unit.skill(o.SKILL_TYPE.FSGJ);
if (e) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标混乱");
t.push({
state: u.BATTLE_UNIT_STATUS.HL_STATUS
});
}
if (e = this._unit.skill(o.SKILL_TYPE.MBGJ)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，攻击命中后使目标麻痹");
t.push({
state: u.BATTLE_UNIT_STATUS.MB_STATUS
});
}
if (e = this._unit.skill(o.SKILL_TYPE.GANRAN)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标中毒");
do {
if (e = this._unit.skill(o.SKILL_TYPE.JIEPI)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，攻击中毒效果被抵消");
break;
}
t.push({
state: u.BATTLE_UNIT_STATUS.ZD_STATUS
});
} while (0);
}
if (e = this._unit.skill(o.SKILL_TYPE.LUANZHEN)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标移动力状态下降");
t.push({
state: u.BATTLE_UNIT_STATUS.MOV_STATUS,
lift: u.UNIT_STATUS_LIFT.DOWN
});
}
if (e = this._unit.skill(o.SKILL_TYPE.CANZHI)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标精神力状态下降");
t.push({
state: u.BATTLE_UNIT_STATUS.SPR_STATUS,
lift: u.UNIT_STATUS_LIFT.DOWN
});
}
if (e = this._unit.skill(o.SKILL_TYPE.POFANG)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标防御力状态下降");
var r = 0, n = this._unit.skill(o.SKILL_TYPE.MANGHUN);
if (n) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + n.name + "】，破坏防御力效果增加" + n.v + "回合");
r += n.v;
}
t.push({
state: u.BATTLE_UNIT_STATUS.DEF_STATUS,
round: r,
lift: 0
});
}
if (e = this._unit.skill(o.SKILL_TYPE.PHBF)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标爆发状态下降");
t.push({
state: u.BATTLE_UNIT_STATUS.CRI_STATUS,
lift: 0
});
}
if (e = this._unit.skill(o.SKILL_TYPE.QINGGUO)) {
this._battleLayer.notify(3, this._unit.name() + " 发动【" + e.name + "】，可使目标士气状态下降");
t.push({
state: u.BATTLE_UNIT_STATUS.MOR_STATUS,
lift: 0
});
}
return t;
};
t.prototype.countAtkHarm = function(t, e) {
var r, n, a = this._battleLayer.filterEffAreaUnit(this, t, this.effarea(), 42);
a.length > 0 && (e |= u.ATTACK_FLAG.HAVE_CT);
this.count_crit_rate(t) && (e |= u.ATTACK_FLAG.CRIT);
var i = 0, s = [], c = 0;
do {
if (this._battleLayer.testUnit(this, t)) break;
c |= 1;
if (!this.count_hitRate(t, e)) break;
i = this.count_attackHarm(t, e);
var l = t.unit().skill(o.SKILL_TYPE.JLDL);
if (!l) break;
if (i < t.unit().lv()) break;
if (t.isHunLuan()) break;
var f = this._battleLayer.filterHitAreaUnit(t, t.hitareaIdx(), 2);
if (!f || f.length < 1) break;
var _ = f.indexOf(this);
if (-1 != _) {
f.splice(_, 1);
if (f.length < 1) break;
}
f.length > 1 && f.sort(function(t, e) {
return t.hp_cur() - e.hp_cur();
});
var h = Math.floor(i * l.v / 100);
i -= h;
var d = f[0];
this._battleLayer.notify(3, t.unit().name() + " 发动【" + l.name + "】，转移" + l.v + "%伤害(" + Math.floor(h) + ")给" + d.unit().name(), !1);
s.unshift({
target: d,
harm: h
});
} while (0);
if (a) try {
for (var y = p(a), v = y.next(); !v.done; v = y.next()) {
var A = v.value;
s.push({
target: A,
harm: this.count_attackHarm(A, e | u.ATTACK_FLAG.CTGJ)
});
}
} catch (t) {
r = {
error: t
};
} finally {
try {
v && !v.done && (n = y.return) && n.call(y);
} finally {
if (r) throw r.error;
}
}
1 & c && s.unshift({
target: t,
harm: i
});
return {
targets: s,
flag: e
};
};
return t;
}();
r.default = d;
cc._RF.pop();
}, {
"./Battle": "Battle",
"./BattleConfg": "BattleConfg",
"./Config": "Config",
"./ControlScript": "ControlScript",
"./CoroutineHelper": "CoroutineHelper",
"./GLoger": "GLoger",
"./Instance": "Instance",
"./Manager": "Manager",
"./Model": "Model",
"./Tool": "Tool",
"./UIFrame": "UIFrame"
} ],
BattleViewLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "e2911vmSRBGIoRWck1kBAAW", "BattleViewLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, l = cc._decorator, u = l.ccclass, f = l.property, _ = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.map = null;
e.sv = null;
e.btn = null;
e._nodes = [];
return e;
}
e.prototype.onCreate = function(t) {
var e = this, r = "Global/texture/HM/HM_" + (t.map + 1) + "-1";
this.loadByUrl(function(r) {
var n, a;
if (!r.err) {
e.map.spriteFrame = r.ret;
var i = e.map.node.getContentSize(), o = i.width, l = i.height;
e.sv.content.getComponent(cc.Layout).updateLayout();
var u = 0;
try {
for (var f = c(t.pos), _ = f.next(); !_.done; _ = f.next()) {
var h = _.value, p = void 0;
0 == u ? p = e.btn : (p = cc.instantiate(e.btn)).parent = e.btn.parent;
var d = h[0], y = h[1];
e._nodes.push(p);
p.position = cc.v3(d * s.TITLE_SIZE - o / 2 + s.TITLE_SIZE / 2, -(y * s.TITLE_SIZE - l / 2) - s.TITLE_SIZE / 2);
e.seekCompByName(cc.Label, "label", p).string = String(u + 1);
u++;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
_ && !_.done && (a = f.return) && a.call(f);
} finally {
if (n) throw n.error;
}
}
e.dispatchEvent("BATTLE_VIEW_INIT_OVER");
}
}, r, cc.SpriteFrame);
this.addEventListener("BATTLE_UNIT_N", function(t) {
var r, n, a = cc.color(255, 255, 255), i = cc.color(255, 0, 0), o = 0;
try {
for (var s = c(e._nodes), l = s.next(); !l.done; l = s.next()) {
var u = l.value, f = o == t;
u.color = f ? i : a;
u.opacity = f ? 255 : 128;
o++;
}
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = s.return) && n.call(s);
} finally {
if (r) throw r.error;
}
}
});
};
i([ f(cc.Sprite) ], e.prototype, "map", void 0);
i([ f(cc.ScrollView) ], e.prototype, "sv", void 0);
i([ f(cc.Node) ], e.prototype, "btn", void 0);
return i([ u ], e);
}(o.default);
r.default = _;
cc._RF.pop();
}, {
"./Config": "Config",
"./UILayer": "UILayer"
} ],
Battle: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "63e75jUqDRES5N1c7LiALhH", "Battle");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UIScene"), s = t("./UserDefault"), c = t("./Instance"), l = t("./Model"), u = cc._decorator, f = u.ccclass, _ = u.property, h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.battleLayer = null;
e.battleInitLayer = null;
e.miniMapLayer = null;
e.noticeInfoLayer = null;
e.mask = [];
e.state_texture = [];
return e;
}
r = e;
e.prototype.onCreate = function(t) {
var e = this;
this._battleLayer = this.addLayer(r.LAYER.BattleLayer, t);
this.addEventListener("SAVE_GAME", function(t) {
var r = t.idx, n = {};
e._battleLayer.save(n);
var a = {};
l.default.instance().save(a);
n.model = a;
var i = JSON.stringify(n);
s.default.getInstance().setStringForKey("save" + r, i);
t.func && t.func();
});
this.addEventListener("SHOW_CHARACTER_LIST", function() {
var t = e._battleLayer.filterUnits(1187), r = e._battleLayer.filterUnits(1196);
e.addLayer(c.default.LAYER.ForcesListLayer, {
ms: t,
es: r,
flag: 1
});
});
};
e.prototype.getResource = function(t) {
return t == r.LAYER.BattleLayer[1] ? this.battleLayer : t == r.LAYER.BattleInitLayer[1] ? this.battleInitLayer : t == r.LAYER.MiniMapLayer[1] ? this.miniMapLayer : t == r.LAYER.NoticeInfoLayer[1] ? this.noticeInfoLayer : void 0;
};
var r;
e.LAYER = {
BattleLayer: [ 1, "Battle/scene/BattleLayer" ],
BattleInitLayer: [ 2, "Battle/scene/BattleInitLayer" ],
TerrainInfoLayer: [ 3, "Battle/scene/TerrainInfoLayer" ],
BattleUnitInfoLayer: [ 4, "Battle/scene/BattleUnitInfoLayer" ],
CommandLayer: [ 5, "Battle/scene/CommandLayer" ],
MineUnitInfoLayer: [ 6, "Battle/scene/MineUnitInfoLayer" ],
OtherUnitInfoLayer: [ 7, "Battle/scene/OtherUnitInfoLayer" ],
SayLayer: [ 8, "Battle/scene/SayLayer" ],
WinConditionsLayer: [ 9, "Battle/scene/WinConditionsLayer" ],
RoundLayer: [ 10, "Battle/scene/RoundLayer" ],
MenuLayer: [ 14, "Battle/scene/MenuLayer" ],
MagickListLayer: [ 15, "Battle/scene/MagickListLayer" ],
FightLayer: [ 16, "Battle/scene/FightLayer" ],
UsePropertyLayer: [ 17, "Battle/scene/UsePropertyLayer" ],
RewardLayer: [ 18, "Battle/scene/RewardLayer" ],
WinConBoxLayer: [ 20, "Battle/scene/WinConBoxLayer" ],
MiniMapLayer: [ 24, "Battle/scene/MiniMapLayer" ],
NoticeInfoLayer: [ 25, "Battle/scene/NoticeInfoLayer" ],
TuoGuanLayer: [ 26, "Battle/scene/TuoGuanLayer" ]
};
i([ _(cc.Prefab) ], e.prototype, "battleLayer", void 0);
i([ _(cc.Prefab) ], e.prototype, "battleInitLayer", void 0);
i([ _(cc.Prefab) ], e.prototype, "miniMapLayer", void 0);
i([ _(cc.Prefab) ], e.prototype, "noticeInfoLayer", void 0);
i([ _(cc.SpriteFrame) ], e.prototype, "mask", void 0);
i([ _(cc.Texture2D) ], e.prototype, "state_texture", void 0);
return r = i([ f ], e);
}(o.default);
r.default = h;
cc._RF.pop();
}, {
"./Instance": "Instance",
"./Model": "Model",
"./UIScene": "UIScene",
"./UserDefault": "UserDefault"
} ],
BuyLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0f732keKDJNXalCVnVvjWwU", "BuyLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./Config"), s = t("./Instance"), c = t("./Item"), l = t("./Model"), u = t("./Hall"), f = t("./UnitInfoBaseLayer"), _ = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, h = cc._decorator, p = h.ccclass, d = h.property, y = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item2 = null;
e._panels = [];
e._btns = [];
return e;
}
e.prototype.bags = function() {
var t, e;
if (!this._keys) {
this._keys = [];
try {
for (var r = _(this._data.item_ids), n = r.next(); !n.done; n = r.next()) {
var a = n.value, i = new c.default(a, 1);
i.category() > o.ITEM_CATEGORY.AUXILIARY || this._keys.push(i);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
}
return this._keys;
};
e.prototype.clickFront = function(t) {
if (l.default.instance().money() < t.price()) {
this.cmdToast("金币不足，无法购买");
return !1;
}
return !0;
};
e.prototype.onCreate = function(e) {
var r = this;
this._data = e;
t.prototype.onCreate.call(this, e);
this._setBg("bg1");
for (var n = 0; n < 2; n++) this._panels.push(this.seekNodeByName("bg1/box1/box" + n));
this.seekCompByName(cc.Label, "bg1/box2/label").string = String(l.default.instance().money());
for (n = 0; n < 2; n++) {
var a = this.seekCompByName(cc.Button, "bg1/box1/button" + n);
a.node.tag2 = n;
this.addTouchEventListener(a, function(t, e) {
if (2 == e) {
var n = t.node.tag2;
r.sel(n);
}
});
this._btns.push(a);
}
this.sel(0);
this.addEventListener("INPUT_CHANGE", function(t) {
var e = t + "个" + r._curItem.name() + "需要" + r._curItem.price() * t + "。\n要买进吗？";
r.getLayer(u.default.LAYER.DialogueLayer).setTxt(e);
});
this.addEventListener("MONEY_CHANGE", function(t) {
r.seekCompByName(cc.Label, "bg1/box2/label").string = String(t);
});
};
e.prototype._initList = function(t) {
var e, r, n, a, i = this, s = [];
try {
for (var u = _(t), f = u.next(); !f.done; f = u.next()) {
var h = f.value, p = new c.default(h, 1);
p.category() == o.ITEM_CATEGORY.PROPERTY && s.push(p);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
f && !f.done && (r = u.return) && r.call(u);
} finally {
if (e) throw e.error;
}
}
s.sort(function(t, e) {
return t.id() - e.id();
});
this._bags2 = s;
if (s.length < 1) this.item2.active = !1; else {
this._items2 = [];
var d = l.default.instance().money(), y = 0, v = function(t) {
var e, r, n;
0 == y ? n = A.item2 : (n = cc.instantiate(A.item2)).parent = A.item2.parent;
n.tag2 = y;
A.loadByUrl(function(t) {
t.err || (i.seekCompByName(cc.Sprite, "box2/icon", n).spriteFrame = t.ret);
}, "Global/texture/Item/" + t.icon() + "-1", cc.SpriteFrame);
var a = d < t.price(), o = a ? A._color3 : A._color1, s = a ? A._color2 : A._color1;
A._items2.push(n);
var c = l.default.instance().itemTotal(t), u = [ t.name(), c.tn, t.price() ], f = 0;
try {
for (var h = (e = void 0, _(u)), p = h.next(); !p.done; p = h.next()) {
var v = p.value, T = A.seekCompByName(cc.Label, "label" + f, n);
T.string = String(v);
T.node.color = 4 == f ? s : o;
f++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
p && !p.done && (r = h.return) && r.call(h);
} finally {
if (e) throw e.error;
}
}
y++;
A.addTouchEventListener(n, A.onClick2.bind(A));
}, A = this;
try {
for (var T = _(s), m = T.next(); !m.done; m = T.next()) v(m.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
m && !m.done && (a = T.return) && a.call(T);
} finally {
if (n) throw n.error;
}
}
}
};
e.prototype._ref44 = function() {
var t, e, r = l.default.instance().money(), n = 0;
try {
for (var a = _(this._items2), i = a.next(); !i.done; i = a.next()) {
var o = i.value, s = this.seekCompByName(cc.Label, "label1", o), c = this._bags2[n], u = 0;
l.default.instance().itemStore().item(c.id()) && (u = c.count());
s.string = String(u);
for (var f = r < c.price(), h = f ? this._color3 : this._color1, p = f ? this._color2 : this._color1, d = 0; d < 3; d++) this.seekNodeByName("label" + d, o).color = 4 == d ? p : h;
this.seekCompByName(cc.Label, "label2", o).string = String(c.price());
n++;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
i && !i.done && (e = a.return) && e.call(a);
} finally {
if (t) throw t.error;
}
}
};
e.prototype.onClick2 = function(t, e) {
var r = this;
if (1 != e) {
var n = t.tag2, a = this._items2[n];
switch (e) {
case 0:
var i = this._bags2[n];
a.getComponent(cc.Sprite).spriteFrame = this.bgimg;
this._unHandle();
this.scheduleOnce(this._handle = function() {
r._handle = void 0;
a.getComponent(cc.Sprite).spriteFrame = null;
r.addLayer(s.default.LAYER.ItemLayer, i);
}, 1);
break;

case 2:
if (this._handle) {
a.getComponent(cc.Sprite).spriteFrame = null;
this._unHandle();
var f = this._bags2[n], _ = l.default.instance().itemTotal(f).tn, h = s.default.range(Math.floor(l.default.instance().money() / f.price()), 0, Math.max(0, 99 - _)), p = this._data.unit_id;
if (h < 1) {
var d = "&" + p + "\n" + f.name() + "数量已达上限，\n无法继续买入。";
this.addLayer(u.default.LAYER.DialogueLayer, {
txt: d
});
} else {
this._curItem = f;
d = "&" + p + "\n1个" + f.name() + "需要" + f.price() + "。\n要买进吗？";
this.addLayer(u.default.LAYER.DialogueLayer, {
flag: 0,
txt: d
});
this.addLayer(s.default.LAYER.MsgBox3, {
lab0: "买进",
txt: "买进数(1 - %d)：",
count: h,
func: function(t) {
r.removeLayer(u.default.LAYER.DialogueLayer);
if (0 != t) {
r.playSoundEffect(o.SOUND_INDEX.PUSH_STORE);
l.default.instance().addMoney(-f.price() * t);
var e = new c.default(f.id(), 1, t);
l.default.instance().itemStore().push(e);
r._ref44();
}
}
});
}
}
break;

case 3:
if (this._handle) {
this._unHandle();
a.getComponent(cc.Sprite).spriteFrame = null;
}
}
}
};
e.prototype.clickItem = function(t) {
var e = this;
if (!(l.default.instance().money() < t.price())) {
var r = "&" + this._data.unit_id + "\nLv." + t.lv() + " " + t.name() + "的价格是" + t.price() + "。\n要买进吗？";
this.addLayer(u.default.LAYER.DialogueLayer, {
flag: 0,
txt: r
});
this.addLayer(s.default.LAYER.MsgBox2, function(r) {
e.removeLayer(u.default.LAYER.DialogueLayer);
if (0 == r) do {
var n = e._unit.canEquip(t);
if (0 != n) {
if (-1 == n) {
e.cmdToast('"' + e._unit.name() + '"无法装备"' + t.name() + '"');
break;
}
e.cmdToast('"' + e._unit.name() + '"等级需到达(' + n + ')级，才能装备"' + t.name() + '"');
break;
}
l.default.instance().addMoney(-t.price());
e.playSoundEffect(o.SOUND_INDEX.PUSH_STORE);
var a = new c.default(t.id(), t.lv());
e._unit.equipItem(a, t.category(), 1);
e.refUnitInfo();
e._ref();
} while (0);
});
}
};
e.prototype.equip = function(t, e) {
if (2 == t) {
var r = this._unit.equip(e);
r && this.addLayer(s.default.LAYER.ItemLayer, r);
}
};
e.prototype.sel = function(t) {
var e, r;
if (this._sel != t) {
this._sel = t;
var n = 0;
try {
for (var a = _(this._panels), i = a.next(); !i.done; i = a.next()) {
i.value.active = n == t;
this._btns[n].interactable = n != t;
n++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
1 != t || this._bags2 || this._initList(this._data.item_ids);
}
};
e.prototype.refItem = function(t, e, r, n) {
var a, i, o = 0 == this._unit.canEquip(r), s = l.default.instance().money(), c = l.default.instance().itemTotal(r), u = [ r.name(), r.name_property(), r.lv(), c.cn, c.tn, r.price() ], f = s >= r.price(), h = 0;
try {
for (var p = _(u), d = p.next(); !d.done; d = p.next()) {
var y = d.value, v = this.seekCompByName(cc.Label, "label" + h, n);
v.string = String(y);
do {
if (6 == h) {
v.node.color = f ? this._color1 : this._color2;
break;
}
v.node.color = o && f ? this._color1 : this._color3;
} while (0);
h++;
}
} catch (t) {
a = {
error: t
};
} finally {
try {
d && !d.done && (i = p.return) && i.call(p);
} finally {
if (a) throw a.error;
}
}
};
i([ d(cc.Node) ], e.prototype, "item2", void 0);
return i([ p ], e);
}(f.default);
r.default = y;
cc._RF.pop();
}, {
"./Config": "Config",
"./Hall": "Hall",
"./Instance": "Instance",
"./Item": "Item",
"./Model": "Model",
"./UnitInfoBaseLayer": "UnitInfoBaseLayer"
} ],
ChooseLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "a0bf0z3R/VNtpwbneQf9Yal", "ChooseLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = cc._decorator, l = c.ccclass, u = (c.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this;
this.node.zIndex = s.Z_INDEX.CHOICE_LAYER;
-1 != t.face && this.loadByUrl(function(t) {
t.err || (e.seekCompByName(cc.Sprite, "bg/face").spriteFrame = t.ret);
}, "Global/texture/Head/" + t.face, cc.SpriteFrame);
for (var r = t.info, n = (r = r.replace(/\\n/g, "\n")).split("\n"), a = 1; a < 4; a++) {
var i = this.seekCompByName(cc.Button, "bg/bg3/button" + a);
i.node.tag2 = a;
i.node.active = a <= n.length;
if (i.node.active) {
this.seekCompByName(cc.Label, "bg6/Label", i.node).string = n[a - 1];
this.addTouchEventListener(i, function(r, n) {
if (2 == n) {
e.removeFromParent();
t.fn(r.node.tag2);
}
});
}
}
};
return i([ l ], e);
}(o.default));
r.default = u;
cc._RF.pop();
}, {
"./Config": "Config",
"./UILayer": "UILayer"
} ],
CommandLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "079da1IfnpKsIYL4lUP7k2G", "CommandLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./InfoBaseLayer"), s = cc._decorator, c = s.ccclass, l = s.property, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.huise = null;
return e;
}
e.prototype.onCreate = function(t) {
var e = this;
this._setBg("bg");
var r = t.c;
this._setpos(r.node());
this._callBack = t.func;
var n = t.flag, a = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(a, function(t, r) {
if (2 == r) {
e.removeFromParent();
e._callBack(6);
}
});
for (var i = 0; i < 7; i++) {
var o = this.seekCompByName(cc.Button, "bg/button" + i);
if (i < 5) {
var s = 0 != (1 << i & n);
o.interactable = s;
if (!s) {
this.seekNodeByName("Background/Label", o.node).color = cc.color(10526880);
for (var c = 0; c < 2; c++) this.seekCompByName(cc.Sprite, "Background/img" + c, o.node).setMaterial(0, this.huise);
}
}
o.node.tag2 = i;
this.addTouchEventListener(o, function(t, r) {
if (2 == r) {
e.removeFromParent();
e._callBack(t.node.tag2);
}
});
}
};
i([ l(cc.Material) ], e.prototype, "huise", void 0);
return i([ c ], e);
}(o.default);
r.default = u;
cc._RF.pop();
}, {
"./InfoBaseLayer": "InfoBaseLayer"
} ],
Config: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "2653clqYsxMuZBDLyICPI2D", "Config");
Object.defineProperty(r, "__esModule", {
value: !0
});
r.MAGIC_FLAG = r.SKILL_TYPE = r.HUANSHU_FLAG = r.MAGIC_TARGET = r.MAGIC_TYPE = r.EFFECT_RANGE = r.ATTACK_RANGE = r.MAGIC_CLASS = r.UNIT_TYPE = r.ARM_TYPE = r.ITEM_CAN_EQUIP_FLAG = r.ITEM_ATTR_NAME = r.MAGIC_ATTR_NAME = r.ARM_ATTR_NAME = r.UNIT_ATTR_NAME = r.ITEM_CATEGORY_FLAG = r.ITEM_CLASS = r.ITEM_CATEGORY = r.SOUND_INDEX = r.DIR = r.BG_SOUND_IDX = r.TERRAIN = r.TITLE_SIZE = r.WEAPONS_TYPE = r.PROPERTY_TYPE = r.Z_INDEX = r.ARMOR_TYPE = r.STAGE = r.CONFIG = r.EX_CMDS = void 0;
(function(t) {
t[t.EVENT = 0] = "EVENT";
t[t.TCP_WAIT = 1] = "TCP_WAIT";
t[t.TOAST = 2] = "TOAST";
t[t.INTO_GAME = 3] = "INTO_GAME";
t[t.ADD_LAYER = 4] = "ADD_LAYER";
t[t.CTRL_TCP = 5] = "CTRL_TCP";
})(r.EX_CMDS || (r.EX_CMDS = {}));
(function(t) {
t[t.INDEX_INFO = 0] = "INDEX_INFO";
t[t.GAME_CFG = 1] = "GAME_CFG";
t[t.EX_DATA = 2] = "EX_DATA";
t[t.MEFF = 3] = "MEFF";
})(r.CONFIG || (r.CONFIG = {}));
(function(t) {
t.WELCOME = "Welcome/scene/Welcome";
t.LOGIN_SCENE = "Login/scene/Login";
t.HALL_SCENE = "Hall/scene/Hall";
t.BATTLE_SCENE = "Battle/scene/Battle";
t.LOSE = "Lose/scene/Lose";
})(r.STAGE || (r.STAGE = {}));
(function(t) {
t[t.ARMOUR = 0] = "ARMOUR";
t[t.CLOTHING = 1] = "CLOTHING";
})(r.ARMOR_TYPE || (r.ARMOR_TYPE = {}));
(function(t) {
t[t.HallMenu = 100] = "HallMenu";
t[t.SKIP_LAYER = 101] = "SKIP_LAYER";
t[t.MSGBOX = 102] = "MSGBOX";
t[t.CHOICE_LAYER = 103] = "CHOICE_LAYER";
t[t.TOAST = 104] = "TOAST";
})(r.Z_INDEX || (r.Z_INDEX = {}));
(function(t) {
t[t.RESUME = 0] = "RESUME";
})(r.PROPERTY_TYPE || (r.PROPERTY_TYPE = {}));
(function(t) {
t[t.SWORD = 0] = "SWORD";
t[t.GUN = 1] = "GUN";
t[t.BOW = 2] = "BOW";
t[t.FAN = 3] = "FAN";
})(r.WEAPONS_TYPE || (r.WEAPONS_TYPE = {}));
r.TITLE_SIZE = 48;
(function(t) {
t[t.UNKNOW = -1] = "UNKNOW";
t[t.PING_YUAN = 0] = "PING_YUAN";
t[t.CAO_YUAN = 1] = "CAO_YUAN";
t[t.SHU_LING = 2] = "SHU_LING";
t[t.HUANG_DI = 3] = "HUANG_DI";
t[t.SHAN_DI = 4] = "SHAN_DI";
t[t.YAN_SHAN = 5] = "YAN_SHAN";
t[t.SHAN_YA = 6] = "SHAN_YA";
t[t.XUE_YUAN = 7] = "XUE_YUAN";
t[t.QIAO_LIANG = 8] = "QIAO_LIANG";
t[t.QIAN_TAN = 9] = "QIAN_TAN";
t[t.ZHAO_ZE = 10] = "ZHAO_ZE";
t[t.CHI_TANG = 11] = "CHI_TANG";
t[t.XIAO_HE = 12] = "XIAO_HE";
t[t.DA_HE = 13] = "DA_HE";
t[t.ZHA_LAN = 14] = "ZHA_LAN";
t[t.CHEN_QIANG = 15] = "CHEN_QIANG";
t[t.CHEN_NEI = 16] = "CHEN_NEI";
t[t.CHEN_MEN = 17] = "CHEN_MEN";
t[t.CHEN_CHI = 18] = "CHEN_CHI";
t[t.GUAN_AI = 19] = "GUAN_AI";
t[t.LU_YAN = 20] = "LU_YAN";
t[t.CUN_LUO = 21] = "CUN_LUO";
t[t.BIN_YIN = 22] = "BIN_YIN";
t[t.MING_JU = 23] = "MING_JU";
t[t.BAO_WU_KU = 24] = "BAO_WU_KU";
t[t.SHUI_CHI = 25] = "SHUI_CHI";
t[t.HUO = 26] = "HUO";
t[t.CHUAN = 27] = "CHUAN";
t[t.JI_TAN = 28] = "JI_TAN";
t[t.DI_XIA = 29] = "DI_XIA";
})(r.TERRAIN || (r.TERRAIN = {}));
(function(t) {
t[t.ENTER_DANTIAO = 8] = "ENTER_DANTIAO";
t[t.REWARD = 7] = "REWARD";
})(r.BG_SOUND_IDX || (r.BG_SOUND_IDX = {}));
(function(t) {
t[t.UNKNOW = -1] = "UNKNOW";
t[t.UP = 0] = "UP";
t[t.RIGHT = 1] = "RIGHT";
t[t.DOWN = 2] = "DOWN";
t[t.LEFT = 3] = "LEFT";
})(r.DIR || (r.DIR = {}));
(function(t) {
t[t.INIT_BATTLE = 4] = "INIT_BATTLE";
t[t.FIGHT = 5] = "FIGHT";
t[t.TURN_DIR = 6] = "TURN_DIR";
t[t.HUI_KONG = 7] = "HUI_KONG";
t[t.PUSH_STORE = 9] = "PUSH_STORE";
t[t.ADD_MONEY = 10] = "ADD_MONEY";
t[t.unit_UPGRADE = 12] = "unit_UPGRADE";
t[t.ITEM_UPGRADE = 13] = "ITEM_UPGRADE";
t[t.GET_ITEM = 14] = "GET_ITEM";
t[t.UNIT_SHOW = 15] = "UNIT_SHOW";
t[t.MEN_KAIGUAN = 18] = "MEN_KAIGUAN";
t[t.XINGZOU = 23] = "XINGZOU";
t[t.MATISHEN = 24] = "MATISHEN";
t[t.LUNZI = 25] = "LUNZI";
t[t.XUEYUAN = 26] = "XUEYUAN";
t[t.SHULING = 27] = "SHULING";
t[t.ZHAOZE = 28] = "ZHAOZE";
t[t.HELIU = 29] = "HELIU";
t[t.BLOCK_QING = 30] = "BLOCK_QING";
t[t.BLOCK_ZHONG = 31] = "BLOCK_ZHONG";
t[t.YUBEI_GUEN_QIANG = 32] = "YUBEI_GUEN_QIANG";
t[t.YUBEI_JIAN = 34] = "YUBEI_JIAN";
t[t.YUBEI_GONG = 37] = "YUBEI_GONG";
t[t.HARM_QING = 35] = "HARM_QING";
t[t.HARM_ZHONG = 36] = "HARM_ZHONG";
t[t.HUIFU = 39] = "HUIFU";
t[t.LOSE = 40] = "LOSE";
t[t.USER_PROC = 41] = "USER_PROC";
t[t.QI_HUO = 100] = "QI_HUO";
t[t.YIN = 109] = "YIN";
t[t.YU = 110] = "YU";
t[t.QING = 111] = "QING";
t[t.HAOYU = 135] = "HAOYU";
t[t.XUE = 136] = "XUE";
t[t.WEATHER_CHANGE = 134] = "WEATHER_CHANGE";
})(r.SOUND_INDEX || (r.SOUND_INDEX = {}));
(function(t) {
t[t.WEAPONS = 0] = "WEAPONS";
t[t.ARMOR = 1] = "ARMOR";
t[t.AUXILIARY = 2] = "AUXILIARY";
t[t.PROPERTY = 3] = "PROPERTY";
t[t.KEEP = 4] = "KEEP";
})(r.ITEM_CATEGORY || (r.ITEM_CATEGORY = {}));
(function(t) {
t[t.JIAN = 0] = "JIAN";
t[t.QIANG = 1] = "QIANG";
t[t.GONG = 2] = "GONG";
t[t.GUEN = 3] = "GUEN";
t[t.PAO = 4] = "PAO";
t[t.SHAN = 5] = "SHAN";
t[t.BAOJIAN = 6] = "BAOJIAN";
t[t.KAIJIA = 7] = "KAIJIA";
t[t.YIFU = 8] = "YIFU";
t[t.FUZHU = 9] = "FUZHU";
t[t.DAOJU = 10] = "DAOJU";
})(r.ITEM_CLASS || (r.ITEM_CLASS = {}));
(function(t) {
t[t.WEAPONS = 1] = "WEAPONS";
t[t.ARMOR = 2] = "ARMOR";
t[t.AUXILIARY = 4] = "AUXILIARY";
t[t.PROPERTY = 8] = "PROPERTY";
t[t.KEEP = 16] = "KEEP";
})(r.ITEM_CATEGORY_FLAG || (r.ITEM_CATEGORY_FLAG = {}));
(function(t) {
t[t.R_AVATAR = 0] = "R_AVATAR";
t[t.FACE = 1] = "FACE";
t[t.ATT = 2] = "ATT";
t[t.DEF = 3] = "DEF";
t[t.SPR = 4] = "SPR";
t[t.CRI = 5] = "CRI";
t[t.MOR = 6] = "MOR";
t[t.HP = 7] = "HP";
t[t.MP = 8] = "MP";
t[t.WL = 9] = "WL";
t[t.TS = 10] = "TS";
t[t.ZL = 11] = "ZL";
t[t.MJ = 12] = "MJ";
t[t.YQ = 13] = "YQ";
t[t.BATTLE_N = 14] = "BATTLE_N";
t[t.RETREAT_N = 15] = "RETREAT_N";
t[t.MINE_FLAG = 16] = "MINE_FLAG";
t[t.ARM = 17] = "ARM";
t[t.UNIT_LEVEL = 18] = "UNIT_LEVEL";
t[t.UNIT_EXP = 19] = "UNIT_EXP";
t[t.BAOLIU1 = 20] = "BAOLIU1";
t[t.BAOLIU2 = 21] = "BAOLIU2";
t[t.BAOLIU3 = 22] = "BAOLIU3";
t[t.BAOLIU4 = 23] = "BAOLIU4";
t[t.BAOLIU5 = 24] = "BAOLIU5";
t[t.BAOLIU6 = 25] = "BAOLIU6";
t[t.BAOLIU7 = 26] = "BAOLIU7";
t[t.S_AVATAR = 27] = "S_AVATAR";
t[t.INDEX = 28] = "INDEX";
t[t.X = 29] = "X";
t[t.Y = 30] = "Y";
t[t.ACTION_FLAG = 31] = "ACTION_FLAG";
t[t.DIR = 32] = "DIR";
t[t.CUR_HP = 33] = "CUR_HP";
t[t.CUR_MP = 34] = "CUR_MP";
t[t.ATT_STATUS = 35] = "ATT_STATUS";
t[t.DEF_STATUS = 36] = "DEF_STATUS";
t[t.SPR_STATUS = 37] = "SPR_STATUS";
t[t.CRI_STATUS = 38] = "CRI_STATUS";
t[t.MOR_STATUS = 39] = "MOR_STATUS";
t[t.MOV_STATUS = 40] = "MOV_STATUS";
t[t.HEALTH_STATUS = 41] = "HEALTH_STATUS";
t[t.MOV = 42] = "MOV";
t[t.DEF_WEAPON = 43] = "DEF_WEAPON";
t[t.DEF_ARMOR = 44] = "DEF_ARMOR";
t[t.DEF_ASSIST = 45] = "DEF_ASSIST";
t[t.NAME = 46] = "NAME";
t[t.INTRO = 47] = "INTRO";
t[t.FUNCTION = 48] = "FUNCTION";
t[t.SKILL_INTRO = 49] = "SKILL_INTRO";
t[t.RETREAT_TXT = 50] = "RETREAT_TXT";
t[t.CRIT_TXT = 51] = "CRIT_TXT";
t[t.REF = 52] = "REF";
})(r.UNIT_ATTR_NAME || (r.UNIT_ATTR_NAME = {}));
(function(t) {
t[t.ATT = 0] = "ATT";
t[t.DEF = 1] = "DEF";
t[t.SPR = 2] = "SPR";
t[t.CRI = 3] = "CRI";
t[t.MOR = 4] = "MOR";
t[t.MOV = 5] = "MOV";
t[t.HP = 6] = "HP";
t[t.MP = 7] = "MP";
t[t.HITAREA = 8] = "HITAREA";
t[t.CAN_EQUIP = 9] = "CAN_EQUIP";
t[t.INTRO = 10] = "INTRO";
t[t.FUNCTION = 11] = "FUNCTION";
t[t.SKILL_INTRO = 12] = "SKILL_INTRO";
t[t.NAME = 13] = "NAME";
t[t.S_AVATAR_GROUP = 14] = "S_AVATAR_GROUP";
t[t.ARM_GROUP = 15] = "ARM_GROUP";
t[t.CAN_UPGRADE = 16] = "CAN_UPGRADE";
t[t.CRIT_MSG = 17] = "CRIT_MSG";
t[t.RIDE = 18] = "RIDE";
t[t.ONLY_S_AVATAR = 19] = "ONLY_S_AVATAR";
t[t.WEAPON_TYPE = 20] = "WEAPON_TYPE";
t[t.ARMOR_TYPE = 21] = "ARMOR_TYPE";
t[t.MOVE_SOUND = 22] = "MOVE_SOUND";
t[t.MOVE_SPEED = 23] = "MOVE_SPEED";
t[t.REMOTE_ARM = 24] = "REMOTE_ARM";
t[t.ARM_TYPE = 25] = "ARM_TYPE";
t[t.MAGIC_HARM = 26] = "MAGIC_HARM";
t[t.SIEGE = 27] = "SIEGE";
t[t.ATK_DELAY = 28] = "ATK_DELAY";
t[t.ARM_RESTRAIN = 29] = "ARM_RESTRAIN";
t[t.TERRAIN = 30] = "TERRAIN";
t[t.FORCES_NAME = 31] = "FORCES_NAME";
t[t.ARM_BELONG = 32] = "ARM_BELONG";
t[t.ARM_PHASE = 33] = "ARM_PHASE";
})(r.ARM_ATTR_NAME || (r.ARM_ATTR_NAME = {}));
(function(t) {
t[t.NAME = 0] = "NAME";
t[t.TYPE = 1] = "TYPE";
t[t.TARGET = 2] = "TARGET";
t[t.HITAREA = 3] = "HITAREA";
t[t.EFFAREA = 4] = "EFFAREA";
t[t.EXPEND_MP = 5] = "EXPEND_MP";
t[t.ICON = 6] = "ICON";
t[t.LEARN_LEVEL = 7] = "LEARN_LEVEL";
t[t.INTRO = 8] = "INTRO";
t[t.HARM_RATE = 9] = "HARM_RATE";
t[t.EFFECT = 10] = "EFFECT";
t[t.BELONG_CLASS = 11] = "BELONG_CLASS";
t[t.CLASS_NAME = 12] = "CLASS_NAME";
t[t.MEFF = 13] = "MEFF";
t[t.MEFF2 = 14] = "MEFF2";
t[t.MCALL = 15] = "MCALL";
t[t.MCALL_CENTER = 16] = "MCALL_CENTER";
t[t.ALL_SCREEN = 17] = "ALL_SCREEN";
t[t.SELF = 18] = "SELF";
t[t.IGNORE_UNIT_TYPE = 19] = "IGNORE_UNIT_TYPE";
t[t.WEATHER_RATE = 20] = "WEATHER_RATE";
t[t.TERRAIN_RATE = 21] = "TERRAIN_RATE";
t[t.EXTEND_DATA = 22] = "EXTEND_DATA";
t[t.MAST_SUCC = 23] = "MAST_SUCC";
t[t.PO_JIA = 24] = "PO_JIA";
t[t.RANDOM_TARGET = 25] = "RANDOM_TARGET";
})(r.MAGIC_ATTR_NAME || (r.MAGIC_ATTR_NAME = {}));
(function(t) {
t[t.NAME = 0] = "NAME";
t[t.CATEGORY = 1] = "CATEGORY";
t[t.PRICE = 2] = "PRICE";
t[t.ICON = 3] = "ICON";
t[t.TYPE = 4] = "TYPE";
t[t.ARM = 5] = "ARM";
t[t.FUNCTION = 6] = "FUNCTION";
t[t.SKILL_INTRO = 7] = "SKILL_INTRO";
t[t.PHASE = 8] = "PHASE";
t[t.INTRO = 9] = "INTRO";
t[t.EQUIP_ARM = 10] = "EQUIP_ARM";
t[t.EQUIP_FLAG = 11] = "EQUIP_FLAG";
t[t.UPGRADE_PHASE = 12] = "UPGRADE_PHASE";
t[t.XULI_EFFECT = 13] = "XULI_EFFECT";
t[t.CLASS_NAME = 14] = "CLASS_NAME";
t[t.ATK_ADD_EXP = 15] = "ATK_ADD_EXP";
t[t.MAGIC_ADD_EXP = 16] = "MAGIC_ADD_EXP";
t[t.MAX_LV = 17] = "MAX_LV";
})(r.ITEM_ATTR_NAME || (r.ITEM_ATTR_NAME = {}));
(function(t) {
t[t.NO_EQUIP = 0] = "NO_EQUIP";
t[t.CAN_EQUIP = 1] = "CAN_EQUIP";
t[t.ALL_CAN_EQUIP = 2] = "ALL_CAN_EQUIP";
})(r.ITEM_CAN_EQUIP_FLAG || (r.ITEM_CAN_EQUIP_FLAG = {}));
(function(t) {
t[t.QUAN_NENG = 0] = "QUAN_NENG";
t[t.WEN_GUAN = 1] = "WEN_GUAN";
t[t.WU_JIANG = 2] = "WU_JIANG";
})(r.ARM_TYPE || (r.ARM_TYPE = {}));
(function(t) {
t[t.MINE = 0] = "MINE";
t[t.FRIEND = 1] = "FRIEND";
t[t.ENEMY = 2] = "ENEMY";
t[t.AID = 3] = "AID";
})(r.UNIT_TYPE || (r.UNIT_TYPE = {}));
(function(t) {
t[t.HUO = 0] = "HUO";
t[t.SHUI = 1] = "SHUI";
t[t.FENG = 2] = "FENG";
t[t.TU = 3] = "TU";
t[t.LEI = 4] = "LEI";
t[t.YISHANG = 5] = "YISHANG";
t[t.HUIXUE = 6] = "HUIXUE";
t[t.HUILAN = 7] = "HUILAN";
t[t.GANRAO = 8] = "GANRAO";
t[t.ZHIYUAN = 9] = "ZHIYUAN";
t[t.TESHU = 10] = "TESHU";
t[t.SHEN = 11] = "SHEN";
})(r.MAGIC_CLASS || (r.MAGIC_CLASS = {}));
(function(t) {
t[t.QUN_XIONG = 0] = "QUN_XIONG";
t[t.BU_BING = 1] = "BU_BING";
t[t.GONG_BING = 2] = "GONG_BING";
t[t.NU_BING = 3] = "NU_BING";
t[t.LIAN_NU_BING = 4] = "LIAN_NU_BING";
t[t.BAO_YAN = 5] = "BAO_YAN";
t[t.MO_YU_JIAN1 = 6] = "MO_YU_JIAN1";
t[t.QING_PAO_CHE = 7] = "QING_PAO_CHE";
t[t.PI_LI_CHE = 8] = "PI_LI_CHE";
t[t.GONG_QI_BING = 9] = "GONG_QI_BING";
t[t.ALL_SCREEN = 10] = "ALL_SCREEN";
t[t.SELF = 11] = "SELF";
t[t.MO_YU_JIAN2 = 12] = "MO_YU_JIAN2";
t[t.MO_YU_JIAN3 = 13] = "MO_YU_JIAN3";
t[t.SPECIAL = 14] = "SPECIAL";
t[t.BIG_SQUARE = 15] = "BIG_SQUARE";
t[t.CI_KE1 = 16] = "CI_KE1";
t[t.CI_KE2 = 17] = "CI_KE2";
t[t.CI_KE3 = 18] = "CI_KE3";
t[t.DA_BAO_YAN = 19] = "DA_BAO_YAN";
t[t.FANG_KUAI1 = 20] = "FANG_KUAI1";
t[t.FANG_KUAI2 = 21] = "FANG_KUAI2";
t[t.FANG_KUAI3 = 22] = "FANG_KUAI3";
t[t.JIAO_CHA_YI_GE = 23] = "JIAO_CHA_YI_GE";
t[t.JIAO_CHA_ER_GE = 24] = "JIAO_CHA_ER_GE";
t[t.QING_TING = 25] = "QING_TING";
t[t.YUN_XIA = 26] = "YUN_XIA";
t[t.TENG_GONG = 27] = "TENG_GONG";
t[t.NU = 28] = "NU";
t[t.ZHAN_YUE = 29] = "ZHAN_YUE";
t[t.SI_FANG_ZHU_GONG = 30] = "SI_FANG_ZHU_GONG";
t[t.NAN_MAN_NU = 31] = "NAN_MAN_NU";
t[t.YIER_GE = 32] = "YIER_GE";
})(r.ATTACK_RANGE || (r.ATTACK_RANGE = {}));
(function(t) {
t[t.ZHUORE = 0] = "ZHUORE";
t[t.SHIZI = 1] = "SHIZI";
t[t.JIUGONG = 2] = "JIUGONG";
t[t.MOYUJIAN = 3] = "MOYUJIAN";
t[t.LIANGGE = 4] = "LIANGGE";
t[t.LIUGE = 5] = "LIUGE";
t[t.QINGLONG = 6] = "QINGLONG";
t[t.SANGE = 7] = "SANGE";
t[t.FANGKUAI = 8] = "FANGKUAI";
t[t.HUIXUAN = 9] = "HUIXUAN";
t[t.KUANGWU = 10] = "KUANGWU";
t[t.HENGSAO = 11] = "HENGSAO";
t[t.YUANZHEN = 12] = "YUANZHEN";
})(r.EFFECT_RANGE || (r.EFFECT_RANGE = {}));
(function(t) {
t[t.GONG_HUO = 0] = "GONG_HUO";
t[t.GONG_SHUI = 1] = "GONG_SHUI";
t[t.GONG_DI = 2] = "GONG_DI";
t[t.GONG_FENG = 3] = "GONG_FENG";
t[t.LIANJI = 4] = "LIANJI";
t[t.MEIHUO = 5] = "MEIHUO";
t[t.XISHOU_MP = 6] = "XISHOU_MP";
t[t.NENGLI_XJ = 7] = "NENGLI_XJ";
t[t.FANGYU_XJ = 8] = "FANGYU_XJ";
t[t.LEI_JI = 9] = "LEI_JI";
t[t.XI_XUE = 10] = "XI_XUE";
t[t.BL1 = 11] = "BL1";
t[t.BAZHENTU = 12] = "BAZHENTU";
t[t.XUANWU = 13] = "XUANWU";
t[t.SHUAIQI = 14] = "SHUAIQI";
t[t.HUNLUAN = 15] = "HUNLUAN";
t[t.ZHONGDU = 16] = "ZHONGDU";
t[t.MABI = 17] = "MABI";
t[t.FENGZHOU = 18] = "FENGZHOU";
t[t.HUIFU_HP = 19] = "HUIFU_HP";
t[t.HUIFU_MP = 20] = "HUIFU_MP";
t[t.JUEXING = 21] = "JUEXING";
t[t.HUIGUI = 22] = "HUIGUI";
t[t.QIHOUBIANHUA = 23] = "QIHOUBIANHUA";
t[t.BAIHU = 24] = "BAIHU";
t[t.BL2 = 25] = "BL2";
t[t.BL3 = 26] = "BL3";
t[t.QIANGXING = 27] = "QIANGXING";
})(r.MAGIC_TYPE || (r.MAGIC_TYPE = {}));
(function(t) {
t[t.ENEMY = 0] = "ENEMY";
t[t.MINE = 1] = "MINE";
t[t.WEATHER = 2] = "WEATHER";
})(r.MAGIC_TARGET || (r.MAGIC_TARGET = {}));
(function(t) {
t[t.WEATHER = 1] = "WEATHER";
t[t.TERRAIN = 2] = "TERRAIN";
})(r.HUANSHU_FLAG || (r.HUANSHU_FLAG = {}));
(function(t) {
t[t.EMPTY = -1] = "EMPTY";
t[t.ZIYU = 0] = "ZIYU";
t[t.YUNCHOU = 1] = "YUNCHOU";
t[t.POFANG = 2] = "POFANG";
t[t.DUNZOU = 3] = "DUNZOU";
t[t.JINBING = 4] = "JINBING";
t[t.PJGJ = 5] = "PJGJ";
t[t.CCFY = 6] = "CCFY";
t[t.FSLJ = 7] = "FSLJ";
t[t.TCDK = 8] = "TCDK";
t[t.CHOGNSU = 9] = "CHOGNSU";
t[t.YUHUI = 10] = "YUHUI";
t[t.XIANFA = 11] = "XIANFA";
t[t.RLPD = 12] = "RLPD";
t[t.WJFY = 13] = "WJFY";
t[t.DONGCHA = 14] = "DONGCHA";
t[t.JFGJ = 15] = "JFGJ";
t[t.YFDG = 16] = "YFDG";
t[t.JUNHUENG = 17] = "JUNHUENG";
t[t.HUANJI = 18] = "HUANJI";
t[t.WEIFENG = 19] = "WEIFENG";
t[t.YUNLIE = 20] = "YUNLIE";
t[t.CTGJ = 21] = "CTGJ";
t[t.SXLZ = 22] = "SXLZ";
t[t.TPGJ = 23] = "TPGJ";
t[t.FZGJ = 24] = "FZGJ";
t[t.JINGMIAO = 25] = "JINGMIAO";
t[t.DUOMOU = 26] = "DUOMOU";
t[t.LBWB = 27] = "LBWB";
t[t.FSMF = 28] = "FSMF";
t[t.FAKANG = 29] = "FAKANG";
t[t.YAOYAN = 30] = "YAOYAN";
t[t.JILI = 31] = "JILI";
t[t.YINGHUN = 32] = "YINGHUN";
t[t.FUZUO = 33] = "FUZUO";
t[t.GUIDAO = 34] = "GUIDAO";
t[t.ANYANG = 35] = "ANYANG";
t[t.YI_ZHONG = 36] = "YI_ZHONG";
t[t.HUNYOU = 37] = "HUNYOU";
t[t.JIANGU = 38] = "JIANGU";
t[t.BUJI = 39] = "BUJI";
t[t.HUIFUHP = 40] = "HUIFUHP";
t[t.HUIFUMP = 41] = "HUIFUMP";
t[t.ZLHL = 42] = "ZLHL";
t[t.ZLZD = 43] = "ZLZD";
t[t.ZLMB = 44] = "ZLMB";
t[t.ZLJZ = 45] = "ZLJZ";
t[t.HFZT = 46] = "HFZT";
t[t.WLSS = 47] = "WLSS";
t[t.ZLSS = 48] = "ZLSS";
t[t.TSLSS = 49] = "TSLSS";
t[t.MJLSS = 50] = "MJLSS";
t[t.YDSS = 51] = "YDSS";
t[t.WQHF = 52] = "WQHF";
t[t.BZSS = 53] = "BZSS";
t[t.XIDE = 54] = "XIDE";
t[t.HMGJ = 55] = "HMGJ";
t[t.CUIXIN = 56] = "CUIXIN";
t[t.SMFT = 57] = "SMFT";
t[t.HWYX = 58] = "HWYX";
t[t.JLDL = 59] = "JLDL";
t[t.GANGLIE = 60] = "GANGLIE";
t[t.FSGJ = 61] = "FSGJ";
t[t.GSDN = 62] = "GSDN";
t[t.JDGJ = 63] = "JDGJ";
t[t.JDKZ = 64] = "JDKZ";
t[t.SHIXUE = 65] = "SHIXUE";
t[t.TXGJ = 66] = "TXGJ";
t[t.HEJI = 67] = "HEJI";
t[t.JIJIU = 68] = "JIJIU";
t[t.SQGJ = 69] = "SQGJ";
t[t.TJGJ = 70] = "TJGJ";
t[t.JIANWEN = 71] = "JIANWEN";
t[t.LRHY = 72] = "LRHY";
t[t.SGGW = 73] = "SGGW";
t[t.JIE_WEI = 74] = "JIE_WEI";
t[t.QIANGGONG = 75] = "QIANGGONG";
t[t.HHGJ = 76] = "HHGJ";
t[t.LIEGONG = 77] = "LIEGONG";
t[t.CFGJ = 78] = "CFGJ";
t[t.WEISHE = 79] = "WEISHE";
t[t.BIAOHAN = 80] = "BIAOHAN";
t[t.QILING = 81] = "QILING";
t[t.GUIQI = 82] = "GUIQI";
t[t.KUANG_ZHAN = 83] = "KUANG_ZHAN";
t[t.JIANG = 84] = "JIANG";
t[t.GUIMOU = 85] = "GUIMOU";
t[t.XUSHI = 86] = "XUSHI";
t[t.WUSHENG = 87] = "WUSHENG";
t[t.FANGYUAN = 88] = "FANGYUAN";
t[t.TAZHENG = 89] = "TAZHENG";
t[t.XIXING = 90] = "XIXING";
t[t.WUWEI2 = 91] = "WUWEI2";
t[t.NIFAN = 92] = "NIFAN";
t[t.HUANGJIAN = 93] = "HUANGJIAN";
t[t.XIONGWEI = 94] = "XIONGWEI";
t[t.JUMA = 95] = "JUMA";
t[t.HUXI = 96] = "HUXI";
t[t.HUNU = 97] = "HUNU";
t[t.FANSHI = 98] = "FANSHI";
t[t.FEN_XUN = 99] = "FEN_XUN";
t[t.BIYUE = 100] = "BIYUE";
t[t.JUMIE = 101] = "JUMIE";
t[t.GANRAN = 102] = "GANRAN";
t[t.QUANCAI = 103] = "QUANCAI";
t[t.ZHUOYUE = 104] = "ZHUOYUE";
t[t.ZHENGDANG = 105] = "ZHENGDANG";
t[t.XIAOFA = 106] = "XIAOFA";
t[t.WUSHUANG = 107] = "WUSHUANG";
t[t.SHANZHAN = 108] = "SHANZHAN";
t[t.NIZHAN = 109] = "NIZHAN";
t[t.ZHANGCHI = 110] = "ZHANGCHI";
t[t.SHENWEI = 111] = "SHENWEI";
t[t.MAIDONG = 112] = "MAIDONG";
t[t.WUBIAN = 113] = "WUBIAN";
t[t.JINGWU = 114] = "JINGWU";
t[t.MENGZHE = 115] = "MENGZHE";
t[t.BADAO = 116] = "BADAO";
t[t.GKLH = 117] = "GKLH";
t[t.SHUANGQIANG = 118] = "SHUANGQIANG";
t[t.MBGJ = 119] = "MBGJ";
t[t.RZGJ = 120] = "RZGJ";
t[t.YDGJ = 121] = "YDGJ";
t[t.ROUBO = 122] = "ROUBO";
t[t.FSPJ = 123] = "FSPJ";
t[t.JINGWEI = 124] = "JINGWEI";
t[t.QUANYONG = 125] = "QUANYONG";
t[t.HUANSHU = 126] = "HUANSHU";
t[t.SHENSUAN = 127] = "SHENSUAN";
t[t.ZHONGZHUANG = 128] = "ZHONGZHUANG";
t[t.FANGZHEN = 129] = "FANGZHEN";
t[t.WUWEI = 130] = "WUWEI";
t[t.JUANWU = 131] = "JUANWU";
t[t.ZHANGSHI = 132] = "ZHANGSHI";
t[t.HUWEI = 133] = "HUWEI";
t[t.YINGREN = 134] = "YINGREN";
t[t.JINGGANG = 135] = "JINGGANG";
t[t.BUQU = 136] = "BUQU";
t[t.YOULING = 137] = "YOULING";
t[t.BISHI = 138] = "BISHI";
t[t.FEILONG = 139] = "FEILONG";
t[t.SHIPO = 140] = "SHIPO";
t[t.POSHI = 141] = "POSHI";
t[t.TIEBI = 142] = "TIEBI";
t[t.JQFY = 143] = "JQFY";
t[t.TIEQI = 144] = "TIEQI";
t[t.FSMY = 145] = "FSMY";
t[t.ZONGHU = 146] = "ZONGHU";
t[t.DUSHI = 147] = "DUSHI";
t[t.POFA = 148] = "POFA";
t[t.FANJI = 149] = "FANJI";
t[t.JDFSMZ = 150] = "JDFSMZ";
t[t.CHENGWEN = 151] = "CHENGWEN";
t[t.QIYONG = 152] = "QIYONG";
t[t.JUEXING = 153] = "JUEXING";
t[t.ZCCZ = 154] = "ZCCZ";
t[t.JIANXIONG = 155] = "JIANXIONG";
t[t.JIANTI = 156] = "JIANTI";
t[t.QUNLIAO = 157] = "QUNLIAO";
t[t.CHENZHUO = 158] = "CHENZHUO";
t[t.LENGJING = 159] = "LENGJING";
t[t.CANZHI = 160] = "CANZHI";
t[t.QINGGUO = 161] = "QINGGUO";
t[t.PHBF = 162] = "PHBF";
t[t.LUANZHEN = 163] = "LUANZHEN";
t[t.ZHONGJIA = 164] = "ZHONGJIA";
t[t.BANZU = 165] = "BANZU";
t[t.JIEPI = 166] = "JIEPI";
t[t.YAZHI = 167] = "YAZHI";
t[t.HUJIA = 168] = "HUJIA";
t[t.POZHENG = 169] = "POZHENG";
t[t.GANGDAN = 170] = "GANGDAN";
t[t.RENYUE = 171] = "RENYUE";
t[t.TJYD = 172] = "TJYD";
t[t.QIANGXING = 173] = "QIANGXING";
t[t.MANGHUN = 174] = "MANGHUN";
t[t.BIYI = 175] = "BIYI";
t[t.SHUANGFEI = 176] = "SHUANGFEI";
t[t.TIANSHE = 177] = "TIANSHE";
t[t.ZHISHUI = 178] = "ZHISHUI";
t[t.JIZHI = 179] = "JIZHI";
t[t.HUZHU = 180] = "HUZHU";
t[t.SHIHUN = 181] = "SHIHUN";
t[t.DILI = 182] = "DILI";
t[t.YUANMOU = 183] = "YUANMOU";
t[t.JINGXIE = 184] = "JINGXIE";
t[t.ELYD = 185] = "ELYD";
t[t.WEIYA = 186] = "WEIYA";
t[t.MIJI = 187] = "MIJI";
t[t.BINI = 188] = "BINI";
t[t.QIANZHI = 189] = "QIANZHI";
t[t.CANMOU = 190] = "CANMOU";
t[t.NENGZHENG = 191] = "NENGZHENG";
t[t.WUMOU = 192] = "WUMOU";
t[t.DIFA = 193] = "DIFA";
t[t.MIDAO = 194] = "MIDAO";
t[t.LINGDI = 195] = "LINGDI";
t[t.TIANXUAN = 196] = "TIANXUAN";
t[t.TIANZI = 197] = "TIANZI";
t[t.GUILV = 198] = "GUILV";
t[t.YUDUNG = 199] = "YUDUNG";
t[t.XIAOJI = 200] = "XIAOJI";
t[t.JIUYUAN = 201] = "JIUYUAN";
t[t.PI_CAO = 202] = "PI_CAO";
})(r.SKILL_TYPE || (r.SKILL_TYPE = {}));
(function(t) {
t[t.RESUME_HP = 1] = "RESUME_HP";
t[t.ATTACK = 2] = "ATTACK";
})(r.MAGIC_FLAG || (r.MAGIC_FLAG = {}));
cc._RF.pop();
}, {} ],
ControlScript: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "315e4x8PXdDcYwC9BJOkLq0", "ControlScript");
var n = this && this.__awaiter || function(t, e, r, n) {
return new (r || (r = Promise))(function(a, i) {
function o(t) {
try {
c(n.next(t));
} catch (t) {
i(t);
}
}
function s(t) {
try {
c(n.throw(t));
} catch (t) {
i(t);
}
}
function c(t) {
t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r(function(t) {
t(e);
})).then(o, s);
var e;
}
c((n = n.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(r, "__esModule", {
value: !0
});
r.ctrl_mine = r.ctrl_changeArm = r.ctrlUnitHide = r.jiesuan = r.setCharInfoBykey = r.playAtkAnime = void 0;
var i = t("./Model"), o = t("./BattleUnit"), s = t("./Battle");
t("./Config");
var c = t("./Instance"), l = t("./Item"), u = t("./Tool"), f = t("./BattleConfg"), _ = t("./Config"), h = (a = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
}, this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
});
r.playAtkAnime = function(t) {
return n(this, void 0, void 0, function() {
var e, r, n, o, s, c, l, u, h, p, d, y;
return a(this, function(a) {
switch (a.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = a.sent();
r = e.delegate;
t = e.helper;
n = e.unit;
o = e.target;
s = e.flag;
c = 0 != (1 & s);
l = 0 != (2 & s);
u = 0 != (4 & s);
r.centerUnit(n);
do {
if (c) {
h = f.BATTLE_ACTION.HIT_ATTACK;
break;
}
if (i.default.instance().armData(n.unit().arm(), _.ARM_ATTR_NAME.ATK_DELAY)) {
h = f.BATTLE_ACTION.GONG_JI_DELAY;
break;
}
h = f.BATTLE_ACTION.GONG_JI2;
} while (0);
p = n.countDir(o);
n.setAction2(h, {
dir: p,
hit: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 2:
a.sent();
if (!l) return [ 3, 4 ];
r.playSoundEffect(1 & s ? _.SOUND_INDEX.BLOCK_ZHONG : _.SOUND_INDEX.BLOCK_QING);
d = o.dir();
y = -1;
n && (y = o.countDir(n));
u && o.canBack(n.pos()) && o.backMove(n.pos());
o.setAction2(f.BATTLE_ACTION.FANG_YU, {
dir: y,
func: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 3:
a.sent();
o.defaultAction(d);
return [ 3, 6 ];

case 4:
r.playSoundEffect(c ? _.SOUND_INDEX.HARM_ZHONG : _.SOUND_INDEX.HARM_QING);
o.setAction2(f.BATTLE_ACTION.SHOU_GONG_JI3, {
dir: o.countDir(n),
func: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 5:
a.sent();
a.label = 6;

case 6:
n.defaultAction();
e.func();
return [ 2 ];
}
});
});
};
function p(t, e, r, n) {
var a = 0;
do {
if (!e.isExist() || e.isHunLuan()) {
a = 1;
break;
}
if (!r.isExist()) {
a = 2;
break;
}
var o = i.default.instance().magicData(n, _.MAGIC_ATTR_NAME.HITAREA);
if (-1 == t.filterHitAreaUnit(e, o, 10).indexOf(r)) {
a = 1;
break;
}
} while (0);
return a;
}
function d(t, e, r, o) {
return n(this, void 0, void 0, function() {
var n, s, c, l, u, h, d, y, v, A, E, I, g, b, S, U;
return a(this, function(a) {
switch (a.label) {
case 0:
t.enableNotify = !0;
t.playSoundEffect(_.SOUND_INDEX.FIGHT);
t.info2("围攻", function() {
e.next();
});
return [ 4, e.wait() ];

case 1:
a.sent();
t.unit_attack = r;
n = t.filterHitAreaUnit(o, r.control() ? _.ATTACK_RANGE.ALL_SCREEN : o.hitareaIdx(), 122);
s = [];
for (c = 0, l = n; c < l.length; c++) (u = l[c]).isInAttackRange(o) && s.push(u);
h = s.indexOf(r);
s.splice(h, 1);
s.unshift(r);
d = [];
y = o.unit().skill(_.SKILL_TYPE.XIANFA);
v = !0;
A = 0, E = s;
a.label = 2;

case 2:
if (!(A < E.length)) return [ 3, 8 ];
S = E[A];
return y ? 0 != t.testUnit(o, S) ? [ 3, 4 ] : [ 4, m(t, e, o, S, f.ATTACK_FLAG.ZHUDONG) ] : [ 3, 4 ];

case 3:
a.sent();
a.label = 4;

case 4:
if (1 == (U = t.testUnit(S, o))) return [ 3, 7 ];
if (2 == U) return [ 3, 8 ];
if (v) v = !1; else {
t.notify(3, S.unit().name() + " 响应了" + r.unit().name() + "的围攻", !1);
L(t.g_charinfo, S, "state", {
state: f.BATTLE_UNIT_STATUS.XD_STATUS
});
}
return [ 4, m(t, e, S, o, f.ATTACK_FLAG.ZHUDONG | f.ATTACK_FLAG.WEIGONG) ];

case 5:
a.sent();
d.push(S);
return [ 4, N(t, e, S, o) ];

case 6:
a.sent();
a.label = 7;

case 7:
A++;
return [ 3, 2 ];

case 8:
if (y) return [ 3, 12 ];
I = o.unit().skill(_.SKILL_TYPE.ZONGHU);
g = 0, b = d;
a.label = 9;

case 9:
if (!(g < b.length)) return [ 3, 12 ];
S = b[g];
U = void 0;
if (I) U = p(t, o, S, I.magic); else {
if (S.unit().skill(_.SKILL_TYPE.WEISHE)) return [ 3, 11 ];
U = t.testUnit(o, S);
}
if (1 == U) return [ 3, 12 ];
if (2 == U) return [ 3, 11 ];
I && t.notify(3, o.unit().name() + " 发动【" + I.name + "】，用" + i.default.instance().magicData(I.magic, _.MAGIC_ATTR_NAME.NAME) + "进行反击", !1);
return [ 4, T(t, e, o, S) ];

case 10:
a.sent();
return [ 3, 12 ];

case 11:
g++;
return [ 3, 9 ];

case 12:
t.enableNotify = !1;
return [ 2 ];
}
});
});
}
function y(t, e, r, i) {
return n(this, void 0, void 0, function() {
var n, o, s, c, l, u, h, p, d, y;
return a(this, function(a) {
switch (a.label) {
case 0:
t.enableNotify = !0;
if (!(n = r.unit().skill(_.SKILL_TYPE.FZGJ))) return [ 3, 5 ];
(o = t.filterHitAreaUnit(r, r.hitareaIdx(), 10)).sort(function(t, e) {
return t.hp_cur() - e.hp_cur();
});
o.splice(o.indexOf(i), 1);
o.unshift(i);
s = 1 + n.v;
c = new Set();
l = 0;
a.label = 1;

case 1:
if (!(l < s)) return [ 3, 4 ];
u = void 0;
for (h = 0, p = o; h < p.length; h++) if ((d = p[h]).isExist() && !c.has(d.unit().id())) {
u = d;
break;
}
if (!u) return [ 3, 4 ];
l > 0 && t.notify(3, r.unit().name() + " 发动【" + n.name + "】，继续攻击范围内的" + u.unit().name());
c.add(u.unit().id());
y = 0;
l > 0 && (y = f.ATTACK_FLAG.FZGJ);
return [ 4, v(t, e, r, u, y) ];

case 2:
a.sent();
a.label = 3;

case 3:
l++;
return [ 3, 1 ];

case 4:
return [ 3, 7 ];

case 5:
return [ 4, v(t, e, r, i, 0) ];

case 6:
a.sent();
a.label = 7;

case 7:
return [ 4, N(t, e, r, i) ];

case 8:
a.sent();
t.enableNotify = !1;
return [ 2 ];
}
});
});
}
function v(t, e, r, i, o) {
return n(this, void 0, void 0, function() {
var n, s, c, l, u, h, p, d, y;
return a(this, function(a) {
switch (a.label) {
case 0:
return (n = r.unit().skill(_.SKILL_TYPE.YDGJ)) ? [ 3, 2 ] : [ 4, A(t, e, r, i, o) ];

case 1:
a.sent();
return [ 2 ];

case 2:
(s = t.filterHitAreaUnit(r, r.hitareaIdx(), 2)).sort(function(t, e) {
return t.hp_cur() - e.hp_cur();
});
s.splice(s.indexOf(i), 1);
s.unshift(i);
c = 1 + n.v;
l = 0;
a.label = 3;

case 3:
if (!(l < c)) return [ 3, 6 ];
u = void 0;
for (h = 0, p = s; h < p.length; h++) if ((d = p[h]).isExist()) {
u = d;
break;
}
if (!u) return [ 3, 6 ];
l > 0 && t.notify(3, r.unit().name() + " 发动【" + n.name + "】，继续攻击范围内的" + u.unit().name());
y = o;
l > 0 && (y |= f.ATTACK_FLAG.YDGJ);
return [ 4, A(t, e, r, u, y) ];

case 4:
a.sent();
if (!u.isDeath()) return [ 3, 6 ];
l++;
a.label = 5;

case 5:
return [ 3, 3 ];

case 6:
return [ 2 ];
}
});
});
}
function A(t, e, r, i, o) {
return n(this, void 0, void 0, function() {
var n;
return a(this, function(a) {
switch (a.label) {
case 0:
if (i.unit().skill(_.SKILL_TYPE.XIANFA) && 0 == t.testUnit(i, r) && i.isInAttackRange(r)) {
n = r;
r = i;
i = n;
}
return 0 != t.testUnit(r, i) ? [ 3, 3 ] : [ 4, m(t, e, r, i, f.ATTACK_FLAG.ZHUDONG | o) ];

case 1:
a.sent();
return [ 4, T(t, e, i, r) ];

case 2:
a.sent();
a.label = 3;

case 3:
return [ 2 ];
}
});
});
}
function T(t, e, r, o) {
return n(this, void 0, void 0, function() {
var n, s, c;
return a(this, function(a) {
switch (a.label) {
case 0:
if (!(n = r.unit().skill(_.SKILL_TYPE.ZONGHU))) return [ 3, 3 ];
s = n.magic;
if (0 != p(t, r, o, s)) return [ 3, 2 ];
t.notify(3, r.unit().name() + " 发动【" + n.name + "】，用" + i.default.instance().magicData(n.magic, _.MAGIC_ATTR_NAME.NAME) + "进行反击", !1);
return [ 4, M(t, e, r, s, o) ];

case 1:
a.sent();
a.label = 2;

case 2:
return [ 2 ];

case 3:
if (c = o.unit().skill(_.SKILL_TYPE.WEISHE)) {
t.notify(3, o.unit().name() + " 发动【" + c.name + "】，封杀了敌人的反击");
return [ 2 ];
}
return 0 != t.testUnit(r, o) ? [ 2 ] : [ 4, m(t, e, r, o, f.ATTACK_FLAG.FAN_JI) ];

case 4:
a.sent();
if (!o.unit().skill(_.SKILL_TYPE.HUANJI)) return [ 2 ];
if (c = r.unit().skill(_.SKILL_TYPE.WEISHE)) {
t.notify(3, r.unit().name() + " 发动【" + c.name + "】，封杀了敌人的反击");
return [ 2 ];
}
return 0 != t.testUnit(o, r) ? [ 2 ] : [ 4, m(t, e, o, r, f.ATTACK_FLAG.FAN_JI) ];

case 5:
a.sent();
return [ 2 ];
}
});
});
}
function m(t, e, r, o, s) {
return n(this, void 0, void 0, function() {
var n, c, l, u, h, p, d, y, v, A, T, m, I;
return a(this, function(a) {
switch (a.label) {
case 0:
n = 1;
do {
if (s & f.ATTACK_FLAG.ZHUDONG) {
if (!r.count_sjl(o)) break;
n = 2;
t.notify(1, r.unit().name() + " 触发连击");
break;
}
if (s & f.ATTACK_FLAG.FAN_JI && (I = o.unit().skill(_.SKILL_TYPE.SHUANGQIANG))) {
t.notify(3, r.unit().name() + " 发动【" + I.name + "】，反击必定连击");
n = 2;
}
} while (0);
c = r.getAtkStatus();
l = 0;
a.label = 1;

case 1:
if (!(l < n)) return [ 3, 14 ];
if (1 == t.testUnit(r, o, 1)) return [ 3, 14 ];
u = s;
l > 0 && (u |= f.ATTACK_FLAG.LIANJI);
(h = r.countDir(o)) != r.dir() && (u |= f.ATTACK_FLAG.CHANGE_DIR);
p = r.countAtkHarm(o, u);
d = i.default.instance().armData(r.unit().arm(), _.ARM_ATTR_NAME.ATK_DELAY);
y = void 0;
if (!(p.flag & f.ATTACK_FLAG.CRIT)) return [ 3, 4 ];
y = d ? f.BATTLE_ACTION.HIT_ATTACK_DELAY : f.BATTLE_ACTION.HIT_ATTACK;
if (!r.checkCrit()) return [ 3, 3 ];
t.say4(r.unit().getCritTxt(), function() {
e.next();
});
return [ 4, e.wait() ];

case 2:
a.sent();
a.label = 3;

case 3:
return [ 3, 5 ];

case 4:
y = d ? f.BATTLE_ACTION.GONG_JI_DELAY : f.BATTLE_ACTION.GONG_JI2;
a.label = 5;

case 5:
return p.targets.length < 1 ? [ 4, b(t, e, r, o, 0) ] : [ 3, 7 ];

case 6:
a.sent();
return [ 3, 12 ];

case 7:
r.setAction2(y, {
dir: h,
hit: function() {
e.next();
}
});
return [ 4, e.wait() ];

case 8:
a.sent();
(v = r.unit().skill(_.SKILL_TYPE.ZHENGDANG)) && delete v.temp;
A = 0, T = p.targets;
a.label = 9;

case 9:
if (!(A < T.length)) return [ 3, 12 ];
m = T[A];
if (v && m.harm > 0) {
v.hasOwnProperty("temp") || (v.temp = 0);
v.temp++;
}
return [ 4, E(t, e, r, m.target, m.harm, c, p.flag) ];

case 10:
a.sent();
a.label = 11;

case 11:
A++;
return [ 3, 9 ];

case 12:
if ((I = r.unit().skill(_.SKILL_TYPE.XUSHI)) && I.hasOwnProperty("temp")) {
delete I.temp;
t.notify(3, r.unit().name() + "【" + I.name + "】特技被重置");
}
a.label = 13;

case 13:
l++;
return [ 3, 1 ];

case 14:
r.defaultAction();
return [ 2 ];
}
});
});
}
function E(t, e, r, o, s, u, h) {
return n(this, void 0, void 0, function() {
var n, p, d, y, v, A, T, m, E, I, b, N, U, O, M, C, R, P, x, k, G, B, D, H, F, Y, j, J, K, W, X, Z, V, Q;
return a(this, function(z) {
switch (z.label) {
case 0:
j = a(this, function(a) {
switch (a.label) {
case 0:
n = {};
a.label = 1;

case 1:
(p = o.unit().skill(_.SKILL_TYPE.FANSHI)) && p.hasOwnProperty("temp") && delete p.temp;
t.centerUnit(o);
if (0 != s) return [ 3, 3 ];
t.playSoundEffect(h & f.ATTACK_FLAG.CRIT ? _.SOUND_INDEX.BLOCK_ZHONG : _.SOUND_INDEX.BLOCK_QING);
t.notify(1, o.unit().name() + " 格挡了" + r.unit().name() + "的攻击");
p && (p.temp = 1);
d = -1;
r && (d = o.countDir(r));
o.setAction2(f.BATTLE_ACTION.FANG_YU, {
dir: d,
func: function() {
e.next();
}
});
return [ 4 ];

case 2:
a.sent();
o.defaultAction(-1);
return [ 3, 7 ];

case 3:
u.length > 0 && L(n, o, "states", u);
y = o.dir();
P = {};
do {
v = void 0;
if (h & f.ATTACK_FLAG.ZHUDONG && (v = r.unit().skill(_.SKILL_TYPE.XIXING)) && o.mp_cur() > 0) {
A = Math.min(o.mp_cur(), v.v);
L(t.g_charinfo, r, "mp", r.mp_cur());
r.addMpCur(A);
L(t.g_charinfo, o, "mp", o.mp_cur());
o.addMpCur(-A);
t.notify(3, r.unit().name() + " 发动【" + v.name + "】，吸收了" + o.unit().name() + "MP(" + A + ")");
}
if ((v = o.unit().skill(_.SKILL_TYPE.HUNYOU)) && o.mp_cur() > 0) {
L(t.g_charinfo, o, "mp", o.mp_cur());
s = c.default.range(s, 0, o.mp_cur());
P.mp_add = s;
o.addMpCur(-s);
t.notify(3, o.unit().name() + " 发动【" + v.name + "】，减少" + s + "MP");
break;
}
if (v = r.unit().skill(_.SKILL_TYPE.JQFY)) {
v.temp += s;
t.notify(3, r.unit().name() + " 发动【" + v.name + "】，金钱增加" + s + "(" + v.temp + ")");
}
if (v = o.unit().skill(_.SKILL_TYPE.JQFY)) do {
if (o.hp_cur() < v.v) break;
T = v.temp;
if ((m = 4 * Math.abs(s)) > T) break;
v.temp -= m;
t.notify(3, o.unit().name() + " 发动【" + v.name + "】，抵消" + (s - 1) + "伤害，消耗金钱" + m + "，受到伤害为1，剩余金钱为:" + v.temp);
s = 1;
} while (0);
s = c.default.range(s, 0, o.hp_cur());
P.hp_add = s;
do {
if (E = t.testGuangHuan(o, _.SKILL_TYPE.HUZHU, 5)) {
I = E.c;
E = E.v;
if (o.unit().id() == E.unit) {
t.notify(3, I.unit().name() + " 发动【" + E.name + "】，代替" + o.unit().name() + "损失HP " + s);
L(t.g_charinfo, I, "hp", I.hp_cur());
I.addHpCur(-s);
break;
}
}
L(t.g_charinfo, o, "hp", o.hp_cur());
o.addHpCur(-s);
} while (0);
t.notify(1, o.unit().name() + " 被" + r.unit().name() + "攻击，受到" + Math.abs(s) + "伤害");
do {
if (!(b = r.unit().skill(_.SKILL_TYPE.SHIXUE))) break;
if (r.hp_cur() >= r.hp()) break;
N = t.curCamp() < _.UNIT_TYPE.ENEMY;
U = b.v;
r.isInAttackRange2(o, b.hitarea) || (U = Math.floor(U / 2));
O = Math.floor(U * s / 100);
if (r.isMine() != N) {
O = Math.min(b.v, O);
t.notify(3, r.unit().name() + " 发动【" + b.name + "】，吸取伤害" + U + "%的HP，敌方回合每次吸血上限为" + b.v + "点(" + O + ")");
} else t.notify(3, r.unit().name() + " 发动【" + b.name + "】，吸取伤害" + U + "%的HP(" + O + ")");
L(t.g_charinfo, r, "hp", r.hp_cur());
r.addHpCur(O);
} while (0);
} while (0);
r ? o.setAction2(f.BATTLE_ACTION.SHOU_GONG_JI3, {
dir: o.countDir(r),
func: function() {
e.next();
}
}) : o.setAction2(f.BATTLE_ACTION.SHOU_GONG_JI, {
func: function() {
e.next();
}
});
t.playSoundEffect(h & f.ATTACK_FLAG.CRIT ? _.SOUND_INDEX.HARM_ZHONG : _.SOUND_INDEX.HARM_QING);
o.showHarmNum(P);
(o.unit().skill(_.SKILL_TYPE.LBWB) || r.unit().skill(_.SKILL_TYPE.TPGJ)) && o.canBack(r.pos()) && o.backMove(r.pos());
return [ 4 ];

case 4:
a.sent();
o.clsHarmNum();
o.defaultAction(y);
M = void 0;
if (s > 0) {
if ((M = r.unit().skill(_.SKILL_TYPE.HWYX)) && !M.hasOwnProperty("temp")) {
M.temp = 1;
t.notify(2, r.unit().name() + " 发动【" + M.name + "】，攻击命中后，切换为加强防御状态");
}
if ((M = o.unit().skill(_.SKILL_TYPE.HWYX)) && M.hasOwnProperty("temp")) {
delete M.temp;
t.notify(2, o.unit().name() + " 发动【" + M.name + "】，被攻击命中后，切换为加强攻击状态");
}
}
if (o.mp_cur() > 0 && (M = o.unit().skill(_.SKILL_TYPE.WUMOU))) {
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，受伤后，减少" + M.v + "MP");
L(t.g_charinfo, o, "mp", o.mp_cur());
o.addMpCur(-M.v);
}
if (M = o.unit().skill(_.SKILL_TYPE.HUWEI)) {
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，使得攻击自己的" + r.unit().name() + "混乱");
L(n, r, "state", {
state: f.BATTLE_UNIT_STATUS.HL_STATUS
});
}
if ((M = o.unit().skill(_.SKILL_TYPE.GANGLIE)) && (C = Math.floor(s * M.v / 100)) > 0) {
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，反弹" + M.v + "%伤害(" + C + ")给" + r.unit().name());
L(t.g_charinfo, r, "hp", r.hp_cur());
r.addHpCur(-C);
}
if (M = o.unit().skill(_.SKILL_TYPE.DUSHI)) {
L(t.g_charinfo, r, "state", {
state: f.BATTLE_UNIT_STATUS.ZD_STATUS
});
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，使攻击自己的'" + r.unit().name() + "'中毒");
}
if (M = o.unit().skill(_.SKILL_TYPE.YINGREN)) {
L(t.g_charinfo, o, "mp", o.mp_cur());
L(t.g_charinfo, o, "mp_add", M.v);
o.addMpCur(M.v);
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，受攻击后MP +" + M.v);
}
if (M = o.unit().skill(_.SKILL_TYPE.SHIPO)) {
R = String(o.unit().id());
if (n.hasOwnProperty(R)) {
P = n[R];
x = [];
if (P.hasOwnProperty("state")) {
k = P.state;
for (G = f.BATTLE_UNIT_STATUS.ZD_STATUS; G <= f.BATTLE_UNIT_STATUS.HL_STATUS; G++) if (k.hasOwnProperty(R)) {
x.push({
state: R
});
delete k[R];
}
if (x.length > 0) {
L(n, r, "states", x);
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，将异常反弹给" + r.unit().name());
}
}
}
}
if (M = r.unit().skill(_.SKILL_TYPE.WJFY)) {
o.addDef(-M.v);
t.notify(3, r.unit().name() + " 发动【" + M.name + "】，降低" + o.unit().name() + "的防御力" + M.v + "点");
}
if ((M = r.unit().skill(_.SKILL_TYPE.XIAOFA)) && (B = Math.floor(o.mp_cur() * M.v / 100)) > 0) {
L(t.g_charinfo, o, "mp", o.mp_cur());
o.addMpCur(-B);
t.notify(3, r.unit().name() + " 发动【" + M.name + "】，降低" + o.unit().name() + "当前MP的" + M.v + "%(" + B + ")");
}
if (M = o.unit().skill(_.SKILL_TYPE.HHGJ)) do {
if (M.hasOwnProperty("temp")) {
if (M.temp >= M.v2) break;
} else M.temp = 0;
M.temp++;
t.notify(3, o.unit().name() + " 发动【" + M.name + "】，已增加" + M.temp + "/" + M.v2 + "次");
} while (0);
if (M = r.unit().skill(_.SKILL_TYPE.BIYUE)) {
B = 2 * o.unit().lv();
o.addHp(-B);
t.notify(2, r.unit().name() + " 发动【" + M.name + "】，" + o.unit().name() + "减少 " + B + " HP上限");
}
return [ 4, g(t, e, [ o, r ]) ];

case 5:
a.sent();
if (!o.isExist()) return [ 3, 9 ];
if (o.hp_lose() < 1) return [ 3, 9 ];
if (!(D = o.unit().skill(_.SKILL_TYPE.BUJI))) return [ 3, 9 ];
H = new l.default(D.item, 1);
return [ 4, w(t, e, o, o, H, null) ];

case 6:
a.sent();
a.label = 7;

case 7:
if (F = o.unit().skill(_.SKILL_TYPE.XUSHI)) {
F.hasOwnProperty("temp") || (F.temp = 0);
F.temp++;
t.notify(2, o.unit().name() + " 发动【" + F.name + "】，已叠加" + F.temp + "次");
}
a.label = 8;

case 8:
a.label = 9;

case 9:
return [ 4, S(t, e, n) ];

case 10:
a.sent();
L(t.g_charinfo, o, "hj_exp_add", t.count_hjExp(o, r, s));
L(t.g_charinfo, r, "exp_add", t.count_exp(r, o));
(Y = r.unit().equip(_.ITEM_CATEGORY.WEAPONS)) && i.default.instance().itemData(Y.id(), _.ITEM_ATTR_NAME.ATK_ADD_EXP) && L(t.g_charinfo, r, "wq_exp_add", t.count_wqExp(r, o, s));
o.isDeath() && L(t.g_charinfo, r, "fz_exp_add", t.count_skill(r, o));
return [ 2 ];
}
});
J = j.next();
z.label = 1;

case 1:
if (J.done) return [ 3, 9 ];
if (!(K = J.value) || "function" != typeof K.then) return [ 3, 6 ];
z.label = 2;

case 2:
z.trys.push([ 2, 4, , 5 ]);
X = (W = j).next;
return [ 4, K ];

case 3:
J = X.apply(W, [ z.sent() ]);
return [ 3, 5 ];

case 4:
Z = z.sent();
J = j.throw(Z);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
Q = (V = j).next;
return [ 4, e.wait() ];

case 7:
J = Q.apply(V, [ z.sent() ]);
z.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, J.value ];
}
});
});
}
function I(t, e, r, i, o, s, c) {
return n(this, void 0, void 0, function() {
var n;
return a(this, function(a) {
switch (a.label) {
case 0:
t.centerUnit(r, 1);
n = {
func: function() {
e.next();
}
};
o && (n.dir = r.countDir(o));
r.setAction2(i, n);
return [ 4, e.wait() ];

case 1:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.HUIFU);
if (!s) return [ 3, 3 ];
t.info2(s, function() {
e.next();
});
return [ 4, e.wait() ];

case 2:
a.sent();
a.label = 3;

case 3:
if (!c) return [ 3, 5 ];
t.say4("&" + r.unit().id() + "\n" + c, function() {
e.next();
});
return [ 4, e.wait() ];

case 4:
a.sent();
a.label = 5;

case 5:
r.defaultAction();
return [ 2 ];
}
});
});
}
function g(t, e, r) {
return n(this, void 0, void 0, function() {
var n, o, s, c;
return a(this, function(l) {
switch (l.label) {
case 0:
n = function(r) {
var n, o, s, c, l, u;
return a(this, function(a) {
switch (a.label) {
case 0:
if (r.hp_cur() > 0 || r.hp() < 1) return [ 2, "continue" ];
n = 0;
if (!(o = t.testGuangHuan(r, _.SKILL_TYPE.JIJIU, 5))) return [ 3, 3 ];
if (1 == (s = o.v).temp) return [ 3, 3 ];
s.temp = 1;
c = o.c;
return [ 4, I(t, e, c, f.BATTLE_ACTION.GONG_JI_YU_BEI, r, s.name, s.txt) ];

case 1:
a.sent();
L(u = {}, r, "meff", i.default.instance().meff("resume_hp"));
L(u, r, "hp_add", Math.floor(r.hp() * s.v / 100));
L(u, r, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
return [ 4, C(t, e, u, function(e) {
var n = e.hp_add;
r.addHpCur(n);
t.notify(3, r.unit().name() + "处于濒死状态，" + c.unit().name() + "发动【" + s.name + "】使其恢复HP:" + n);
}) ];

case 2:
a.sent();
n = 1;
a.label = 3;

case 3:
if (n) return [ 2, "continue" ];
if (!(l = r.unit().skill(_.SKILL_TYPE.JIUYUAN)) || l.hasOwnProperty("temp")) return [ 3, 6 ];
if (!(t.filterHitAreaUnit(r, l.hitarea, 13).length >= 1)) return [ 3, 6 ];
l.temp = 1;
return [ 4, I(t, e, r, f.BATTLE_ACTION.GONG_JI_YU_BEI, void 0, l.name, l.txt) ];

case 4:
a.sent();
L(u = {}, r, "meff", i.default.instance().meff("resume_hp"));
L(u, r, "hp_add", r.hp());
L(u, r, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
return [ 4, C(t, e, u, function(e) {
var n = e.hp_add;
r.addHpCur(n);
t.notify(3, r.unit().name() + "处于濒死状态，身边存在友军，满血复活");
}) ];

case 5:
a.sent();
a.label = 6;

case 6:
return [ 2 ];
}
});
};
o = 0, s = r;
l.label = 1;

case 1:
if (!(o < s.length)) return [ 3, 4 ];
c = s[o];
return [ 5, n(c) ];

case 2:
l.sent();
l.label = 3;

case 3:
o++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
});
}
function b(t, e, r, o, s) {
return n(this, void 0, void 0, function() {
var n, c;
return a(this, function(a) {
switch (a.label) {
case 0:
n = r.countDir(o);
do {
if (1 & s) {
c = f.BATTLE_ACTION.HIT_ATTACK;
break;
}
if (i.default.instance().armData(r.unit().arm(), _.ARM_ATTR_NAME.ATK_DELAY)) {
c = f.BATTLE_ACTION.GONG_JI_DELAY;
break;
}
c = f.BATTLE_ACTION.GONG_JI2;
} while (0);
t.centerUnit(r);
r.setAction2(c, {
dir: n,
func: function() {
e.next();
},
hit: function() {
t.playSoundEffect(_.SOUND_INDEX.HUI_KONG);
}
});
return [ 4, e.wait() ];

case 1:
a.sent();
return [ 2 ];
}
});
});
}
function N(t, e, r, i) {
return n(this, void 0, void 0, function() {
var n, o, s, c, l;
return a(this, function(a) {
switch (a.label) {
case 0:
if ((n = t.getTCDKUnits(r, i)).length < 1) return [ 2 ];
o = 0, s = n;
a.label = 1;

case 1:
if (!(o < s.length)) return [ 3, 4 ];
c = s[o];
if (!i.isExist()) return [ 3, 4 ];
(l = c.unit().skill(_.SKILL_TYPE.TCDK)).hasOwnProperty("temp") || (l.temp = 0);
if (l.temp >= l.v) return [ 3, 4 ];
l.temp++;
t.notify(3, c.unit().name() + " 发动【" + l.name + "】，攻击" + i.unit().name() + "，已发动(" + l.temp + "/" + l.v + ")");
return [ 4, A(t, e, c, i, 0) ];

case 2:
a.sent();
a.label = 3;

case 3:
o++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
});
}
function L(t, e, r, n) {
var a, i, o, s = String(e.unit().id());
if (t.hasOwnProperty(s)) o = t[s]; else {
o = {
c: e
};
var c = void 0;
if (t.hasOwnProperty("index")) c = t.index; else {
c = [];
t.index = c;
}
c.push(e.unit().id());
t[s] = o;
}
switch (r) {
case "exp_add":
case "wq_exp_add":
case "hj_exp_add":
case "fz_exp_add":
if (!o.hasOwnProperty(r)) {
o[r] = n;
break;
}
o[r] = Math.max(o[r], n);
break;

case "hp":
case "mp":
if (o.hasOwnProperty(r)) break;
o[r] = n;
break;

case "hp_add":
case "mp_add":
if (!o.hasOwnProperty(r)) {
o[r] = n;
break;
}
o[r] += n;
break;

case "state":
var l = void 0;
if (o.hasOwnProperty("states")) l = o.states; else {
l = {};
o.states = l;
}
var u = n.state;
l[String(u)] = n;
break;

case "states":
l = void 0;
if (o.hasOwnProperty(r)) l = o[r]; else {
l = {};
o[r] = l;
}
try {
for (var f = h(n), _ = f.next(); !_.done; _ = f.next()) {
var p = _.value;
u = p.state;
l[String(u)] = p;
}
} catch (t) {
a = {
error: t
};
} finally {
try {
_ && !_.done && (i = f.return) && i.call(f);
} finally {
if (a) throw a.error;
}
}
break;

default:
o[r] = n;
}
}
r.setCharInfoBykey = L;
function S(t, e, r) {
return n(this, void 0, void 0, function() {
var n, o, s, c, l, p, d, y, v, A, T, m, E, I, g, b, N, L, S, U, O, M, C, R, P, x, k, w, G, B, D, H, F, Y, j, J, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at, it, ot, st, ct, lt, ut, ft, _t, ht, pt, dt, yt, vt, At, Tt, mt, Et, It, gt, bt, Nt, Lt, St, Ut, Ot, Mt, Ct, Rt, Pt, xt, kt, wt, Gt, Bt, Dt, Ht;
return a(this, function(Ft) {
switch (Ft.label) {
case 0:
Pt = a(this, function(a) {
switch (a.label) {
case 0:
if (!r.hasOwnProperty("index")) return [ 3, 50 ];
n = {};
o = [];
s = r.index;
c = new Set();
a.label = 1;

case 1:
a.trys.push([ 1, 35, 36, 37 ]);
l = (Et = void 0, h(s)), p = l.next();
a.label = 2;

case 2:
if (p.done) return [ 3, 34 ];
d = p.value;
y = r[String(d)];
v = {};
mt = y.c;
y.hasOwnProperty("exp_add") && y.exp_add > 0 && (v.exp_add = y.exp_add);
y.hasOwnProperty("wq_exp_add") && y.wq_exp_add > 0 && (v.wq_exp_add = y.wq_exp_add);
y.hasOwnProperty("hj_exp_add") && y.hj_exp_add > 0 && (v.hj_exp_add = y.hj_exp_add);
y.hasOwnProperty("fz_exp_add") && y.fz_exp_add > 0 && (v.fz_exp_add = y.fz_exp_add);
if (y.hasOwnProperty("hp") && y.hp != mt.hp_cur()) {
v.hp = y.hp;
v.hp_add = mt.hp_cur() - y.hp;
}
if (y.hasOwnProperty("mp") && y.mp != mt.mp_cur()) {
v.mp = y.mp;
v.mp_add = mt.mp_cur() - y.mp;
}
if (y.hasOwnProperty("states")) {
mt.setStateAnimeVisible(!1);
A = mt.unit().skill(_.SKILL_TYPE.JIANTI);
T = y.states;
m = !1;
E = !1;
for (ft in T) {
I = T[ft];
yt = void 0;
g = !1;
I.hasOwnProperty("remove") && (g = I.remove);
b = 0;
I.hasOwnProperty("lift") && (b = I.lift);
N = I.state;
if (g) {
if (mt.status(N) != b) continue;
do {
if ((L = i.default.instance().stateExInfoByIdx(N)).hasOwnProperty("meff1")) {
yt = L.meff1;
break;
}
I.hasOwnProperty("meff1") && I.meff1 && (yt = i.default.instance().stateExInfoByIdx(f.BATTLE_UNIT_STATUS.ZD_STATUS).meff1);
} while (0);
} else {
if (A && N >= f.BATTLE_UNIT_STATUS.ZD_STATUS && N <= f.BATTLE_UNIT_STATUS.HL_STATUS) {
if (!E) {
E = !0;
t.notify(3, mt.unit().name() + " 发动【" + A.name + "】，不受异常");
}
continue;
}
S = i.default.instance().stateExInfoByIdx(N);
U = "meff" + b;
S.hasOwnProperty(U) && (yt = S[U]);
}
if (null != yt) {
O = String(yt);
M = void 0;
if (n.hasOwnProperty(O)) M = n[O]; else {
M = [];
n[O] = M;
o.push(O);
}
M.push({
target: mt,
meffIdx: yt
});
}
mt.setStateRound(I);
m || N != f.BATTLE_UNIT_STATUS.MS_STATUS && N != f.BATTLE_UNIT_STATUS.XD_STATUS || (m = !0);
}
c.add(mt);
}
if (u.default.len(v) < 1) return [ 3, 33 ];
v.c = mt;
a.label = 3;

case 3:
C = v.c;
R = !!t.isTrain() || C.type() == _.UNIT_TYPE.MINE;
P = {};
x = new Set();
k = C.unit();
w = {};
if (v.hasOwnProperty("hp_add")) {
w.hp = v.hp;
w.hp_add = v.hp_add;
delete v.hp_add;
delete v.hp;
}
if (v.hasOwnProperty("mp_add")) {
w.mp = v.mp;
w.mp_add = v.mp_add;
delete v.mp_add;
delete v.mp;
}
if (v.hasOwnProperty("exp_add")) do {
if (!C.canAddExp()) {
delete v.exp_add;
break;
}
G = i.default.EXP_LIMIT;
Q = k.exp();
if ((B = Math.min(v.exp_add, G - Q)) > 0) {
w.exp = Q;
w.exp_add = B;
v.exp_add -= B;
v.exp_add < 1 && delete v.exp_add;
}
D = u.default.clone(C.unit().magics());
if (k.addExp(B)) {
P.lv_up = !0;
C.unit().modify(!0);
if ((H = C.unit().magics()).length != D.length) {
F = new Set();
try {
for (Y = (gt = void 0, h(D)), j = Y.next(); !j.done; j = Y.next()) {
J = j.value;
F.add(J);
}
} catch (t) {
gt = {
error: t
};
} finally {
try {
j && !j.done && (bt = Y.return) && bt.call(Y);
} finally {
if (gt) throw gt.error;
}
}
try {
for (K = (Nt = void 0, h(H)), W = K.next(); !W.done; W = K.next()) {
X = W.value;
F.has(X) || x.add(X);
}
} catch (t) {
Nt = {
error: t
};
} finally {
try {
W && !W.done && (Lt = K.return) && Lt.call(K);
} finally {
if (Nt) throw Nt.error;
}
}
}
}
} while (0);
if (v.hasOwnProperty("wq_exp_add")) do {
if (!(st = k.equip(_.ITEM_CATEGORY.WEAPONS))) {
delete v.wq_exp_add;
break;
}
if (!st.canAddExp()) {
delete v.wq_exp_add;
break;
}
Q = st.exp();
Z = st.attrs();
if (-1 == (q = k.equipAddExp(_.ITEM_CATEGORY.WEAPONS, v.wq_exp_add))) {
V = u.default.clone(st.attrs());
P.wq_v = [ Z, V ];
w.wq_exp = Q;
w.wq_exp_add = 100 - Q;
} else if (0 == q) delete v.wq_exp_add; else {
w.wq_exp = Q;
w.wq_exp_add = q;
v.wq_exp_add -= q;
v.wq_exp_add < 1 && delete v.wq_exp_add;
}
} while (0);
if (v.hasOwnProperty("hj_exp_add")) do {
if (!(st = k.equip(_.ITEM_CATEGORY.ARMOR))) {
delete v.hj_exp_add;
break;
}
if (!st.canAddExp()) {
delete v.hj_exp_add;
break;
}
Q = st.exp();
z = st.attrs();
if (-1 == (q = k.equipAddExp(_.ITEM_CATEGORY.ARMOR, v.hj_exp_add))) {
$ = u.default.clone(st.attrs());
P.hj_v = [ z, $ ];
w.hj_exp = Q;
w.hj_exp_add = 100 - Q;
} else if (0 == q) delete v.hj_exp_add; else {
w.hj_exp = Q;
w.hj_exp_add = q;
v.hj_exp_add -= q;
v.hj_exp_add < 1 && delete v.hj_exp_add;
}
} while (0);
if (v.hasOwnProperty("fz_exp_add")) do {
if (!(st = k.equip(_.ITEM_CATEGORY.AUXILIARY))) {
delete v.fz_exp_add;
break;
}
if (!st.canAddExp()) {
delete v.fz_exp_add;
break;
}
Q = st.exp();
z = st.attrs();
if (-1 == (q = k.equipAddExp(_.ITEM_CATEGORY.AUXILIARY, v.fz_exp_add))) {
$ = u.default.clone(st.attrs());
P.fz_v = [ z, $ ];
w.fz_exp = Q;
w.fz_exp_add = 100 - Q;
} else if (0 == q) delete v.fz_exp_add; else {
w.fz_exp = Q;
w.fz_exp_add = q;
v.fz_exp_add -= q;
v.fz_exp_add < 1 && delete v.fz_exp_add;
}
} while (0);
tt = u.default.len(w);
et = u.default.len(P);
if (tt < 1 && et < 1) return [ 3, 33 ];
if (!(tt > 0)) return [ 3, 9 ];
w.c = C;
t.centerUnit(C);
t.scheduleOnce(function() {
e.next();
}, .1);
return [ 4 ];

case 4:
a.sent();
if (!R) return [ 3, 6 ];
t.showMineunitInfo(w, function() {
e.next();
});
return [ 4 ];

case 5:
a.sent();
return [ 3, 8 ];

case 6:
if (!w.hasOwnProperty("hp") && !w.hasOwnProperty("mp")) return [ 3, 8 ];
t.showOtherunitInfo(w, function() {
e.next();
});
return [ 4 ];

case 7:
a.sent();
a.label = 8;

case 8:
w.hasOwnProperty("hp") && C.defaultAction();
a.label = 9;

case 9:
if (!(R && et > 0)) return [ 3, 32 ];
if (!P.hasOwnProperty("lv_up")) return [ 3, 20 ];
C.setAction2(f.BATTLE_ACTION.ZHUAN_QUAN_JU_DAO, {
func: function() {
e.next();
}
});
return [ 4 ];

case 10:
a.sent();
t.info2(k.name() + " 升为" + k.lv() + "级", function() {
e.next();
});
return [ 4 ];

case 11:
a.sent();
a.label = 12;

case 12:
a.trys.push([ 12, 17, 18, 19 ]);
rt = (St = void 0, h(x)), nt = rt.next();
a.label = 13;

case 13:
if (nt.done) return [ 3, 16 ];
at = nt.value;
it = i.default.instance().magicData(at, _.MAGIC_ATTR_NAME.NAME);
t.info2("学会了法术「" + it + "」！", function() {
e.next();
});
return [ 4 ];

case 14:
a.sent();
a.label = 15;

case 15:
nt = rt.next();
return [ 3, 13 ];

case 16:
return [ 3, 19 ];

case 17:
ot = a.sent();
St = {
error: ot
};
return [ 3, 19 ];

case 18:
try {
nt && !nt.done && (Ut = rt.return) && Ut.call(rt);
} finally {
if (St) throw St.error;
}
return [ 7 ];

case 19:
C.defaultAction();
a.label = 20;

case 20:
if (!P.hasOwnProperty("wq_v")) return [ 3, 24 ];
t.playWeaponLevelUpAnime(C, function() {
e.next();
});
return [ 4 ];

case 21:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.ITEM_UPGRADE);
t.info2("武器等级上升！", function() {
e.next();
});
return [ 4 ];

case 22:
a.sent();
st = k.equip(_.ITEM_CATEGORY.WEAPONS);
t.itemUpgradeInfo({
value: P.wq_v,
name: C.unit().name(),
item: st,
func: function() {
e.next();
}
});
return [ 4 ];

case 23:
a.sent();
a.label = 24;

case 24:
if (!P.hasOwnProperty("hj_v")) return [ 3, 28 ];
t.playArmorLevelUpAnime(C, function() {
e.next();
});
return [ 4 ];

case 25:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.ITEM_UPGRADE);
t.info2("护具等级上升！", function() {
e.next();
});
return [ 4 ];

case 26:
a.sent();
st = k.equip(_.ITEM_CATEGORY.ARMOR);
t.itemUpgradeInfo({
value: P.hj_v,
name: C.unit().name(),
item: st,
func: function() {
e.next();
}
});
return [ 4 ];

case 27:
a.sent();
a.label = 28;

case 28:
if (!P.hasOwnProperty("fz_v")) return [ 3, 32 ];
t.playArmorLevelUpAnime(C, function() {
e.next();
});
return [ 4 ];

case 29:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.ITEM_UPGRADE);
t.info2("辅助等级上升！", function() {
e.next();
});
return [ 4 ];

case 30:
a.sent();
st = k.equip(_.ITEM_CATEGORY.AUXILIARY);
t.itemUpgradeInfo({
value: P.fz_v,
name: C.unit().name(),
item: st,
func: function() {
e.next();
}
});
return [ 4 ];

case 31:
a.sent();
a.label = 32;

case 32:
return [ 3, 3 ];

case 33:
p = l.next();
return [ 3, 2 ];

case 34:
return [ 3, 37 ];

case 35:
ct = a.sent();
Et = {
error: ct
};
return [ 3, 37 ];

case 36:
try {
p && !p.done && (It = l.return) && It.call(l);
} finally {
if (Et) throw Et.error;
}
return [ 7 ];

case 37:
if (!(o.length > 0)) return [ 3, 48 ];
a.label = 38;

case 38:
a.trys.push([ 38, 46, 47, 48 ]);
lt = (Ot = void 0, h(o)), ut = lt.next();
a.label = 39;

case 39:
if (ut.done) return [ 3, 45 ];
ft = ut.value;
_t = n[ft];
ht = _t.length;
pt = 0;
a.label = 40;

case 40:
if (!(pt < ht)) return [ 3, 44 ];
dt = _t[pt];
mt = dt.target;
yt = dt.meffIdx;
if (pt != ht - 1) return [ 3, 42 ];
t.meff(mt.node().position, yt, function() {
e.next();
}, null);
return [ 4 ];

case 41:
a.sent();
return [ 3, 43 ];

case 42:
t.meff(mt.node().position, yt, void 0, void 0);
a.label = 43;

case 43:
pt++;
return [ 3, 40 ];

case 44:
ut = lt.next();
return [ 3, 39 ];

case 45:
return [ 3, 48 ];

case 46:
vt = a.sent();
Ot = {
error: vt
};
return [ 3, 48 ];

case 47:
try {
ut && !ut.done && (Mt = lt.return) && Mt.call(lt);
} finally {
if (Ot) throw Ot.error;
}
return [ 7 ];

case 48:
try {
for (At = (Ct = void 0, h(c)), Tt = At.next(); !Tt.done; Tt = At.next()) {
(mt = Tt.value).refStateAnime();
mt.defaultAction();
}
} catch (t) {
Ct = {
error: t
};
} finally {
try {
Tt && !Tt.done && (Rt = At.return) && Rt.call(At);
} finally {
if (Ct) throw Ct.error;
}
}
a.label = 49;

case 49:
a.label = 50;

case 50:
return [ 2 ];
}
});
xt = Pt.next();
Ft.label = 1;

case 1:
if (xt.done) return [ 3, 9 ];
if (!(kt = xt.value) || "function" != typeof kt.then) return [ 3, 6 ];
Ft.label = 2;

case 2:
Ft.trys.push([ 2, 4, , 5 ]);
Gt = (wt = Pt).next;
return [ 4, kt ];

case 3:
xt = Gt.apply(wt, [ Ft.sent() ]);
return [ 3, 5 ];

case 4:
Bt = Ft.sent();
xt = Pt.throw(Bt);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
Ht = (Dt = Pt).next;
return [ 4, e.wait() ];

case 7:
xt = Ht.apply(Dt, [ Ft.sent() ]);
Ft.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, xt.value ];
}
});
});
}
function U(t, e, r, i) {
return n(this, void 0, void 0, function() {
var n, o, s, c, l, u;
return a(this, function(a) {
switch (a.label) {
case 0:
n = t.selfMasterId();
o = 0, s = r;
a.label = 1;

case 1:
if (!(o < s.length)) return [ 3, 6 ];
c = s[o];
t.centerUnit(c);
if (0 == i) return [ 3, 3 ];
if (!(l = c.retireMessage())) return [ 3, 3 ];
t.say4("&" + c.unit().id() + "\n" + l, function() {
e.next();
});
return [ 4, e.wait() ];

case 2:
a.sent();
a.label = 3;

case 3:
i == f.HIDE_TYPE.BAI_TUI && c.unit().id() == n && (i = f.HIDE_TYPE.SI_WANG);
i != f.HIDE_TYPE.CHE_LI && c.setCurHp(0);
c.setOhterNodeVisible(!1);
u = [ f.BATTLE_ACTION.CHETUI, f.BATTLE_ACTION.RETREAT, f.BATTLE_ACTION.DEATH ];
c.setAction2(u[i], {
func: function() {
e.next();
}
});
return [ 4, e.wait() ];

case 4:
a.sent();
t.isTrain() || c.unit().incRetreat();
c.setVisible(!1);
a.label = 5;

case 5:
o++;
return [ 3, 1 ];

case 6:
return [ 2 ];
}
});
});
}
function O(t, e) {
return n(this, void 0, void 0, function() {
var r;
return a(this, function(n) {
switch (n.label) {
case 0:
t.run_script(function() {
e.next();
});
return [ 4, e.wait() ];

case 1:
n.sent();
return (r = t.getDyingUnits()).length > 0 ? [ 4, U(t, e, r, f.HIDE_TYPE.BAI_TUI) ] : [ 3, 3 ];

case 2:
n.sent();
n.label = 3;

case 3:
t.run_script(function() {
e.next();
});
return [ 4, e.wait() ];

case 4:
n.sent();
return [ 2 ];
}
});
});
}
function M(t, e, r, o, s) {
return n(this, void 0, void 0, function() {
var n, c, l, p, d, y, v, A, T, m, E, I, g, b, N, S, U, O, M, C, R, x, k, w, G, B, D, H, F, Y, j, J, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at, it, ot, st, ct, lt, ut, ft, _t, ht, pt, dt, yt, vt, At, Tt, mt, Et, It, gt, bt, Nt, Lt, St, Ut, Ot;
return a(this, function(Mt) {
switch (Mt.label) {
case 0:
void 0 === s && (s = void 0);
It = a(this, function(a) {
switch (a.label) {
case 0:
t.enableNotify = !0;
n = i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.NAME);
s && t.notify(1, r.unit().name() + " 对" + s.unit().name() + "释放法术'" + n + "'");
if ((c = i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.EXPEND_MP)) > 0) {
if (D = r.unit().skill(_.SKILL_TYPE.DUOMOU)) {
l = Math.floor(c * D.v / 100);
c -= l;
t.notify(3, r.unit().name() + " 发动【" + D.name + "】，节约" + D.v + "%MP(" + l + ")");
}
L(t.g_charinfo, r, "mp", r.mp_cur());
r.addMpCur(-c);
}
t.unit_magic = r;
p = 1;
if (d = r.unit().skill(_.SKILL_TYPE.FSLJ)) {
p++;
t.notify(3, r.unit().name() + " 发动【" + d.name + "】，可多施展一次法术。");
}
y = 0;
a.label = 1;

case 1:
if (!(y < p)) return [ 3, 28 ];
t.setCurUnit2(r);
t.centerUnit(r, 1);
v = {
func: function() {
e.next();
}
};
s && (v.dir = r.countDir(s));
r.setAction2(f.BATTLE_ACTION.GONG_JI_YU_BEI, v);
return [ 4 ];

case 2:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.HUIFU);
t.info2(n, function() {
e.next();
});
return [ 4 ];

case 3:
a.sent();
r.defaultAction();
if (null == (A = i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.MCALL))) return [ 3, 5 ];
s && t.centerUnit(s, 1);
T = i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.MCALL_CENTER);
m = T || !s ? cc.v3(0, 0) : t.convertToWorldSpaceAR(s.node());
t.MCall(A, m, function() {
e.next();
});
return [ 4 ];

case 4:
a.sent();
a.label = 5;

case 5:
E = 0;
y > 0 && (E |= f.ATTACK_FLAG.LIANJI);
switch (i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.TYPE)) {
case _.MAGIC_TYPE.QIHOUBIANHUA:
return [ 3, 6 ];

case _.MAGIC_TYPE.LIANJI:
return [ 3, 8 ];

case _.MAGIC_TYPE.XUANWU:
return [ 3, 9 ];

case _.MAGIC_TYPE.BAZHENTU:
return [ 3, 10 ];
}
return [ 3, 19 ];

case 6:
I = -1;
g = t.weather();
b = [ i.default.instance().magicConfig("qing"), i.default.instance().magicConfig("yin"), i.default.instance().magicConfig("yu"), i.default.instance().magicConfig("feng") ];
N = [ f.WEATHER.QING, f.WEATHER.YIN, f.WEATHER.HAO_YU, f.WEATHER.FENG ];
for (S = 0; S < b.length; S++) if (b[S] == o) {
I = N[S];
break;
}
L(t.g_charinfo, r, "exp_add", 3);
if (-1 == I || I == g) {
L(t.g_charinfo, r, "miss", !0);
L(t.g_charinfo, r, "anime", f.BATTLE_ACTION.FANG_YU);
return [ 3, 26 ];
}
t.switchWeather(I, function() {
e.next();
});
return [ 4 ];

case 7:
a.sent();
return [ 3, 26 ];

case 8:
return [ 3, 26 ];

case 9:
U = t.units();
at = [];
try {
for (O = (ut = void 0, h(U)), M = O.next(); !M.done; M = O.next()) (ct = M.value).isExist() && at.push(ct);
} catch (t) {
ut = {
error: t
};
} finally {
try {
M && !M.done && (ft = O.return) && ft.call(O);
} finally {
if (ut) throw ut.error;
}
}
t.sortUnits(at);
try {
for (C = (_t = void 0, h(at)), R = C.next(); !R.done; R = C.next()) {
nt = R.value;
x = new Set();
for (;;) {
D = u.default.random(0, 21);
if (!x.has(D)) {
x.add(D);
if (x.size > 9) break;
}
}
k = [];
try {
for (w = (pt = void 0, h(x)), G = w.next(); !G.done; G = w.next()) {
B = G.value;
D = Math.floor(B / 2);
H = B % 2;
D <= f.BATTLE_UNIT_STATUS.MOV_STATUS ? k.push({
state: D,
lift: 0 == H ? f.UNIT_STATUS_LIFT.UP : f.UNIT_STATUS_LIFT.DOWN
}) : k.push({
state: D,
remove: 0 == H
});
}
} catch (t) {
pt = {
error: t
};
} finally {
try {
G && !G.done && (dt = w.return) && dt.call(w);
} finally {
if (pt) throw pt.error;
}
}
L(t.g_charinfo, nt, "states", k);
}
} catch (t) {
_t = {
error: t
};
} finally {
try {
R && !R.done && (ht = C.return) && ht.call(C);
} finally {
if (_t) throw _t.error;
}
}
return [ 3, 26 ];

case 10:
at = t.filterMagicEffareaUnit(r, s, o, 1);
F = i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.EXTEND_DATA);
Y = s.pos();
(j = i.default.instance().hitareaPoints(_.ATTACK_RANGE.BU_BING)).unshift([ 0, 0 ]);
J = 0;
a.label = 11;

case 11:
a.trys.push([ 11, 16, 17, 18 ]);
K = (yt = void 0, h(j)), W = K.next();
a.label = 12;

case 12:
if (W.done) return [ 3, 15 ];
X = W.value;
return (Z = t.searchUnitByPos(Y.x + X[0], Y.y + X[1], 1)) ? -1 == at.indexOf(Z) ? [ 3, 14 ] : [ 4, P(t, e, F[J], r, [ Z ], E) ] : [ 3, 14 ];

case 13:
a.sent();
J++;
a.label = 14;

case 14:
W = K.next();
return [ 3, 12 ];

case 15:
return [ 3, 18 ];

case 16:
V = a.sent();
yt = {
error: V
};
return [ 3, 18 ];

case 17:
try {
W && !W.done && (vt = K.return) && vt.call(K);
} finally {
if (yt) throw yt.error;
}
return [ 7 ];

case 18:
return [ 3, 26 ];

case 19:
if (!((Q = i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.RANDOM_TARGET) || 0) > 0)) return [ 3, 24 ];
if (!(z = t.filterMagicEffareaUnit(r, r, o))) return [ 3, 26 ];
q = 0;
a.label = 20;

case 20:
if (!(q < Q)) return [ 3, 23 ];
$ = [];
try {
for (tt = (At = void 0, h(z)), et = tt.next(); !et.done; et = tt.next()) (ct = et.value).isExist() && $.push(ct);
} catch (t) {
At = {
error: t
};
} finally {
try {
et && !et.done && (Tt = tt.return) && Tt.call(tt);
} finally {
if (At) throw At.error;
}
}
if ((rt = $.length) < 1) return [ 3, 23 ];
nt = $[u.default.random(0, rt - 1)];
return [ 4, P(t, e, o, r, [ nt ], E) ];

case 21:
a.sent();
a.label = 22;

case 22:
q++;
return [ 3, 20 ];

case 23:
return [ 3, 26 ];

case 24:
at = void 0;
do {
if (i.default.instance().magicData(o, _.MAGIC_ATTR_NAME.ALL_SCREEN)) {
at = t.filterMagicHitareaUnit(r, o);
break;
}
at = [ s ];
if (it = t.filterMagicEffareaUnit(r, s, o)) try {
for (ot = (mt = void 0, h(it)), st = ot.next(); !st.done; st = ot.next()) {
ct = st.value;
at.push(ct);
}
} catch (t) {
mt = {
error: t
};
} finally {
try {
st && !st.done && (Et = ot.return) && Et.call(ot);
} finally {
if (mt) throw mt.error;
}
}
} while (0);
return [ 4, P(t, e, o, r, at, E) ];

case 25:
a.sent();
return [ 3, 26 ];

case 26:
if (s && !s.isExist()) return [ 3, 28 ];
a.label = 27;

case 27:
y++;
return [ 3, 1 ];

case 28:
(lt = t.g_charinfo.index).push(lt.shift());
t.enableNotify = !1;
return [ 2 ];
}
});
gt = It.next();
Mt.label = 1;

case 1:
if (gt.done) return [ 3, 9 ];
if (!(bt = gt.value) || "function" != typeof bt.then) return [ 3, 6 ];
Mt.label = 2;

case 2:
Mt.trys.push([ 2, 4, , 5 ]);
Lt = (Nt = It).next;
return [ 4, bt ];

case 3:
gt = Lt.apply(Nt, [ Mt.sent() ]);
return [ 3, 5 ];

case 4:
St = Mt.sent();
gt = It.throw(St);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
Ot = (Ut = It).next;
return [ 4, e.wait() ];

case 7:
gt = Ot.apply(Ut, [ Mt.sent() ]);
Mt.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, gt.value ];
}
});
});
}
function C(t, e, r, o) {
return n(this, void 0, void 0, function() {
var n, s, c, l, u, _, h, p, d, y, v, A, T, m, E, I, g;
return a(this, function(a) {
switch (a.label) {
case 0:
if (!r.hasOwnProperty("index")) return [ 2 ];
n = r.index;
s = !0;
c = 0;
l = [];
for (u = 0, _ = n; u < _.length; u++) {
m = _[u];
l.push(t.unit(m));
}
t.sortUnits(l);
h = !1;
p = function(n) {
var a = r[String(n.unit().id())];
if (!a.hasOwnProperty("meff")) return "continue";
var i = a.meff;
delete a.meff;
c++;
var l = a.c;
t.meff(l.node().position, i, function() {
if (s) {
s = !1;
h || o && o(a);
e.next();
}
}, function() {
if (o) {
h = !0;
o(a);
}
l.showHarmNum(a);
var t = f.BATTLE_ACTION.SHOU_GONG_JI;
a.hasOwnProperty("anime") && (t = a.anime);
l.setAction2(t);
});
};
for (d = 0, y = l; d < y.length; d++) {
v = y[d];
p(v);
}
return c < 1 ? [ 2 ] : [ 4, e.wait() ];

case 1:
a.sent();
t.scheduleOnce(function() {
e.next();
}, 1);
return [ 4, e.wait() ];

case 2:
a.sent();
A = 0, T = n;
a.label = 3;

case 3:
if (!(A < T.length)) return [ 3, 7 ];
m = T[A];
E = r[String(m)];
I = E.c;
if (!E.hasOwnProperty("miss")) return [ 3, 5 ];
delete E.miss;
g = i.default.instance().meff("miss");
t.meff(I.node().position, g, function() {
e.next();
}, null);
return [ 4, e.wait() ];

case 4:
a.sent();
a.label = 5;

case 5:
I.clsHarmNum();
I.defaultAction();
a.label = 6;

case 6:
A++;
return [ 3, 3 ];

case 7:
return [ 2 ];
}
});
});
}
function R(t, e, r, n, a) {
var i = e.count_magicHarm(n, r);
if (a & f.ATTACK_FLAG.LIANJI) {
var o = t.unit_magic.unit().skill(_.SKILL_TYPE.FSLJ), s = i;
i = Math.floor(i * o.v / 100);
t.notify(3, e.unit().name() + " 发动【" + o.name + "】，基础伤害为" + s + "，法术连击伤害比例为" + o.v + "%，伤害为：" + i);
}
return i;
}
function P(t, e, r, o, s, l) {
return n(this, void 0, void 0, function() {
var n, p, d, y, v, A, T, m, E, I, b, N, U, O, M, P, x, k, w, G, B, D, H, F, Y, j, J, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at;
return a(this, function(it) {
switch (it.label) {
case 0:
z = a(this, function(a) {
switch (a.label) {
case 0:
if (s.length < 1) return [ 3, 12 ];
n = {};
p = {};
d = {};
y = i.default.instance().magicData(r, _.MAGIC_ATTR_NAME.TYPE);
v = i.default.instance().magicData(r, _.MAGIC_ATTR_NAME.MEFF);
A = i.default.instance().magicData(r, _.MAGIC_ATTR_NAME.MEFF2);
try {
for (T = (K = void 0, h(s)), m = T.next(); !m.done; m = T.next()) {
E = m.value;
t.centerUnit(E, 1);
I = 0;
switch (y) {
case _.MAGIC_TYPE.GONG_HUO:
case _.MAGIC_TYPE.GONG_SHUI:
case _.MAGIC_TYPE.GONG_DI:
case _.MAGIC_TYPE.GONG_FENG:
case _.MAGIC_TYPE.LEI_JI:
L(p, E, "meff", v);
U = o.count_magic_hitRate(E, r);
if (u.default.random(0, 100) >= U || E.hp_cur() < 1) {
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
break;
}
I = R(t, o, E, r, l);
I = c.default.range(I, 1, E.hp_cur());
L(p, E, "hp_add", -I);
L(t.g_charinfo, E, "hj_exp_add", t.count_hjExp(E, o, I));
break;

case _.MAGIC_TYPE.XISHOU_MP:
case _.MAGIC_TYPE.XI_XUE:
L(p, E, "meff", v);
b = void 0;
N = void 0;
if (y == _.MAGIC_TYPE.XISHOU_MP) {
b = E.mp_cur();
N = "mp_add";
} else {
b = E.hp_cur();
N = "hp_add";
}
U = o.count_magic_hitRate(E, r);
if (u.default.random(0, 100) >= U || b < 1) {
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
break;
}
I = R(t, o, E, r, l);
I = c.default.range(I, 1, b);
L(n, o, "meff", A);
L(n, o, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
L(p, E, N, -I);
L(n, o, N, I);
L(t.g_charinfo, E, "hj_exp_add", t.count_hjExp(E, o, I));
break;

case _.MAGIC_TYPE.QIANGXING:
L(p, E, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);

case _.MAGIC_TYPE.NENGLI_XJ:
case _.MAGIC_TYPE.MABI:
case _.MAGIC_TYPE.SHUAIQI:
case _.MAGIC_TYPE.FENGZHOU:
case _.MAGIC_TYPE.ZHONGDU:
case _.MAGIC_TYPE.HUNLUAN:
case _.MAGIC_TYPE.FANGYU_XJ:
L(p, E, "meff", v);
if (y == _.MAGIC_TYPE.ZHONGDU || y == _.MAGIC_TYPE.MABI) {
if (u.default.random(0, 100) < o.count_magic_hitRate(E, r)) {
I = R(t, o, E, r, l);
I = c.default.range(I, 1, E.hp_cur());
L(p, E, "hp_add", -I);
}
L(t.g_charinfo, E, "hj_exp_add", t.count_hjExp(E, o, I));
}
w = !1;
do {
if ((x = E.unit().skill(_.SKILL_TYPE.JIANTI)) && y >= _.MAGIC_TYPE.HUNLUAN && y <= _.MAGIC_TYPE.FENGZHOU) {
w = !0;
t.notify(3, E.unit().name() + " 发动【" + x.name + "】，不受异常");
break;
}
U = o.count_magic_hitRate(E, r);
w = u.default.random(0, 100) >= U;
} while (0);
do {
if (!w) {
k = [];
switch (y) {
case _.MAGIC_TYPE.NENGLI_XJ:
k.push({
state: E.unit().armType() == _.ARM_TYPE.WEN_GUAN ? f.BATTLE_UNIT_STATUS.SPR_STATUS : f.BATTLE_UNIT_STATUS.ATT_STATUS,
lift: 0
});
break;

case _.MAGIC_TYPE.FANGYU_XJ:
k.push({
state: f.BATTLE_UNIT_STATUS.DEF_STATUS,
lift: f.UNIT_STATUS_LIFT.DOWN
});
break;

case _.MAGIC_TYPE.SHUAIQI:
j = [ f.BATTLE_UNIT_STATUS.ATT_STATUS, f.BATTLE_UNIT_STATUS.DEF_STATUS, f.BATTLE_UNIT_STATUS.SPR_STATUS, f.BATTLE_UNIT_STATUS.CRI_STATUS, f.BATTLE_UNIT_STATUS.MOR_STATUS, f.BATTLE_UNIT_STATUS.MOV_STATUS ];
try {
for (O = (X = void 0, h(j)), M = O.next(); !M.done; M = O.next()) {
P = M.value;
k.push({
state: P,
lift: f.UNIT_STATUS_LIFT.DOWN
});
}
} catch (t) {
X = {
error: t
};
} finally {
try {
M && !M.done && (Z = O.return) && Z.call(O);
} finally {
if (X) throw X.error;
}
}
break;

case _.MAGIC_TYPE.MABI:
k.push({
state: f.BATTLE_UNIT_STATUS.MB_STATUS
});
break;

case _.MAGIC_TYPE.FENGZHOU:
k.push({
state: f.BATTLE_UNIT_STATUS.FZ_STATUS
});
break;

case _.MAGIC_TYPE.HUNLUAN:
k.push({
state: f.BATTLE_UNIT_STATUS.HL_STATUS
});
break;

case _.MAGIC_TYPE.ZHONGDU:
k.push({
state: f.BATTLE_UNIT_STATUS.ZD_STATUS
});
break;

case _.MAGIC_TYPE.QIANGXING:
if (x = E.unit().skill(_.SKILL_TYPE.TIANZI)) {
t.notify(3, E.unit().name() + " 发动【" + x.name + "】，提升移动速度失败");
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
break;
}
k.push({
state: f.BATTLE_UNIT_STATUS.MOV_STATUS,
lift: f.UNIT_STATUS_LIFT.UP
});
L(n, E, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
}
if (k.length > 0) {
L(d, E, "states", k);
break;
}
}
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
} while (0);
break;

case _.MAGIC_TYPE.MEIHUO:
L(p, E, "meff", v);
L(d, E, "state", {
state: f.BATTLE_UNIT_STATUS.MS_STATUS
});
break;

case _.MAGIC_TYPE.HUIFU_MP:
I = 1;
do {
if (i.default.instance().magicData(r, _.MAGIC_ATTR_NAME.HITAREA) == _.ATTACK_RANGE.SELF) {
L(p, E, "meff", v);
I = i.default.instance().magicData(r, _.MAGIC_ATTR_NAME.EFFECT);
if (E.hp_cur() > I && o.mp_cur() < o.mp()) {
L(p, E, "hp_add", -I);
L(n, o, "meff", A);
L(n, o, "mp_add", Math.floor(I / 1.6));
L(n, o, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
break;
}
} else {
L(p, E, "meff", v);
I = R(t, o, E, r, l);
if ((I = c.default.range(I, 0, E.mp_lose())) > 0) {
L(p, E, "mp_add", I);
L(p, E, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
break;
}
}
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
} while (0);
break;

case _.MAGIC_TYPE.HUIFU_HP:
L(p, E, "meff", v);
I = R(t, o, E, r, l);
if (0 == (I = c.default.range(I, 0, E.hp_lose()))) {
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
break;
}
L(p, E, "hp_add", I);
L(p, E, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
break;

case _.MAGIC_TYPE.BAIHU:
case _.MAGIC_TYPE.HUIGUI:
case _.MAGIC_TYPE.JUEXING:
L(p, E, "meff", v);
k = [];
w = !1;
switch (y) {
case _.MAGIC_TYPE.JUEXING:
for (B = f.BATTLE_UNIT_STATUS.ZD_STATUS; B <= f.BATTLE_UNIT_STATUS.HL_STATUS; B++) E.status(B) != f.UNIT_STATUS_LIFT.NORMAL && k.push({
state: B,
remove: !0
});
k.length < 1 && (w = !0);
break;

case _.MAGIC_TYPE.HUIGUI:
E.isAction() ? k.push({
state: f.BATTLE_UNIT_STATUS.XD_STATUS,
remove: !0
}) : w = !0;
break;

case _.MAGIC_TYPE.BAIHU:
(G = E.hp_lose()) > 0 && L(p, E, "hp_add", G);
for (B = f.BATTLE_UNIT_STATUS.ZD_STATUS; B <= f.BATTLE_UNIT_STATUS.HL_STATUS; B++) E.status(B) != f.UNIT_STATUS_LIFT.NORMAL && k.push({
state: B,
remove: !0
});
G < 1 && k.length < 1 && (w = !0);
}
if (w) {
L(p, E, "miss", !0);
L(p, E, "anime", f.BATTLE_ACTION.FANG_YU);
} else {
L(d, E, "states", k);
L(p, E, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
}
}
(D = o.unit().equip(_.ITEM_CATEGORY.WEAPONS)) && i.default.instance().itemData(D.id(), _.ITEM_ATTR_NAME.MAGIC_ADD_EXP) && L(t.g_charinfo, o, "wq_exp_add", t.count_wqExp(o, E, I));
L(t.g_charinfo, o, "exp_add", t.count_exp(o, E));
E.isDeath() && L(t.g_charinfo, o, "fz_exp_add", t.count_skill(o, E));
}
} catch (t) {
K = {
error: t
};
} finally {
try {
m && !m.done && (W = T.return) && W.call(T);
} finally {
if (K) throw K.error;
}
}
H = [ p, n ];
a.label = 1;

case 1:
a.trys.push([ 1, 6, 7, 8 ]);
F = (V = void 0, h(H)), Y = F.next();
a.label = 2;

case 2:
if (Y.done) return [ 3, 5 ];
j = Y.value;
return [ 4, C(t, e, j, function(e) {
var r = e.c;
if (e.hasOwnProperty("hp_add")) {
var n = e.hp_add;
do {
if (n < 0) {
var a = t.testGuangHuan(r, _.SKILL_TYPE.HUZHU, 5);
if (a) {
var i = a.c;
a = a.v;
if (r.unit().id() == a.unit) {
t.notify(3, i.unit().name() + " 发动【" + a.name + "】，代替" + r.unit().name() + "损失HP " + Math.abs(n));
L(t.g_charinfo, i, "hp", i.hp_cur());
i.addHpCur(n);
break;
}
}
}
L(t.g_charinfo, r, "hp", r.hp_cur());
r.addHpCur(n);
} while (0);
}
if (e.hasOwnProperty("mp_add")) {
L(t.g_charinfo, r, "mp", r.mp_cur());
r.addMpCur(e.mp_add);
}
}) ];

case 3:
a.sent();
a.label = 4;

case 4:
Y = F.next();
return [ 3, 2 ];

case 5:
return [ 3, 8 ];

case 6:
J = a.sent();
V = {
error: J
};
return [ 3, 8 ];

case 7:
try {
Y && !Y.done && (Q = F.return) && Q.call(F);
} finally {
if (V) throw V.error;
}
return [ 7 ];

case 8:
s.push(o);
return [ 4, g(t, e, s) ];

case 9:
a.sent();
return [ 4, S(t, e, d) ];

case 10:
a.sent();
a.label = 11;

case 11:
a.label = 12;

case 12:
return [ 2 ];
}
});
q = z.next();
it.label = 1;

case 1:
if (q.done) return [ 3, 9 ];
if (!($ = q.value) || "function" != typeof $.then) return [ 3, 6 ];
it.label = 2;

case 2:
it.trys.push([ 2, 4, , 5 ]);
et = (tt = z).next;
return [ 4, $ ];

case 3:
q = et.apply(tt, [ it.sent() ]);
return [ 3, 5 ];

case 4:
rt = it.sent();
q = z.throw(rt);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
at = (nt = z).next;
return [ 4, e.wait() ];

case 7:
q = at.apply(nt, [ it.sent() ]);
it.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, q.value ];
}
});
});
}
function x(t, e, r, i) {
return n(this, void 0, void 0, function() {
var n, o;
return a(this, function(a) {
switch (a.label) {
case 0:
if (!i) return [ 3, 2 ];
n = "Global/texture/Item/" + i.icon() + "-1";
o = r.getComponent(cc.Sprite);
t.loadByUrl(function(t) {
if (!t.err) {
o.spriteFrame = t.ret;
e.next();
}
}, n, cc.SpriteFrame);
return [ 4, e.wait() ];

case 1:
a.sent();
a.label = 2;

case 2:
r.runAction(cc.sequence(cc.moveBy(.3, cc.v2(0, -16)), cc.callFunc(function() {
r.destroy();
e.next();
})));
return [ 4, e.wait() ];

case 3:
a.sent();
return [ 2 ];
}
});
});
}
function k(t, e, r, i) {
return n(this, void 0, void 0, function() {
var n, o, s;
return a(this, function(a) {
switch (a.label) {
case 0:
r.setAction2(f.BATTLE_ACTION.JU_QI_WU_QI, {
func: function() {
e.next();
}
});
return [ 4, e.wait() ];

case 1:
a.sent();
(n = new cc.Node()).parent = r.node();
n.zIndex = 3;
(o = n.addComponent(cc.Sprite)).trim = !1;
o.type = cc.Sprite.Type.SIMPLE;
o.sizeMode = cc.Sprite.SizeMode.RAW;
if (!i) return [ 3, 3 ];
s = "Global/texture/Item/" + i.icon() + "-1";
t.loadByUrl(function(t) {
if (!t.err) {
o.spriteFrame = t.ret;
e.next();
}
}, s, cc.SpriteFrame);
return [ 4, e.wait() ];

case 2:
a.sent();
a.label = 3;

case 3:
n.runAction(cc.sequence(cc.moveBy(.3, cc.v2(0, 16)), cc.callFunc(function() {
e.next();
})));
return [ 4, e.wait() ];

case 4:
a.sent();
return [ 2, n ];
}
});
});
}
function w(t, e, r, s, c, l) {
return n(this, void 0, void 0, function() {
var u, p, d, y, v, A, T, m, E, I;
return a(this, function(g) {
switch (g.label) {
case 0:
d = a(this, function(d) {
switch (d.label) {
case 0:
u = 0;
p = function() {
return n(this, void 0, void 0, function() {
var n, l, p, d, y, v, A, T, m, E, I, g, b, N, S, U, O, M, C, R, P, x, k, w, G, B, D, H, F, Y, j, J, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at, it, ot, st, ct, lt, ut, ft, _t, ht, pt, dt, yt;
return a(this, function(vt) {
switch (vt.label) {
case 0:
lt = a(this, function(a) {
switch (a.label) {
case 0:
n = new cc.Node();
r.addChild(n);
l = n.addComponent(cc.Sprite);
t.loadByUrl(function(t) {
if (!t.err) {
l.spriteFrame = t.ret;
e.next();
}
}, "Global/texture/Item/" + c.icon() + "-1", cc.SpriteFrame);
return [ 4 ];

case 1:
a.sent();
r.setAction2(f.BATTLE_ACTION.JU_QI_WU_QI, {
loop: !1,
dir: r.countDir(s)
});
t.playSoundEffect(_.SOUND_INDEX.USER_PROC);
n.runAction(cc.sequence(cc.moveBy(.5, cc.v2(0, 12)), cc.callFunc(function() {
e.next();
})));
return [ 4 ];

case 2:
a.sent();
n.position = cc.v3(0, 0);
n.parent = s.node();
n.runAction(cc.sequence(cc.fadeOut(1), cc.callFunc(function(t) {
t.destroy();
r.defaultAction();
e.next();
})));
return [ 4 ];

case 3:
a.sent();
p = c.skills();
d = p[0];
y = !1;
switch (v = d.i) {
case _.SKILL_TYPE.HUIFUHP:
return [ 3, 4 ];

case _.SKILL_TYPE.HUIFUMP:
return [ 3, 7 ];

case _.SKILL_TYPE.ZLHL:
case _.SKILL_TYPE.ZLZD:
case _.SKILL_TYPE.ZLMB:
case _.SKILL_TYPE.ZLJZ:
return [ 3, 10 ];

case _.SKILL_TYPE.HFZT:
return [ 3, 13 ];

case _.SKILL_TYPE.WQHF:
return [ 3, 16 ];

case _.SKILL_TYPE.WLSS:
case _.SKILL_TYPE.ZLSS:
case _.SKILL_TYPE.TSLSS:
case _.SKILL_TYPE.MJLSS:
case _.SKILL_TYPE.YDSS:
return [ 3, 17 ];

case _.SKILL_TYPE.BZSS:
return [ 3, 18 ];
}
return [ 3, 34 ];

case 4:
if (!(s.hp_cur() >= s.hp())) return [ 3, 6 ];
t.info2("不能再恢复HP了", function() {
e.next();
});
return [ 4 ];

case 5:
a.sent();
u = 1;
return [ 3, 34 ];

case 6:
(A = d.v) < 1 && (A = s.hp());
L(t.g_charinfo, s, "hp", s.hp_cur());
A = Math.min(A, s.hp() - s.hp_cur());
s.addHpCur(A);
return [ 3, 34 ];

case 7:
if (!(s.mp_cur() >= s.mp())) return [ 3, 9 ];
t.info2("不能再恢复MP了", function() {
e.next();
});
return [ 4 ];

case 8:
a.sent();
u = 1;
return [ 3, 34 ];

case 9:
(A = d.v) < 1 && (A = s.mp());
L(t.g_charinfo, s, "mp", s.mp_cur());
A = Math.min(A, s.mp() - s.mp_cur());
s.addMpCur(A);
return [ 3, 34 ];

case 10:
T = [ f.BATTLE_UNIT_STATUS.HL_STATUS, f.BATTLE_UNIT_STATUS.ZD_STATUS, f.BATTLE_UNIT_STATUS.MB_STATUS, f.BATTLE_UNIT_STATUS.FZ_STATUS ];
Z = v - _.SKILL_TYPE.ZLHL;
S = T[Z];
if (s.status(S) != f.UNIT_STATUS_LIFT.NORMAL) return [ 3, 12 ];
t.info2("目标无" + i.default.instance().stateExInfoByIdx(T[Z]).name, function() {
e.next();
});
return [ 4 ];

case 11:
a.sent();
u = 1;
return [ 3, 34 ];

case 12:
L(t.g_charinfo, s, "state", {
state: S,
remove: !0
});
return [ 3, 34 ];

case 13:
m = !1;
E = [ f.BATTLE_UNIT_STATUS.HL_STATUS, f.BATTLE_UNIT_STATUS.ZD_STATUS, f.BATTLE_UNIT_STATUS.MB_STATUS, f.BATTLE_UNIT_STATUS.FZ_STATUS ];
try {
for (I = ($ = void 0, h(E)), g = I.next(); !g.done; g = I.next()) {
S = g.value;
if (s.status(S) != f.UNIT_STATUS_LIFT.NORMAL) {
m = !0;
break;
}
}
} catch (t) {
$ = {
error: t
};
} finally {
try {
g && !g.done && (tt = I.return) && tt.call(I);
} finally {
if ($) throw $.error;
}
}
if (m) return [ 3, 15 ];
t.info2("目标没有异常状态", function() {
e.next();
});
return [ 4 ];

case 14:
a.sent();
u = 1;
return [ 3, 34 ];

case 15:
try {
for (b = (et = void 0, h(E)), N = b.next(); !N.done; N = b.next()) {
S = N.value;
L(t.g_charinfo, s, "state", {
state: S,
remove: !0
});
}
} catch (t) {
et = {
error: t
};
} finally {
try {
N && !N.done && (rt = b.return) && rt.call(b);
} finally {
if (et) throw et.error;
}
}
return [ 3, 34 ];

case 16:
U = [];
for (O = 0; O <= f.BATTLE_UNIT_STATUS.MOV_STATUS; O++) U.push({
state: O,
remove: !0
});
L(t.g_charinfo, s, "states", U);
y = !0;
return [ 3, 34 ];

case 17:
M = [ f.BATTLE_UNIT_STATUS.ATT_STATUS, f.BATTLE_UNIT_STATUS.SPR_STATUS, f.BATTLE_UNIT_STATUS.DEF_STATUS, f.BATTLE_UNIT_STATUS.CRI_STATUS, f.BATTLE_UNIT_STATUS.MOV_STATUS ];
C = M[v - _.SKILL_TYPE.WLSS];
L(t.g_charinfo, s, "state", {
state: C,
lift: 2
});
return [ 3, 34 ];

case 18:
if (!((R = s.unit().canUpgreadArm()) < 1)) return [ 3, 20 ];
t.info2(0 == R ? "不能提升兵种" : "等级达到" + Math.abs(R) + "级，才能提升兵种。", function() {
e.next();
});
return [ 4 ];

case 19:
a.sent();
u = 1;
return [ 3, 34 ];

case 20:
P = R >> 8;
x = 255 & R;
s.setAction2(f.BATTLE_ACTION.ZHUAN_QUAN_JU_DAO, {
func: function() {
e.next();
}
});
return [ 4 ];

case 21:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.unit_UPGRADE);
s.setAction2(f.BATTLE_ACTION.JUDAO_HL_IN, {
func: function() {
e.next();
}
});
return [ 4 ];

case 22:
a.sent();
k = s.unit();
w = k.magics();
k.setArm(x);
k.modify(!0);
G = k.magics();
B = new Set();
if (G.length != w.length) {
D = new Set();
try {
for (H = (nt = void 0, h(w)), F = H.next(); !F.done; F = H.next()) {
J = F.value;
D.add(J);
}
} catch (t) {
nt = {
error: t
};
} finally {
try {
F && !F.done && (at = H.return) && at.call(H);
} finally {
if (nt) throw nt.error;
}
}
try {
for (Y = (it = void 0, h(G)), j = Y.next(); !j.done; j = Y.next()) {
J = j.value;
D.has(J) || B.add(J);
}
} catch (t) {
it = {
error: t
};
} finally {
try {
j && !j.done && (ot = Y.return) && ot.call(Y);
} finally {
if (it) throw it.error;
}
}
}
K = o.default.countBattleAvatar2(k, P, s.type());
t._loadUnitRes(K, function(t) {
s.changeAvatar(K, t);
e.next();
});
return [ 4 ];

case 23:
a.sent();
s.setAction2(f.BATTLE_ACTION.JUDAO_HL_OUT, {
func: function() {
e.next();
}
});
return [ 4 ];

case 24:
a.sent();
t.info2(k.name() + "的兵种提升为" + k.armName(), function() {
e.next();
});
return [ 4 ];

case 25:
a.sent();
a.label = 26;

case 26:
a.trys.push([ 26, 31, 32, 33 ]);
W = (st = void 0, h(B)), X = W.next();
a.label = 27;

case 27:
if (X.done) return [ 3, 30 ];
Z = X.value;
V = i.default.instance().magicData(Z, _.MAGIC_ATTR_NAME.NAME);
t.info2("学会了法术「" + V.name + "」！", function() {
e.next();
});
return [ 4 ];

case 28:
a.sent();
a.label = 29;

case 29:
X = W.next();
return [ 3, 27 ];

case 30:
return [ 3, 33 ];

case 31:
Q = a.sent();
st = {
error: Q
};
return [ 3, 33 ];

case 32:
try {
X && !X.done && (ct = W.return) && ct.call(W);
} finally {
if (st) throw st.error;
}
return [ 7 ];

case 33:
s.defaultAction();
y = !0;
return [ 3, 34 ];

case 34:
if (u) return [ 2, "break" ];
if (y) {
z = s.hp_cur();
q = s.hp();
if (z < q) {
L(t.g_charinfo, s, "hp", z);
s.addHpCur(q - z);
}
z = s.mp_cur();
q = s.mp();
if (z < q) {
L(t.g_charinfo, s, "mp", z);
s.addMpCur(q - z);
}
}
return [ 2 ];
}
});
ut = lt.next();
vt.label = 1;

case 1:
if (ut.done) return [ 3, 9 ];
if (!(ft = ut.value) || "function" != typeof ft.then) return [ 3, 6 ];
vt.label = 2;

case 2:
vt.trys.push([ 2, 4, , 5 ]);
ht = (_t = lt).next;
return [ 4, ft ];

case 3:
ut = ht.apply(_t, [ vt.sent() ]);
return [ 3, 5 ];

case 4:
pt = vt.sent();
ut = lt.throw(pt);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
yt = (dt = lt).next;
return [ 4, e.wait() ];

case 7:
ut = yt.apply(dt, [ vt.sent() ]);
vt.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, ut.value ];
}
});
});
};
d.label = 1;

case 1:
return [ 4, p() ];

case 2:
if ("break" === d.sent()) return [ 3, 4 ];
d.label = 3;

case 3:
d.label = 4;

case 4:
l && l(u);
return [ 2 ];
}
});
y = d.next();
g.label = 1;

case 1:
if (y.done) return [ 3, 9 ];
if (!(v = y.value) || "function" != typeof v.then) return [ 3, 6 ];
g.label = 2;

case 2:
g.trys.push([ 2, 4, , 5 ]);
T = (A = d).next;
return [ 4, v ];

case 3:
y = T.apply(A, [ g.sent() ]);
return [ 3, 5 ];

case 4:
m = g.sent();
y = d.throw(m);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
I = (E = d).next;
return [ 4, e.wait() ];

case 7:
y = I.apply(E, [ g.sent() ]);
g.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, y.value ];
}
});
});
}
function G(t, e, r) {
return n(this, void 0, void 0, function() {
var n, o, s, c, l, u, h, p, d, y, v, A, T, m, E, I, g, b;
return a(this, function(a) {
switch (a.label) {
case 0:
n = t.units();
o = {};
for (s = 0, c = n; s < c.length; s++) if ((E = c[s]).isExist() && E.type() == r) {
l = E.unit();
if ((u = l.skill(_.SKILL_TYPE.JINBING)) && l.lv() < i.default.UNIT_MAX_LEVEL) {
t.notify(3, l.name() + " 发动【" + u.name + "】，人物增加" + u.v + "点EXP");
L(o, E, "exp_add", u.v);
}
do {
h = E.hp_cur() < E.hp();
p = E.mp_cur() < E.mp();
if (!h && !p) break;
d = E.pos();
y = t.getBattleTerrain(d.x, d.y);
v = i.default.instance().terrainResume(y);
if (h) {
I = 0;
if (u = l.skill(_.SKILL_TYPE.ZIYU)) {
t.notify(3, l.name() + " 发动【" + u.name + "】，恢复" + u.v + "% HP");
I += u.v;
}
if (0 != v.hp) {
I += v.hp;
t.notify(2, l.name() + " 在'" + i.default.instance().getTerrainName(y) + "'地形上，恢复" + v.hp + "%HP");
}
if (I) {
L(o, E, "hp", E.hp_cur());
E.addHpCur(Math.floor(E.hp() * I / 100));
}
}
if (p && 0 != v.mp) {
L(o, E, "mp", E.mp_cur());
E.addMpCur(v.mp);
t.notify(2, l.name() + " 在'" + i.default.instance().getTerrainName(y) + "'地形上，恢复" + v.mp + "MP");
}
} while (0);
}
return [ 4, S(t, e, o) ];

case 1:
a.sent();
o = {};
A = 0;
for (T = 0, m = n; T < m.length; T++) if ((E = m[T]).isExist() && E.type() == r && E.isZhongDu()) {
I = 0;
g = void 0;
b = void 0;
if (t.weather() == f.WEATHER.YIN) {
g = "阴天";
b = 15;
} else {
g = "非阴天";
b = 10;
}
t.notify(2, E.unit().name() + "因为中毒，" + g + "减少" + b + "% HP");
I -= b;
L(o, E, "hp", E.hp_cur());
E.addHpCur(Math.floor(E.hp() * I / 100));
A++;
}
return [ 4, S(t, e, o) ];

case 2:
a.sent();
return A > 0 ? [ 4, O(t, e) ] : [ 3, 4 ];

case 3:
a.sent();
a.label = 4;

case 4:
return [ 2 ];
}
});
});
}
function B(t, e, r) {
return n(this, void 0, void 0, function() {
var n, i;
return a(this, function(a) {
switch (a.label) {
case 0:
n = t.curCamp() <= _.UNIT_TYPE.FRIEND;
t.setCurCamp(r);
t.run_script(function() {
e.next();
});
return [ 4, e.wait() ];

case 1:
a.sent();
i = r <= _.UNIT_TYPE.FRIEND;
if (n == i) return [ 3, 3 ];
i ? t.showRoundLayer(function() {
e.next();
}) : t.showEnemyRound(function() {
e.next();
});
return [ 4, e.wait() ];

case 2:
a.sent();
a.label = 3;

case 3:
return [ 2 ];
}
});
});
}
function D(t, e, r) {
return n(this, void 0, void 0, function() {
var o, s, l, u, p, d, y, v, A, T, m, E, g, b, N, U, O, M, R, P, x, k, w, G, B, D, H, F, Y, j, J, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at, it, ot, st, ct, lt, ut, ft, _t, ht, pt, dt, yt, vt, At, Tt, mt, Et, It, gt, bt, Nt, Lt, St, Ut, Ot, Mt, Ct, Rt, Pt, xt, kt, wt, Gt, Bt, Dt, Ht, Ft, Yt, jt, Jt, Kt, Wt, Xt, Zt, Vt, Qt, zt, qt;
return a(this, function($t) {
switch ($t.label) {
case 0:
Kt = a(this, function(Kt) {
switch (Kt.label) {
case 0:
if (r != _.UNIT_TYPE.MINE && r != _.UNIT_TYPE.ENEMY) return [ 3, 46 ];
o = [];
s = t.units();
try {
for (l = (Ct = void 0, h(s)), u = l.next(); !u.done; u = l.next()) (v = u.value).isExist() && o.push(v);
} catch (t) {
Ct = {
error: t
};
} finally {
try {
u && !u.done && (Rt = l.return) && Rt.call(l);
} finally {
if (Ct) throw Ct.error;
}
}
if (o.length < 1) return [ 3, 46 ];
t.sortUnits(o);
t.g_charinfo = {};
p = r == _.UNIT_TYPE.MINE;
Kt.label = 1;

case 1:
Kt.trys.push([ 1, 41, 42, 43 ]);
d = (Pt = void 0, h(o)), y = d.next();
Kt.label = 2;

case 2:
if (y.done) return [ 3, 40 ];
if ((v = y.value).type(!0) != r) return [ 3, 24 ];
(A = v.subStateRound()).length > 0 && L(t.g_charinfo, v, "states", A);
if (T = v.unit().skill(_.SKILL_TYPE.LENGJING)) do {
m = [];
for (rt = 0; rt <= f.BATTLE_UNIT_STATUS.MOV_STATUS; rt++) v.status(rt) == f.UNIT_STATUS_LIFT.DOWN && m.push({
state: rt,
remove: !0
});
if (m.length < 1) break;
L(t.g_charinfo, v, "states", m);
t.notify(2, v.unit().name() + " 发动【" + T.name + "】，恢复能力下降状态");
} while (0);
E = v.unit();
if ((g = E.skill(_.SKILL_TYPE.ANYANG)) && v.status(f.BATTLE_UNIT_STATUS.ATT_STATUS) != f.UNIT_STATUS_LIFT.UP) {
L(t.g_charinfo, v, "state", {
state: f.BATTLE_UNIT_STATUS.ATT_STATUS,
lift: f.UNIT_STATUS_LIFT.UP
});
t.notify(3, E.name() + " 发动【" + g.name + "】，攻击状态上升");
}
if (v.mp_lose() > 0) {
if (b = E.skill(_.SKILL_TYPE.YUNCHOU)) {
N = void 0;
do {
if (b.hasOwnProperty("rate") && b.rate) {
N = Math.floor(v.mp() * b.v / 100);
break;
}
N = b.v;
} while (0);
L(t.g_charinfo, v, "mp", v.mp_cur());
v.addMpCur(N);
t.notify(3, E.name() + " 发动【" + b.name + "】，恢复" + N + "点MP");
}
if (v.mp_lose() > 0 && (yt = E.skill(_.SKILL_TYPE.MIJI)) && v.mp_cur() < yt.v) {
L(t.g_charinfo, v, "mp", v.mp_cur());
v.addMpCur(yt.v);
t.notify(3, E.name() + " 发动【" + yt.name + "】，恢复" + yt.v + "MP");
}
}
if (U = E.skill(_.SKILL_TYPE.CHENGWEN)) {
L(t.g_charinfo, v, "state", {
state: f.BATTLE_UNIT_STATUS.DEF_STATUS,
lift: 2
});
t.notify(2, E.name() + " 发动【" + U.name + "】，防御上升状态");
}
O = v.unit().skills();
for (W in O) switch ((M = O[W]).i) {
case _.SKILL_TYPE.CHOGNSU:
case _.SKILL_TYPE.TCDK:
case _.SKILL_TYPE.JIJIU:
delete M.temp;
break;

case _.SKILL_TYPE.HWYX:
if ((yt = M.v).hasOwnProperty("temp") && 1 == yt.temp) {
delete M.temp;
t.notify(2, v.unit().name() + " 发动【" + M.name + "】，自军回合开始强制切换为加强攻击状态");
}
break;

case _.SKILL_TYPE.LRHY:
Ut = 0;
M.hasOwnProperty("temp") && (Ut = M.temp);
0 == Ut ? M.temp = 1 : delete M.temp;
t.notify(2, v.unit().name() + " 发动【" + M.name + "】，自军回合开始时强制切换为攻击伤害加成");
break;

case _.SKILL_TYPE.JQFY:
R = M.v0;
P = M.v1;
M.temp = c.default.range(M.temp, R, P);
t.notify(2, v.unit().name() + " 发动【" + M.name + "】，金钱修正为" + M.temp);
break;

case _.SKILL_TYPE.HHGJ:
if (!M.hasOwnProperty("temp")) break;
if ((x = M.v1) > 1 && t.round() % x != 0) break;
t.notify(2, v.unit().name() + " 【" + M.name + "】已重置");
delete M.temp;
}
if (!(St = v.unit().skill(_.SKILL_TYPE.SHIHUN))) return [ 3, 12 ];
Kt.label = 3;

case 3:
if (v.mp_cur() > 0) return [ 3, 12 ];
k = i.default.instance().hitareaPoints(_.ATTACK_RANGE.BU_BING);
w = v.isMine();
G = [];
B = v.pos();
try {
for (D = (kt = void 0, h(k)), H = D.next(); !H.done; H = D.next()) {
pt = H.value;
(F = t.searchUnitByPos(B.x + pt[0], B.y + pt[1], 0)) && F.isMine() != w && (F.mp_cur() < 1 || G.push(F));
}
} catch (t) {
kt = {
error: t
};
} finally {
try {
H && !H.done && (wt = D.return) && wt.call(D);
} finally {
if (kt) throw kt.error;
}
}
if (G.length < 1) return [ 3, 12 ];
G.sort(function(t, e) {
return e.mp_cur() - t.mp_cur();
});
ft = G[0];
Y = i.default.instance().magicConfig("die_bao");
j = i.default.instance().magicData(Y, _.MAGIC_ATTR_NAME.MEFF);
J = i.default.instance().magicData(Y, _.MAGIC_ATTR_NAME.MEFF2);
L(t.g_charinfo, ft, "meff", j);
K = Math.min(v.mp(), ft.mp_cur());
L(Tt = {}, v, "meff", J);
L(Tt, v, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
W = "mp_add";
L(t.g_charinfo, ft, W, -K);
L(Tt, v, W, K);
t.notify(2, v.unit().name() + " 发动【" + St.name + "】，吸收了身边 " + ft.unit().name(!1) + " MP(" + K + ")");
It = [ t.g_charinfo, Tt ];
Kt.label = 4;

case 4:
Kt.trys.push([ 4, 9, 10, 11 ]);
X = (Gt = void 0, h(It)), Z = X.next();
Kt.label = 5;

case 5:
if (Z.done) return [ 3, 8 ];
Nt = Z.value;
return [ 4, C(t, e, Nt, function(e) {
if (e.hasOwnProperty("mp_add")) {
var r = e.c;
L(t.g_charinfo, r, "mp", r.mp_cur());
r.addMpCur(e.mp_add);
}
}) ];

case 6:
Kt.sent();
Kt.label = 7;

case 7:
Z = X.next();
return [ 3, 5 ];

case 8:
return [ 3, 11 ];

case 9:
V = Kt.sent();
Gt = {
error: V
};
return [ 3, 11 ];

case 10:
try {
Z && !Z.done && (Bt = X.return) && Bt.call(X);
} finally {
if (Gt) throw Gt.error;
}
return [ 7 ];

case 11:
Kt.label = 12;

case 12:
if (!(Et = v.unit().skill(_.SKILL_TYPE.JUEXING))) return [ 3, 19 ];
Kt.label = 13;

case 13:
Nt = i.default.instance().hitareaPoints(Et.hitarea);
ht = v.pos();
Q = {};
try {
for (z = (Dt = void 0, h(Nt)), q = z.next(); !q.done; q = z.next()) {
pt = q.value;
$ = pt[0] + ht.x;
tt = pt[1] + ht.y;
if ((et = t.searchUnitByPos($, tt, 1)) && et.isMine() == p) for (rt = f.BATTLE_UNIT_STATUS.ZD_STATUS; rt <= f.BATTLE_UNIT_STATUS.HL_STATUS; rt++) et.status(rt) != f.UNIT_STATUS_LIFT.NORMAL && L(Q, et, "state", {
state: rt,
remove: !0
});
}
} catch (t) {
Dt = {
error: t
};
} finally {
try {
q && !q.done && (Ht = z.return) && Ht.call(z);
} finally {
if (Dt) throw Dt.error;
}
}
if (!Q.hasOwnProperty("index")) return [ 3, 19 ];
nt = Et.name;
t.notify(2, v.unit().name() + " 发动【" + nt + "】，恢复了周围人的异常状态");
t.centerUnit(v, 1);
t.scheduleOnce(function() {
e.next();
}, .3);
return [ 4 ];

case 14:
Kt.sent();
t.playSoundEffect(_.SOUND_INDEX.HUIFU);
t.info2(nt, function() {
e.next();
});
return [ 4 ];

case 15:
Kt.sent();
v.setAction2(f.BATTLE_ACTION.ZHUAN_YI_QUAN_FANGYU, {
func: function() {
e.next();
}
});
return [ 4 ];

case 16:
Kt.sent();
return [ 4, S(t, e, Q) ];

case 17:
Kt.sent();
v.defaultAction();
Kt.label = 18;

case 18:
Kt.label = 19;

case 19:
if (!(at = v.unit().skill(_.SKILL_TYPE.QUNLIAO))) return [ 3, 23 ];
it = function() {
return n(this, void 0, void 0, function() {
var r, n, o, s, c, l, u, d, y, A, T, m, E, I, g, b, N, U, O, M, R;
return a(this, function(P) {
switch (P.label) {
case 0:
I = a(this, function(a) {
switch (a.label) {
case 0:
r = {};
n = i.default.instance().meff("resume_hp");
o = i.default.instance().hitareaPoints(at.hitarea);
s = v.pos();
try {
for (c = (m = void 0, h(o)), l = c.next(); !l.done; l = c.next()) {
u = l.value;
d = u[0] + s.x;
y = u[1] + s.y;
if ((A = t.searchUnitByPos(d, y, 1)) && A.isMine() == p && !(A.hp_cur() >= A.hp())) {
L(r, A, "hp_add", Math.floor(A.hp() * at.v / 100));
L(r, A, "meff", n);
L(r, A, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
}
}
} catch (t) {
m = {
error: t
};
} finally {
try {
l && !l.done && (E = c.return) && E.call(c);
} finally {
if (m) throw m.error;
}
}
if (!r.hasOwnProperty("index")) return [ 2, "break" ];
T = at.name;
t.notify(2, v.unit().name() + " 发动【" + T + "】，恢复了周围人" + at.v + "%HP");
t.centerUnit(v, 1);
t.scheduleOnce(function() {
e.next();
}, .3);
return [ 4 ];

case 1:
a.sent();
t.playSoundEffect(_.SOUND_INDEX.HUIFU);
t.info2(T, function() {
e.next();
});
return [ 4 ];

case 2:
a.sent();
v.setAction2(f.BATTLE_ACTION.ZHUAN_YI_QUAN_FANGYU, {
func: function() {
e.next();
}
});
return [ 4 ];

case 3:
a.sent();
return [ 4, C(t, e, r, function(t) {
var e = t.c;
if (t.hasOwnProperty("hp_add")) {
L(r, e, "hp", e.hp_cur());
e.addHpCur(t.hp_add);
}
}) ];

case 4:
a.sent();
return [ 4, S(t, e, r) ];

case 5:
a.sent();
v.defaultAction();
return [ 2 ];
}
});
g = I.next();
P.label = 1;

case 1:
if (g.done) return [ 3, 9 ];
if (!(b = g.value) || "function" != typeof b.then) return [ 3, 6 ];
P.label = 2;

case 2:
P.trys.push([ 2, 4, , 5 ]);
U = (N = I).next;
return [ 4, b ];

case 3:
g = U.apply(N, [ P.sent() ]);
return [ 3, 5 ];

case 4:
O = P.sent();
g = I.throw(O);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
R = (M = I).next;
return [ 4, e.wait() ];

case 7:
g = R.apply(M, [ P.sent() ]);
P.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, g.value ];
}
});
});
};
Kt.label = 20;

case 20:
return [ 4, it() ];

case 21:
if ("break" === Kt.sent()) return [ 3, 23 ];
Kt.label = 22;

case 22:
Kt.label = 23;

case 23:
if (at = v.unit().skill(_.SKILL_TYPE.QIANZHI)) {
ot = t.filterHitAreaUnit(v, at.hitarea, 2);
yt = at.v;
try {
for (st = (Ft = void 0, h(ot)), ct = st.next(); !ct.done; ct = st.next()) if (!(lt = ct.value).unit().isFamous() && lt.isExist() && !lt.isAction()) {
L(t.g_charinfo, lt, "states", [ {
state: f.BATTLE_UNIT_STATUS.XD_STATUS
} ]);
t.notify(2, v.unit().name() + " 发动【" + at.name + "】，牵制了" + lt.unit().name());
if (--yt < 1) break;
}
} catch (t) {
Ft = {
error: t
};
} finally {
try {
ct && !ct.done && (Yt = st.return) && Yt.call(st);
} finally {
if (Ft) throw Ft.error;
}
}
}
return [ 3, 28 ];

case 24:
if (!(yt = v.unit().skill(_.SKILL_TYPE.HUZHU))) return [ 3, 28 ];
ut = yt.unit;
if (!(ft = t.unit(ut)) || !ft.isExist()) return [ 3, 28 ];
_t = ft.pos();
ht = v.pos();
if (Math.abs(_t.x - ht.x) + Math.abs(_t.y - ht.y) <= 1) return [ 3, 28 ];
pt = t.findEmptyPos(v, _t);
if (!(dt = t.AStar(v, pt.x, pt.y, 1))) return [ 3, 28 ];
v.move2(dt, function() {
e.next();
});
t.notify(3, v.unit().name() + " 发动【" + yt.name + "】，移动到" + ft.unit().name() + "身边");
return [ 4 ];

case 25:
Kt.sent();
t.run_script(function() {
e.next();
});
return [ 4 ];

case 26:
Kt.sent();
Kt.label = 27;

case 27:
Kt.label = 28;

case 28:
if (!(yt = v.unit().skill(_.SKILL_TYPE.YI_ZHONG))) return [ 3, 38 ];
vt = t.curCamp() < _.UNIT_TYPE.ENEMY;
if (v.isMine() == vt) return [ 3, 38 ];
if (v.mp_cur() > 0) return [ 3, 38 ];
At = v.mp();
if (v.hp_cur() <= At) return [ 3, 38 ];
yt.hasOwnProperty("temp") || (yt.temp = 0);
if (yt.temp >= yt.v0) return [ 3, 38 ];
yt.temp++;
return [ 4, I(t, e, v, f.BATTLE_ACTION.GONG_JI_YU_BEI, void 0, yt.name, yt.txt) ];

case 29:
Kt.sent();
Tt = {};
mt = {};
Et = yt.v1;
L(mt, v, "meff", i.default.instance().meff("harm_hp"));
L(mt, v, "hp_add", -At);
L(Tt, v, "meff", i.default.instance().meff("resume_mp"));
L(Tt, v, "mp_add", Et);
L(Tt, v, "anime", f.BATTLE_ACTION.JU_QI_WU_QI);
t.notify(3, v.unit().name() + " 发动【" + yt.name + "】，损失MP上限数量的HP然后使MP回复" + Et + "(已经回复" + yt.temp + "次)");
It = [ mt, Tt ];
Kt.label = 30;

case 30:
Kt.trys.push([ 30, 35, 36, 37 ]);
gt = (jt = void 0, h(It)), bt = gt.next();
Kt.label = 31;

case 31:
if (bt.done) return [ 3, 34 ];
Nt = bt.value;
return [ 4, C(t, e, Nt, function(e) {
var r = e.c;
if (e.hasOwnProperty("hp_add")) {
L(t.g_charinfo, r, "hp", r.hp_cur());
r.addHpCur(e.hp_add);
}
if (e.hasOwnProperty("mp_add")) {
L(t.g_charinfo, r, "mp", r.mp_cur());
r.addMpCur(e.mp_add);
}
}) ];

case 32:
Kt.sent();
Kt.label = 33;

case 33:
bt = gt.next();
return [ 3, 31 ];

case 34:
return [ 3, 37 ];

case 35:
Lt = Kt.sent();
jt = {
error: Lt
};
return [ 3, 37 ];

case 36:
try {
bt && !bt.done && (Jt = gt.return) && Jt.call(gt);
} finally {
if (jt) throw jt.error;
}
return [ 7 ];

case 37:
Kt.label = 38;

case 38:
do {
if (!(St = v.unit().skill(_.SKILL_TYPE.GKLH))) break;
Ut = 0;
St.hasOwnProperty("temp") && (Ut = St.temp);
Ot = void 0;
if (r == v.type(!0)) {
if (0 != Ut) break;
St.temp = 1;
L(t.g_charinfo, v, "states", [ {
state: f.BATTLE_UNIT_STATUS.DEF_STATUS,
lift: 1
}, {
state: f.BATTLE_UNIT_STATUS.ATT_STATUS,
lift: 2
} ]);
Ot = "增加攻击力、恢复防御力";
} else {
if (1 != Ut) break;
delete St.temp;
L(t.g_charinfo, v, "states", [ {
state: f.BATTLE_UNIT_STATUS.ATT_STATUS,
lift: 1
}, {
state: f.BATTLE_UNIT_STATUS.DEF_STATUS,
lift: 2
} ]);
Ot = "增加防御力、恢复攻击力";
}
t.notify(2, v.unit().name() + " 发动【" + St.name + "】，" + Ot);
} while (0);
Kt.label = 39;

case 39:
y = d.next();
return [ 3, 2 ];

case 40:
return [ 3, 43 ];

case 41:
Mt = Kt.sent();
Pt = {
error: Mt
};
return [ 3, 43 ];

case 42:
try {
y && !y.done && (xt = d.return) && xt.call(d);
} finally {
if (Pt) throw Pt.error;
}
return [ 7 ];

case 43:
return [ 4, S(t, e, t.g_charinfo) ];

case 44:
Kt.sent();
Kt.label = 45;

case 45:
Kt.label = 46;

case 46:
return [ 2 ];
}
});
Wt = Kt.next();
$t.label = 1;

case 1:
if (Wt.done) return [ 3, 9 ];
if (!(Xt = Wt.value) || "function" != typeof Xt.then) return [ 3, 6 ];
$t.label = 2;

case 2:
$t.trys.push([ 2, 4, , 5 ]);
Vt = (Zt = Kt).next;
return [ 4, Xt ];

case 3:
Wt = Vt.apply(Zt, [ $t.sent() ]);
return [ 3, 5 ];

case 4:
Qt = $t.sent();
Wt = Kt.throw(Qt);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
qt = (zt = Kt).next;
return [ 4, e.wait() ];

case 7:
Wt = qt.apply(zt, [ $t.sent() ]);
$t.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, Wt.value ];
}
});
});
}
function H(t) {
return n(this, void 0, void 0, function() {
var e;
return a(this, function() {
e = function() {
if (t.isLose()) {
t.replaceScene(_.STAGE.LOSE);
return "break";
}
if (t.isTrain()) {
t.replaceScene(_.STAGE.HALL_SCENE, {
isTrain: !0
});
return "break";
}
var e = function() {
i.default.instance().nextStage();
t.replaceScene(_.STAGE.HALL_SCENE);
};
t.addLayer(c.default.LAYER.MsgBox, {
txt: "是否保存游戏?",
fn: function(r) {
0 == r ? t.addLayer(c.default.LAYER.SaveLayer, {
tip: !1,
func: e
}) : e();
}
});
};
do {
if ("break" === e()) break;
} while (0);
return [ 2 ];
});
});
}
function F(t, e, r) {
return n(this, void 0, void 0, function() {
var n, i, o, s, c, l, u, h, p, v, A, T, m, E, I, g, b, N, U, C, R, P, x;
return a(this, function(a) {
switch (a.label) {
case 0:
n = !0;
a.label = 1;

case 1:
if (!n) return [ 3, 25 ];
if (!t.hasNotActionAIUnit(r)) return [ 3, 25 ];
i = t.s_AISortUnit(r);
a.label = 2;

case 2:
if (!n) return [ 3, 24 ];
o = null;
for (s = 0, c = i; s < c.length; s++) if ((l = c[s]).isExist() && !l.isAction()) {
o = l;
break;
}
if (!o) return [ 3, 24 ];
t.g_charinfo = {};
L(t.g_charinfo, o, "state", {
state: f.BATTLE_UNIT_STATUS.XD_STATUS
});
t.setCurUnit2(o);
u = 0;
if (o.isHunLuan()) return [ 3, 15 ];
h = t._process(o);
p = t.s_AISelectMovePoint(h);
v = o.pos();
(A = o.unit().skill(_.SKILL_TYPE.CFGJ)) && A.hasOwnProperty("temp") && delete A.temp;
if (!(T = p.hasOwnProperty("info")) && p.x == v.x && p.y == v.y) return [ 3, 15 ];
t.scheduleOnce(function() {
e.next();
}, .3);
return [ 4, e.wait() ];

case 3:
a.sent();
t.centerUnit(o);
t.showNodes(h.tileds, !1);
if (p.x == v.x && p.y == v.y) return [ 3, 5 ];
m = t.unitMove(o, cc.v2(p.x, p.y), h.psAry, function() {
e.next();
});
return [ 4, e.wait() ];

case 4:
a.sent();
A && (A.temp = m);
u |= 1;
a.label = 5;

case 5:
if (!T) return [ 3, 14 ];
if ("attack" !== (E = p.info).t) return [ 3, 11 ];
I = t.showAttackRange(o);
t.showNodes(I.tileds, !0);
g = t.unit(E.id);
t.s_AISelAttackTarget(g.pos(), function(t) {
e.next(t);
});
return [ 4, e.wait() ];

case 6:
U = a.sent();
t.hideUnitAttackInfo(I.targets);
t.destoryNodes(I.tileds);
if (!U.isInAttackRange(o) || !t.checkCanSiege(o, U)) return [ 3, 8 ];
u |= 4;
return [ 4, d(t, e, o, U) ];

case 7:
a.sent();
return [ 3, 10 ];

case 8:
u |= 2;
return [ 4, y(t, e, o, U) ];

case 9:
a.sent();
a.label = 10;

case 10:
return [ 3, 14 ];

case 11:
if ("magic" !== E.t) return [ 3, 14 ];
b = E.magic;
N = t.showMagickRange(o, b);
t.scheduleOnce(function() {
e.next();
});
return [ 4, e.wait() ];

case 12:
a.sent();
t.hideUnitAttackInfo(N.targets);
t.destoryNodes(N.tileds);
U = t.unit(E.id);
return [ 4, M(t, e, o, b, U) ];

case 13:
a.sent();
a.label = 14;

case 14:
t.destoryNodes(h.tileds);
a.label = 15;

case 15:
return [ 4, S(t, e, t.g_charinfo) ];

case 16:
a.sent();
return [ 4, j(t, e, t.g_charinfo) ];

case 17:
a.sent();
return [ 4, O(t, e) ];

case 18:
a.sent();
if (!t.isEnd()) return [ 3, 19 ];
n = !1;
return [ 3, 23 ];

case 19:
if (!o.isExist() || o.isMaBi() || o.isHunLuan()) return [ 3, 23 ];
C = o.unit().skill(_.SKILL_TYPE.YUHUI);
do {
if (C) break;
if (1 & u) break;
if (0 == (6 & u)) break;
C = o.unit().skill(_.SKILL_TYPE.POZHENG);
} while (0);
if (!C) return [ 3, 23 ];
t.notify(3, o.unit().name() + " 发动【" + C.name + "】，行动完可再次移动");
R = t._process(o);
t.scheduleOnce(function() {
e.next();
}, .3);
return [ 4, e.wait() ];

case 20:
a.sent();
t.destoryNodes(R.tileds);
if (!(P = t._ai(o, R.psAry, {
ai: o.AI(),
ids: [ o.targetId() ],
x: o.targetXPos(),
y: o.targetYPos()
}, 1))) return [ 3, 23 ];
x = o.pos();
if (P.x == x.x && P.y == x.y) return [ 3, 23 ];
t.unitMove(o, cc.v2(P.x, P.y), R.psAry, function() {
e.next();
});
return [ 4, e.wait() ];

case 21:
a.sent();
t.run_script(function() {
e.next();
});
return [ 4, e.wait() ];

case 22:
a.sent();
a.label = 23;

case 23:
return [ 3, 2 ];

case 24:
return [ 3, 1 ];

case 25:
return [ 2 ];
}
});
});
}
r.jiesuan = function(t) {
return n(this, void 0, void 0, function() {
var e, r, n;
return a(this, function(a) {
switch (a.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = a.sent();
r = e.delegate;
t = e.helper;
n = e.datas;
return [ 4, S(r, t, n) ];

case 2:
a.sent();
e.func && r.scheduleOnce(e.func, .1);
return [ 2 ];
}
});
});
};
r.ctrlUnitHide = function(t) {
return n(this, void 0, void 0, function() {
var e, r, n, i, o;
return a(this, function(a) {
switch (a.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = a.sent();
r = e.delegate;
n = e.units;
i = e.flag;
t = e.helper;
return [ 4, U(r, t, n, i) ];

case 2:
a.sent();
(o = e.func) && o();
return [ 2 ];
}
});
});
};
function Y(t, e, r) {
return n(this, void 0, void 0, function() {
var n, i, o, s, c, l;
return a(this, function(a) {
switch (a.label) {
case 0:
t.waitCommand(e);
return [ 4, e.wait() ];

case 1:
if ((i = a.sent()).cmd == f.CTRL_TYPE.SEL_UNIT) {
o = i.unit;
for (s = 0, c = r; s < c.length; s++) if ((l = c[s]) == o) {
n = l;
break;
}
if (n) return [ 3, 2 ];
}
return i.cmd == f.CTRL_TYPE.SEL_POINT ? [ 3, 2 ] : [ 3, 0 ];

case 2:
return [ 2, n ];
}
});
});
}
r.ctrl_changeArm = function(t) {
return n(this, void 0, void 0, function() {
var e, r, n, i;
return a(this, function(a) {
switch (a.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = a.sent();
r = e.delegate;
t = e.helper;
n = e.avatar;
(i = e.target).setAction2(f.BATTLE_ACTION.ZHUAN_QUAN_JU_DAO, {
loop: !1,
func: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 2:
a.sent();
r.playSoundEffect(_.SOUND_INDEX.unit_UPGRADE);
i.setAction2(f.BATTLE_ACTION.JUDAO_HL_IN, {
loop: !1,
func: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 3:
a.sent();
r._loadUnitRes(n, function(e) {
i.changeAvatar(n, e);
t.next();
});
return [ 4, t.wait() ];

case 4:
a.sent();
i.setAction2(f.BATTLE_ACTION.JUDAO_HL_OUT, {
loop: !1,
func: function() {
t.next();
}
});
return [ 4, t.wait() ];

case 5:
a.sent();
i.defaultAction();
e.func();
return [ 2 ];
}
});
});
};
function j(t, e, r) {
return n(this, void 0, void 0, function() {
var n, i, o, s, c, l, u, h, p;
return a(this, function(a) {
switch (a.label) {
case 0:
if (!(n = r.index)) return [ 3, 2 ];
i = {};
for (o = 0, s = n; o < s.length; o++) {
c = s[o];
l = String(c);
if (r.hasOwnProperty(l) && (u = r[l]).hasOwnProperty("c") && (h = u.c).isExist() && h.isAction() && (p = h.unit().skill(_.SKILL_TYPE.CHOGNSU)) && !p.hasOwnProperty("temp")) {
t.notify(3, h.unit().name() + " 发动【" + p.name + "】，可以再次行动");
p.temp = 1;
L(i, h, "state", {
state: f.BATTLE_UNIT_STATUS.XD_STATUS,
meff1: !0,
remove: !0
});
}
}
return i.hasOwnProperty("index") ? [ 4, S(t, e, i) ] : [ 3, 2 ];

case 1:
a.sent();
a.label = 2;

case 2:
return [ 2 ];
}
});
});
}
function J(t, e, r) {
return n(this, void 0, void 0, function() {
var n, i, o;
return a(this, function(a) {
switch (a.label) {
case 0:
n = !1;
t.cursorVisible(!0);
i = t.showAttackRange(r);
t.showNodes(i.tileds, !0);
return [ 4, Y(t, e, i.targets) ];

case 1:
o = a.sent();
t.cursorVisible(!1);
t.hideUnitAttackInfo(i.targets);
t.destoryNodes(i.tileds);
return o ? [ 4, y(t, e, r, o) ] : [ 3, 3 ];

case 2:
a.sent();
n = !0;
a.label = 3;

case 3:
return [ 2, n ];
}
});
});
}
r.ctrl_mine = function(t) {
return n(this, void 0, void 0, function() {
var e, r, o, c, l, p, y, v, A, T, m, E, I, g, b, N, U, C, R, P, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at, it, ot, st;
return a(this, function(ct) {
switch (ct.label) {
case 0:
tt = a(this, function(tt) {
switch (tt.label) {
case 0:
r = !0;
return [ 4 ];

case 1:
e = tt.sent();
o = e.delegate;
t = e.helper;
c = e.isLoad;
tt.label = 2;

case 2:
if (!r) return [ 3, 30 ];
l = [ _.UNIT_TYPE.MINE, _.UNIT_TYPE.FRIEND, _.UNIT_TYPE.ENEMY, _.UNIT_TYPE.AID ];
tt.label = 3;

case 3:
tt.trys.push([ 3, 23, 24, 25 ]);
p = (Z = void 0, h(l)), y = p.next();
tt.label = 4;

case 4:
if (y.done) return [ 3, 22 ];
v = y.value;
return c ? [ 3, 7 ] : [ 4, B(o, t, v) ];

case 5:
tt.sent();
return [ 4, D(o, t, v) ];

case 6:
tt.sent();
return [ 3, 8 ];

case 7:
c = !1;
tt.label = 8;

case 8:
if (!o.nextNotOperUnit(v)) return [ 3, 12 ];
o.centerUnit(o.getFirstLiveUnit(v));
A = function() {
return n(this, void 0, void 0, function() {
var e, c, l, p, y, A, T, m, E, I, g, b, N, U, C, R, P, G, B, D, H;
return a(this, function(F) {
switch (F.label) {
case 0:
U = a(this, function(U) {
switch (U.label) {
case 0:
o.cursorVisible(!0);
o.setMenuVisible(!0);
e = !1;
U.label = 1;

case 1:
o.waitCommand(t);
c = o;
return [ 4 ];

case 2:
c.g_data = U.sent();
if ((l = o.g_data.cmd) == f.CTRL_TYPE.SEL_UNIT) return [ 3, 3 ];
if (l == f.CTRL_TYPE.SEL_POINT) {
p = o.g_data.pos;
o.addTerrainLayer(p.x, p.y);
return [ 3, 1 ];
}
if (l == f.CTRL_TYPE.END_ROUND) {
e = !0;
return [ 3, 3 ];
}
return [ 3, 1 ];

case 3:
o.setMenuVisible(!1);
o.cursorVisible(!1);
if (e) return [ 2, "break" ];
o.g_data = o._process(o.g_data.unit);
if (!o.g_data) return [ 2, "break" ];
y = 0;
U.label = 4;

case 4:
A = 0;
T = function() {
return n(this, void 0, void 0, function() {
var e, r, c, l, p, v, T, m, E, I, g, b, N, U, C, R, P, G, B, D;
return a(this, function(H) {
switch (H.label) {
case 0:
N = a(this, function(N) {
switch (N.label) {
case 0:
e = o.g_data.unit;
N.label = 1;

case 1:
o.cursorVisible(!0);
o.showNodes(o.g_data.tileds, !0);
r = void 0;
c = void 0;
N.label = 2;

case 2:
o.waitCommand(t);
return [ 4 ];

case 3:
if ((c = N.sent()).cmd == f.CTRL_TYPE.SEL_POINT) {
o.removeLayer(s.default.LAYER.BattleUnitInfoLayer);
l = c.pos;
if (o.g_data.psHash.hasOwnProperty(l.x + "_" + l.y)) {
r = l;
return [ 3, 4 ];
}
y = 1;
return [ 3, 4 ];
}
if (c.cmd == f.CTRL_TYPE.SEL_UNIT) {
p = c.unit;
if (e == p) {
o.removeLayer(s.default.LAYER.BattleUnitInfoLayer);
r = e.pos();
} else {
o.destoryNodes(o.g_data.tileds);
o.showUnitInfo(p);
o.g_data = o._process(p);
y = 3;
}
return [ 3, 4 ];
}
return [ 3, 2 ];

case 4:
o.cursorVisible(!1);
if (y) {
if (4 == y) {
y = 0;
return [ 3, 1 ];
}
return [ 3, 14 ];
}
if (e.control()) return [ 3, 6 ];
v = void 0;
switch (e.type()) {
case _.UNIT_TYPE.FRIEND:
v = "这是友军部队。";
break;

case _.UNIT_TYPE.MINE:
v = "请修改为手动控制。";
break;

default:
v = "这是敌军部队。";
}
o.info2(v, function() {
t.next();
});
return [ 4 ];

case 5:
N.sent();
return [ 3, 1 ];

case 6:
T = void 0;
e.isAction() ? T = "已行动完毕" : e.isHunLuan() ? T = "正处于混乱状态。" : e.isMiShi() && (T = "正处于迷失状态。");
if (!T) return [ 3, 8 ];
o.info2(T, function() {
t.next();
});
return [ 4 ];

case 7:
N.sent();
return [ 3, 1 ];

case 8:
o.showNodes(o.g_data.tileds, !1);
m = e.pos();
E = e.dir();
(I = e.unit().skill(_.SKILL_TYPE.CFGJ)) && I.hasOwnProperty("temp") && delete I.temp;
if (r.x == m.x && r.y == m.y) return [ 3, 10 ];
g = o.unitMove(e, r, o.g_data.psAry, function() {
t.next();
});
return [ 4 ];

case 9:
N.sent();
I && (I.temp = g);
A |= 1;
N.label = 10;

case 10:
b = function() {
return n(this, void 0, void 0, function() {
var r, s, c, l, p, v, T, I, g, b, N, U, O, C, R, P, G, B, D, H, F, K, W, X, Z, V, Q, z, q, $, tt, et, rt, nt, at;
return a(this, function(it) {
switch (it.label) {
case 0:
z = a(this, function(z) {
switch (z.label) {
case 0:
r = [];
o._ref_hit_area(e, r);
o.sel_command(e, function(e) {
t.next(e);
});
return [ 4 ];

case 1:
s = z.sent();
o.destoryNodes(r);
if (!(s >= 0 && s <= 5)) return [ 3, 50 ];
o.g_charinfo = {};
L(o.g_charinfo, e, "state", {
state: f.BATTLE_UNIT_STATUS.XD_STATUS
});
o.setCurUnit2(e);
switch (s) {
case 0:
return [ 3, 2 ];

case 1:
return [ 3, 4 ];

case 2:
return [ 3, 21 ];

case 3:
return [ 3, 25 ];

case 4:
return [ 3, 43 ];
}
return [ 3, 46 ];

case 2:
return [ 4, J(o, t, e) ];

case 3:
if (!(H = z.sent())) return [ 2, "continue" ];
A |= 2;
return [ 3, 46 ];

case 4:
o.showMagickLayer(e, function(e) {
t.next(e);
});
return [ 4 ];

case 5:
if (-1 == (c = z.sent())) {
y = 5;
return [ 3, 20 ];
}
if (i.default.instance().magicData(c, _.MAGIC_ATTR_NAME.TYPE) != _.MAGIC_TYPE.LIANJI) return [ 3, 9 ];
o.playSoundEffect(_.SOUND_INDEX.HUIFU);
o.info2(i.default.instance().magicData(c, _.MAGIC_ATTR_NAME.NAME), function() {
e.defaultAction();
t.next();
});
return [ 4 ];

case 6:
z.sent();
return [ 4, J(o, t, e) ];

case 7:
return z.sent() ? [ 4, J(o, t, e) ] : [ 3, 20 ];

case 8:
if (!z.sent()) return [ 3, 20 ];
L(o.g_charinfo, e, "mp", e.mp_cur());
e.addMpCur(-i.default.instance().magicData(c, _.MAGIC_ATTR_NAME.EXPEND_MP));
return [ 3, 20 ];

case 9:
if (!((H = e.getMagicRate(c, 0, 1)).weather < 1)) return [ 3, 11 ];
l = "";
if (p = i.default.instance().magicData(c, _.MAGIC_ATTR_NAME.WEATHER_RATE)) {
v = new Set();
for (T = f.WEATHER.QING; T <= f.WEATHER.XUE; T++) {
I = String(T);
g = 100;
p.hasOwnProperty(I) && (g = p[I]);
g > 0 && v.add(T);
}
if (v.size > 0) {
try {
for (b = (V = void 0, h(v)), N = b.next(); !N.done; N = b.next()) {
U = N.value;
l += i.default.instance().weatherConfig(U).name + "、";
}
} catch (t) {
V = {
error: t
};
} finally {
try {
N && !N.done && (Q = b.return) && Q.call(b);
} finally {
if (V) throw V.error;
}
}
l = l.substring(0, l.length - 1);
}
}
o.info2("只有'" + l + "'才可使用", function() {
t.next();
});
return [ 4 ];

case 10:
z.sent();
return [ 3, 4 ];

case 11:
Z = void 0;
if (i.default.instance().magicData(c, _.MAGIC_ATTR_NAME.ALL_SCREEN)) return [ 3, 18 ];
z.label = 12;

case 12:
O = o.showMagickRange(e, c);
if (0 != u.default.len(O.targets)) return [ 3, 14 ];
o.info2("范围内没有合法的目标单位", function() {
t.next();
});
return [ 4 ];

case 13:
z.sent();
o.destoryNodes(O.tileds);
return [ 3, 17 ];

case 14:
o.cursorVisible(!0);
return [ 4, Y(o, t, O.targets) ];

case 15:
C = z.sent();
o.cursorVisible(!1);
o.hideUnitAttackInfo(O.targets);
o.destoryNodes(O.tileds);
if (!C) return [ 3, 17 ];
Z = C;
z.label = 16;

case 16:
z.label = 17;

case 17:
if (!Z) return [ 3, 4 ];
z.label = 18;

case 18:
return [ 4, M(o, t, e, c, Z) ];

case 19:
z.sent();
return [ 3, 20 ];

case 20:
return [ 3, 46 ];

case 21:
R = function() {
return n(this, void 0, void 0, function() {
var r, n, s, c, l, u, f, _, h, p, d;
return a(this, function(v) {
switch (v.label) {
case 0:
c = a(this, function(a) {
switch (a.label) {
case 0:
o.showUseProperty(e, function(e) {
r = e;
t.next();
});
return [ 4 ];

case 1:
a.sent();
if (!r) {
y = 5;
return [ 2, "break" ];
}
n = o.showUsePropertyRange(e, r);
o.cursorVisible(!0);
return [ 4, Y(o, t, n.targets) ];

case 2:
s = a.sent();
o.hideUnitAttackInfo(n.targets);
o.destoryNodes(n.tileds);
o.cursorVisible(!1);
return s ? [ 4, w(o, t, e, s, r, function(t) {
y = t;
}) ] : [ 2, "continue" ];

case 3:
a.sent();
o.destoryNodes(n.tileds);
if (y) {
y = 0;
return [ 2, "continue" ];
}
r.addCount(-1);
r.count() < 1 && i.default.instance().itemStore().del(r);
return [ 2, "break" ];
}
});
l = c.next();
v.label = 1;

case 1:
if (l.done) return [ 3, 9 ];
if (!(u = l.value) || "function" != typeof u.then) return [ 3, 6 ];
v.label = 2;

case 2:
v.trys.push([ 2, 4, , 5 ]);
_ = (f = c).next;
return [ 4, u ];

case 3:
l = _.apply(f, [ v.sent() ]);
return [ 3, 5 ];

case 4:
h = v.sent();
l = c.throw(h);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
d = (p = c).next;
return [ 4, t.wait() ];

case 7:
l = d.apply(p, [ v.sent() ]);
v.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, l.value ];
}
});
});
};
z.label = 22;

case 22:
return [ 4, R() ];

case 23:
return "break" === z.sent() ? [ 3, 24 ] : [ 3, 22 ];

case 24:
return [ 3, 46 ];

case 25:
o.choiceBox2("交换武器\n交换护具\n交换辅助装备", e.unit().id(), function(e) {
P = e - 1;
t.next();
});
return [ 4 ];

case 26:
z.sent();
G = o.showSwapRange(e);
o.cursorVisible(!0);
return [ 4, Y(o, t, G.targets) ];

case 27:
Z = z.sent();
o.hideUnitAttackInfo(G.targets);
o.destoryNodes(G.tileds);
o.cursorVisible(!1);
if (!Z) return [ 2, "continue" ];
if (Z == e) return [ 2, "continue" ];
if (!(B = e.unit().equip(P))) return [ 3, 31 ];
if (-1 != (H = Z.unit().canEquip(B))) return [ 3, 29 ];
o.info2(Z.unit().name(!1) + "无法装备" + B.name(), function() {
t.next();
});
return [ 4 ];

case 28:
z.sent();
return [ 2, "continue" ];

case 29:
if (0 == H) return [ 3, 31 ];
o.info2(Z.unit().name(!1) + "等级需" + H + "级才能装备" + B.name(), function() {
t.next();
});
return [ 4 ];

case 30:
z.sent();
return [ 2, "continue" ];

case 31:
if (!(D = Z.unit().equip(P))) return [ 3, 35 ];
if (-1 != (H = e.unit().canEquip(D))) return [ 3, 33 ];
o.info2(e.unit().name(!1) + "无法装备" + D.name(), function() {
t.next();
});
return [ 4 ];

case 32:
z.sent();
return [ 2, "continue" ];

case 33:
if (0 == H) return [ 3, 35 ];
o.info2(e.unit().name(!1) + "等级需" + H + "级才能装备" + D.name(), function() {
t.next();
});
return [ 4 ];

case 34:
z.sent();
return [ 2, "continue" ];

case 35:
if (B || D) return [ 3, 37 ];
o.info2("两人身上均无此装备", function() {
t.next();
});
return [ 4 ];

case 36:
z.sent();
return [ 2, "continue" ];

case 37:
return [ 4, k(o, t, e, B) ];

case 38:
F = z.sent();
return [ 4, k(o, t, Z, D) ];

case 39:
K = z.sent();
return [ 4, x(o, t, F, D) ];

case 40:
z.sent();
return [ 4, x(o, t, K, B) ];

case 41:
z.sent();
e.unit().equipItem(void 0, P);
Z.unit().equipItem(void 0, P);
W = (B || D).category();
Z.unit().equipItem(B, W);
e.unit().equipItem(D, W);
o.info2("装备交换完成", function() {
t.next();
});
return [ 4 ];

case 42:
z.sent();
return [ 3, 46 ];

case 43:
o.cursorVisible(!0);
X = o.showAttackRange(e, function(t) {
var r, n, a = o.filterHitAreaUnit(t, _.ATTACK_RANGE.ALL_SCREEN, 122), i = !1;
try {
for (var s = (r = void 0, h(a)), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
if (l != e && (i = l.isInAttackRange(t))) break;
}
} catch (t) {
r = {
error: t
};
} finally {
try {
c && !c.done && (n = s.return) && n.call(s);
} finally {
if (r) throw r.error;
}
}
return i;
});
o.showNodes(X.tileds, !0);
return [ 4, Y(o, t, X.targets) ];

case 44:
Z = z.sent();
o.cursorVisible(!1);
o.hideUnitAttackInfo(X.targets);
o.destoryNodes(X.tileds);
return Z ? [ 4, d(o, t, e, Z) ] : [ 2, "continue" ];

case 45:
z.sent();
A |= 4;
return [ 3, 46 ];

case 46:
return y ? [ 3, 49 ] : [ 4, S(o, t, o.g_charinfo) ];

case 47:
z.sent();
return [ 4, j(o, t, o.g_charinfo) ];

case 48:
z.sent();
z.label = 49;

case 49:
return [ 3, 51 ];

case 50:
e.setPos(m.x, m.y);
e.setAction2(-1, E);
y = 4;
z.label = 51;

case 51:
if (5 == y) {
y = 0;
return [ 2, "continue" ];
}
return [ 2, "break" ];
}
});
q = z.next();
it.label = 1;

case 1:
if (q.done) return [ 3, 9 ];
if (!($ = q.value) || "function" != typeof $.then) return [ 3, 6 ];
it.label = 2;

case 2:
it.trys.push([ 2, 4, , 5 ]);
et = (tt = z).next;
return [ 4, $ ];

case 3:
q = et.apply(tt, [ it.sent() ]);
return [ 3, 5 ];

case 4:
rt = it.sent();
q = z.throw(rt);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
at = (nt = z).next;
return [ 4, t.wait() ];

case 7:
q = at.apply(nt, [ it.sent() ]);
it.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, q.value ];
}
});
});
};
N.label = 11;

case 11:
return [ 4, b() ];

case 12:
return "break" === N.sent() ? [ 3, 13 ] : [ 3, 11 ];

case 13:
if (4 == y) {
y = 0;
return [ 3, 1 ];
}
return [ 3, 14 ];

case 14:
if (y) {
if (3 == y) {
y = 0;
return [ 2, "continue" ];
}
return [ 2, "break" ];
}
return [ 4, O(o, t) ];

case 15:
N.sent();
return [ 2, "break" ];
}
});
U = N.next();
H.label = 1;

case 1:
if (U.done) return [ 3, 9 ];
if (!(C = U.value) || "function" != typeof C.then) return [ 3, 6 ];
H.label = 2;

case 2:
H.trys.push([ 2, 4, , 5 ]);
P = (R = N).next;
return [ 4, C ];

case 3:
U = P.apply(R, [ H.sent() ]);
return [ 3, 5 ];

case 4:
G = H.sent();
U = N.throw(G);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
D = (B = N).next;
return [ 4, t.wait() ];

case 7:
U = D.apply(B, [ H.sent() ]);
H.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, U.value ];
}
});
});
};
U.label = 5;

case 5:
return [ 4, T() ];

case 6:
return "break" === U.sent() ? [ 3, 7 ] : [ 3, 5 ];

case 7:
o.destoryNodes(o.g_data.tileds);
if (y) {
if (2 == y) {
y = 0;
return [ 3, 4 ];
}
return [ 3, 17 ];
}
if (o.isEnd()) {
r = !1;
return [ 3, 17 ];
}
m = o.g_data.unit;
U.label = 8;

case 8:
E = m.unit().skill(_.SKILL_TYPE.YUHUI);
do {
if (E) break;
if (1 & A) break;
if (0 == (6 & A)) break;
E = m.unit().skill(_.SKILL_TYPE.POZHENG);
} while (0);
if (!E) return [ 3, 16 ];
if (!m.isExist()) return [ 3, 16 ];
if (m.isHunLuan()) return [ 3, 16 ];
if (m.isMaBi()) return [ 3, 16 ];
o.notify(3, m.unit().name() + " 发动【" + E.name + "】，行动完可再次移动");
o.g_data = o._process(m);
o.cursorVisible(!0);
o.showNodes(o.g_data.tileds, !0);
I = m.pos();
g = void 0;
b = void 0;
U.label = 9;

case 9:
o.waitCommand(t);
return [ 4 ];

case 10:
if ((b = U.sent()).cmd == f.CTRL_TYPE.SEL_POINT) {
N = b.pos;
if (!o.g_data.psHash.hasOwnProperty(N.x + "_" + N.y)) return [ 3, 9 ];
g = N;
return [ 3, 11 ];
}
if (b.cmd == f.CTRL_TYPE.SEL_UNIT) {
g = m.pos();
return [ 3, 11 ];
}
return [ 3, 9 ];

case 11:
o.destoryNodes(o.g_data.tileds);
o.cursorVisible(!1);
if (g.x == I.x && g.y == I.y) return [ 3, 13 ];
o.unitMove(m, g, o.g_data.psAry, function() {
t.next();
});
return [ 4 ];

case 12:
U.sent();
U.label = 13;

case 13:
o.run_script(function() {
t.next();
});
return [ 4 ];

case 14:
U.sent();
U.label = 15;

case 15:
U.label = 16;

case 16:
return [ 3, 17 ];

case 17:
if (y) {
if (1 == y) {
y = 0;
return [ 2, "continue" ];
}
return [ 2, "break" ];
}
if (!r) return [ 2, "break" ];
if (o.nextNotOperUnit(v)) return [ 3, 19 ];
o.msgBox2("结束所有部队的命令吗？", function(e) {
t.next(e);
});
return [ 4 ];

case 18:
if (0 == U.sent()) return [ 2, "break" ];
U.label = 19;

case 19:
return [ 2 ];
}
});
C = U.next();
F.label = 1;

case 1:
if (C.done) return [ 3, 9 ];
if (!(R = C.value) || "function" != typeof R.then) return [ 3, 6 ];
F.label = 2;

case 2:
F.trys.push([ 2, 4, , 5 ]);
G = (P = U).next;
return [ 4, R ];

case 3:
C = G.apply(P, [ F.sent() ]);
return [ 3, 5 ];

case 4:
B = F.sent();
C = U.throw(B);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
H = (D = U).next;
return [ 4, t.wait() ];

case 7:
C = H.apply(D, [ F.sent() ]);
F.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, C.value ];
}
});
});
};
tt.label = 9;

case 9:
return [ 4, A() ];

case 10:
return "break" === tt.sent() ? [ 3, 11 ] : [ 3, 9 ];

case 11:
if (!r) return [ 3, 22 ];
tt.label = 12;

case 12:
return v != _.UNIT_TYPE.MINE || o.isCollocation() ? [ 4, F(o, t, v) ] : [ 3, 15 ];

case 13:
tt.sent();
tt.label = 14;

case 14:
tt.label = 15;

case 15:
if (v != _.UNIT_TYPE.FRIEND && v != _.UNIT_TYPE.AID) return [ 3, 19 ];
tt.label = 16;

case 16:
T = [];
m = o.units();
E = v < _.UNIT_TYPE.ENEMY;
try {
for (I = (Q = void 0, h(m)), g = I.next(); !g.done; g = I.next()) (C = g.value).isExist() && C.isMine(!0) == E && T.push(C);
} catch (t) {
Q = {
error: t
};
} finally {
try {
g && !g.done && (z = I.return) && z.call(I);
} finally {
if (Q) throw Q.error;
}
}
if (0 == T.length) return [ 3, 19 ];
o.sortUnits(T);
if (T.length < 1) return [ 3, 19 ];
b = {};
try {
for (N = (q = void 0, h(T)), U = N.next(); !U.done; U = N.next()) {
C = U.value;
L(b, C, "state", {
state: f.BATTLE_UNIT_STATUS.XD_STATUS,
remove: !0
});
}
} catch (t) {
q = {
error: t
};
} finally {
try {
U && !U.done && ($ = N.return) && $.call(N);
} finally {
if (q) throw q.error;
}
}
return [ 4, S(o, t, b) ];

case 17:
tt.sent();
tt.label = 18;

case 18:
tt.label = 19;

case 19:
if (o.isEnd()) {
r = !1;
return [ 3, 22 ];
}
return [ 4, G(o, t, v) ];

case 20:
tt.sent();
tt.label = 21;

case 21:
y = p.next();
return [ 3, 4 ];

case 22:
return [ 3, 25 ];

case 23:
R = tt.sent();
Z = {
error: R
};
return [ 3, 25 ];

case 24:
try {
y && !y.done && (V = p.return) && V.call(p);
} finally {
if (Z) throw Z.error;
}
return [ 7 ];

case 25:
if (!r) return [ 3, 30 ];
o.addRound();
o.run_script(function() {
t.next();
});
return [ 4 ];

case 26:
tt.sent();
return [ 4, O(o, t) ];

case 27:
tt.sent();
if (o.isEnd()) {
r = !1;
return [ 3, 30 ];
}
P = o.weather();
K = o.beginWeather();
W = o.getRound();
X = K[W % K.length];
if (P == X) return [ 3, 29 ];
o.switchWeather(X, function() {
t.next();
});
return [ 4 ];

case 28:
tt.sent();
tt.label = 29;

case 29:
return [ 3, 2 ];

case 30:
return [ 4, H(o) ];

case 31:
tt.sent();
return [ 2 ];
}
});
et = tt.next();
ct.label = 1;

case 1:
if (et.done) return [ 3, 9 ];
if (!(rt = et.value) || "function" != typeof rt.then) return [ 3, 6 ];
ct.label = 2;

case 2:
ct.trys.push([ 2, 4, , 5 ]);
at = (nt = tt).next;
return [ 4, rt ];

case 3:
et = at.apply(nt, [ ct.sent() ]);
return [ 3, 5 ];

case 4:
it = ct.sent();
et = tt.throw(it);
return [ 3, 5 ];

case 5:
return [ 3, 8 ];

case 6:
st = (ot = tt).next;
return [ 4, t.wait() ];

case 7:
et = st.apply(ot, [ ct.sent() ]);
ct.label = 8;

case 8:
return [ 3, 1 ];

case 9:
return [ 2, et.value ];
}
});
});
};
cc._RF.pop();
}, {
"./Battle": "Battle",
"./BattleConfg": "BattleConfg",
"./BattleUnit": "BattleUnit",
"./Config": "Config",
"./Instance": "Instance",
"./Item": "Item",
"./Model": "Model",
"./Tool": "Tool"
} ],
CoroutineHelper: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "4aa7dyWL3tP4oa/8SP3IwRD", "CoroutineHelper");
Object.defineProperty(r, "__esModule", {
value: !0
});
r.createCoroutine = void 0;
r.createCoroutine = function() {
var t = [], e = [];
return {
next: function(r) {
if (e.length > 0) {
var n = e.shift();
n && n(r);
} else t.push(r);
},
wait: function() {
return t.length > 0 ? Promise.resolve(t.shift()) : new Promise(function(t) {
e.push(t);
});
}
};
};
cc._RF.pop();
}, {} ],
DialogueLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "c77fcysfExHHbmqpqUwUIBH", "DialogueLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Model"), l = t("./Unit"), u = t("./HallCfg"), f = t("./Hall"), _ = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, h = cc._decorator, p = h.ccclass, d = (h.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._index = 0;
e._bgs = [];
e._flag = u.SAY_FLAG.QI_PAO;
return e;
}
r = e;
e.prototype.onCreate = function(t) {
var e, r, n = this, a = t.txt;
this._callback = t.fn;
if (t.hasOwnProperty("flag")) this._flag = t.flag; else {
var i = this.m_ud.getIntegerForKey("MSGBOX_AUTO_CLOSE", 1);
0 == this.m_ud.getIntegerForKey("MSGBOX_AUTO_CLOSE", 1) && (this._flag |= u.SAY_FLAG.AUTO_CLOSE);
}
for (var o = 0; o < 2; o++) {
var s = this.seekNodeByName("bg" + o);
s.removeComponent(cc.Widget);
this._bgs.push(s);
}
this._y = Math.abs(this._bgs[0].position.y);
this._strings = [];
var c = a.split("\n");
try {
for (var l = _(c), f = l.next(); !f.done; f = l.next()) (i = f.value).length > 0 && this._strings.push(i);
} catch (t) {
e = {
error: t
};
} finally {
try {
f && !f.done && (r = l.return) && r.call(l);
} finally {
if (e) throw e.error;
}
}
this._maxCount = this._strings.length;
this._next();
var h = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(h, function(t, e) {
if (2 == e) do {
if (n._handle) {
n._curLab.string += n._nextString;
n.unschedule(n._handle);
n._handle = null;
n._enabledAutoClose();
break;
}
n._disAutoClose();
n._next();
} while (0);
});
this.addEventListener("SKIP", function() {
n._close();
});
};
e.prototype._disAutoClose = function() {
do {
if (!this._handleOver) break;
this.unschedule(this._handleOver);
this._handleOver = null;
} while (0);
};
e.prototype._enabledAutoClose = function() {
var t = this;
if (this._flag & u.SAY_FLAG.AUTO_CLOSE) {
var e = .8 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.scheduleOnce(this._handleOver = function() {
t._next();
}, e);
}
};
e.prototype.setTxt = function(t) {
this.seekCompByName(cc.Label, "bg2/label", this._curBg).string = t;
};
e.prototype._close = function() {
this._flag & u.SAY_FLAG.QI_PAO && this.dispatchEvent("HIDE_SAY", null, !0);
this.removeFromParent();
this._callback && this._callback();
};
e.prototype._ref = function() {
var t, e, n = 0;
try {
for (var a = _(this._bgs), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
o.active = r.s_unitIdx % 2 == n;
o.active && (this._curBg = o);
n++;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
i && !i.done && (e = a.return) && e.call(a);
} finally {
if (t) throw t.error;
}
}
};
e.prototype._next = function() {
var t = this, e = !0;
this._nextString = void 0;
for (var n = !0; n; ) {
if (this._index >= this._maxCount) {
e && this._close();
break;
}
var a = this._strings[this._index];
if ("&" == a.charAt(0)) {
if (!e) break;
this._index++;
var i = Number(a.substring(1)), o = this.getLayer(f.default.LAYER.HallLayer).unit(i);
if (o) {
var _ = o.id();
_ != r.s_lastId && r.s_unitIdx++;
0 == _ && (r.s_unitIdx = 0);
r.s_lastId = _;
this._ref();
var h = this._curBg.position;
o && o.YPos() < -50 ? h.y = this._y - this._curBg.getContentSize().height : h.y = -this._y;
this._curBg.position = h;
} else this._ref();
var p = "Global/texture/Head/" + c.default.instance().unitData(i, s.UNIT_ATTR_NAME.FACE), d = l.default.unitName(i);
this.seekCompByName(cc.Label, "label", this._curBg).string = d;
var y = this.seekCompByName(cc.Label, "bg2/label", this._curBg);
y.string = "";
this._curLab = y;
this._nextString = this._strings[this._index++];
this._line = 1;
this._flag & u.SAY_FLAG.QI_PAO && this.dispatchEvent("SHOW_SAY", i, !0);
this.loadByUrl(function(e) {
e.err || (t.seekCompByName(cc.Sprite, "face", t._curBg).spriteFrame = e.ret);
}, p, cc.SpriteFrame);
} else {
var v = void 0;
if (this._line < 3) v = this._nextString + "\n"; else {
this._curLab.string = "";
v = "";
this._line = 0;
}
this._nextString = v + this._strings[this._index++];
this._line++;
}
e = !1;
if (this._line % 3 == 0) break;
}
var A = .02 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.schedule(this._handle = function() {
var e = t._nextString.substring(0, 1);
t._curLab.string += e;
t._nextString = t._nextString.substring(1);
if (t._nextString.length < 1) {
t.unschedule(t._handle);
t._handle = null;
t._enabledAutoClose();
n = !1;
}
}, A, cc.macro.REPEAT_FOREVER);
};
var r;
e.s_unitIdx = 0;
return r = i([ p ], e);
}(o.default));
r.default = d;
cc._RF.pop();
}, {
"./Config": "Config",
"./Hall": "Hall",
"./HallCfg": "HallCfg",
"./Model": "Model",
"./UILayer": "UILayer",
"./Unit": "Unit"
} ],
EditLayer2: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "c6a7crdSA1GT597OG/MPlG7", "EditLayer2");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = s.property, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.imgs = [];
return e;
}
i([ l(cc.SpriteFrame) ], e.prototype, "imgs", void 0);
return i([ c ], e);
}(o.default);
r.default = u;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
EditLayer3: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "611f0VlN4lHbbnzuNlPS8cH", "EditLayer3");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = s.property, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = null;
return e;
}
i([ l(cc.Node) ], e.prototype, "item", void 0);
return i([ c ], e);
}(o.default);
r.default = u;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
EditLayer4: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "9fff5XD1GZJtoNZfe2yG0R0", "EditLayer4");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = s.property, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = null;
e.imgs = [];
return e;
}
i([ l(cc.Node) ], e.prototype, "item", void 0);
i([ l(cc.SpriteFrame) ], e.prototype, "imgs", void 0);
return i([ c ], e);
}(o.default);
r.default = u;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
EditLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "58a2brmFMRG9ozbWJ1z6Xp3", "EditLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = s.property, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = null;
e.item1 = null;
e.item2 = null;
e.item3 = null;
e.item4 = null;
return e;
}
i([ l(cc.Node) ], e.prototype, "item", void 0);
i([ l(cc.Node) ], e.prototype, "item1", void 0);
i([ l(cc.Node) ], e.prototype, "item2", void 0);
i([ l(cc.Node) ], e.prototype, "item3", void 0);
i([ l(cc.Node) ], e.prototype, "item4", void 0);
return i([ c ], e);
}(o.default);
r.default = u;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
EngineCfg: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0e11ac2s2RIJYqKibl4AJ2f", "EngineCfg");
Object.defineProperty(r, "__esModule", {
value: !0
});
r.TouchEventType = r.LAYER_ANIME = r.CMDS = void 0;
(function(t) {
t[t.INIT = 100] = "INIT";
t[t.REPLACE_SCENE = 101] = "REPLACE_SCENE";
t[t.PUSH_LAYER = 102] = "PUSH_LAYER";
t[t.DELAY = 103] = "DELAY";
t[t.RESTART = 104] = "RESTART";
t[t.PAUSE = 105] = "PAUSE";
t[t.RESUME = 106] = "RESUME";
t[t.END_GAME = 107] = "END_GAME";
t[t.CALL_FUNC = 108] = "CALL_FUNC";
t[t.USER_ID = 109] = "USER_ID";
})(r.CMDS || (r.CMDS = {}));
(function(t) {
t[t.SCALE = 1] = "SCALE";
t[t.FALLING = 2] = "FALLING";
t[t.SCALE_DEATH = 3] = "SCALE_DEATH";
})(r.LAYER_ANIME || (r.LAYER_ANIME = {}));
(function(t) {
t[t.began = 0] = "began";
t[t.moved = 1] = "moved";
t[t.ended = 2] = "ended";
t[t.canceled = 3] = "canceled";
})(r.TouchEventType || (r.TouchEventType = {}));
cc._RF.pop();
}, {} ],
EquipConfirmLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "9c606+s411AqJaSHrE8USpL", "EquipConfirmLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this, r = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(r, function() {
e.removeFromParent();
});
for (var n = this.seekNodeByName("baseInfo"), a = t.values, i = 0; i < 8; i++) {
var o = this.seekCompByName(cc.Label, "bg" + i + "/label", n), s = a[i];
if (s < 0) {
o.string = String(s);
o.node.color = cc.color(12, 125, 0);
} else if (s > 0) {
o.string = "+" + s;
o.node.color = cc.color(185, 6, 6);
} else o.string = "0";
}
var c = "装备";
t.hasOwnProperty("txt") && (c = t.txt);
this.seekCompByName(cc.Label, "button0/Background/Label", n).string = c;
for (i = 0; i < 2; i++) {
var l = this.seekCompByName(cc.Button, "button" + i, n);
l.node.tag2 = i;
this.addTouchEventListener(l, function(r, n) {
if (2 == n) {
e.removeFromParent();
0 == r.node.tag2 && t.func && t.func();
}
});
}
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
EquipLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "d7c8bFVNpdPCITzs8tTXorC", "EquipLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./Config"), s = t("./Instance"), c = t("./Model"), l = t("./Hall"), u = t("./UnitInfoBaseLayer"), f = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, _ = cc._decorator, h = _.ccclass, p = (_.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(e) {
var r = this;
this._setBg("bg1");
t.prototype.onCreate.call(this, void 0);
var n = this.seekNodeByName("bg1/button8");
this.addTouchEventListener(n, function(t, n) {
if (2 == n) {
var a = "&" + e + "\n确定通知所有人卸下装备？";
r.addLayer(l.default.LAYER.DialogueLayer, {
flag: 0,
txt: a
});
r.addLayer(s.default.LAYER.MsgBox2, function(t) {
var e, n;
r.removeLayer(l.default.LAYER.DialogueLayer);
if (0 == t) {
var a = c.default.instance().units();
try {
for (var i = f(a), o = i.next(); !o.done; o = i.next()) for (var s = o.value, u = 0; u < 3; u++) s.equipItem(void 0, u, 1);
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (e) throw e.error;
}
}
r.refUnitInfo();
}
});
}
});
n = this.seekNodeByName("bg1/button9");
this.addTouchEventListener(n, function(t, e) {
2 == e && r.dispatchEvent("AUTO_EQUIPS");
});
this.addEventListener("AUTO_EQUIPS_OVER", function() {
r.playSoundEffect(o.SOUND_INDEX.PUSH_STORE);
r.refUnitInfo();
});
};
e.prototype.bags = function() {
return c.default.instance().items(o.ITEM_CATEGORY_FLAG.WEAPONS | o.ITEM_CATEGORY_FLAG.ARMOR | o.ITEM_CATEGORY_FLAG.AUXILIARY, !1);
};
e.prototype.refItem = function(t, e, r, n) {
var a, i, o = this._bags[e], s = 0 == t.canEquip(o), l = r.exp(), u = c.default.EXP_LIMIT, _ = [ r.name(), r.name_property(), r.lv(), l == u ? "MAX" : l ], h = 0;
try {
for (var p = f(_), d = p.next(); !d.done; d = p.next()) {
var y = d.value, v = this.seekCompByName(cc.Label, "label" + h, n);
v.string = String(y);
v.node.color = s ? this._color1 : 5 == h ? this._color2 : this._color3;
h++;
}
} catch (t) {
a = {
error: t
};
} finally {
try {
d && !d.done && (i = p.return) && i.call(p);
} finally {
if (a) throw a.error;
}
}
};
e.prototype.clickItem = function(t) {
var e = t.category();
c.default.instance().itemStore().del(t);
this._unit.equipItem(t, e, 1);
this.playSoundEffect(o.SOUND_INDEX.PUSH_STORE);
this.refUnitInfo();
this.dispatchEvent("UNIT_EQUIP_CHANGE", this._unit.id());
};
e.prototype.equip = function(t, e) {
var r = this;
switch (t) {
case 0:
this._unHandle();
this.scheduleOnce(this._handle = function() {
r._handle = void 0;
var t = r._unit.equip(e);
t && r.addLayer(s.default.LAYER.ItemLayer, t);
}, 1);
break;

case 2:
if (this._handle) {
this._unHandle();
do {
if (!this._unit.equip(e)) break;
var n = this._values(this._unit), a = this._unit.equipItem(void 0, e, 2), i = this._values(this._unit);
this._unit.equipItem(a, e);
for (var o = [], c = 0; c < 8; c++) o.push(i[c] - n[c]);
this.addLayer(l.default.LAYER.EquipConfirmLayer, {
txt: "卸下",
func: function() {
r._unit.equipItem(void 0, e, 3);
r.dispatchEvent("UNIT_EQUIP_CHANGE", r._unit.id());
r.refUnitInfo();
},
values: o
});
} while (0);
}
break;

case 3:
this._unHandle();
}
};
return i([ h ], e);
}(u.default));
r.default = p;
cc._RF.pop();
}, {
"./Config": "Config",
"./Hall": "Hall",
"./Instance": "Instance",
"./Model": "Model",
"./UnitInfoBaseLayer": "UnitInfoBaseLayer"
} ],
FightLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "df356PDBKtDg4nBTWugccuT", "FightLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
}, o = this && this.__awaiter || function(t, e, r, n) {
return new (r || (r = Promise))(function(a, i) {
function o(t) {
try {
c(n.next(t));
} catch (t) {
i(t);
}
}
function s(t) {
try {
c(n.throw(t));
} catch (t) {
i(t);
}
}
function c(t) {
t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r(function(t) {
t(e);
})).then(o, s);
var e;
}
c((n = n.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var c = t("./FightUnit"), l = t("./Battle"), u = t("./UILayer"), f = t("./Manager"), _ = t("./Config"), h = t("./Model"), p = t("./BattleConfg"), d = t("./CoroutineHelper"), y = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, v = cc._decorator, A = v.ccclass, T = v.property;
function m(t) {
return o(this, void 0, void 0, function() {
var e, r, n, a, i, o, c, l, u, f, _;
return s(this, function(s) {
switch (s.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = s.sent();
r = e.delegate;
for (n = 0, a = e.ary; n < a.length; n++) {
u = a[n];
for (i = 0, o = u; i < o.length; i++) o[i].active = !1;
}
c = 0, l = e.ary;
s.label = 2;

case 2:
if (!(c < l.length)) return [ 3, 5 ];
u = l[c];
r.delay(e.helper);
return [ 4, t.wait() ];

case 3:
s.sent();
for (f = 0, _ = u; f < _.length; f++) _[f].active = !0;
s.label = 4;

case 4:
c++;
return [ 3, 2 ];

case 5:
r.delay(e.helper);
return [ 4, t.wait() ];

case 6:
s.sent();
r.over();
return [ 2 ];
}
});
});
}
function E(t) {
return o(this, void 0, void 0, function() {
var e, r, n, a, i, o, l;
return s(this, function(s) {
switch (s.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = s.sent();
r = e.delegate;
t = e.helper;
n = e.c;
a = n.avatar();
r.loadRes(a, function(e) {
t.next(e);
});
return [ 4, t.wait() ];

case 2:
i = s.sent();
o = e.isMine;
l = c.default.createWithInfo(r, e.contain, n, i);
r.setUnit(o ? 1 : 0, l);
l.setActionDir(p.CHARACTER_ACTION.ENTER, function() {
t.next();
});
return [ 4, t.wait() ];

case 3:
s.sent();
l.setActionDir(e.action, function() {
t.next();
});
return [ 4, t.wait() ];

case 4:
s.sent();
r.say2(e.info, o, function() {
t.next();
});
return [ 4, t.wait() ];

case 5:
s.sent();
e.func();
return [ 2 ];
}
});
});
}
var I = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.gray = null;
e.def = null;
e.highLight = null;
e.unitAnime = null;
e._cs = [];
e._cs2 = [];
e._labs = [];
e._says = [];
return e;
}
e.prototype.delay = function(t) {
this.scheduleOnce(function() {
t.next();
}, .5);
};
e.prototype.over = function() {
var t = this;
this._bgs[0].runAction(cc.sequence(cc.fadeOut(2), cc.hide()));
var e = this._bgs[1];
e.opacity = 0;
e.active = !0;
e.runAction(cc.sequence(cc.fadeIn(2), cc.callFunc(function() {
t._func();
})));
};
e.prototype.loadRes = function(t, e) {
f.getManager().getCurScene()._battleLayer._loadUnitRes(t, e);
};
e.prototype.say = function(t, e, r) {
void 0 === r && (r = !1);
this._battleLayer.pause();
this.say2(e, t, this._battleLayer.resume.bind(this._battleLayer));
};
e.prototype.say2 = function(t, e, r) {
var n = this, a = this._says[e ? 1 : 0];
a.active = !0;
var i = this.seekCompByName(cc.Label, "label", a);
i.string = "";
this._curLab = i;
this._nextString = t;
this._callback = r;
var o = .02 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.schedule(this._handle = function() {
n._curLab.string += n._nextString.substring(0, 1);
n._nextString = n._nextString.substring(1);
if (0 == n._nextString.length) {
n.unschedule(n._handle);
n._handle = null;
n._enabledAutoClose();
}
}, o, cc.macro.REPEAT_FOREVER);
};
e.prototype._enabledAutoClose = function() {
var t = this, e = .8 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.scheduleOnce(function() {
t._callback();
}, e);
};
e.prototype.attack1 = function(t, e, r) {
var n = this, a = this._cs2[0], i = this._cs2[1];
if (t) {
var o = a;
a = i;
i = o;
}
a.node().parent.zIndex = 1;
i.node().parent.zIndex = 0;
var s = a.getArmature();
s.__cb0 = function(t) {
if ("hit" == t) {
s.__cb0 = void 0;
var a = void 0;
switch (e) {
case 0:
a = p.CHARACTER_ACTION.SHOU_GONG_JI;
n.playSoundEffect(1 == r ? _.SOUND_INDEX.HARM_ZHONG : _.SOUND_INDEX.HARM_QING);
break;

case 1:
a = p.CHARACTER_ACTION.FANG_YU;
n.playSoundEffect(1 == r ? _.SOUND_INDEX.BLOCK_ZHONG : _.SOUND_INDEX.BLOCK_QING);
break;

case 2:
a = p.CHARACTER_ACTION.GE_DANG_HOU_TUI;
n.playSoundEffect(1 == r ? _.SOUND_INDEX.BLOCK_ZHONG : _.SOUND_INDEX.BLOCK_QING);
break;

case 3:
n.playSoundEffect(_.SOUND_INDEX.HUI_KONG);
a = p.CHARACTER_ACTION.HOU_TUI;
break;

case 4:
n.playSoundEffect(_.SOUND_INDEX.HUI_KONG);
a = p.CHARACTER_ACTION.SHAN_DUO_RAO_QIAN;
}
n._battleLayer.pause();
i.setActionDir(a, function() {
n._battleLayer.resume();
});
}
};
this._battleLayer.pause();
a.setActionDir(r ? p.CHARACTER_ACTION.XULI_GONGJI : p.CHARACTER_ACTION.GONG_JI3, function() {
n._battleLayer.resume();
});
};
e.prototype.attack2 = function(t, e, r) {
var n, a, i = this, o = this._cs2[0], s = this._cs2[1];
if (t) {
var c = o;
o = s;
s = c;
}
o.node().parent.zIndex = 1;
s.node().parent.zIndex = 0;
switch (e) {
case 0:
n = p.CHARACTER_ACTION.YUAN_DI_GONGJI;
a = 1 == r ? p.CHARACTER_ACTION.YUAN_DI_GONGJI_FANGYU : p.CHARACTER_ACTION.YUAN_DI_GONGJI_SHOUSHANG;
break;

case 1:
n = p.CHARACTER_ACTION.YIDONG_GONGJI;
a = 1 == r ? p.CHARACTER_ACTION.YUAN_DI_GONGJI_FANGYU : p.CHARACTER_ACTION.YUAN_DI_GONGJI_SHOUSHANG;
break;

case 2:
n = p.CHARACTER_ACTION.HUXIANG_CHONGFENG;
a = p.CHARACTER_ACTION.HUXIANG_CHONGFENG;
this._battleLayer.pause();
s.setActionDir(n, this._battleLayer.resume.bind(this._battleLayer));
}
var l = o.getArmature();
l.__cb0 = function(t) {
if (t.endsWith("hit")) {
l.__cb0 = void 0;
i.playSoundEffect(1 == r ? _.SOUND_INDEX.BLOCK_QING : _.SOUND_INDEX.HARM_QING);
i._battleLayer.pause();
s.setActionDir(a, i._battleLayer.resume.bind(i._battleLayer));
}
};
this._battleLayer.pause();
o.setActionDir(n, this._battleLayer.resume.bind(this._battleLayer));
};
e.prototype.setAction = function(t, e) {
var r = this._cs2[0], n = this._cs2[1];
if (t) {
var a = r;
r = n;
n = a;
}
r.node().parent.zIndex = 1;
n.node().parent.zIndex = 0;
this._battleLayer.pause();
r.setActionDir(e, this._battleLayer.resume.bind(this._battleLayer));
};
e.prototype.showUnit = function(t, e, r) {
var n = t ? 1 : 0, a = this._cs[n], i = this.seekNodeByName("unit" + n, this._bgs[1]);
this._battleLayer.pause();
var o = d.createCoroutine();
E(o);
o.next({
delegate: this,
helper: o,
c: a,
func: this._battleLayer.resume.bind(this._battleLayer),
action: r,
info: e,
isMine: t,
contain: i
});
};
e.prototype.setUnit = function(t, e) {
this._cs2[t] = e;
};
e.prototype.showStart = function() {
var t, e, r, n, a = this;
this._battleLayer.pause();
try {
for (var i = y(this._labs), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
s.node.zIndex = 10;
s.node.active = !0;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
o && !o.done && (e = i.return) && e.call(i);
} finally {
if (t) throw t.error;
}
}
this.scheduleOnce(function() {
var t, e;
try {
for (var r = y(a._labs), n = r.next(); !n.done; n = r.next()) n.value.node.active = !1;
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
a._battleLayer.resume();
}, 1);
try {
for (var c = y(this._says), l = c.next(); !l.done; l = c.next()) l.value.active = !1;
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = c.return) && n.call(c);
} finally {
if (r) throw r.error;
}
}
};
e.prototype.death = function(t, e) {
var r = t ? 0 : 1;
this._cs2[r].setActionDir(p.CHARACTER_ACTION.DEATH, e);
this._cs[r].setCurHp(0);
this._deathIdx = r;
};
e.prototype.deathInfo = function() {
if (null != this._deathIdx) return {
idx: this._deathIdx,
cs: this._cs
};
};
e.prototype.onCreate = function(t) {
var e = this;
this._setBg("bg/bg0");
this._cs = [ t.c2, t.c1 ];
this._func = t.func;
this._battleLayer = this.getLayer(l.default.LAYER.BattleLayer);
this._bgs = [];
for (var r = 0; r < 2; r++) {
var n = this.seekNodeByName("bg/bg" + r);
this._bgs.push(n);
for (var a = 0; a < 2; a++) {
var i = this.seekCompByName(cc.Label, "label" + a, n), o = this._cs[a];
i.string = o.unit().name();
}
}
this._bgs[0].active = !0;
this._bgs[1].active = !1;
for (r = 2; r < 4; r++) {
(i = this.seekCompByName(cc.Label, "label" + r, this._bgs[1])).node.active = !1;
this._labs.push(i);
}
for (r = 0; r < 2; r++) {
(n = this.seekNodeByName("bg/bg1/say" + r)).active = !1;
this._says.push(n);
this.change_face(r);
}
var s = [];
s.push([ this.seekNodeByName("bg/bg0/label0"), this.seekNodeByName("bg/mask0/face") ]);
s.push([ this.seekNodeByName("bg/bg0/label") ]);
s.push([ this.seekNodeByName("bg/bg0/label1"), this.seekNodeByName("bg/mask1/face") ]);
var c = d.createCoroutine();
m(c);
c.next({
ary: s,
delegate: this,
helper: c
});
this.addEventListener("UNIT_ATTR_CHANGE", function(t) {
if (t.attr == _.UNIT_ATTR_NAME.FACE) for (var r = 0; r < 2; r++) if (t.id == e._cs[r].unit().id()) {
e.change_face(r);
break;
}
});
};
e.prototype.change_face = function(t) {
var e = this.seekCompByName(cc.Sprite, "bg/mask" + t + "/face"), r = "Global/texture/Head/" + h.default.instance().unitData(this._cs[t].unit().id(), _.UNIT_ATTR_NAME.FACE);
this.loadByUrl(function(t) {
t.err || (e.spriteFrame = t.ret);
}, r, cc.SpriteFrame);
};
e.prototype.end = function() {
this.removeFromParent();
};
i([ T(cc.Material) ], e.prototype, "gray", void 0);
i([ T(cc.Material) ], e.prototype, "def", void 0);
i([ T(cc.Material) ], e.prototype, "highLight", void 0);
i([ T(cc.JsonAsset) ], e.prototype, "unitAnime", void 0);
return i([ A ], e);
}(u.default);
r.default = I;
cc._RF.pop();
}, {
"./Battle": "Battle",
"./BattleConfg": "BattleConfg",
"./Config": "Config",
"./CoroutineHelper": "CoroutineHelper",
"./FightUnit": "FightUnit",
"./Manager": "Manager",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
FightUnit: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "b45c3FdYhRPLL2Cep1BXKJK", "FightUnit");
var n = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var a = t("./UIFrame"), i = cc._decorator, o = i.ccclass, s = (i.property, function() {
function t() {}
e = t;
t.prototype._reset = function() {
var t = this._node, e = t.parent.position;
e.x += 4 * t.position.x * (t.parent.scaleX < 0 ? -1 : 1);
t.parent.position = e;
t.position = cc.v3(0, 0);
t.parent.scaleX *= t.scaleX < 0 ? -1 : 1;
t.scaleX = 1;
};
t.createWithInfo = function(t, r, n, i) {
var o = new e(), s = new cc.Node();
s.parent = r;
o._node = s;
s.position = cc.v3(0, 0);
var c = a.default.CreateAnime(s, t.unitAnime, i, [ 16448, 12336, 12336 ], 1);
c.__cb1 = function(e) {
"yidong" == e && (e = n.moveSound());
e > 300 ? t.playBackgroundSound(e - 300) : t.playSoundEffect(e);
};
c.__cb2 = function(e) {
do {
var r = s.getComponent(cc.Sprite);
if (e >= 200) {
r.setMaterial(0, t.gray);
break;
}
if (e >= 100) {
r.setMaterial(0, t.highLight);
e -= 100;
} else if (0 == e) {
r.setMaterial(0, t.def);
break;
}
r.getMaterial(0).setProperty("u_value", e / 10);
} while (0);
};
return o;
};
t.prototype.node = function() {
return this._node;
};
t.prototype.setActionDir = function(t, e) {
void 0 === e && (e = null);
this._action = t;
var r = "anime" + this._action, n = this._node.getComponent(cc.Animation);
this._reset();
n.play(r);
e && n.once("finished", function() {
e();
});
};
t.prototype.getArmature = function() {
return this._node.getComponent(cc.Animation);
};
var e;
return e = n([ o ], t);
}());
r.default = s;
cc._RF.pop();
}, {
"./UIFrame": "UIFrame"
} ],
ForcesListLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "3af36TsEhNIKqFb340GlaJs", "ForcesListLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./BattleConfg"), s = t("./UILayer"), c = t("./Config"), l = t("./Instance"), u = t("./Model"), f = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, _ = cc._decorator, h = _.ccclass, p = (_.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._btns = [];
e._units1 = [];
e._units2 = [];
return e;
}
e.prototype._onClick = function(t, e) {
2 == e && this.addLayer(l.default.LAYER.UnitInfoLayer, {
index: t.tag2,
units: 0 == this._sel ? this._units1 : this._units2,
flag: this._flag
});
};
e.prototype.releaseSelf = function() {
this._nodes.clear();
};
e.prototype.onCreate = function(t) {
var e, r, n = this;
this._nodes = new cc.NodePool();
var a = t.flag;
this._flag = a;
this._setBg("bg1/bg1");
this._content = this.seekNodeByName("bg1/bg1/box2/scrollview/view/content");
if (1 & a) {
this._units1 = t.ms;
this._units2 = t.es;
if (1 & this._flag) {
this._units1.sort(function(t, e) {
var r = t.unit(), n = e.unit(), a = r.isFamous() ? 0 : 1, i = n.isFamous() ? 0 : 1;
return a != i ? a - i : (a = t.index()) - (i = e.index());
});
this._units2.sort(function(t, e) {
var r = t.unit(), n = e.unit(), a = r.isFamous() ? 0 : 1, i = n.isFamous() ? 0 : 1;
return a != i ? a - i : (a = t.index()) - (i = e.index());
});
} else {
this._units1.sort(function(t, e) {
var r = t.isFamous() ? 0 : 1, n = e.isFamous() ? 0 : 1;
return r != n ? r - n : (r = t.id()) - (n = e.id());
});
this._units2.sort(function(t, e) {
var r = t.isFamous() ? 0 : 1, n = e.isFamous() ? 0 : 1;
return r != n ? r - n : (r = t.id()) - (n = e.id());
});
}
} else this._units1 = t.ms;
var i = this.seekCompByName(cc.Button, "Panel_cancel");
this.addTouchEventListener(i, function(t, e) {
2 == e && n.removeFromParent();
});
for (var o = 0; o < 3; o++) {
var s = this.seekCompByName(cc.Button, "bg1/button" + o);
s.node.tag2 = o;
this._btns.push(s);
1 & a || !(o < 2) ? this.addTouchEventListener(s, function(t, e) {
2 == e && (2 != t.node.tag2 ? n._changeSel(t.node.tag2) : n.removeFromParent());
}) : s.node.active = !1;
}
try {
for (var c = f(this._content.children), l = c.next(); !l.done; l = c.next()) {
var u = l.value;
this.addTouchEventListener(u, this._onClick.bind(this));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
l && !l.done && (r = c.return) && r.call(c);
} finally {
if (e) throw e.error;
}
}
this._changeSel(0);
};
e.prototype._changeSel = function(t) {
var e = this;
if (t != this._sel) {
this._sel = t;
for (var r = 0; r < 2; r++) this._btns[r].interactable = r != t;
for (var n, a = [ this._units1, this._units2 ][t], i = this._content; !((n = i.children).length < 1); ) this._nodes.put(n[0]);
var s, l = 0;
this.fastInitList(a, 3, function(t) {
if (e._nodes.size() > 0) s = e._nodes.get(); else {
s = cc.instantiate(s);
e.addTouchEventListener(s, e._onClick.bind(e));
}
s.parent = e._content;
s.tag2 = l;
var r;
if (1 & e._flag) for (var n = t, a = (r = n.unit()).name(), i = cc.color(17, 17, 251), f = cc.color(139, 33, 33), _ = cc.color(0), h = [ a, r.armName(), r.lv(), r.exp(), n.hp_cur() + "/" + r.hp(), n.mp_cur() + "/" + r.mp(), n.att(), n.def(), n.spr(), n.cri(), n.mor() ], p = 0; p < 11; p++) {
(v = e.seekCompByName(cc.Label, "label" + p, s)).string = String(h[p]);
v.node.color = _;
if (p > 5) {
var d = p - 6, y = n.status(d);
y == o.UNIT_STATUS_LIFT.DOWN ? v.node.color = f : y == o.UNIT_STATUS_LIFT.UP && (v.node.color = i);
} else p > 3 && (4 == p ? n.isZhongDu() && (v.node.color = f) : 5 == p && n.isFengZhou() && (v.node.color = f));
} else for (h = [ a = (r = t).name(), r.armName(), r.lv(), r.exp(), r.hp() + "/" + r.hp(), r.mp() + "/" + r.mp(), r.att(), r.spr(), r.def1(), r.cri(), r.mor() ], 
p = 0; p < 11; p++) {
var v;
(v = e.seekCompByName(cc.Label, "label" + p, s)).string = String(h[p]);
}
var A = e.seekCompByName(cc.Sprite, "box2/mask/face", s);
e.loadByUrl(function(t) {
t.err || (A.spriteFrame = t.ret);
}, "Global/texture/Head/" + u.default.instance().unitData(r.id(), c.UNIT_ATTR_NAME.FACE), cc.SpriteFrame);
l++;
});
}
};
return i([ h ], e);
}(s.default));
r.default = p;
cc._RF.pop();
}, {
"./BattleConfg": "BattleConfg",
"./Config": "Config",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
GLoger: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "43c17X63thKEqNmd/3248bA", "GLoger");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = function() {
function t() {
this._option = {
enable: !0,
debugLog: !0
};
}
t.prototype.init = function(t) {
this._option = t;
};
t.prototype.info = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this._option && this._option.enable && console.log.apply(null, t);
};
t.prototype.debugTest = function() {
return this._option && this._option.enable && this._option.debugLog;
};
t.prototype.debug = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this.debugTest() && console.log.apply(null, t);
};
t.prototype.warn = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this._option && this._option.enable && console.warn.apply(null, t);
};
t.prototype.error = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this._option && this._option.enable && console.error.apply(null, t);
};
t.prototype.object = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this._option && this._option.enable && console.table(t);
};
return t;
}();
r.default = new n();
cc._RF.pop();
}, {} ],
HallCfg: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "a0865EEPRBH4JM16qJw5GcP", "HallCfg");
Object.defineProperty(r, "__esModule", {
value: !0
});
r.RMAPOBJ_ACTION = r.SAY_FLAG = void 0;
(function(t) {
t[t.AUTO_CLOSE = 1] = "AUTO_CLOSE";
t[t.QI_PAO = 2] = "QI_PAO";
})(r.SAY_FLAG || (r.SAY_FLAG = {}));
(function(t) {
t[t.DEF = -1] = "DEF";
t[t.PU_TONG = 0] = "PU_TONG";
t[t.MOVE_0 = 18] = "MOVE_0";
t[t.MOVE_1 = 19] = "MOVE_1";
t[t.MOVE = 20] = "MOVE";
t[t.MOVE_ONCE = 21] = "MOVE_ONCE";
})(r.RMAPOBJ_ACTION || (r.RMAPOBJ_ACTION = {}));
cc._RF.pop();
}, {} ],
HallCommandLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "2cafcZy2BpOGpoAEne96iRF", "HallCommandLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
var t = this, e = this.seekCompByName(cc.Button, "button");
this.addTouchEventListener(e, function(e, r) {
2 == r && t.dispatchEvent("HALL_COMMAND", -1);
});
for (var r = 0; r < 5; r++) {
var n = this.seekCompByName(cc.Button, "button" + r);
n.node.tag2 = r;
this.addTouchEventListener(n, function(e, r) {
if (2 == r) {
var n = e.node.tag2;
t.dispatchEvent("HALL_COMMAND", n);
}
});
}
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
HallLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "67885qOyihPeqFg7BtpLpsb", "HallLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
}, o = this && this.__awaiter || function(t, e, r, n) {
return new (r || (r = Promise))(function(a, i) {
function o(t) {
try {
c(n.next(t));
} catch (t) {
i(t);
}
}
function s(t) {
try {
c(n.throw(t));
} catch (t) {
i(t);
}
}
function c(t) {
t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r(function(t) {
t(e);
})).then(o, s);
var e;
}
c((n = n.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var c, l = t("./Hall"), u = t("./HallUnit"), f = t("./Head"), _ = t("./Model"), h = t("./StageLayer"), p = t("./Config"), d = t("./Instance"), y = t("./RControlScript"), v = t("./Unit"), A = t("./UserDefault"), T = t("./CoroutineHelper"), m = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
function E(t) {
return o(this, void 0, void 0, function() {
var e, r, n, a, i, o, c;
return s(this, function(s) {
switch (s.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = s.sent();
r = e.delegate;
t = e.helper;
r._setBg2(e.sceneType, e.sceneIdx, function() {
t.next();
});
return [ 4, t.wait() ];

case 2:
s.sent();
n = e.units;
a = 0, i = n;
s.label = 3;

case 3:
if (!(a < i.length)) return [ 3, 6 ];
o = i[a];
r._showHallUnit(o[0], o[1], o[2], o[3], o[4], function() {
t.next();
});
return [ 4, t.wait() ];

case 4:
s.sent();
s.label = 5;

case 5:
a++;
return [ 3, 3 ];

case 6:
r.draw();
r.setMenuVisible(!0);
if (!e.hasOwnProperty("name")) return [ 3, 8 ];
c = _.default.instance();
r.info2(c.stageName(), function() {
t.next();
});
return [ 4, t.wait() ];

case 7:
s.sent();
s.label = 8;

case 8:
r.loadOver();
return [ 2 ];
}
});
});
}
(function(t) {
t[t.BATTLE = 1] = "BATTLE";
t[t.TRAIN = 2] = "TRAIN";
})(c || (c = {}));
var I = cc._decorator, g = I.ccclass, b = I.property, N = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.Map = null;
e._units = [];
e.RRAnime = null;
return e;
}
e.prototype.battlePos = function() {
return this._battlePos;
};
e.prototype.loadOver = function() {
this.playBackgroundSound(this._soundIdx);
};
e.prototype.save = function(t) {
var e = _.default.instance();
t.name = e.eventName() + " " + e.stageName();
t.time = Math.floor(new Date().getTime() / 1e3);
t.battle = 0;
this._saveSelf(t);
};
e.prototype._saveSelf = function(e) {
var r, n;
t.prototype.save.call(this, e);
e.enterLimit = this._enterLimit;
e.sceneType = this._sceneType;
e.sceneIdx = this._sceneIdx;
var a = [];
try {
for (var i = m(this._units), o = i.next(); !o.done; o = i.next()) {
var s = o.value, c = [];
s.save(c);
a.push(c);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (r) throw r.error;
}
}
e.units = a;
e.battlePos = this._battlePos;
};
e.prototype.loadGame = function(e) {
t.prototype.loadGame.call(this, e);
this._enterLimit = e.enterLimit;
this._sceneType = e.sceneType;
this._sceneIdx = e.sceneIdx;
this._battlePos = e.battlePos;
var r = T.createCoroutine();
E(r);
r.next({
delegate: this,
helper: r,
units: e.units,
sceneType: e.sceneType,
sceneIdx: e.sceneIdx,
soundIdx: e.soundIdx
});
};
e.prototype.onCreate = function(e) {
var r = this;
t.prototype.onCreate.call(this, e);
if (e && e.hasOwnProperty("isTrain")) {
e = _.default.instance()._hallTempData;
_.default.instance().setStageName(e.stageName);
_.default.instance().setEventName(e.eventName);
_.default.instance()._hallTempData = void 0;
}
e || this.addLayer(l.default.LAYER.SkipLayer);
this._map = this.seekCompByName(cc.Sprite, "map");
var n = this.node.getContentSize();
this._w = n.width / 160;
this._h = n.height / 200;
this.addEventListener("SHOW_SAY", function(t) {
var e, n, a = !1;
try {
for (var i = m(r._units), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
if (s.id() == t) {
if (r._lastSayRmapobj != s) {
r._lastSayRmapobj && r._lastSayRmapobj.showQiPao(!1);
r._lastSayRmapobj = s;
s.showQiPao(!0);
}
a = !0;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (e) throw e.error;
}
}
if (!a && r._lastSayRmapobj) {
r._lastSayRmapobj.showQiPao(!1);
r._lastSayRmapobj = null;
}
});
this.addEventListener("HIDE_SAY", function() {
if (r._lastSayRmapobj) {
r._lastSayRmapobj.showQiPao(!1);
r._lastSayRmapobj = null;
}
});
this.addEventListener("HALL_COMMAND", function(t) {
switch (t) {
case -1:
var e = _.default.instance();
r.addLayer(l.default.LAYER.HallMenuLayer, {
eventName: e.eventName(),
stageName: e.stageName()
});
break;

case 0:
r.addLayer(l.default.LAYER.StartBattleLayer, {
enterLimit: r._enterLimit,
func: function(t) {
var e, n;
if (t) {
r.playSoundEffect(p.SOUND_INDEX.FIGHT);
var a = [];
try {
for (var i = (e = void 0, m(t)), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
a.push(_.default.instance().unit(s));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (e) throw e.error;
}
}
_.default.instance().setBattleUnits(a);
r._run_Helper([ "battle" ], r._scriptOver.bind(r));
}
}
});
break;

case 1:
r._run_Helper([ "store" ], function(t) {
r.addLayer(l.default.LAYER.EquipLayer, t);
});
break;

case 2:
r._run_Helper([ "buy" ], function(t) {
r.addLayer(l.default.LAYER.BuyLayer, t);
});
break;

case 3:
r._run_Helper([ "sell" ], function(t) {
r.addLayer(l.default.LAYER.SellLayer, t);
});
break;

case 4:
do {
var n = r.getLayer(l.default.LAYER.StartBattleLayer);
if (n) {
n.node.active = !0;
break;
}
r._run_Helper([ "train" ], function() {
r._isEnd && r.replaceScene(p.STAGE.BATTLE_SCENE, {
isTrain: !0
});
});
} while (0);
}
});
this.addEventListener("AUTO_EQUIPS", function() {
r._run_Helper([ "auto_equips" ], function(t) {
t && r.dispatchEvent("AUTO_EQUIPS_OVER");
});
});
this.addEventListener("AUTO_DEPLOY", function() {
r._run_Helper([ "battle_units" ], function(t) {
t && r.dispatchEvent("AUTO_DEPLOY_OVER", t);
});
});
this.addEventListener("ITEM_SELL", function(t) {
r._run_Helper([ "item_sell", t ]);
});
e ? this.loadGame(e) : this._run_Helper(void 0, this._scriptOver.bind(this));
this.addEventListener("SKIP", function() {
r._skip = !0;
});
this.addEventListener("CHANGE_MENU_STATE", function(t) {
do {
if (t) {
if (!r._skip) {
r.removeLayer(l.default.LAYER.SkipLayer);
break;
}
r._skip = !1;
r.removeLayer(l.default.LAYER.SkipLayer);
r.playBackgroundSound(r._soundIdx);
break;
}
if (r.hasLayer(l.default.LAYER.SkipLayer)) break;
r.addLayer(l.default.LAYER.SkipLayer);
} while (0);
});
};
e.prototype._scriptOver = function() {
do {
if (this._isEnd) {
if (this._game_end) {
this.replaceScene(p.STAGE.LOGIN_SCENE);
break;
}
_.default.instance().nextStage();
this.replaceScene(p.STAGE.BATTLE_SCENE);
break;
}
} while (0);
};
e.prototype.startTrain = function() {
var t, e, r = this, n = _.default.instance().units(), a = 0;
try {
for (var i = m(n), o = i.next(); !o.done; o = i.next()) o.value.leave() || a++;
} catch (e) {
t = {
error: e
};
} finally {
try {
o && !o.done && (e = i.return) && e.call(i);
} finally {
if (t) throw t.error;
}
}
var s = Math.max(Math.floor(a / 3 * 2), 1);
this.pause();
this.addLayer(l.default.LAYER.StartBattleLayer, {
enterLimit: [ 1, s, [] ],
flag: 1,
func: function(t) {
var e, n;
if (t) {
r.playSoundEffect(p.SOUND_INDEX.FIGHT);
var a = {};
r._saveSelf(a);
a.stageName = _.default.instance().stageName();
a.eventName = _.default.instance().eventName();
_.default.instance()._hallTempData = a;
var i = [];
try {
for (var o = m(t), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
i.push(_.default.instance().unit(c));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (n = o.return) && n.call(o);
} finally {
if (e) throw e.error;
}
}
_.default.instance().setBattleUnits(i);
r.scriptPush(!0);
} else r.scriptPush(!1);
r.resume();
}
});
return null;
};
e.prototype.delay = function(e) {
this._skip || t.prototype.delay.call(this, e);
};
e.prototype._run_Helper = function(t, e) {
void 0 === t && (t = void 0);
void 0 === e && (e = void 0);
var r = T.createCoroutine();
y.RControlScript(r);
var n = {
delegate: this,
helper: r,
filename: "Global/data/PyScript/R/R_" + _.default.instance().stage(),
func: e,
argv: t
};
r.next(n);
};
e.prototype.setPyManager = function(e) {
t.prototype.setPyManager.call(this, e);
e.add_var("stage", this);
};
e.prototype.layer = function(t) {
return this.getLayer(l.default.LAYER[t]);
};
e.prototype.unitLeave = function(t) {
do {
var e = t.params(), r = _.default.instance().getMineunitById(e[0]);
if (!r) break;
r.setLeave(!0);
} while (0);
};
e.prototype.setBattlePos = function(t, e) {
this._battlePos = {
map: t,
pos: e
};
};
e.prototype.ending = function(t) {
var e = t.params()[0], r = A.default.getInstance().getIntegerForKey("ENDING", 0);
switch (e) {
case 0:
r |= 1;
break;

case 1:
r |= 2;
break;

case 2:
r |= 4;
}
A.default.getInstance().setIntegerForKey("ENDING", r);
this._game_end = !0;
};
e.prototype.masterId = function() {
var t, e, r = 0;
do {
if (null != this._mainunitId2) {
r = this._mainunitId2;
break;
}
var n = this._enterLimit[3];
if (!n) break;
try {
for (var a = (t = void 0, m(n)), i = a.next(); !i.done; i = a.next()) if (0 == i.value) {
r = this._enterLimit[2][0];
break;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
i && !i.done && (e = a.return) && e.call(a);
} finally {
if (t) throw t.error;
}
}
this._mainunitId2 = r;
} while (0);
return r;
};
e.prototype.addTouchRMapObj = function() {
var t, e, r = this;
try {
for (var n = m(this._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value, o = i.node();
o.tag2 = i.id();
this.addTouchEventListener(o, function(t, e) {
if (2 == e) {
var n = t.tag2;
r._menuVisible && r._run_Helper([ "click_unit", n ]);
}
});
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
};
e.prototype.setMenuVisible = function(e) {
var r, n;
t.prototype.setMenuVisible.call(this, e);
if (e) {
this.addTouchRMapObj();
this.addLayer(l.default.LAYER.HallCommandLayer);
} else {
this.removeLayer(l.default.LAYER.HallCommandLayer);
try {
for (var a = m(this._units), i = a.next(); !i.done; i = a.next()) i.value.node().removeComponent(cc.Button);
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
}
};
e.prototype.setJoinBattle = function(t, e, r, n) {
void 0 === r && (r = void 0);
void 0 === n && (n = void 0);
this._enterLimit = [ t, e, r, n ];
};
e.prototype.hideUnit = function(t) {
var e, r, n = 0;
try {
for (var a = (e = void 0, m(this._units)), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (o.id() == t) {
this._units.splice(n, 1);
o.node().destroy();
break;
}
n++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
};
e.prototype.HallUnitRedraw = function() {};
e.prototype.headHide = function(t) {
var e = this;
do {
var r = String(t), n = this._heads[r];
delete this._heads[r];
var a = n.node();
if (this._skip) {
a.destroy();
break;
}
this.pause();
a.runAction(cc.sequence(cc.fadeOut(1), cc.callFunc(function(t) {
t.destroy();
e.resume();
})));
} while (0);
};
e.prototype.bottomTxt = function(t, e, r, n) {
if (!this._skip) {
var a = {
txt: t,
changePage: e,
wepon: r,
wait: n
};
this.pause();
a.func = this.resume.bind(this);
this.hasLayer(l.default.LAYER.MapInfoLayer) ? this.getLayer(l.default.LAYER.MapInfoLayer).setData(a) : this.addLayer(l.default.LAYER.MapInfoLayer, a);
}
};
e.prototype.convertPos = function(t, e) {
var r = this.node.getContentSize(), n = t / 1280, a = (e = 480 - e) / 960, i = r.width * n, o = r.height * a;
i -= r.width / 4;
o -= r.height / 4;
return cc.v2(i, o);
};
e.prototype.head = function(t) {
return this._heads[String(t)];
};
e.prototype.showHead = function(t, e, r) {
var n = this;
do {
var a = String(t);
if (this._heads && this._heads.hasOwnProperty(a)) {
this._heads[a].setPos(e, r);
break;
}
this._heads || (this._heads = {});
this.pause();
var i = "Global/texture/Head/" + _.default.instance().unitData(t, p.UNIT_ATTR_NAME.FACE);
this.loadByUrl(function(a) {
if (!a.err) {
var i = new f.default(t, n._map.node, n, a.ret, e, r);
n.scriptPush(i);
n._heads[String(t)] = i;
var o = i.node();
if (n._skip) n.resume(); else {
o.opacity = 0;
o.runAction(cc.sequence(cc.fadeIn(1), cc.callFunc(n.resume.bind(n))));
}
}
}, i, cc.SpriteFrame);
} while (0);
return null;
};
e.prototype.sectionName = function(t, e) {
this.pause();
this.addLayer(l.default.LAYER.SectionLayer, {
idx: t,
name: e,
func: this.resume.bind(this)
});
};
e.prototype.video = function() {};
e.prototype.choice = function(t, e) {
var r = this;
this.pause();
-1 == e && (e = 0);
var n = _.default.instance().unitData(e, p.UNIT_ATTR_NAME.FACE);
this.addLayer(d.default.LAYER.ChooseLayer, {
face: n,
info: t,
fn: function(t) {
r.scriptPush(t);
r.resume();
}
});
return null;
};
e.prototype.confirm = function(t) {
var e = this;
this.pause();
this.addLayer(l.default.LAYER.DialogueLayer, {
txt: t,
flag: 0
});
this.addLayer(d.default.LAYER.MsgBox2, function(t) {
e.removeLayer(l.default.LAYER.DialogueLayer);
e.scriptPush(t);
e.resume();
});
return null;
};
e.prototype.draw = function() {
var t, e;
if (!this._isDraw) {
this._isDraw = !0;
this._map.node.active = !0;
try {
for (var r = m(this._units), n = r.next(); !n.done; n = r.next()) n.value.node().active = !0;
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
}
};
e.prototype.say = function(t) {
var e = this;
if (!this._skip) if ("&" == t.charAt(0)) {
this.pause();
this.addLayer(l.default.LAYER.DialogueLayer, {
txt: t,
fn: function() {
e.resume();
}
});
} else this.info(t);
};
e.prototype.unitAction = function(t) {
var e = t.params(), r = e[0], n = -1;
e.length > 1 && (n = e[1]);
var a = -1;
e.length > 2 && (a = e[2]);
this.unit(r).setAction(n, a);
};
e.prototype._showHallUnit = function(t, e, r, n, a, i) {
var o = this, s = _.default.instance().unitData(t, p.UNIT_ATTR_NAME.R_AVATAR);
this._loadFunitTexture(s, function(s) {
var c = v.default.unitName(t), l = new u.default(o._map.node, c, t, cc.v2(e, r), s, o);
l.setAction(a, n);
o._units.push(l);
i(l);
});
};
e.prototype.showUnit = function(t, e, r, n, a) {
var i = this;
void 0 === n && (n = 0);
void 0 === a && (a = 0);
this.pause();
this._showHallUnit(t, e, r, n, a, function(t) {
i.scriptPush(t);
i.resume();
});
return null;
};
e.prototype.countPos = function(t, e) {
var r = t - 50, n = 50 - e;
t = r * this._w;
e = -r * this._h;
t += n * this._w;
e += n * this._h;
return cc.v2(t + 2 * this._w, e);
};
e.prototype.unit = function(t) {
var e, r;
try {
for (var n = m(this._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
if (i.id() == t) return i;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
a && !a.done && (r = n.return) && r.call(n);
} finally {
if (e) throw e.error;
}
}
};
e.prototype.unitsMove = function(t) {
var e, r, n = this, a = 0;
try {
for (var i = m(t), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
if (this.unit(s[0])._move1(s[1], s[2], s[3], function() {
0 == --a && n.resume();
})) {
0 == a && this.pause();
a++;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (r = i.return) && r.call(i);
} finally {
if (e) throw e.error;
}
}
};
e.prototype._setBg2 = function(t, e, r) {
var n = this;
if (this._heads) {
for (var a in this._heads) this._heads[a].node().destroy();
this._heads = null;
}
this.removeLayer(l.default.LAYER.MapInfoLayer);
this._sceneType = t;
this._sceneIdx = e;
var i = e;
0 == t ? i = 1 + e : 1 == t ? i = 115 : 2 == t && (i = e + 41);
var o = "Global/texture/Mmap/Mmap_" + i + "-1";
this.loadByUrl(function(a) {
if (!a.err) {
n._map.spriteFrame = new cc.SpriteFrame(a.ret);
n._isDraw || (n._map.node.active = !1);
if (2 == t) {
var i = "Global/data/Pmap/Pmap_" + e;
n.loadByUrl(function(t) {
if (!t.err) {
n._mapBlockInfo = t.ret.json;
r();
}
}, i, cc.JsonAsset);
} else {
n._mapBlockInfo = null;
r();
}
}
}, o, cc.Texture2D);
};
e.prototype.loadBg = function(t, e) {
this._isDraw = !1;
this.pause();
this._setBg2(t, e, this.resume.bind(this));
};
e.prototype.mapBlock = function(t, e) {
var r = !1;
do {
(t -= 10) < 0 && (t += 100);
(e -= 1) < 0 && (e += 100);
var n = String(e);
if (!this._mapBlockInfo.hasOwnProperty(n)) break;
var a = this._mapBlockInfo[n], i = Math.floor(t / 10), o = a[i];
if (0 == o) break;
if (0 == (o & 1 << (i = t % 10))) break;
r = !0;
} while (0);
return r;
};
e.prototype.AStar = function(t, e, r) {
var n, a, i, o, s;
do {
var c = t.x(), l = t.y(), u = [ [ 0, -1 ], [ 1, 0 ], [ 0, 1 ], [ -1, 0 ] ], f = {}, _ = [ {
x: c,
y: l,
fnc: 0
} ], h = [], p = void 0, d = void 0;
f[c + "_" + l] = 1;
for (var y = void 0, v = 1; _.length > 0; ) {
var A = _.shift();
p = A.x;
d = A.y;
y = A.fnc;
h.unshift({
x: p,
y: d,
parent: A.parent
});
if (p == e && d == r) {
v = 0;
break;
}
var T = 0;
try {
for (var E = (n = void 0, m(u)), I = E.next(); !I.done; I = E.next()) {
var g = I.value, b = p + g[0], N = d + g[1], L = b + "_" + N;
if (!f.hasOwnProperty(L)) {
f[L] = 1;
if (!(b < 0 || N < 0 || b >= 100 || N >= 100 || this.mapBlock(b, N))) {
var S = Math.floor((Math.abs(e - b) + Math.abs(r - N)) / 4);
_.push({
x: b,
y: N,
fnc: y + S,
parent: [ p, d ]
});
T++;
}
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
I && !I.done && (a = E.return) && a.call(E);
} finally {
if (n) throw n.error;
}
}
T < 1 || _.sort(function(t, e) {
return t.fnc - e.fnc;
});
}
if (v) break;
var U = {};
try {
for (var O = (i = void 0, m(h)), M = O.next(); !M.done; M = O.next()) {
var C = M.value;
U[C.x + "_" + C.y] = C;
}
} catch (t) {
i = {
error: t
};
} finally {
try {
M && !M.done && (o = O.return) && o.call(O);
} finally {
if (i) throw i.error;
}
}
s = [];
for (var R = h[0]; ;) {
s.unshift(cc.v2(R.x, R.y));
var P = R.parent;
if (!P) break;
R = U[P[0] + "_" + P[1]];
}
} while (0);
return s;
};
e.prototype.onBack = function() {
return !0;
};
e.prototype._loadFunitTexture = function(t, e) {
var r = this, n = "Global/texture/Pmapobj/" + (1 + (t *= 2)), a = "Global/texture/Pmapobj/" + (t + 2);
console.log(n, "url1");
this.loadByUrl(function(t) {
t.err || r.loadByUrl(function(r) {
r.err || e([ t.ret, r.ret ]);
}, a, cc.Texture2D);
}, n, cc.Texture2D);
};
e.prototype.clsUnit = function() {
var t, e;
try {
for (var r = m(this._units), n = r.next(); !n.done; n = r.next()) n.value.node().destroy();
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
this._units = [];
};
i([ b(cc.Sprite) ], e.prototype, "Map", void 0);
i([ b(cc.JsonAsset) ], e.prototype, "RRAnime", void 0);
return i([ g ], e);
}(h.default);
r.default = N;
cc._RF.pop();
}, {
"./Config": "Config",
"./CoroutineHelper": "CoroutineHelper",
"./Hall": "Hall",
"./HallUnit": "HallUnit",
"./Head": "Head",
"./Instance": "Instance",
"./Model": "Model",
"./RControlScript": "RControlScript",
"./StageLayer": "StageLayer",
"./Unit": "Unit",
"./UserDefault": "UserDefault"
} ],
HallMenuLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0f7251I+x9CQ5G5UG+OsPhg", "HallMenuLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o, s = t("./EngineCfg"), c = t("./UILayer"), l = t("./Instance"), u = t("./Model"), f = t("./Hall"), _ = cc._decorator, h = _.ccclass, p = _.property;
(function(t) {
t[t.RED = 0] = "RED";
t[t.YELLOW = 1] = "YELLOW";
t[t.BLUE = 2] = "BLUE";
})(o || (o = {}));
var d = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.bgs = [];
return e;
}
e.prototype.onCreate = function(t) {
var e = this;
this.node.zIndex = 99;
this.seekCompByName(cc.Button, "bg/button8").node.active = !1;
if (t.hasOwnProperty("ambition1")) {
for (var r = 0; r < 9; r++) this.seekCompByName(cc.Button, "bg/button" + r).interactable = !1;
var n = this.seekNodeByName("bg/bar"), a = [];
for (r = 0; r < 2; r++) {
var i = this.seekNodeByName("flag" + r, n);
a.push(i);
}
var c = t.ambition1, _ = t.ambition2, h = a[_ < c ? 1 : 0], p = this.seekNodeByName("bar", n);
if (_ < 16 || _ > 84) if (_ < 16) {
p.getComponent(cc.Sprite).spriteFrame = this.bgs[o.YELLOW];
n.getComponent(cc.Sprite).spriteFrame = this.bgs[o.RED];
} else {
p.getComponent(cc.Sprite).spriteFrame = this.bgs[o.BLUE];
n.getComponent(cc.Sprite).spriteFrame = this.bgs[o.YELLOW];
}
var d = p.getContentSize(), y = c / 100 * d.width, v = _ / 100 * d.width;
p.width = y;
var A = [];
for (r = 0; r < 3; r++) {
A.push(cc.hide());
A.push(cc.delayTime(.2));
A.push(cc.show());
A.push(cc.delayTime(.2));
}
A.push(cc.callFunc(function() {
cc.tween(p).to(1, {
width: v
}).delay(.3).call(function() {
e.removeFromParent();
t.func();
}).start();
}));
h.runAction(cc.sequence(A));
} else {
this.addTouchEventListener(this.seekNodeByName("Panel_cancel"), function(t, r) {
2 == r && e.removeFromParent();
});
var T = [ "eventName", "stageName" ];
for (r = 0; r < 2; r++) this.seekCompByName(cc.Label, "bg/bg" + r + "/label").string = t[T[r]];
var m = this.seekNodeByName("bg/bar/bar");
m.width = u.default.instance().ambition() / 100 * m.getContentSize().width;
for (r = 0; r < 9; r++) {
var E = this.seekNodeByName("bg/button" + r);
E.tag2 = r;
this.addTouchEventListener(E, function(t, r) {
if (2 == r) {
e.removeFromParent();
switch (t.tag2) {
case 0:
e.addLayer(l.default.LAYER.MsgBox, {
txt: "结束游戏吗？",
fn: function(t) {
0 == t && e.addCmd(s.CMDS.END_GAME);
}
});
break;

case 1:
e.addLayer(l.default.LAYER.SaveLayer);
break;

case 2:
e.addLayer(l.default.LAYER.LoadGameLayer);
break;

case 3:
e.addLayer(l.default.LAYER.SettingLayer);
break;

case 4:
e.addLayer(l.default.LAYER.ForcesListLayer, {
ms: u.default.instance().units(),
flag: 0
});
break;

case 5:
e.addLayer(l.default.LAYER.PropertyLayer);
break;

case 9:
e.addLayer(f.default.LAYER.HelpLayer);
break;

default:
e.cmdToast("此功能暂未实现");
}
}
});
}
}
};
i([ p(cc.SpriteFrame) ], e.prototype, "bgs", void 0);
return i([ h ], e);
}(c.default);
r.default = d;
cc._RF.pop();
}, {
"./EngineCfg": "EngineCfg",
"./Hall": "Hall",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
HallUnit: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "200f4a9vmhPzZIHqjbgadMx", "HallUnit");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = t("./Manager"), a = t("./UIFrame"), i = t("./HallCfg"), o = function() {
function t(t, e, r, i, o, s) {
this._name = e;
this._id = r;
this._hallLayer = s;
var c = new cc.Node();
this._node = c;
c.parent = t;
c.setContentSize(cc.size(48, 64));
this.setSrcPos(i);
var l = new cc.Node();
this._nodeA = l;
l.parent = c;
l.setContentSize(cc.size(48, 64));
l.setAnchorPoint(.5, .2);
a.default.CreateAnime(l, this._hallLayer.RRAnime, o, [ 12352, 12352 ], 0, 5);
n.default.getInstance().dispatchEvent("UNIT_POS", {
unit: this
});
}
t.prototype.save = function(t) {
t.push(this.id());
t.push(this._x);
t.push(this._y);
t.push(this.dir());
t.push(this.action());
};
t.prototype.YPos = function() {
return this._node.position.y;
};
t.prototype.dir = function() {
return this._dir;
};
t.prototype.action = function() {
return this._action;
};
t.prototype.node = function() {
return this._node;
};
t.prototype.showQiPao = function(t) {
var e = n.getManager().getCurScene();
if (t) {
if (this._qipao) return;
var r = new cc.Node();
this._qipao = r;
r.parent = this._node;
r.position = cc.v3(24, 60, 0);
r.addComponent(cc.Sprite).spriteFrame = e.qipao;
} else if (this._qipao) {
this._qipao.destroy();
this._qipao = null;
}
};
t.prototype.name = function() {
return this._name;
};
t.prototype.setAction = function(t, e, r) {
void 0 === e && (e = -1);
void 0 === r && (r = !1);
t == i.RMAPOBJ_ACTION.DEF && (t = this._action || 0);
-1 == e && (e = this._dir || 0);
if (t != this._action || e != this._dir) {
this._dir = e;
this._action = t;
var n = "anime" + t + "_" + e;
this._nodeA.getComponent(cc.Animation).play(n).wrapMode = r ? cc.WrapMode.Loop : cc.WrapMode.Normal;
}
};
t.prototype.id = function() {
return this._id;
};
t.prototype.setSrcPos = function(t) {
if (this._x != t.x || this._y != t.y) {
this._x = t.x;
this._y = t.y;
this._node.zIndex = t.y;
this._node.position = cc.v3(this._hallLayer.countPos(t.x, t.y));
}
};
t.prototype.x = function() {
return this._x;
};
t.prototype.y = function() {
return this._y;
};
t.prototype.move = function(t, e, r) {
var n = this;
this._move1(t, e, r, function() {
n._hallLayer.resume();
}) && this._hallLayer.pause();
};
t.prototype._move1 = function(t, e, r, n) {
var a = this, o = !1;
do {
if (!this._hallLayer.isDraw() || this._hallLayer.isSkip()) {
this.setSrcPos(cc.v2(t, e));
this.setAction(i.RMAPOBJ_ACTION.MOVE_0, r);
break;
}
var s = this._hallLayer.AStar(this, t, e);
if (!s) break;
this._move2(s, function() {
a.setAction(i.RMAPOBJ_ACTION.PU_TONG, r);
n();
});
o = !0;
} while (0);
return o;
};
t.prototype._move2 = function(t, e) {
for (var r = this, n = t[0], a = t.length, o = -1, s = 0, c = [], l = function(e) {
var a, l = t[e];
a = l.x == n.x ? l.y > n.y ? 2 : 0 : l.x > n.x ? 1 : 3;
if (o == a) s++; else {
-1 != o && c.push(cc.moveTo(.04 * s, u._hallLayer.countPos(l.x, l.y)));
c.push(cc.callFunc(function() {
r.setAction(i.RMAPOBJ_ACTION.MOVE, a, !0);
}));
o = a;
s = 1;
}
n = l;
}, u = this, f = 1; f < a; f++) l(f);
c.push(cc.callFunc(function() {
r.setAction(i.RMAPOBJ_ACTION.MOVE, o, !0);
}));
c.push(cc.moveTo(.04 * s, this._hallLayer.countPos(n.x, n.y)));
var _ = this._moveDuring.bind(this), h = this._nodeA.getComponent(cc.Animation);
h.schedule(_, .04, cc.macro.REPEAT_FOREVER, .04);
c.push(cc.callFunc(function() {
r._x = n.x;
r._y = n.y;
h.unschedule(_);
e && e();
}));
this._node.runAction(cc.sequence(c));
};
t.prototype._moveDuring = function() {
this._node.zIndex = -this._node.position.y;
};
t.prototype.hide = function() {
this._hallLayer.hideUnit(this._id);
};
return t;
}();
r.default = o;
cc._RF.pop();
}, {
"./HallCfg": "HallCfg",
"./Manager": "Manager",
"./UIFrame": "UIFrame"
} ],
Hall: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "5d41boqIaNCbp5GNxZZSQFK", "Hall");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UIScene"), s = t("./UserDefault"), c = t("./Model"), l = cc._decorator, u = l.ccclass, f = l.property, _ = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.halllayer = null;
e.dialoguelayer = null;
e.skiplayer = null;
e.qipao = null;
e.m_hallLayer = null;
return e;
}
r = e;
e.prototype.onCreate = function(t) {
var e = this;
this.m_hallLayer = this.addLayer(r.LAYER.HallLayer, t);
this.addEventListener("SAVE_GAME", function(t) {
var r = {};
e.m_hallLayer.save(r);
var n = {};
c.default.instance().save(n);
r.model = n;
var a = JSON.stringify(r);
s.default.getInstance().setStringForKey("save" + t.idx, a);
t.func && t.func();
});
};
e.prototype.getResource = function(t) {
return t == r.LAYER.HallLayer[1] ? this.halllayer : t == r.LAYER.DialogueLayer[1] ? this.dialoguelayer : t == r.LAYER.SkipLayer[1] ? this.skiplayer : void 0;
};
var r;
e.LAYER = {
HallLayer: [ 0, "Hall/scene/HallLayer" ],
DialogueLayer: [ 1, "Global/scene/DialogueLayer" ],
SectionLayer: [ 3, "Hall/scene/SectionLayer" ],
MapInfoLayer: [ 4, "Hall/scene/MapInfoLayer" ],
HallCommandLayer: [ 5, "Hall/scene/HallCommandLayer" ],
HallMenuLayer: [ 6, "Hall/scene/HallMenuLayer" ],
StartBattleLayer: [ 7, "Hall/scene/StartBattleLayer" ],
EquipLayer: [ 8, "Hall/scene/EquipLayer" ],
UnitListLayer: [ 9, "Hall/scene/UnitListLayer" ],
BuyLayer: [ 10, "Hall/scene/BuyLayer" ],
SellLayer: [ 11, "Hall/scene/SellLayer" ],
SkipLayer: [ 14, "Hall/scene/SkipLayer" ],
EditLayer4: [ 15, "Hall/scene/EditLayer4" ],
BattleViewLayer: [ 16, "Hall/scene/BattleViewLayer" ],
HelpLayer: [ 17, "Hall/scene/HelpLayer" ],
EquipConfirmLayer: [ 18, "Hall/scene/EquipConfirmLayer" ],
BattleSortLayer: [ 19, "Hall/scene/BattleSortLayer" ]
};
i([ f(cc.Prefab) ], e.prototype, "halllayer", void 0);
i([ f(cc.Prefab) ], e.prototype, "dialoguelayer", void 0);
i([ f(cc.Prefab) ], e.prototype, "skiplayer", void 0);
i([ f(cc.SpriteFrame) ], e.prototype, "qipao", void 0);
return r = i([ u ], e);
}(o.default);
r.default = _;
cc._RF.pop();
}, {
"./Model": "Model",
"./UIScene": "UIScene",
"./UserDefault": "UserDefault"
} ],
Head: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0b270iMjM1AKpJ79Ns8TgVC", "Head");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = function() {
function t(t, e, r, n, a, i) {
this._hallLayer = r;
this._id = t;
var o = new cc.Node();
o.parent = e;
o.position = cc.v3(this._hallLayer.convertPos(a, i));
o.zIndex = -o.position.y;
o.setContentSize(cc.size(64, 80));
o.setAnchorPoint(0, 1);
this._node = o;
var s = new cc.Node();
s.parent = o;
s.setContentSize(cc.size(64, 80));
s.addComponent(cc.Mask).name = "mask";
var c = new cc.Node();
c.parent = s;
c.name = "face";
c.scale = .7;
this._face = c;
var l = c.addComponent(cc.Sprite);
l.node.setContentSize(120, 120);
l.trim = !1;
l.sizeMode = cc.Sprite.SizeMode.CUSTOM;
l.spriteFrame = n;
}
t.prototype.setPos = function(t, e) {
this._node.position = cc.v3(this._hallLayer.convertPos(t, e));
};
t.prototype.node = function() {
return this._node;
};
t.prototype._moveDuration2 = function() {
this._node.zIndex = -this._node.position.y;
};
t.prototype.hide = function() {
this._hallLayer.headHide(this._id);
};
t.prototype.move = function(t, e) {
var r = this, n = this._hallLayer.convertPos(t, e);
if (this._hallLayer.isSkip()) this._node.position = cc.v3(n); else {
var a = this._node.position, i = cc.Vec2.distance(n, cc.v2(a.x, a.y)), o = this._moveDuration2.bind(this);
this._hallLayer.pause();
var s = this._face.getComponent(cc.Sprite);
this._node.runAction(cc.sequence(cc.moveTo(.01 * i, n), cc.callFunc(function() {
s.unschedule(o);
r._hallLayer.resume();
})));
s.schedule(o, .01, cc.macro.REPEAT_FOREVER, .01);
}
};
return t;
}();
r.default = n;
cc._RF.pop();
}, {} ],
HelpLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "a39e8oGj8hMNqP98Yj+1F5b", "HelpLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, c = cc._decorator, l = c.ccclass, u = (c.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
var t, e, r = this;
try {
for (var n = s([ "bg1/button7", "Panel_cancel" ]), a = n.next(); !a.done; a = n.next()) {
var i = a.value, o = this.seekNodeByName(i);
this.addTouchEventListener(o, function(t, e) {
2 == e && r.removeFromParent();
});
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
this.seekCompByName(cc.Label, "bg1/box1/box0/scrollview/view/content/label").string = "【平均等级】\n※ 我方前3个等级最高的等级之和取平均值。\n\n【训练相关】\n※ 训练时，当人物等级 >= 平均等级时，将不增加人物经验。\n\n※ 通过训练可以将板凳武将、低级装备升级。\n\n※ 出战的武将作为进攻方，剩下的武将将作为敌对方，任意一方全部撤退结束训练。\n\n【战斗相关】\n※ 当[装备的等级 > (持有装备武将的等级 / 5) + 1] 时，不增加经验。";
};
return i([ l ], e);
}(o.default));
r.default = u;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
IProcess: [ function(t, e) {
"use strict";
cc._RF.push(e, "80741oLnltFFL0LlXOW1fPa", "IProcess");
cc._RF.pop();
}, {} ],
InfoBaseLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "eee50WZVTlImpDnC61DTmQs", "InfoBaseLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
});
Object.defineProperty(r, "__esModule", {
value: !0
});
var i = t("./UILayer"), o = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, s = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._kvs = [];
e._bars = [];
e._labs = [];
return e;
}
e.prototype._setpos = function(t) {
var e = this.convertToWorldSpaceAR(t), r = this.seekNodeByName("bg"), n = r.getContentSize(), a = cc.v2(e.x + 48 + n.width / 2, e.y - n.height / 2 + 48), i = this.node.getContentSize(), o = i.width / 2, s = i.height / 2, c = n.width / 2, l = n.height / 2;
-a.y + l > s && (a.y += n.height - 96);
a.x + c > o && (a.x -= n.width + 96);
a.y = Math.min(a.y, s - l);
r.position = cc.v3(a);
};
e.prototype.onCreate = function(t) {
this._func = t.func;
var e = t.data.c;
this._setpos(e.node());
};
e.prototype._over = function() {
var t = this, e = .3 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.scheduleOnce(function() {
t.removeFromParent();
t._func();
}, e);
};
e.prototype._next = function() {
if (this._kvs.length < 1) this._over(); else {
this._value = this._kvs.shift();
this._arys = this._getValues(this._value.dsc, this._value.src);
this._handle = this._callback.bind(this);
var t = .1 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.schedule(this._handle, t, cc.macro.REPEAT_FOREVER, t);
}
};
e.prototype._callback = function() {
var t = this._arys.shift(), e = this._value.idx;
e < this._bars.length && (this._bars[e].progress = t / this._value.max);
e < this._labs.length && (this._labs[e].string = String(t));
if (0 == this._arys.length) {
this.unschedule(this._handle);
this._next();
}
};
e.prototype._getValues = function(t, e) {
for (var r, n, a = [], i = Math.abs(e - t), s = t > e ? 1 : -1, c = Math.max(Math.floor(i / 5), 1), l = 0; l < 4 && i > 0; ) {
var u = c * s;
a.unshift(u);
i -= c;
l++;
}
i > 0 && a.unshift(i * s);
var f = [];
try {
for (var _ = o(a), h = _.next(); !h.done; h = _.next()) {
e += h.value;
f.push(e);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
h && !h.done && (n = _.return) && n.call(_);
} finally {
if (r) throw r.error;
}
}
return f;
};
return e;
}(i.default);
r.default = s;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
InfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "cb323mJWvxDm44CiBe5IkcJ", "InfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._delay = 1;
return e;
}
e.prototype.onCreate = function(t) {
var e = this;
this._func = t.func;
this._autoClose = 0 == this.m_ud.getIntegerForKey("MSGBOX_AUTO_CLOSE", 1);
var r = this.seekCompByName(cc.Label, "bg/label");
this._curLab = r;
var n = t.txt;
t.hasOwnProperty("delay") && (this._delay = t.delay);
this._nextString = n;
r.string = n;
n.length < 10 && (this._autoClose = !0);
r._forceUpdateRenderData(!0);
var a = this.seekNodeByName("bg"), i = r.node.getContentSize();
r.node.position = cc.v3(-i.width / 2, i.height / 2 - 4);
i.width += 100;
i.height += 70;
a.setContentSize(i);
var o = this.seekNodeByName("Panel_cancel");
this._curLab.string = "";
this.addTouchEventListener(o, function(t, r) {
if (2 == r) do {
if (e._handle2) {
e._curLab.string += e._nextString;
e.unschedule(e._handle2);
e._handle2 = void 0;
e.autoClose();
break;
}
e.disAutoClose();
e._next();
} while (0);
});
this.addEventListener("SKIP", function() {
e.disAutoClose();
e._next();
});
var s = .02 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.schedule(this._handle2 = function() {
e._curLab.string += e._nextString.substring(0, 1);
e._nextString = e._nextString.substring(1);
if (0 == e._nextString.length) {
e.unschedule(e._handle2);
e._handle2 = null;
e.autoClose();
}
}, s, cc.macro.REPEAT_FOREVER);
};
e.prototype.autoClose = function() {
var t = this;
this._autoClose && this.scheduleOnce(this._handle = function() {
t._handle = null;
t._next();
}, this._delay);
};
e.prototype.disAutoClose = function() {
if (this._handle) {
this.unschedule(this._handle);
this._handle = null;
}
};
e.prototype._next = function() {
this._func && this._func();
this.removeFromParent();
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
Instance: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "f0385K6aDxGAb7tQzzQRIyr", "Instance");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./EngineCfg"), s = t("./Manager"), c = t("./UserDefault"), l = t("./Config"), u = t("./PyManager"), f = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, _ = cc._decorator, h = _.ccclass, p = (_.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.firstIntoHall = !0;
e.m_url = null;
e.m_ver = "1.0.0";
e.m_verCode = 1;
e.m_userData = null;
e.m_configData = null;
e.m_updateData = null;
e.videoInfo = null;
e.raceAward = null;
e.m_R_index = 0;
e.hw_budan = !1;
e.m_lastSeekAdtype = 0;
e.m_projectInfo = null;
e.liuHaiH = 0;
e.m_share_time = 0;
e.m_gameCfg = null;
return e;
}
r = e;
e.prototype.reset = function() {};
e.prototype.onLoadScene = function() {};
e.prototype.replaceScene = function(t, e) {
void 0 === e && (e = null);
if (-1 != t.indexOf("LoginScene") && -1 != s.getManager().getCurScene().m_name.indexOf("LoginScene")) {
s.getManager().addCmd(this, o.CMDS.END_GAME);
return !0;
}
return !1;
};
e.prototype.loadSceneOver = function(t) {
-1 != t.indexOf("LoginScene") && this.reset();
};
e.prototype.getMeff = function(t) {
return s.getManager().m_jsons[l.CONFIG.MEFF].json[t];
};
e.prototype.getExData = function() {
return s.getManager().m_jsons[l.CONFIG.EX_DATA].json;
};
e.prototype.getUpdateMeta = function(t, e) {
var r = s.getManager().m_jsons[l.CONFIG.INDEX_INFO].json;
return r.hasOwnProperty(t) ? String(r[t]) : e;
};
e.prototype.getUpdateInt = function(t, e) {
var r = s.getManager().m_jsons[l.CONFIG.INDEX_INFO].json;
return r.hasOwnProperty(t) ? Number(r[t]) : e;
};
e.prototype.getMeta = function(t, e) {
void 0 === e && (e = void 0);
return this.m_projectInfo.hasOwnProperty(t) ? String(this.m_projectInfo[t]) : e;
};
e.prototype.getMetaInt = function(t, e) {
void 0 === e && (e = 0);
return this.m_projectInfo.hasOwnProperty(t) ? Number(this.m_projectInfo[t]) : e;
};
e.prototype.getHandyScript = function(t) {
return s.getManager().m_jsons[t];
};
e.prototype.userAddGold = function(t) {
var e;
e = 0 == t.indexOf("-") ? r.string_sub(this.m_userData.gold, String(t).substring(1)) : r.string_add(this.m_userData.gold, String(t));
this.setUserGold(e);
};
e.prototype.setUserGold = function(t) {
this.m_userData.gold = t;
s.getManager().dispatchEvent("GOLD_CHANGE", null, !0);
};
e.prototype.runCmd = function(t) {
var e = !0, r = t[1];
if (r == l.EX_CMDS.TOAST) s.getManager().cmdToast(t[2]); else if (r == l.EX_CMDS.EVENT) s.getManager().dispatchEvent(t[2], t[3], t[4]); else if (r == l.EX_CMDS.CTRL_TCP) {
var n = s.getManager().getCurScene().m_tcp;
n && n.setGameingState(!0);
} else e = !1;
return e;
};
e.prototype.cmdToast = function(t) {
var e = s.getManager().getCurScene();
e && (e.hasLayer(r.LAYER.ToastLayer) ? e.getLayer(r.LAYER.ToastLayer).createItem(t) : s.getManager().addLayer(r.LAYER.ToastLayer, t));
};
e.prototype.addLayer = function(t, e, r) {
void 0 === e && (e = null);
void 0 === r && (r = !1);
var n = s.getManager().getCurScene();
n && n.addLayer(t, e, r);
};
e.prototype.releaseSelf = function() {
this.reset();
};
e.prototype.removeLayer = function(t) {
s.getManager().getCurScene().removeLayer(t);
};
e.prototype.onInitLayer = function() {};
e.nums = function(t) {
var e = 0;
for (var r in t) e++;
return e;
};
e.date_format = function(t, e) {
var r = new Date(1e3 * Number(e)), n = function(t) {
return (t < 10 ? "0" : "") + t;
};
return t.replace(/yyyy|MM|dd|HH|mm|ss/g, function(t) {
switch (t) {
case "yyyy":
return n(r.getFullYear());

case "MM":
return n(r.getMonth() + 1);

case "mm":
return n(r.getMinutes());

case "dd":
return n(r.getDate());

case "HH":
return n(r.getHours());

case "ss":
return n(r.getSeconds());
}
});
};
e.prototype.loginSuccess = function() {};
e.prototype.callPyScript = function(t, e, r) {
var n = this._commonPyScript;
for (var a in e) n.add_var(a, e[a]);
n.call(t, r);
for (;n.running(); ) n.run();
var i = n.stackTop();
n.reset();
return i;
};
e.prototype.onInit = function(t) {
var e = this;
this.m_gameCfg = s.getManager().m_jsons[l.CONFIG.GAME_CFG].json;
this._commonPyScript = new u.default(void 0);
this._commonPyScript.loadBin(s.getManager().commonPyScript);
var n = c.default.getInstance().getIntegerForKey("GAME_SPEED", 0);
0 != n && cc.director.getScheduler().setTimeScale(1 + n);
if ("undefined" != typeof jsb && jsb.fileUtils) this.m_projectInfo = JSON.parse(jsb.fileUtils.getStringFromFile("assets/info.json")); else {
var a = s.getManager().m_jsons[l.CONFIG.INDEX_INFO];
this.m_projectInfo = a && a.json ? a.json : {};
}
this.m_url = this.getHttpUrlByChannelName();
this.m_ver = this.getMeta("versionName");
cc.macro.ENABLE_MULTI_TOUCH = !0;
var i = {};
i[r.LAYER.ProgressLayer[1]] = t[0];
i[r.LAYER.ToastLayer[1]] = t[1];
i[r.LAYER.LoadLayer[1]] = t[2];
s.getManager()._pushLoadRes(i);
s.getManager().addEventListener("HTTP_SHOW_LOADING", this, function(t) {
t ? s.getManager().addLayer(r.LAYER.LoadLayer) : e.removeLayer(r.LAYER.LoadLayer);
});
s.getManager().addEventListener("KEYCODE_BACK", this, function() {
s.getManager().getCurScene().onBack();
});
return l.STAGE.WELCOME;
};
e.prototype.setIncome = function(t) {
this.m_userData.income = t;
};
e.prototype.setLevelUp = function(t) {
t = Math.max(1, Number(t));
if (this.m_userData.level != t) {
this.m_userData.level = t;
s.getManager().dispatchEvent("USER_LEVEL_UP", t);
}
};
e.prototype.getHttpUrlByChannelName = function() {
return "http://120.24.20.103:8083/api.php";
};
e.prototype.onSendUrl = function(t, e) {
null == e.ignore_ver && (t.ver = this.m_ver);
if (this.m_userData) {
t.uid = this.m_userData.id;
this.m_userData.skey || (void 0)();
t.skey = this.m_userData.skey;
}
};
e.moneyFormat = function(t) {
var e = String(t), r = e.length;
r > 9 ? e = e.substring(0, r - 8) + "." + e.substring(r - 8, 1) + "亿" : r > 6 && (e = e.substring(0, r - 4) + "." + e.substring(r - 4, 1) + "万");
return e;
};
e.glodConverToString = function(t) {
var e, r;
if (t.length < 4) return t;
var n = String(t), a = n = n.trim(), i = n.length, o = !1;
try {
for (var s = f([ [ 45, 42, "j" ], [ 42, 39, "i" ], [ 39, 36, "h" ], [ 36, 33, "g" ], [ 33, 30, "f" ], [ 30, 27, "e" ], [ 27, 24, "d" ], [ 24, 21, "c" ], [ 21, 18, "b" ], [ 18, 15, "a" ], [ 15, 12, "T" ], [ 12, 9, "B" ], [ 9, 6, "M" ], [ 6, 3, "K" ] ]), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
if (i > l[1]) {
var u = i - l[1];
a = n.substring(0, u) + "." + n.substring(u, 1) + l[2];
o = !0;
break;
}
if (o) break;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
return a;
};
e.string_percent = function(t, e) {
var r = 0;
do {
if (Math.max(e.length, t.length) < 10) {
r = Number(t) / Number(e);
break;
}
var n = e.length - t.length;
if (n > 2) break;
if (n < 0) {
r = 100;
break;
}
n = Math.min(e.length, t.length) - 3;
r = Number(t.substring(0, t.length - n)) / Number(e.substring(0, e.length - n));
} while (0);
return r;
};
e.string_cmp = function(t, e) {
var r = 0;
do {
t = this.remove_left_zero(String(t).trim());
e = this.remove_left_zero(String(e).trim());
var n = t.length, a = n - e.length;
if (0 != a) {
r = a;
break;
}
for (var i = 0; i < n; i++) {
var o = Number(t.charAt(i)), s = Number(e.charAt(i));
if (o != s) {
0 != (a = o - s) && (r = a);
break;
}
}
} while (0);
return r;
};
e.string_sub = function(t, e) {
var r = this.string_cmp(t, e);
if (0 == r) return "0";
t = this.remove_left_zero(String(t).trim());
e = this.remove_left_zero(String(e).trim());
var n = r < 0;
if (n) {
var a = t;
t = e;
e = a;
}
for (var i = "", o = t.length, s = e.length, c = Math.max(o, s), l = 1, u = 0; u < c; u++) {
var f = 0;
u < o && (f = Number(t.charAt(o - (u + 1))));
var _ = 0;
u < s && (_ = Number(e.charAt(s - (u + 1))));
var h = f - _ - (1 == l ? 0 : 1);
0 == (l = h < 0 ? 0 : 1) && (h += 10);
i = h + i;
}
i = this.remove_left_zero(i);
n && (i = "-" + i);
return i;
};
e.remove_left_zero = function(t) {
for (var e = 0, r = 0; r < t.length && "0" == t.charAt(r); r++) e++;
e > 0 && (t = t.substring(e));
return t;
};
e.string_add = function(t, e) {
t = this.remove_left_zero(String(t).trim());
e = this.remove_left_zero(String(e).trim());
for (var r = "", n = t.length, a = e.length, i = Math.max(n, a), o = 0, s = 0; s < i; s++) {
var c = 0;
s < n && (c = Number(t.charAt(n - (s + 1))));
var l = 0;
s < a && (l = Number(e.charAt(a - (s + 1))));
var u = c + l + o;
o = u >= 10 ? 1 : 0;
r = (u %= 10) + r;
}
1 == o && (r = "1" + r);
return r;
};
e.prototype.getClip = function() {
return "";
};
e.prototype.encodeName = function(t) {
return t.substring(1, t.length - 1);
};
e.prototype.parseName = function(t, e, r) {
void 0 === r && (r = !0);
if (!e || t < 1) return "";
for (var n = e.length, a = 0, i = 0; a < n && t > 0 && !(t < (i = e.charCodeAt(a) < 256 ? 1 : 2)); ) {
t -= i;
a++;
}
var o = e.substring(0, a);
a < n && r && (o += "...");
return o;
};
e.prototype.createTime = function(t, e, r) {
void 0 === r && (r = null);
r ? this.scheduleOnce(t, e) : this.schedule(t, e, cc.macro.REPEAT_FOREVER, 0);
return t;
};
e.prototype.removeTime = function(t) {
this.unschedule(t);
};
e.prototype.morningTime = function(t) {
return t - (t + 28800) % 86400;
};
e.prototype.addEvent = function(t, e, r, n, a, i) {
void 0 === n && (n = null);
void 0 === a && (a = "cc.Button");
void 0 === i && (i = "clickEvents");
var o = new cc.Component.EventHandler();
o.target = t.node;
o.component = t.name.match("<(.*)>")[1];
o.handler = r;
o.customEventData = n;
var s = e.getComponent(a);
s || (void 0)();
s[i].push(o);
};
e.range = function(t, e, r) {
return Math.max(e, Math.min(t || 0, r));
};
e.prototype.toHall = function(t) {
void 0 === t && (t = 0);
this.replaceScene(l.STAGE.HALL_SCENE);
};
e.prototype.playGameCount = function() {};
e.prototype.getPackageVerCode = function() {
var t = c.default.getInstance().getStringForKey("packageVersionCode", "");
0 == t.length && (t = this.getMeta("versionCode"));
return t;
};
e.prototype.getGameInfoByVid = function(t) {
var e, r, n = {};
for (var a in this.m_gameCfg) {
var i = this.m_gameCfg[a];
for (var o in i) {
var s = i[o];
if (s.hasOwnProperty("vid")) {
var c = s.vid;
try {
for (var l = (e = void 0, f(c)), u = l.next(); !u.done; u = l.next()) if (u.value == t) {
n.vid = t;
n.nick = s.nick;
n.type = a;
for (var _ in i) null == i[_].vid && (n[_] = i[_]);
return n;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
u && !u.done && (r = l.return) && r.call(l);
} finally {
if (e) throw e.error;
}
}
}
}
}
return null;
};
e.prototype.getFrontPath = function(t) {
var e = t.lastIndexOf("/");
return -1 == e ? null : t.slice(0, e);
};
e.sort = function(t, e) {
for (var r = 0; r < t.length - 1; r++) for (var n = r + 1; n < t.length; n++) if (!e(t[r], t[n])) {
var a = t[r];
t[r] = t[n];
t[n] = a;
}
};
e.stringInsert = function(t, e, r) {
var n = "";
e > 0 && (n = t.substring(0, e));
var a = "";
e < t.length && (a = t.substring(e, t.length));
return n + r + a;
};
e.stringRemove = function(t, e, r) {
var n = "";
e > 0 && (n = t.substring(0, e));
var a = "";
r < t.length && (a = t.substring(r, t.length));
return n + a;
};
e.format = function(t) {
for (var e = [], r = 1; r < arguments.length; r++) e[r - 1] = arguments[r];
return this.format2(t, e);
};
e.format2 = function(t, e) {
for (var r = 0, n = 0; ;) {
var a = t.indexOf("%", n);
if (-1 == a) break;
for (var i = 0, o = void 0, s = "%"; !((a += 1) >= t.length); ) {
var c = t.charCodeAt(a);
if (!(c >= 50 && c <= 57)) {
if (100 == c) o = String(e[r++]); else {
if (115 != c) break;
o = e[r++];
}
s += t[a];
break;
}
s += t[a];
i = c - 48;
}
if (o) {
for (;o.length < i; ) o = "0" + o;
t = t.replace(s, o);
} else n = a + 1;
}
return t;
};
e.prototype.PrefixInteger = function(t, e) {
return (Array(e).join("0") + t).slice(-e);
};
e.concat = function(t, e) {
var r, n;
void 0 === e && (e = null);
var a = "", i = !0;
try {
for (var o = f(t), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
i ? i = !1 : e && (a += e);
a += c;
}
} catch (t) {
r = {
error: t
};
} finally {
try {
s && !s.done && (n = o.return) && n.call(o);
} finally {
if (r) throw r.error;
}
}
return a;
};
e.prototype.getVidByMoney = function(t) {
if (!this.m_configData.RoomInfo) return 0;
var e = t % 10, r = t - e, n = -1;
e = Math.max(1, Math.min(3, e));
do {
if (this.m_configData.RoomInfo[e - 1].min_money <= this.m_userData.money && this.m_configData.RoomInfo[e - 1].max_money >= this.m_userData.money) {
n = e;
break;
}
for (var a in this.m_configData.RoomInfo) {
var i = this.m_configData.RoomInfo[a];
if (i.min_money <= this.m_userData.money && this.m_userData.money <= i.max_money) {
n = Number(a) + 1;
break;
}
}
} while (0);
return -1 == n ? 0 : r + n;
};
e.prototype.setButtonState = function(t, e) {
var r, n;
try {
for (var a = f(t.children), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
o.getComponent(cc.Sprite) && o.getComponent(cc.Sprite).setMaterial(0, e);
o.getComponent(cc.Label) && o.getComponent(cc.Label).setMaterial(0, e);
o.childrenCount > 0 && this.setButtonState(o, e);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
};
e.prototype.channelName = function() {
return this.getMeta("CHANNEL_NAME");
};
e.prototype.isSpecialChannel = function() {
var t = this.channelName();
return "huawei" == t || "xiaomi" == t || "oppo" == t || "vivo" == t;
};
var r;
e.LAYER = {
ProgressLayer: [ 100, "Global/scene/ProgressLayer" ],
ToastLayer: [ 102, "Global/scene/ToastLayer" ],
LoadLayer: [ 103, "Global/scene/LoadLayer" ],
LoadGameLayer: [ 107, "Global/scene/LoadGameLayer" ],
MagicLayer: [ 108, "Global/scene/MagicLayer" ],
PropertyLayer: [ 109, "Global/scene/PropertyLayer" ],
ItemLayer: [ 110, "Global/scene/ItemLayer" ],
TerrainLayer: [ 111, "Global/scene/TerrainLayer" ],
InfoLayer: [ 112, "Global/scene/InfoLayer" ],
ItemUpgradeLayer: [ 113, "Global/scene/ItemUpgradeLayer" ],
SaveLayer: [ 114, "Global/scene/SaveLayer" ],
MsgBox: [ 115, "Global/scene/MsgBox" ],
ChooseLayer: [ 116, "Global/scene/ChooseLayer" ],
MsgBox2: [ 117, "Global/scene/MsgBox2" ],
MsgBox3: [ 118, "Global/scene/MsgBox3" ],
TreasureLayer: [ 119, "Global/scene/TreasureLayer" ],
SettingLayer: [ 121, "Global/scene/SettingLayer" ],
ForcesListLayer: [ 122, "Global/scene/ForcesListLayer" ],
UnitInfoLayer: [ 123, "Global/scene/UnitInfoLayer" ],
MsgBox4: [ 116, "Global/scene/MsgBox4" ]
};
return r = i([ h ], e);
}(cc.Component));
r.default = p;
cc._RF.pop();
}, {
"./Config": "Config",
"./EngineCfg": "EngineCfg",
"./Manager": "Manager",
"./PyManager": "PyManager",
"./UserDefault": "UserDefault"
} ],
ItemLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "845bc58mI9LULr34I9B8TeP", "ItemLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Model"), l = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, u = cc._decorator, f = u.ccclass, _ = u.property, h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = [];
return e;
}
e.prototype.onCreate = function(t) {
var e, r, n, a, i = this;
this._setBg("bg1");
this.addTouchEventListener(this.seekNodeByName("Panel_cancel"), this._onCloseClick.bind(this));
var o = this.seekNodeByName("bg1");
this.addTouchEventListener(this.seekNodeByName("button", o), this._onCloseClick.bind(this));
var u = t.category() <= s.ITEM_CATEGORY.AUXILIARY ? String(t.lv()) : "---", f = "", _ = t.intro_add_attr();
_ && (f += _);
var h = t.intro_skills();
if (h) {
h = h.replace(/\$\{temp\}/g, "0");
f.length > 0 && (f += "\n\n");
f += h;
}
f += "\n\n<条件>:\n" + t.intro_skill();
var p = [ t.name(), u, t.name_property(), -1 == t.price() ? "---" : t.price(), f, t.intro() ], d = 0;
try {
for (var y = l([ "label0", "label1", "bg0/label0", "bg0/label1", "bg1/scrollview/view/content/label", "bg2/scrollview/view/content/label" ]), v = y.next(); !v.done; v = y.next()) {
var A = v.value;
this.seekCompByName(cc.Label, A, o).string = String(p[d++]);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
v && !v.done && (r = y.return) && r.call(y);
} finally {
if (e) throw e.error;
}
}
if (t.category() <= s.ITEM_CATEGORY.AUXILIARY) {
var T = c.default.EXP_LIMIT, m = t.exp();
this.seekCompByName(cc.ProgressBar, "bar", o).progress = m / T;
var E = this.seekCompByName(cc.Label, "bar/label1", o), I = m == T;
E.string = I ? "MAX" : m + "/" + T;
I && (E.node.color = cc.color(0, 0, 192));
} else try {
for (var g = l([ "label_1", "label_2", "bar", "label1" ]), b = g.next(); !b.done; b = g.next()) {
var N = b.value;
this.seekNodeByName(N, o).active = !1;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
b && !b.done && (a = g.return) && a.call(g);
} finally {
if (n) throw n.error;
}
}
this.loadByUrl(function(t) {
t.err || (i.seekCompByName(cc.Sprite, "bg4/icon", o).spriteFrame = t.ret);
}, "Global/texture/Item/" + t.icon() + "-1", cc.SpriteFrame);
for (var L = t.canEquipArmClass(), S = cc.color(0, 0, 0), U = cc.color(80, 80, 80), O = c.default.instance().allArmExData(), M = Math.floor((O.length + 2) / 3), C = String(s.ARM_ATTR_NAME.FORCES_NAME), R = 0; R < M; R++) {
var P = void 0;
R < 2 ? P = this.item[R] : (P = cc.instantiate(this.item[R % 2])).parent = this.item[0].parent;
for (var x = 0; x < 3; x++) {
var k = 3 * R + x, w = this.seekCompByName(cc.Label, "label" + x, P);
if (k < O.length) {
var G = O[k], B = !1;
L && ((B = L.has(k)) || (B = L.has(-1)));
w.node.color = B ? S : U;
w.string = G[C];
} else w.string = "";
}
}
};
e.prototype._onCloseClick = function(t, e) {
2 == e && this.removeFromParent();
};
i([ _(cc.Node) ], e.prototype, "item", void 0);
return i([ f ], e);
}(o.default);
r.default = h;
cc._RF.pop();
}, {
"./Config": "Config",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
ItemStore: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "c7596L6DilOGKtikSpHTFZU", "ItemStore");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = t("./Config"), a = t("./Item"), i = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, o = function() {
function t() {
this._contain = {};
}
t.prototype.save = function(t) {
var e, r;
for (var a in this._contain) {
var o = this._contain[a];
if (o.category != n.ITEM_CATEGORY.PROPERTY) {
var s = o.items;
try {
for (var c = (e = void 0, i(s)), l = c.next(); !l.done; l = c.next()) {
var u = l.value;
f = [];
u.save(f);
t.push(f);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
l && !l.done && (r = c.return) && r.call(c);
} finally {
if (e) throw e.error;
}
}
} else {
var f = [];
o.item.save(f);
t.push(f);
}
}
};
t.prototype.allItem = function(t) {
var e, r, a = [];
for (var o in this._contain) {
var s = this._contain[o], c = s.category, l = 0;
switch (c) {
case n.ITEM_CATEGORY.WEAPONS:
l |= n.ITEM_CATEGORY_FLAG.WEAPONS;
break;

case n.ITEM_CATEGORY.ARMOR:
l |= n.ITEM_CATEGORY_FLAG.ARMOR;
break;

case n.ITEM_CATEGORY.AUXILIARY:
l |= n.ITEM_CATEGORY_FLAG.AUXILIARY;
break;

case n.ITEM_CATEGORY.PROPERTY:
l |= n.ITEM_CATEGORY_FLAG.PROPERTY;
}
if (0 != (t & l)) if (c == n.ITEM_CATEGORY.PROPERTY) a.push(s.item); else {
var u = s.items;
try {
for (var f = (e = void 0, i(u)), _ = f.next(); !_.done; _ = f.next()) {
var h = _.value;
a.push(h);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
_ && !_.done && (r = f.return) && r.call(f);
} finally {
if (e) throw e.error;
}
}
}
}
return a;
};
t.createWithData = function(e) {
var r, n, o = new t();
try {
for (var s = i(e), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
o.push(a.default.createWithData(l));
}
} catch (t) {
r = {
error: t
};
} finally {
try {
c && !c.done && (n = s.return) && n.call(s);
} finally {
if (r) throw r.error;
}
}
return o;
};
t.prototype.delById = function(t) {
var e = String(t);
if (this._contain.hasOwnProperty(e)) if (this._contain[e].category == n.ITEM_CATEGORY.PROPERTY) delete this._contain[e]; else {
var r = this._contain.items;
r.pop();
r.length < 1 && delete this._contain[e];
}
};
t.prototype.del = function(t) {
var e, r, a = String(t.id());
if (this._contain.hasOwnProperty(a)) {
var o = this._contain[a];
if (o.category == n.ITEM_CATEGORY.PROPERTY) delete this._contain[a]; else {
var s = o.items, c = 0;
try {
for (var l = i(s), u = l.next(); !u.done; u = l.next()) {
if (u.value == t) {
s.splice(c, 1);
break;
}
c++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
u && !u.done && (r = l.return) && r.call(l);
} finally {
if (e) throw e.error;
}
}
s.length < 1 && delete this._contain[a];
}
}
};
t.prototype.countItem1 = function(t) {
var e = 0;
do {
var r = String(t);
if (!this._contain.hasOwnProperty(r)) break;
var a = this._contain[r];
if (a.category <= n.ITEM_CATEGORY.AUXILIARY) {
e = a.items.length;
break;
}
e = a.item.count();
} while (0);
return e;
};
t.prototype.hasProperty = function() {
var t = !1;
for (var e in this._contain) if (this._contain[e].category == n.ITEM_CATEGORY.PROPERTY) {
t = !0;
break;
}
return t;
};
t.prototype.push = function(t) {
do {
if (!t) break;
var e = String(t.id()), r = t.category(), a = r == n.ITEM_CATEGORY.PROPERTY;
if (!this._contain.hasOwnProperty(e)) {
this._contain[e] = a ? {
category: r,
item: t
} : {
category: r,
items: [ t ]
};
break;
}
var i = this._contain[e];
if (r == n.ITEM_CATEGORY.PROPERTY) {
i.item.addCount(t.count());
break;
}
i.items.push(t);
} while (0);
};
t.prototype.remove = function(t) {
var e, r;
do {
var a = String(t.id());
if (!this._contain.hasOwnProperty(a)) break;
var o = this._contain[a];
if (o.category == n.ITEM_CATEGORY.PROPERTY) {
(t = o.item).addCount(-1);
t.count() < 1 && delete this._contain[a];
} else {
var s = o.items, c = 0;
try {
for (var l = (e = void 0, i(s)), u = l.next(); !u.done; u = l.next()) {
if (u.value == t) {
s.splice(c, 1);
break;
}
c++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
u && !u.done && (r = l.return) && r.call(l);
} finally {
if (e) throw e.error;
}
}
s.length < 1 && delete this._contain[a];
}
} while (0);
};
t.prototype.item = function(t, e) {
var r, a, o;
void 0 === e && (e = 0);
do {
var s = String(t);
if (!this._contain.hasOwnProperty(s)) break;
var c = this._contain[s];
if (c.category == n.ITEM_CATEGORY.PROPERTY) o = c.item; else {
var l = c.items;
l.sort(function(t, e) {
return e.lv() - t.lv();
});
try {
for (var u = (r = void 0, i(l)), f = u.next(); !f.done; f = u.next()) {
var _ = f.value;
if (!(e > 0 && _.lv() > e)) {
o = _;
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
f && !f.done && (a = u.return) && a.call(u);
} finally {
if (r) throw r.error;
}
}
}
} while (0);
return o;
};
return t;
}();
r.default = o;
cc._RF.pop();
}, {
"./Config": "Config",
"./Item": "Item"
} ],
ItemUpgradeLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "784bcVRqyFDhYIHUdstEsRj", "ItemUpgradeLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Item"), c = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, l = cc._decorator, u = l.ccclass, f = (l.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e, r, n, a, i = this;
this._setBg("bg");
this._func = t.func;
for (var o = t.name, l = t.item, u = [ l.name(), l.lv(), o ], f = 0; f < 3; f++) this.seekCompByName(cc.Label, "bg/label" + f).string = String(u[f]);
do {
var _ = this.seekCompByName(cc.Label, "bg/scrollview/view/content/label"), h = t.value, p = h[0], d = h[1];
if (null == p || null == d) {
_.string = "";
break;
}
var y = {};
try {
for (var v = (e = void 0, c(p)), A = v.next(); !A.done; A = v.next()) {
var T = A.value;
y[String(T.i)] = T;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
A && !A.done && (r = v.return) && r.call(v);
} finally {
if (e) throw e.error;
}
}
var m = {};
try {
for (var E = (n = void 0, c(d)), I = E.next(); !I.done; I = E.next()) {
T = I.value;
m[String(T.i)] = T;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
I && !I.done && (a = E.return) && a.call(E);
} finally {
if (n) throw n.error;
}
}
for (var g in y) if (m.hasOwnProperty(g)) {
m[g].v -= y[g].v;
0 == m[g].v && delete m[g];
}
var b = [];
for (var g in m) b.push(m[g]);
_.string = s.default.introAddAttr(b);
} while (0);
this._handle = this._callback.bind(this);
this.loadByUrl(function(t) {
t.err || (i.seekCompByName(cc.Sprite, "bg/box2/item").spriteFrame = t.ret);
}, "Global/texture/Item/" + l.icon() + "-1", cc.SpriteFrame);
var N = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(N, function(t, e) {
2 == e && i._handle();
});
this.scheduleOnce(this._handle, 3);
};
e.prototype._callback = function() {
this._func && this._func();
this.unschedule(this._handle);
this.removeFromParent();
};
return i([ u ], e);
}(o.default));
r.default = f;
cc._RF.pop();
}, {
"./Item": "Item",
"./UILayer": "UILayer"
} ],
Item: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "16c587q119NL6214nNYxdYh", "Item");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = t("./Manager"), a = t("./Config"), i = t("./Instance"), o = t("./Model"), s = t("./Unit"), c = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, l = function() {
function t(t, e, r) {
void 0 === e && (e = -1);
void 0 === r && (r = 1);
this._id = 0;
this._count = 0;
this._lv = 1;
this._exp = 0;
this._skills = [];
this._id = t;
this._count = r;
e < 1 && (e = s.default.countEquipLevel(o.default.instance().averageLv()));
this._lv = i.default.range(e, 1, this.maxLV());
this._lv == this.maxLV() && (this._exp = o.default.EXP_LIMIT);
this._update();
}
t.prototype.addCount = function(t) {
this._count += t;
};
t.prototype.count = function() {
return this._count;
};
t.prototype.save = function(t) {
t.push(this._id);
t.push(this._count);
t.push(this._lv);
t.push(this._exp);
};
t.prototype.effsound_XuLi = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.XULI_EFFECT);
};
t.createWithData = function(e) {
var r = new t(e[0], e[2], e[1]);
r._exp = e[3];
return r;
};
t.prototype.setExp = function(t) {
this._exp = i.default.range(t, 0, o.default.EXP_LIMIT);
};
t.prototype.id = function() {
return this._id;
};
t.prototype.name = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.NAME);
};
t.prototype.sellPrice = function() {
var t = -1;
do {
var e = this.price();
if (-1 == e) break;
t = Math.floor(.75 * e) * this._lv;
} while (0);
return t;
};
t.prototype.price = function() {
var t = -1;
do {
var e = o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.PRICE);
if (null == e) break;
t = 100 * e;
} while (0);
return t;
};
t.prototype.skills = function() {
return this._skills;
};
t.prototype.name_skills = function() {
var t, e, r;
do {
var n = this.skills();
if (!n || n.length < 1) break;
r = "";
try {
for (var a = (t = void 0, c(n)), i = a.next(); !i.done; i = a.next()) r += "【" + i.value.name + "】";
} catch (e) {
t = {
error: e
};
} finally {
try {
i && !i.done && (e = a.return) && e.call(a);
} finally {
if (t) throw t.error;
}
}
} while (0);
return r;
};
t.prototype.intro_skills = function() {
var t, e, r;
do {
if (!this._skills || this._skills.length < 1) break;
r = "";
try {
for (var n = (t = void 0, c(this._skills)), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
r += "【" + i.name + "】\n※ " + i.intro + "\n";
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
r = r.substring(0, r.length - 1);
} while (0);
return r;
};
t.prototype.icon = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.ICON) + 1;
};
t.prototype.equipType = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.TYPE);
};
t.introAddAttr = function(t) {
var e, r, n;
void 0 === t && (t = void 0);
do {
if (!t) break;
n = "";
try {
for (var a = (e = void 0, c(t)), i = a.next(); !i.done; i = a.next()) {
var s = i.value;
n += o.default.instance().unitAttrName(s.i) + " +" + s.v + "\n";
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
n = n.substring(0, n.length - 1);
} while (0);
return n;
};
t.prototype.intro_add_attr = function() {
return t.introAddAttr(this._attrs2);
};
t.prototype.attrs = function() {
return this._attrs2;
};
t.prototype.intro_skill = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.SKILL_INTRO) || "无";
};
t.prototype.equipTypeName = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.CLASS_NAME);
};
t.prototype.category = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.CATEGORY);
};
t.prototype.canEquipArmClass = function() {
var t, e, r;
do {
if (this.category() > a.ITEM_CATEGORY.AUXILIARY) break;
r = new Set();
var n = o.default.instance().allArmData(), i = new Set(), s = String(a.ARM_ATTR_NAME.ARM_BELONG), l = 0;
try {
for (var u = (t = void 0, c(n)), f = u.next(); !f.done; f = u.next()) {
var _ = f.value[s];
if (!i.has(_)) {
i.add(_);
this.armCanEquip(l) && r.add(_);
}
l++;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
f && !f.done && (e = u.return) && e.call(u);
} finally {
if (t) throw t.error;
}
}
} while (0);
return r;
};
t.prototype.armCanEquip = function(t) {
var e = !1;
switch (this.category()) {
case a.ITEM_CATEGORY.WEAPONS:
case a.ITEM_CATEGORY.ARMOR:
var r = o.default.instance().armData(t, a.ARM_ATTR_NAME.CAN_EQUIP);
if (!r) break;
var n = this.equipType();
e = -1 != r.indexOf(n);
break;

case a.ITEM_CATEGORY.AUXILIARY:
var i = o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.EQUIP_ARM);
if (i) {
var s = o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.EQUIP_FLAG) || !1, c = o.default.instance().armData(t, a.ARM_ATTR_NAME.ARM_BELONG);
e = -1 != i.indexOf(c);
s && (e = !e);
break;
}
e = !0;
}
return e;
};
t.prototype.exp = function() {
return this._exp;
};
t.prototype.maxLV = function() {
this._max_lv || (this._max_lv = o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.MAX_LV));
return this._max_lv;
};
t.prototype.canEquipLv = function() {
var t = o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.PHASE);
null == t && (t = 0);
return 3 * t + this.lv() - 1;
};
t.prototype.canAddExp = function() {
return this.lv() < this.maxLV();
};
t.prototype._addExp = function(t) {
var e = !1;
do {
if (!this.canAddExp()) break;
this.setExp(this.exp() + t);
if (this.exp() < o.default.EXP_LIMIT) break;
if (!(e = this.setLevel(this.lv() + 1))) break;
if (this.lv() >= this.maxLV()) break;
this.setExp(0);
} while (0);
return e;
};
t.prototype.lv = function() {
return this._lv;
};
t.prototype.setLevel = function(t) {
var e = !1;
do {
if (0 == (t = i.default.range(t, 1, this.maxLV())) - this.lv()) break;
this._lv = t;
this._update();
e = !0;
} while (0);
return e;
};
t.prototype._update = function() {
var t, e;
this._skills = void 0;
this._attrs2 = void 0;
do {
var r = o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.FUNCTION);
if (!r) break;
var i = n.getManager().callPyScript(r, {
model: o.default.instance()
}, [ this ]);
if (i.hasOwnProperty("skills")) {
var s = i.skills, l = [];
try {
for (var u = (t = void 0, c(s)), f = u.next(); !f.done; f = u.next()) {
var _ = f.value, h = {}, p = o.default.instance().getSkill(_.i);
for (var d in p) h[d] = p[d];
for (var d in _) h[d] = _[d];
o.default.instance().skillIntroProcess(h);
l.push(h);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
f && !f.done && (e = u.return) && e.call(u);
} finally {
if (t) throw t.error;
}
}
this._skills = l;
}
i.hasOwnProperty("attrs") && (this._attrs2 = i.attrs);
} while (0);
};
t.prototype.name_property = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.CLASS_NAME);
};
t.prototype.intro = function() {
return o.default.instance().itemData(this._id, a.ITEM_ATTR_NAME.INTRO);
};
t.prototype.intro_attr_skill = function() {
var t = "", e = this.intro_add_attr();
e && (t += e + "\n");
(e = this.name_skills()) && (t += e + "\n");
var r = t.length;
r > 0 && (t = t.substring(0, r - 1));
return t;
};
return t;
}();
r.default = l;
cc._RF.pop();
}, {
"./Config": "Config",
"./Instance": "Instance",
"./Manager": "Manager",
"./Model": "Model",
"./Unit": "Unit"
} ],
JSEvent: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "a3bb50z+4FKDanrYHheQ5NM", "JSEvent");
var n = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var a = t("./Manager"), i = t("./Tool"), o = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, s = cc._decorator, c = s.ccclass, l = (s.property, function() {
function t() {
this.m_events = {};
this.m_cmds = [];
this.m_count = 0;
}
e = t;
t.getInstance = function() {
e.m_instance || (e.m_instance = new e());
return e.m_instance;
};
t.destoryInstance = function() {
e.m_instance = null;
};
t.prototype.dispatchEvent = function(t, e, r, n) {
var i, s;
void 0 === r && (r = !0);
void 0 === n && (n = !1);
if (r) {
var c = String(t), l = this.m_events[c];
if (l) {
try {
for (var u = o(l), f = u.next(); !f.done; f = u.next()) {
var _ = f.value;
if (_[1]) try {
_[1](e);
} catch (t) {
a.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
}
} catch (t) {
i = {
error: t
};
} finally {
try {
f && !f.done && (s = u.return) && s.call(u);
} finally {
if (i) throw i.error;
}
}
for (var h = l.length - 1; h >= 0; h--) l[h][3] && l.splice(h, 1);
0 == l.length && delete this.m_events[c];
}
n && delete this.m_events[c];
} else this.m_cmds.push([ t, e, n ]);
};
t.prototype.addEventListener = function(t, e, r, n) {
void 0 === n && (n = !1);
var a = String(t), i = this.m_events[a];
if (!i) {
i = [];
this.m_events[a] = i;
}
var o = this.getNextIdx();
i.push([ e, r, o, n ]);
this._changeN(!0);
return o;
};
t.prototype.removeEventListenerByTarget = function(t) {
var e, r, n = [];
for (var a in this.m_events) {
for (var i = (l = this.m_events[a]).length - 1; i >= 0; i--) if (l[i][0] == t) {
l.splice(i, 1);
this._changeN(!1);
break;
}
l.length < 1 && n.push(a);
}
try {
for (var s = o(n), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
delete this.m_events[l];
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
};
t.prototype.removeEventListener = function(t) {
t = String(t);
for (var e in this.m_events) for (var r = this.m_events[e], n = 0; n < r.length; n++) {
var a = r[n];
if (t.endsWith(a[2])) {
r.splice(n, 1);
this._changeN(!1);
return;
}
}
};
t.prototype.process = function() {
for (var t; this.m_cmds.length > 0; ) {
t = this.m_cmds.shift();
this.dispatchEvent(t[0], t[1], !0, t[2]);
}
};
t.prototype._changeN = function(t) {
this.m_count = this.m_count + (t ? 1 : -1);
1 == this.m_count ? a.getManager().addToProcess(this) : 0 == this.m_count && a.getManager().removeProcess(this);
};
t.prototype.getNextIdx = function() {
for (var t, e; ;) {
var r = i.default.random(0, 1e4) + "-" + i.default.random(0, 1e4), n = !1;
for (var a in this.m_events) {
if (r.endsWith(a)) {
n = !0;
break;
}
var s = this.m_events[a];
try {
for (var c = (t = void 0, o(s)), l = c.next(); !l.done; l = c.next()) {
var u = l.value;
if (r.endsWith(u[2])) {
n = !0;
break;
}
}
} catch (e) {
t = {
error: e
};
} finally {
try {
l && !l.done && (e = c.return) && e.call(c);
} finally {
if (t) throw t.error;
}
}
if (n) break;
}
if (!n) return r;
}
};
var e;
t.m_instance = null;
return e = n([ c ], t);
}());
r.default = l;
cc._RF.pop();
}, {
"./Manager": "Manager",
"./Tool": "Tool"
} ],
LoadGameLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "592f6C+FgpHgKHhzzyF/Efy", "LoadGameLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./UserDefault"), c = t("./Config"), l = t("./Instance"), u = t("./Model"), f = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, _ = cc._decorator, h = _.ccclass, p = _.property, d = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = null;
e.imgs = [];
return e;
}
e.prototype.onCreate = function() {
var t, e, r = this;
this._setBg("bg1");
for (var n = s.default.getInstance(), a = [], i = 0; i < 21; i++) {
var o = n.getStringForKey("save" + i, "");
if (o.length < 1) a.push({
index: i + 1,
time: 0
}); else {
(v = JSON.parse(o)).index = i;
a.push(v);
}
}
a.sort(function(t, e) {
return e.time - t.time;
});
var _ = !0, h = function(t) {
var e, n = t.index;
if (_) {
_ = !1;
e = p.item;
} else (e = cc.instantiate(p.item)).parent = p.item.parent;
e.tag2 = n;
var a = p.seekCompByName(cc.Label, "label0", e), i = String(n + 1);
i.length < 2 && (i = " " + i);
a.string = "No." + i;
var o = p.seekCompByName(cc.Label, "label1", e), f = p.seekCompByName(cc.Label, "label2", e), h = t.hasOwnProperty("name"), d = h ? cc.color(0) : cc.color(9605778);
a.node.color = d;
o.node.color = d;
f.node.color = d;
if (h) {
o.string = "战役" + t.model.game.stage;
f.string = t.name;
p.addTouchEventListener(e, function(t, n) {
1 != n && (t.getComponent(cc.Sprite).spriteFrame = r.imgs[0 == n ? 1 : 0]);
if (2 == n) {
var a = e.tag2, i = r.seekCompByName(cc.Label, "label2", e);
r.addLayer(l.default.LAYER.MsgBox, {
txt: "进度No." + (a + 1) + ":" + i.string + "，可以读取吗？",
fn: function(t) {
if (0 == t && -1 != a) {
var e = s.default.getInstance().getStringForKey("save" + a, ""), n = JSON.parse(e);
u.default.destoryInstance();
u.default.instance().loadGame(n.model);
if (n.battle) if (2 == n.battle) {
u.default.instance().nextStage();
r.replaceScene(c.STAGE.HALL_SCENE);
} else r.replaceScene(c.STAGE.BATTLE_SCENE, n); else r.replaceScene(c.STAGE.HALL_SCENE, n);
}
}
});
}
});
} else {
o.string = "---";
f.string = "---";
}
}, p = this;
try {
for (var d = f(a), y = d.next(); !y.done; y = d.next()) {
var v;
h(v = y.value);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
y && !y.done && (e = d.return) && e.call(d);
} finally {
if (t) throw t.error;
}
}
this.addTouchEventListener(this.seekCompByName(cc.Button, "bg1/button"), this._touch.bind(this));
this.addTouchEventListener(this.seekCompByName(cc.Button, "Panel_cancel"), this._touch.bind(this));
};
e.prototype._touch = function(t, e) {
2 == e && this.removeFromParent();
};
i([ p(cc.Node) ], e.prototype, "item", void 0);
i([ p(cc.SpriteFrame) ], e.prototype, "imgs", void 0);
return i([ h ], e);
}(o.default);
r.default = d;
cc._RF.pop();
}, {
"./Config": "Config",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer",
"./UserDefault": "UserDefault"
} ],
LoadLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "ff183IsmlFM+KbOLSJo01ZJ", "LoadLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = null != t, r = this.seekCompByName(cc.Label, "label");
r.node.active = e;
e && (r.string = t);
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
Login: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "43976xlXRlOapfyMCwhzL2W", "Login");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./EngineCfg"), s = t("./UIScene"), c = t("./Sound"), l = t("./UserDefault"), u = t("./Config"), f = t("./Instance"), _ = t("./Model"), h = cc._decorator, p = h.ccclass, d = h.property, y = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.startItemLayer = null;
return e;
}
r = e;
e.prototype.onCreate = function() {
var t = this;
_.default.destoryInstance();
var e = this.seekNodeByName("bg");
this.addTouchEventListener(e, function(e, n) {
2 == n && t.hasLayer(r.LAYER.StartItemLayer) && (t.getLayer(r.LAYER.StartItemLayer).node.active = !0);
});
this.addLayer(r.LAYER.StartItemLayer);
this.addEventListener("START_ITEM_CHOICE", function(e) {
switch (e) {
case 0:
t.nextFrameExec(function() {
t.replaceScene(u.STAGE.HALL_SCENE);
});
break;

case 1:
t.addLayer(f.default.LAYER.LoadGameLayer);
break;

case 2:
t.addLayer(f.default.LAYER.SettingLayer);
break;

case 3:
t.addLayer(f.default.LAYER.MsgBox, {
txt: "结束游戏吗？",
fn: function(e) {
0 == e && t.addCmd(o.CMDS.END_GAME);
}
});
}
});
for (var n = l.default.getInstance().getIntegerForKey("ENDING", 0), a = 0; a < 3; a++) {
var i = this.seekNodeByName("Logo" + a);
n & 1 << a || (i.active = !1);
}
this.playBGSound();
this.seekCompByName(cc.Label, "label").string = "v:" + this.getMeta("versionName", "1.0.0");
};
e.prototype.playBGSound = function() {
this.loadByUrl(function(t) {
t.err || c.default.getInstance().PlayBgSound(t.ret);
}, "Global/SoundTrk/18-AudioTrack 18", cc.AudioClip);
};
e.prototype.getResource = function(t) {
if (t == r.LAYER.StartItemLayer[1]) return this.startItemLayer;
};
var r;
e.LAYER = {
UpdateLayer: [ 2, "scene/Login/UpdateLayer" ],
StartItemLayer: [ 5, "Login/scene/StartItemLayer" ]
};
i([ d(cc.Prefab) ], e.prototype, "startItemLayer", void 0);
return r = i([ p ], e);
}(s.default);
r.default = y;
cc._RF.pop();
}, {
"./Config": "Config",
"./EngineCfg": "EngineCfg",
"./Instance": "Instance",
"./Model": "Model",
"./Sound": "Sound",
"./UIScene": "UIScene",
"./UserDefault": "UserDefault"
} ],
Lose: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "40ef2P61LBL5oo08V9Yz5rY", "Lose");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./EngineCfg"), s = t("./UIScene"), c = t("./Config"), l = t("./Instance"), u = cc._decorator, f = u.ccclass, _ = (u.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
var t = this;
this.playSoundEffect(c.SOUND_INDEX.LOSE);
this.scheduleOnce(function() {
t.addLayer(l.default.LAYER.MsgBox, {
fn: function(e) {
0 == e ? t.replaceScene(c.STAGE.LOGIN_SCENE) : t.addCmd(o.CMDS.END_GAME);
},
txt: "再玩一次吗？"
});
}, 3);
};
return i([ f ], e);
}(s.default));
r.default = _;
cc._RF.pop();
}, {
"./Config": "Config",
"./EngineCfg": "EngineCfg",
"./Instance": "Instance",
"./UIScene": "UIScene"
} ],
MD5: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0f0973ZshBKgYTGOYysJNei", "MD5");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = function() {
function t() {
this.hexcase = 0;
this.b64pad = "";
}
t.prototype.hex_md5 = function(t) {
return this.rstr2hex(this.rstr_md5(this.str2rstr_utf8(t)));
};
t.prototype.b64_md5 = function(t) {
return this.rstr2b64(this.rstr_md5(this.str2rstr_utf8(t)));
};
t.prototype.any_md5 = function(t, e) {
return this.rstr2any(this.rstr_md5(this.str2rstr_utf8(t)), e);
};
t.prototype.hex_hmac_md5 = function(t, e) {
return this.rstr2hex(this.rstr_hmac_md5(this.str2rstr_utf8(t), this.str2rstr_utf8(e)));
};
t.prototype.b64_hmac_md5 = function(t, e) {
return this.rstr2b64(this.rstr_hmac_md5(this.str2rstr_utf8(t), this.str2rstr_utf8(e)));
};
t.prototype.any_hmac_md5 = function(t, e, r) {
return this.rstr2any(this.rstr_hmac_md5(this.str2rstr_utf8(t), this.str2rstr_utf8(e)), r);
};
t.prototype.md5_vm_test = function() {
return "900150983cd24fb0d6963f7d28e17f72" == this.hex_md5("abc").toLowerCase();
};
t.prototype.rstr_md5 = function(t) {
return this.binl2rstr(this.binl_md5(this.rstr2binl(t), 8 * t.length));
};
t.prototype.rstr_hmac_md5 = function(t, e) {
var r = this.rstr2binl(t);
r.length > 16 && (r = this.binl_md5(r, 8 * t.length));
for (var n = Array(16), a = Array(16), i = 0; i < 16; i++) {
n[i] = 909522486 ^ r[i];
a[i] = 1549556828 ^ r[i];
}
var o = this.binl_md5(n.concat(this.rstr2binl(e)), 512 + 8 * e.length);
return this.binl2rstr(this.binl_md5(a.concat(o), 640));
};
t.prototype.rstr2hex = function(t) {
try {
this.hexcase;
} catch (t) {
this.hexcase = 0;
}
for (var e, r = this.hexcase ? "0123456789ABCDEF" : "0123456789abcdef", n = "", a = 0; a < t.length; a++) {
e = t.charCodeAt(a);
n += r.charAt(e >>> 4 & 15) + r.charAt(15 & e);
}
return n;
};
t.prototype.rstr2b64 = function(t) {
try {
this.b64pad;
} catch (t) {
this.b64pad = "";
}
for (var e = "", r = t.length, n = 0; n < r; n += 3) for (var a = t.charCodeAt(n) << 16 | (n + 1 < r ? t.charCodeAt(n + 1) << 8 : 0) | (n + 2 < r ? t.charCodeAt(n + 2) : 0), i = 0; i < 4; i++) 8 * n + 6 * i > 8 * t.length ? e += this.b64pad : e += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(a >>> 6 * (3 - i) & 63);
return e;
};
t.prototype.rstr2any = function(t, e) {
var r, n, a, i, o, s = e.length, c = Array(Math.ceil(t.length / 2));
for (r = 0; r < c.length; r++) c[r] = t.charCodeAt(2 * r) << 8 | t.charCodeAt(2 * r + 1);
var l = Math.ceil(8 * t.length / (Math.log(e.length) / Math.log(2))), u = Array(l);
for (n = 0; n < l; n++) {
o = Array();
i = 0;
for (r = 0; r < c.length; r++) {
i = (i << 16) + c[r];
i -= (a = Math.floor(i / s)) * s;
(o.length > 0 || a > 0) && (o[o.length] = a);
}
u[n] = i;
c = o;
}
var f = "";
for (r = u.length - 1; r >= 0; r--) f += e.charAt(u[r]);
return f;
};
t.prototype.str2rstr_utf8 = function(t) {
for (var e, r, n = "", a = -1; ++a < t.length; ) {
e = t.charCodeAt(a);
r = a + 1 < t.length ? t.charCodeAt(a + 1) : 0;
if (55296 <= e && e <= 56319 && 56320 <= r && r <= 57343) {
e = 65536 + ((1023 & e) << 10) + (1023 & r);
a++;
}
e <= 127 ? n += String.fromCharCode(e) : e <= 2047 ? n += String.fromCharCode(192 | e >>> 6 & 31, 128 | 63 & e) : e <= 65535 ? n += String.fromCharCode(224 | e >>> 12 & 15, 128 | e >>> 6 & 63, 128 | 63 & e) : e <= 2097151 && (n += String.fromCharCode(240 | e >>> 18 & 7, 128 | e >>> 12 & 63, 128 | e >>> 6 & 63, 128 | 63 & e));
}
return n;
};
t.prototype.str2rstr_utf16le = function(t) {
for (var e = "", r = 0; r < t.length; r++) e += String.fromCharCode(255 & t.charCodeAt(r), t.charCodeAt(r) >>> 8 & 255);
return e;
};
t.prototype.str2rstr_utf16be = function(t) {
for (var e = "", r = 0; r < t.length; r++) e += String.fromCharCode(t.charCodeAt(r) >>> 8 & 255, 255 & t.charCodeAt(r));
return e;
};
t.prototype.rstr2binl = function(t) {
for (var e = Array(t.length >> 2), r = 0; r < e.length; r++) e[r] = 0;
for (r = 0; r < 8 * t.length; r += 8) e[r >> 5] |= (255 & t.charCodeAt(r / 8)) << r % 32;
return e;
};
t.prototype.binl2rstr = function(t) {
for (var e = "", r = 0; r < 32 * t.length; r += 8) e += String.fromCharCode(t[r >> 5] >>> r % 32 & 255);
return e;
};
t.prototype.binl_md5 = function(t, e) {
t[e >> 5] |= 128 << e % 32;
t[14 + (e + 64 >>> 9 << 4)] = e;
for (var r = 1732584193, n = -271733879, a = -1732584194, i = 271733878, o = 0; o < t.length; o += 16) {
var s = r, c = n, l = a, u = i;
r = this.md5_ff(r, n, a, i, t[o + 0], 7, -680876936);
i = this.md5_ff(i, r, n, a, t[o + 1], 12, -389564586);
a = this.md5_ff(a, i, r, n, t[o + 2], 17, 606105819);
n = this.md5_ff(n, a, i, r, t[o + 3], 22, -1044525330);
r = this.md5_ff(r, n, a, i, t[o + 4], 7, -176418897);
i = this.md5_ff(i, r, n, a, t[o + 5], 12, 1200080426);
a = this.md5_ff(a, i, r, n, t[o + 6], 17, -1473231341);
n = this.md5_ff(n, a, i, r, t[o + 7], 22, -45705983);
r = this.md5_ff(r, n, a, i, t[o + 8], 7, 1770035416);
i = this.md5_ff(i, r, n, a, t[o + 9], 12, -1958414417);
a = this.md5_ff(a, i, r, n, t[o + 10], 17, -42063);
n = this.md5_ff(n, a, i, r, t[o + 11], 22, -1990404162);
r = this.md5_ff(r, n, a, i, t[o + 12], 7, 1804603682);
i = this.md5_ff(i, r, n, a, t[o + 13], 12, -40341101);
a = this.md5_ff(a, i, r, n, t[o + 14], 17, -1502002290);
n = this.md5_ff(n, a, i, r, t[o + 15], 22, 1236535329);
r = this.md5_gg(r, n, a, i, t[o + 1], 5, -165796510);
i = this.md5_gg(i, r, n, a, t[o + 6], 9, -1069501632);
a = this.md5_gg(a, i, r, n, t[o + 11], 14, 643717713);
n = this.md5_gg(n, a, i, r, t[o + 0], 20, -373897302);
r = this.md5_gg(r, n, a, i, t[o + 5], 5, -701558691);
i = this.md5_gg(i, r, n, a, t[o + 10], 9, 38016083);
a = this.md5_gg(a, i, r, n, t[o + 15], 14, -660478335);
n = this.md5_gg(n, a, i, r, t[o + 4], 20, -405537848);
r = this.md5_gg(r, n, a, i, t[o + 9], 5, 568446438);
i = this.md5_gg(i, r, n, a, t[o + 14], 9, -1019803690);
a = this.md5_gg(a, i, r, n, t[o + 3], 14, -187363961);
n = this.md5_gg(n, a, i, r, t[o + 8], 20, 1163531501);
r = this.md5_gg(r, n, a, i, t[o + 13], 5, -1444681467);
i = this.md5_gg(i, r, n, a, t[o + 2], 9, -51403784);
a = this.md5_gg(a, i, r, n, t[o + 7], 14, 1735328473);
n = this.md5_gg(n, a, i, r, t[o + 12], 20, -1926607734);
r = this.md5_hh(r, n, a, i, t[o + 5], 4, -378558);
i = this.md5_hh(i, r, n, a, t[o + 8], 11, -2022574463);
a = this.md5_hh(a, i, r, n, t[o + 11], 16, 1839030562);
n = this.md5_hh(n, a, i, r, t[o + 14], 23, -35309556);
r = this.md5_hh(r, n, a, i, t[o + 1], 4, -1530992060);
i = this.md5_hh(i, r, n, a, t[o + 4], 11, 1272893353);
a = this.md5_hh(a, i, r, n, t[o + 7], 16, -155497632);
n = this.md5_hh(n, a, i, r, t[o + 10], 23, -1094730640);
r = this.md5_hh(r, n, a, i, t[o + 13], 4, 681279174);
i = this.md5_hh(i, r, n, a, t[o + 0], 11, -358537222);
a = this.md5_hh(a, i, r, n, t[o + 3], 16, -722521979);
n = this.md5_hh(n, a, i, r, t[o + 6], 23, 76029189);
r = this.md5_hh(r, n, a, i, t[o + 9], 4, -640364487);
i = this.md5_hh(i, r, n, a, t[o + 12], 11, -421815835);
a = this.md5_hh(a, i, r, n, t[o + 15], 16, 530742520);
n = this.md5_hh(n, a, i, r, t[o + 2], 23, -995338651);
r = this.md5_ii(r, n, a, i, t[o + 0], 6, -198630844);
i = this.md5_ii(i, r, n, a, t[o + 7], 10, 1126891415);
a = this.md5_ii(a, i, r, n, t[o + 14], 15, -1416354905);
n = this.md5_ii(n, a, i, r, t[o + 5], 21, -57434055);
r = this.md5_ii(r, n, a, i, t[o + 12], 6, 1700485571);
i = this.md5_ii(i, r, n, a, t[o + 3], 10, -1894986606);
a = this.md5_ii(a, i, r, n, t[o + 10], 15, -1051523);
n = this.md5_ii(n, a, i, r, t[o + 1], 21, -2054922799);
r = this.md5_ii(r, n, a, i, t[o + 8], 6, 1873313359);
i = this.md5_ii(i, r, n, a, t[o + 15], 10, -30611744);
a = this.md5_ii(a, i, r, n, t[o + 6], 15, -1560198380);
n = this.md5_ii(n, a, i, r, t[o + 13], 21, 1309151649);
r = this.md5_ii(r, n, a, i, t[o + 4], 6, -145523070);
i = this.md5_ii(i, r, n, a, t[o + 11], 10, -1120210379);
a = this.md5_ii(a, i, r, n, t[o + 2], 15, 718787259);
n = this.md5_ii(n, a, i, r, t[o + 9], 21, -343485551);
r = this.safe_add(r, s);
n = this.safe_add(n, c);
a = this.safe_add(a, l);
i = this.safe_add(i, u);
}
return [ r, n, a, i ];
};
t.prototype.md5_cmn = function(t, e, r, n, a, i) {
return this.safe_add(this.bit_rol(this.safe_add(this.safe_add(e, t), this.safe_add(n, i)), a), r);
};
t.prototype.md5_ff = function(t, e, r, n, a, i, o) {
return this.md5_cmn(e & r | ~e & n, t, e, a, i, o);
};
t.prototype.md5_gg = function(t, e, r, n, a, i, o) {
return this.md5_cmn(e & n | r & ~n, t, e, a, i, o);
};
t.prototype.md5_hh = function(t, e, r, n, a, i, o) {
return this.md5_cmn(e ^ r ^ n, t, e, a, i, o);
};
t.prototype.md5_ii = function(t, e, r, n, a, i, o) {
return this.md5_cmn(r ^ (e | ~n), t, e, a, i, o);
};
t.prototype.safe_add = function(t, e) {
var r = (65535 & t) + (65535 & e);
return (t >> 16) + (e >> 16) + (r >> 16) << 16 | 65535 & r;
};
t.prototype.bit_rol = function(t, e) {
return t << e | t >>> 32 - e;
};
return t;
}();
r.default = n;
cc._RF.pop();
}, {} ],
MagicLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "a4868jD8mRFk4wkbNRHpnoD", "MagicLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Model"), l = cc._decorator, u = l.ccclass, f = (l.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.releaseSelf = function() {};
e.prototype.onCreate = function(t) {
var e = this;
this._setBg("bg1");
this.addTouchEventListener(this.seekNodeByName("Panel_cancel"), this._onCloseClick.bind(this));
var r = this.seekNodeByName("bg1");
this.addTouchEventListener(this.seekNodeByName("button", r), this._onCloseClick.bind(this));
this.seekCompByName(cc.Label, "label", r).string = c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.NAME);
for (var n = [ c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.TYPE), c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.EXPEND_MP) ], a = 0; a < 2; a++) this.seekCompByName(cc.Label, "bg0/label" + a, r).string = n[a];
this.seekCompByName(cc.Label, "bg1/scrollview/view/content/label", r).string = c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.INTRO);
this.loadByUrl(function(t) {
t.err || (e.seekCompByName(cc.Sprite, "skill_0", r).spriteFrame = t.ret);
}, "Global/texture/Magic/" + (c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.ICON) + 1) + "-1", cc.SpriteFrame);
this.loadByUrl(function(t) {
t.err || (e.seekCompByName(cc.Sprite, "bg2/img", r).spriteFrame = t.ret);
}, "Global/texture/Hitarea/" + (c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.HITAREA) + 1) + "-1", cc.SpriteFrame);
this.loadByUrl(function(t) {
t.err || (e.seekCompByName(cc.Sprite, "bg3/img", r).spriteFrame = t.ret);
}, "Global/texture/Effarea/" + (c.default.instance().magicData(t, s.MAGIC_ATTR_NAME.EFFAREA) + 1) + "-1", cc.SpriteFrame);
};
e.prototype._onCloseClick = function(t, e) {
2 == e && this.removeFromParent();
};
return i([ u ], e);
}(o.default));
r.default = f;
cc._RF.pop();
}, {
"./Config": "Config",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
MagickListLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "5dc6f8Sj5pD5L71YLwgeiUN", "MagickListLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Instance"), l = t("./Model"), u = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, f = cc._decorator, _ = f.ccclass, h = f.property, p = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.grays = [];
e._bars = [];
return e;
}
e.prototype._onCloseClick = function(t, e) {
if (2 == e) {
this.removeFromParent();
this._fn(-1);
}
};
e.prototype._dis = function(t, e, r) {
for (var n = 0; n < 2; n++) this.seekNodeByName("label" + n, t).color = r ? cc.color(0) : cc.color(8355711);
this.seekNodeByName("label2", t).color = r ? cc.color(0) : e ? cc.color(139, 33, 33) : cc.color(8355711);
this.seekCompByName(cc.Sprite, "skill_0", t).setMaterial(0, this.grays[r ? 0 : 1]);
};
e.prototype.onCreate = function(t) {
var e, r;
this._setBg("bg0");
var n = t.c;
this._character = n;
this._fn = t.fn;
for (var a = n.mp_cur() / n.unit().mp(), i = 0; i < 2; i++) {
var o = this.seekCompByName(cc.ProgressBar, "bg0/progressBar" + i);
o.progress = a;
this._bars.push(o);
}
this.seekCompByName(cc.Label, "label", this._bars[1].node).string = n.mp_cur() + "/" + n.unit().mp();
this.addTouchEventListener(this.seekNodeByName("Panel_cancel"), this._onCloseClick.bind(this));
this.addTouchEventListener(this.seekNodeByName("bg0/button"), this._onCloseClick.bind(this));
this.seekCompByName(cc.Label, "bg0/label0").string = n.unit().name();
var c, f = n.magics();
this._nodePools = new cc.NodePool();
this._content = this.seekNodeByName("bg0/box2/scrollview/view/content");
for (;;) {
var _ = this._content.children;
if (_.length < 1) break;
var h = _[0];
this.addTouchEventListener(h, this._onClick.bind(this));
this._nodePools.put(h);
}
f.sort(function(t, e) {
return t - e;
});
var p = function(t) {
var e = l.default.instance().magicData(t, s.MAGIC_ATTR_NAME.ICON);
if (d._nodePools.size() > 0) c = d._nodePools.get(); else {
c = cc.instantiate(c);
d.addTouchEventListener(c, d._onClick.bind(d));
}
c.parent = d._content;
c.tag2 = t;
var r = l.default.instance().magicData(t, s.MAGIC_ATTR_NAME.EXPEND_MP);
do {
if (0 == r) {
var a = l.default.instance().magicData(t, s.MAGIC_ATTR_NAME.EFFECT);
if (n.hp_cur() <= a) {
d._dis(c, !1, !1);
break;
}
} else if (n.mp_cur() < r) {
d._dis(c, !0, !1);
break;
}
d._dis(c, !1, !0);
} while (0);
var i = d.seekCompByName(cc.Sprite, "skill_0", c);
d.loadByUrl(function(t) {
t.err || (i.spriteFrame = t.ret);
}, "Global/texture/Magic/" + (e + 1) + "-1", cc.SpriteFrame);
var o = l.default.instance().magicData(t, s.MAGIC_ATTR_NAME.HARM_RATE);
null != o ? o /= 100 : o = "无";
for (var u = [ l.default.instance().magicData(t, s.MAGIC_ATTR_NAME.NAME), o, r ], f = 0; f < 3; f++) d.seekCompByName(cc.Label, "label" + f, c).string = String(u[f]);
}, d = this;
try {
for (var y = u(f), v = y.next(); !v.done; v = y.next()) p(v.value);
} catch (t) {
e = {
error: t
};
} finally {
try {
v && !v.done && (r = y.return) && r.call(y);
} finally {
if (e) throw e.error;
}
}
};
e.prototype._onClick = function(t, e) {
var r = this;
switch (e) {
case 0:
var n = t.tag2, a = l.default.instance().magicData(n, s.MAGIC_ATTR_NAME.EXPEND_MP);
this._bars[1].progress = Math.max(0, this._character.mp_cur() - a) / this._character.unit().mp();
this._unHandle();
this.scheduleOnce(this._handle = function() {
r._handle = void 0;
r._bars[1].progress = r._character.mp_cur() / r._character.unit().mp();
r.addLayer(c.default.LAYER.MagicLayer, n);
}, 1);
break;

case 2:
if (this._handle) {
this._unHandle();
var i = t.tag2;
this.removeFromParent();
this._fn(i);
}
break;

case 3:
this._bars[1].progress = this._character.mp_cur() / this._character.unit().mp();
this._unHandle();
}
};
e.prototype._unHandle = function() {
if (this._handle) {
this.unschedule(this._handle);
this._handle = void 0;
}
};
i([ h(cc.Material) ], e.prototype, "grays", void 0);
return i([ _ ], e);
}(o.default);
r.default = p;
cc._RF.pop();
}, {
"./Config": "Config",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
Manager: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "9c03fKNQGRKP4c2C0ZJnDQN", "Manager");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
r.getManager = void 0;
var o = t("./Instance"), s = t("./JSEvent"), c = t("./EngineCfg");
function l() {
return h.getInstance();
}
r.getManager = l;
var u = cc._decorator, f = u.ccclass, _ = u.property, h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.m_jsons = [];
e.m_layerPrefabs = [];
e.m_imgs = [];
e.commonPyScript = null;
e.clickEff = null;
e.cancelEff = null;
e.m_cmds = null;
e.m_process = null;
e.m_curScene = null;
e.m_event = null;
e.m_count = 0;
e.m_delay = 0;
e.m_loadingN = 0;
e.m_loadingP = 0;
e._isProduct = !0;
return e;
}
r = e;
e.getInstance = function() {
return r.m_instance;
};
e.prototype.isProduct = function() {
return this._isProduct;
};
e.prototype.onLoad = function() {
r.m_instance = this;
cc.game.addPersistRootNode(this.node);
cc.debug.setDisplayStats(!1);
this.launch();
};
e.prototype.launch = function() {
this.m_cmds = [];
this.m_process = [];
this.addCmd(this, c.CMDS.INIT);
};
e.prototype.getCurScene = function() {
return this.m_curScene;
};
e.prototype.addCmd = function(t, e, r, n) {
void 0 === r && (r = null);
void 0 === n && (n = !1);
r || (r = []);
r.unshift(e);
r.unshift(t);
n ? this.m_cmds.unshift(r) : this.m_cmds.push(r);
};
e.prototype.removeCmdByTarget = function(t) {
for (var e = 0; e < this.m_cmds.length; ) this.m_cmds[e][0] == t ? this.m_cmds.splice(e, 1) : e++;
};
e.prototype.update = function(t) {
if (this.m_delay > 0) this.m_delay -= 1; else try {
for (var e = this.m_process.length - 1; e >= 0; e--) {
var r = this.m_process[e];
r && r.process && r.process(t);
}
for (;this.m_cmds.length > 0 && 0 == this.m_count; ) {
var n = this.m_cmds.shift();
if (n && this.runCmd(n)) break;
}
} catch (t) {
l().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
};
e.prototype.addEventListener = function(t, e, r, n) {
void 0 === n && (n = !1);
return this.m_event.addEventListener(t, e, r, n);
};
e.prototype.getRandomEventName = function() {
return this.m_event.getNextIdx();
};
e.prototype.removeEventListener = function(t) {
this.m_event.removeEventListener(t);
};
e.prototype.removeEventListenerByTarget = function(t) {
this.m_event.removeEventListenerByTarget(t);
};
e.prototype.dispatchEvent = function(t, e, r, n) {
void 0 === e && (e = null);
void 0 === r && (r = !1);
void 0 === n && (n = !1);
this.m_event.dispatchEvent(t, e, r, n);
};
e.prototype.addToProcess = function(t) {
this.m_process.push(t);
};
e.prototype.removeProcess = function(t) {
for (var e in this.m_process) if (this.m_process[e] == t) {
this.m_process.splice(parseInt(e), 1);
break;
}
};
e.prototype.seekNodeByName = function(t, e) {
if (!e) return e;
var r;
r = "string" == typeof t ? -1 != t.indexOf("/") ? t.split("/") : [ t ] : t;
for (var n = 0; n < r.length; n++) e = e.getChildByName(r[n]);
return e;
};
e.prototype.getLoadResByName = function(t) {
return this.m_prefabs && this.m_prefabs[t] ? this.m_prefabs[t] : null;
};
e.prototype.runCmd = function(e) {
var r = !1;
do {
if (t.prototype.runCmd.call(this, e)) break;
switch (e[1]) {
case c.CMDS.REPLACE_SCENE:
this._replaceScene(e[2], e[3]);
break;

case c.CMDS.INIT:
this._onInit();
break;

case c.CMDS.RESTART:
this.releaseSelf();
"undefined" != typeof jsb && jsb.fileUtils && jsb.fileUtils.purgeCachedEntries();
cc.game.restart();
break;

case c.CMDS.PAUSE:
this.changeN(!0);
break;

case c.CMDS.RESUME:
this.changeN(!1);
break;

case c.CMDS.DELAY:
this.m_delay = e[2];
break;

case c.CMDS.END_GAME:
cc.game.end();
break;

case c.CMDS.CALL_FUNC:
e[2](e[3]);
break;

case c.CMDS.PUSH_LAYER:
if (!this.m_curScene) break;
this.m_curScene.pushLayer(e[2], e[3], e[4]);
}
r = !0;
} while (0);
return r;
};
e.prototype.restart = function() {
this.addCmd(this, c.CMDS.DELAY, [ 60 ]);
this.addCmd(this, c.CMDS.RESTART);
};
e.prototype.changeN = function(t) {
this.m_count += t ? 1 : -1;
};
e.prototype._onInit = function() {
var t = this;
this.m_event = s.default.getInstance();
this.m_count = 0;
this.m_delay = 0;
this.m_loadingN = 0;
this.m_loadingP = 0;
this.m_prefabs = {};
cc.game.on(cc.game.EVENT_HIDE, function() {
t.onBackHomeEvent(!1);
});
cc.game.on(cc.game.EVENT_SHOW, function() {
t.onBackHomeEvent(!0);
});
cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, function(e) {
e.keyCode == cc.macro.KEY.back && t.dispatchEvent("KEYCODE_BACK");
}, this);
this.addEventListener("showLoading", this, this.onShowLoading.bind(this));
var e = this.onInit(this.m_layerPrefabs);
this._loadSceneOver(e);
};
e.platform = function() {
return cc.sys.platform == cc.sys.ANDROID ? "android" : cc.sys.platform == cc.sys.IPHONE ? "ios" : "web";
};
e.prototype.onBackHomeEvent = function(t) {
var e = this.getCurScene();
e && e.onBackHomeEvent(t);
};
e.prototype.onDestory = function() {
this.m_event = null;
};
e.prototype.showLoading = function(t) {
do {
this.m_loadingN += t ? 1 : -1;
if (!(this.m_loadingN >= 0 && this.m_loadingN <= 1)) break;
this.dispatchEvent("showLoading", 1 == this.m_loadingN);
} while (0);
};
e.prototype._pushLoadRes = function(t) {
for (var e in t) this.m_prefabs[e] = t[e];
};
e.prototype._replaceScene = function(t, e) {
this.reloadSceneResource(t, e) ? this._onEnterScene([ t, e ]) : this.addEventListener("RELOAD_SCENE_SUCC", this, this._onEnterScene.bind(this), !0);
};
e.prototype.reloadSceneResource = function(t, e) {
var r = this;
void 0 === e && (e = null);
if (cc.loader.getRes(t)) return !0;
this.changeN(!0);
this.showLoading(!0);
cc.director.preloadScene(t, function(t, e) {
var r = t / e;
this.setLoadProgress(r);
}.bind(this), function(n) {
r.showLoading(!1);
n || r.dispatchEvent("RELOAD_SCENE_SUCC", [ t, e ], !0);
});
return !1;
};
e.prototype._onEnterScene = function(t) {
var e = this, r = t[0], n = t[1];
if (this.m_curScene) {
this.m_curScene._onRelease();
this.m_curScene = null;
}
cc.director.loadScene(r, function() {
e.changeN(!1);
e._loadSceneOver(r, n);
});
};
e.prototype._loadSceneOver = function(t, e) {
void 0 === e && (e = null);
this.loadSceneOver(t);
var r = cc.director.getScene();
r.autoReleaseAssets = !0;
var n = r.getChildByName("Canvas"), a = t.lastIndexOf("/");
if (-1 != a) {
a++;
t = t.substring(a);
}
console.log("path", t);
var i = n.getComponent(t);
i.m_name = t;
this.m_curScene = i;
this.onLoadScene(i, e);
i._onInit(e);
};
e.prototype.setLoadProgress = function(t) {
if (this.m_loadingP != t) {
this.dispatchEvent("setProgress", t, !0);
this.m_loadingP = t;
}
};
e.prototype.replaceScene = function(e, r) {
void 0 === r && (r = null);
if (!t.prototype.replaceScene.call(this, e, r)) {
this.addCmd(this, c.CMDS.REPLACE_SCENE, [ e, r ]);
return !0;
}
};
e.prototype.onShowLoading = function(t) {
var e = this.getCurScene();
e && (t ? e.addLayer(o.default.LAYER.ProgressLayer) : e.removeLayer(o.default.LAYER.ProgressLayer));
};
e.prototype.byteAryToJson = function(t, e) {
void 0 === e && (e = !1);
for (var r = "", n = 0; n < t.length; n++) {
var a = t[n], i = 0;
if (0 != (128 & (a ^= 16))) {
i++;
if (0 != (192 & a)) {
i++;
0 != (32 & a) && i++;
}
}
if (i > 0) {
for (var o = 255, s = 0; s < i; s++) o &= ~(1 << 7 - s);
var c = o & (16 ^ t[n]);
for (s = 1; s < i; s++) {
var l = t[n + s];
c <<= 6;
c |= 63 & (l ^= 16);
}
r += String.fromCharCode(c);
n += i - 1;
} else r += String.fromCharCode(a);
}
if (e) for (;-1 != r.indexOf("\\\\u"); ) r = r.replace("\\\\u", "\\u");
return r.substring(r.indexOf("{"), r.length);
};
e.prototype.JsonToByteAry = function(t, e) {
void 0 === e && (e = !0);
for (var r = null, n = JSON.stringify(t), a = [], i = 0; i < n.length; i++) {
var o = n.charCodeAt(i);
if (e) if (o > 256) {
(void 0)();
for (var s = this.unicodeToUtf8(o), c = 0; c < s.length; c++) s[c] ^= 16;
a = a.concat(s);
} else a.push(16 ^ o); else o > 256 ? a = a.concat(this.unicodeToUtf8(o)) : a.push(o);
}
if (e) {
var l = a.length;
a.unshift(l >> 24 & 255);
a.unshift(l >> 16 & 255);
a.unshift(l >> 8 & 255);
a.unshift(255 & l);
r = new Uint8Array(a);
} else r = new Uint8Array(a);
return r;
};
e.prototype.unicodeToUtf8 = function(t) {
var e = [];
if (0 <= t && t <= 127) e.push(t); else if (128 <= t && t <= 2047) {
e.push(192 | 31 & t >> 6);
e.push(128 | 63 & t);
} else if (2048 <= t && t <= 55295 || 57344 <= t && t <= 65535) {
e.push(224 | 15 & t >> 12);
e.push(128 | 63 & t >> 6);
e.push(128 | 63 & t);
}
return e;
};
e.addDownloadRequest = function() {};
e.addSubmitRequest = function() {};
e.helper = function(t) {
if ("android" == r.platform() && "undefined" != typeof jsb && jsb.reflection) return jsb.reflection.callStaticMethod("org.cocos2dx.javascript.jni.MiscHelper", "InteractiveFunction", "(Ljava/lang/String;)Ljava/lang/String;", JSON.stringify(t));
};
var r;
e.m_instance = null;
i([ _(cc.JsonAsset) ], e.prototype, "m_jsons", void 0);
i([ _(cc.Prefab) ], e.prototype, "m_layerPrefabs", void 0);
i([ _(cc.SpriteFrame) ], e.prototype, "m_imgs", void 0);
i([ _(cc.BufferAsset) ], e.prototype, "commonPyScript", void 0);
i([ _(cc.AudioClip) ], e.prototype, "clickEff", void 0);
i([ _(cc.AudioClip) ], e.prototype, "cancelEff", void 0);
return r = i([ f ], e);
}(o.default);
r.default = h;
cc._RF.pop();
}, {
"./EngineCfg": "EngineCfg",
"./Instance": "Instance",
"./JSEvent": "JSEvent"
} ],
MapInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "6dbb9mRznhAXZIeisVoHEzG", "MapInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this;
this._lab = this.seekCompByName(cc.Label, "bg0/label");
this._autoClose = 0 == this.m_ud.getIntegerForKey("MSGBOX_AUTO_CLOSE", 1);
var r = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(r, function(t, r) {
if (2 == r) do {
if (e._handle2) {
e._lab.string += e._nextString;
e.unschedule(e._handle2);
e._handle2 = null;
e._enabledAutoClose();
break;
}
e._disAutoClose();
e._next();
} while (0);
});
this.setData(t);
this.addEventListener("SKIP", function() {
e._next();
});
};
e.prototype._next = function() {
if (this._once) {
this._once = !1;
this._data.func();
}
};
e.prototype.setData = function(t) {
var e = this;
this._once = !0;
this._data = t;
if (!t.changePage) {
var r = this._lab.string;
t.wepon && (r += "\n");
r += t.txt;
for (var n = 0, a = 0; a < r.length; a++) if (10 == r.charCodeAt(a) && ++n > 1) {
t.changePage = !0;
break;
}
}
var i = "";
t.changePage ? this._lab.string = "" : t.wepon && (i = "\n");
i += t.txt;
this._wait = t.wait;
this._nextString = i;
var o = .02 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.schedule(this._handle2 = function() {
e._lab.string += e._nextString.substring(0, 1);
e._nextString = e._nextString.substring(1);
if (0 == e._nextString.length) {
e.unschedule(e._handle2);
e._handle2 = null;
e._enabledAutoClose();
}
}, o, cc.macro.REPEAT_FOREVER);
};
e.prototype._disAutoClose = function() {
do {
if (!this._handleOver) break;
this.unschedule(this._handleOver);
this._handleOver = null;
} while (0);
};
e.prototype._enabledAutoClose = function() {
var t = this;
if (this._autoClose) {
var e = .5 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this._wait && (e *= 5);
this.scheduleOnce(this._handleOver = function() {
t._next();
}, e);
}
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
MenuLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "82fa7oPO8JK4qKr9XISdZXF", "MenuLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o, s = t("./EngineCfg"), c = t("./UILayer"), l = t("./Config"), u = t("./Instance"), f = t("./Model"), _ = t("./BattleConfg"), h = cc._decorator, p = h.ccclass;
h.property;
(function(t) {
t[t.JSYX = 0] = "JSYX";
t[t.CD = 1] = "CD";
t[t.DD = 2] = "DD";
t[t.XTSZ = 3] = "XTSZ";
t[t.WJYL = 4] = "WJYL";
t[t.DJYL = 5] = "DJYL";
t[t.DX = 6] = "DX";
t[t.BW = 7] = "BW";
t[t.HHJS = 8] = "HHJS";
t[t.SLTJ = 9] = "SLTJ";
t[t.XDT = 10] = "XDT";
t[t.JSWCZBD = 11] = "JSWCZBD";
t[t.BJ = 12] = "BJ";
t[t.MAX = 13] = "MAX";
})(o || (o = {}));
var d = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._count = 0;
return e;
}
e.prototype.onCreate = function(t) {
var e = this;
this._create_weather(t.weather);
var r = this.seekCompByName(cc.ProgressBar, "bg/progressBar");
t.round = Math.min(t.round, t.max_round);
r.progress = t.round / t.max_round;
this.seekCompByName(cc.Label, "label0", r.node).string = t.round + " / " + t.max_round;
var n = f.default.instance().stageName();
this.seekCompByName(cc.Label, "bg/bg0/label").string = n;
if (t.hasOwnProperty("switch_weather")) {
for (var a = 0; a < o.MAX; a++) (c = this.seekCompByName(cc.Button, "bg/contain/button" + a)).interactable = !1;
this._create_weather(t.switch_weather);
this.node.on("createWeatherOver", function() {
e.playSoundEffect(l.SOUND_INDEX.WEATHER_CHANGE);
e._count++;
if (2 == e._count) {
var r = e.seekNodeByName("bg/box2/node" + t.weather), n = e.seekNodeByName("bg/box2/node" + t.switch_weather);
r.opacity = 255;
n.opacity = 0;
r.runAction(cc.fadeOut(2));
n.runAction(cc.fadeIn(2));
e.node.runAction(cc.sequence(cc.delayTime(1), cc.callFunc(function() {
var r;
switch (t.switch_weather) {
case _.WEATHER.QING:
r = l.SOUND_INDEX.QING;
break;

case _.WEATHER.YIN:
r = l.SOUND_INDEX.YIN;
break;

case _.WEATHER.FENG:
r = l.SOUND_INDEX.YU;
break;

case _.WEATHER.HAO_YU:
r = l.SOUND_INDEX.HAOYU;
break;

case _.WEATHER.XUE:
r = l.SOUND_INDEX.XUE;
}
r && e.playSoundEffect(r);
}), cc.delayTime(2), cc.callFunc(function() {
e.removeFromParent();
t.fn();
})));
}
});
} else {
var i = this.seekCompByName(cc.Button, "Panel_cancel");
this.addTouchEventListener(i, function(t, r) {
2 == r && e.removeFromParent();
});
for (a = 0; a < o.MAX; a++) {
var c;
(c = this.seekCompByName(cc.Button, "bg/contain/button" + a)).node.tag2 = a;
this.addTouchEventListener(c, function(t, r) {
if (2 == r) {
e.removeFromParent();
switch (t.node.tag2) {
case o.JSYX:
e.addLayer(u.default.LAYER.MsgBox, {
txt: "结束游戏吗？",
fn: function(t) {
0 == t && e.addCmd(s.CMDS.END_GAME);
}
});
break;

case o.CD:
e.addLayer(u.default.LAYER.SaveLayer);
break;

case o.DD:
e.addLayer(u.default.LAYER.LoadGameLayer);
break;

case o.XTSZ:
e.addLayer(u.default.LAYER.SettingLayer);
break;

case o.WJYL:
e.dispatchEvent("SHOW_CHARACTER_LIST");
break;

case o.DJYL:
e.addLayer(u.default.LAYER.PropertyLayer);
break;

case o.HHJS:
e.dispatchEvent("END_ROUND");
break;

case o.SLTJ:
e.dispatchEvent("WIN_CONDITION");
break;

case o.XDT:
break;

case o.JSWCZBD:
e.dispatchEvent("NOACTION_INDEX");
break;

default:
e.cmdToast("此功能未实现");
}
}
});
}
}
};
e.prototype._create_weather = function(t) {
var e = this, r = 1;
switch (t) {
case _.WEATHER.FENG:
r = 3;
break;

case _.WEATHER.HAO_YU:
r = 4;
break;

case _.WEATHER.QING:
r = 1;
break;

case _.WEATHER.XUE:
r = 5;
break;

case _.WEATHER.YIN:
r = 2;
}
var n = "Global/texture/Weather/Weather_" + r + "-1";
this.loadByUrl(function(r) {
if (!r.err) {
var n = new cc.Node();
n.name = "node" + t;
var a = e.seekNodeByName("bg/box2");
n.parent = a;
n.scale = 2;
n.addComponent(cc.Sprite);
for (var i = [], o = r.ret, s = o.width, c = Math.floor(o.height / 4), l = 0; l < 4; l++) i.push(new cc.SpriteFrame(o, cc.rect(0, l * c, s, c)));
var u = cc.AnimationClip.createWithSpriteFrames(i, 6);
u.name = "anime";
u.wrapMode = cc.WrapMode.Loop;
var f = n.addComponent(cc.Animation);
f.addClip(u);
f.play("anime");
e.node.emit("createWeatherOver");
}
}, n, cc.Texture2D);
};
return i([ p ], e);
}(c.default);
r.default = d;
cc._RF.pop();
}, {
"./BattleConfg": "BattleConfg",
"./Config": "Config",
"./EngineCfg": "EngineCfg",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
MineUnitInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "da523qb8uhNnKriOMySTuY3", "MineUnitInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./Config"), s = t("./Model"), c = t("./InfoBaseLayer"), l = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, u = cc._decorator, f = u.ccclass, _ = (u.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(e) {
var r, n, a, i;
t.prototype.onCreate.call(this, e);
var c = e.data, u = c.c, f = u.unit(), _ = [ f.name(), f.lv(), f.armName() ], h = this.seekNodeByName("bg"), p = 0;
try {
for (var d = l(_), y = d.next(); !y.done; y = d.next()) {
var v = y.value;
(x = this.seekCompByName(cc.Label, "label" + p, h)).string = String(v);
p++;
}
} catch (t) {
r = {
error: t
};
} finally {
try {
y && !y.done && (n = d.return) && n.call(d);
} finally {
if (r) throw r.error;
}
}
var A = s.default.EXP_LIMIT, T = 0, m = u.unit().equip(o.ITEM_CATEGORY.WEAPONS);
m && (T = m.exp());
c.hasOwnProperty("wq_exp") && (T = c.wq_exp);
var E = 0, I = u.unit().equip(o.ITEM_CATEGORY.ARMOR);
I && (E = I.exp());
c.hasOwnProperty("hj_exp") && (E = c.hj_exp);
var g = u.unit().equip(o.ITEM_CATEGORY.AUXILIARY), b = g ? g.exp() : 0;
c.hasOwnProperty("fz_exp") && (b = c.fz_exp);
var N = f.exp();
c.hasOwnProperty("exp") && (N = c.exp);
var L = u.hp_cur();
c.hasOwnProperty("hp") && (L = c.hp);
var S = u.mp_cur();
c.hasOwnProperty("mp") && (S = c.mp);
try {
for (var U = l([ "hp_add", "mp_add", "exp_add", "wq_exp_add", "hj_exp_add", "fz_exp_add" ]), O = U.next(); !O.done; O = U.next()) {
var M = O.value;
if (c.hasOwnProperty(M)) switch (M) {
case "hp_add":
this._kvs.push({
idx: 0,
src: L,
dsc: L + c.hp_add,
max: u.hp()
});
break;

case "mp_add":
this._kvs.push({
idx: 1,
src: S,
dsc: S + c.mp_add,
max: u.mp()
});
break;

case "exp_add":
this._kvs.push({
idx: 2,
src: N,
dsc: N + c.exp_add,
max: A
});
break;

case "wq_exp_add":
this._kvs.push({
idx: 3,
src: T,
dsc: T + c.wq_exp_add,
max: A
});
break;

case "hj_exp_add":
this._kvs.push({
idx: 4,
src: E,
dsc: E + c.hj_exp_add,
max: A
});
break;

case "fz_exp_add":
this._kvs.push({
idx: 5,
src: b,
dsc: b + c.fz_exp_add,
max: A
});
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
O && !O.done && (i = U.return) && i.call(U);
} finally {
if (a) throw a.error;
}
}
for (var C = [ [ L, u.hp() ], [ S, u.mp() ], [ N, A ], [ T, A ], [ E, A ], [ b, A ] ], R = C.length, P = 0; P < R; P++) {
v = C[P];
var x = void 0;
if (P < 3) {
var k = this.seekCompByName(cc.ProgressBar, "p" + P, h);
this._bars.push(k);
k.progress = v[0] / v[1];
x = this.seekCompByName(cc.Label, "label0", k.node);
this.seekCompByName(cc.Label, "label1", k.node).string = String(v[1]);
} else x = this.seekCompByName(cc.Label, "label" + P, h);
var w = void 0;
if (P >= 3 && v[0] == A) {
w = "MAX";
x.node.color = cc.color(17, 17, 251);
} else w = String(v[0]);
x.string = w;
this._labs.push(x);
}
this._next();
};
return i([ f ], e);
}(c.default));
r.default = _;
cc._RF.pop();
}, {
"./Config": "Config",
"./InfoBaseLayer": "InfoBaseLayer",
"./Model": "Model"
} ],
MiniMapLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "6abf8Zpd8xN/YuuwtaAadej", "MiniMapLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o, s = t("./UILayer"), c = t("./Config"), l = t("./BattleConfg"), u = cc._decorator, f = u.ccclass, _ = u.property;
(function(t) {
t[t.BLUE_0 = 1] = "BLUE_0";
t[t.GREEN_0 = 5] = "GREEN_0";
t[t.ORANGE_0 = 9] = "ORANGE_0";
t[t.YELLOW_0 = 13] = "YELLOW_0";
})(o || (o = {}));
var h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.sfs = null;
e.redBlock = null;
e.weather = null;
e._show = !1;
e._map = {};
return e;
}
e.prototype.onCreate = function() {
var t = this, e = this.node.getContentSize(), r = this.seekNodeByName("bg"), n = this.seekNodeByName("box", r);
n.setContentSize(e.width / 8, e.height / 8);
this._box = n;
this._show = 0 != this.m_ud.getIntegerForKey("MINI_MAP", 1);
this._bg = r;
var a = this.seekCompByName(cc.Button, "btn", r);
this.addTouchEventListener(a, this.click.bind(this));
this.addEventListener("MAP_SCROLLING", function(e) {
t._box.position = cc.v3(-e.x / 8, -e.y / 8);
});
this.addEventListener("CHANGE_MAP", function(n) {
t.loadByUrl(function(n) {
if (!n.err) {
t.seekCompByName(cc.Sprite, "map", r).spriteFrame = n.ret;
var a = n.ret._originalSize;
t._size = cc.size(2 * a.width, 2 * a.height);
var i = 2 * a.width + 4, o = 2 * a.height + 4;
r.setContentSize(i, o);
t.seekCompByName(cc.Sprite, "bg/weather").node.position = cc.v3(-i / 2 + 4, -o / 2 + 4);
t._posShow = cc.v2((e.width - i) / 2, (e.height - o) / 2);
t._posHide = cc.v2((e.width + i) / 2, (e.height - o) / 2);
var s = t.seekNodeByName("btn", r), c = s.getContentSize();
s.position = cc.v3(-(i + c.width) / 2, (o - c.height) / 2);
r.position = cc.v3(t._show ? t._posShow : t._posHide);
t.addEventListener("CHARACTER_CHANGE", t._notifyCallBack.bind(t));
t.dispatchEvent("MINIMAP_INIT_OVER");
}
}, "Global/texture/Smlmap/Smlmap_" + n + "-1", cc.SpriteFrame);
});
this.addEventListener("BATTLE_HIGHT_LIGHT", function(e) {
var r = t.seekNodeByName("bg/map"), n = new cc.Node();
n.parent = r;
n.setAnchorPoint(cc.v2(0, 1));
var a = Math.floor(e.x / 8), i = Math.floor(e.y / 8);
n.position = cc.v3(a, i);
n.setContentSize(Math.floor(e.w / 8), Math.floor(e.h / 8));
var o = n.addComponent(cc.Sprite);
o.type = cc.Sprite.Type.SLICED;
o.sizeMode = cc.Sprite.SizeMode.CUSTOM;
o.spriteFrame = t.redBlock;
for (var s = [], c = 0; c < 4; c++) {
s.push(cc.delayTime(.3));
s.push(cc.hide());
s.push(cc.delayTime(.3));
s.push(cc.show());
}
s.push(cc.callFunc(function(t) {
t.destroy();
}));
n.runAction(cc.sequence(s));
});
this.addEventListener("WEATHER_CHANGE", function(e) {
t.seekCompByName(cc.Sprite, "bg/weather").spriteFrame = t.weather.getSpriteFrame("weather_" + e);
});
};
e.prototype._notifyCallBack = function(t) {
var e = t.c;
if (t.flag & l.NOTIFY_CHANGE_FLAG.VISIBLE) do {
var r = e.visible(), n = String(e.unit().id());
if (r) {
if (this._map.hasOwnProperty(n)) break;
(s = new cc.Node()).parent = this._bg;
s.setContentSize(10, 10);
s.setAnchorPoint(0, 1);
var a = s.addComponent(cc.Sprite);
a.trim = !1;
a.sizeMode = cc.Sprite.SizeMode.TRIMMED;
a.type = cc.Sprite.Type.SIMPLE;
this._ref(s, e);
this._map[n] = s;
this._move(e);
} else {
if (!this._map.hasOwnProperty(n)) break;
(s = this._map[n]).destroy();
delete this._map[n];
}
} while (0);
if (t.flag & l.NOTIFY_CHANGE_FLAG.POS) do {
if (!e.visible()) break;
var i = e.pos();
if (t.hasOwnProperty("old_pos")) {
var o = t.old_pos;
if (i.x == o.x && i.y == o.y) break;
}
this._move(e);
} while (0);
t.flag & l.NOTIFY_CHANGE_FLAG.MOVE && this._move(e, t.pos);
if (t.flag & (l.NOTIFY_CHANGE_FLAG.ACTION | l.NOTIFY_CHANGE_FLAG.CTRL)) do {
if (!e.visible()) break;
n = String(e.unit().id());
if (!this._map.hasOwnProperty(n)) break;
var s = this._map[n];
this._ref(s, e);
} while (0);
};
e.prototype._move = function(t, e) {
void 0 === e && (e = void 0);
do {
if (!t.visible()) break;
var r = String(t.unit().id());
if (!this._map.hasOwnProperty(r)) break;
var n = this._map[r];
e || (e = t.pos());
n.setPosition(12 * e.x - this._size.width / 2, this._size.height / 2 - 12 * e.y);
} while (0);
};
e.prototype.click = function(t, e) {
if (2 == e) {
this._bg.stopAllActions();
this._bg.runAction(cc.moveTo(.6, this._show ? this._posHide : this._posShow).easing(cc.easeQuarticActionOut()));
this._show = !this._show;
}
};
e.prototype._ref = function(t, e) {
var r, n = t.getComponent(cc.Sprite), a = e.isAction() ? 1 : 0;
do {
switch (e.type()) {
case c.UNIT_TYPE.MINE:
r = o.BLUE_0;
break;

case c.UNIT_TYPE.FRIEND:
r = o.GREEN_0;
break;

default:
r = e.unit().isFamous() ? o.YELLOW_0 : o.ORANGE_0;
}
if (a) {
r += a;
break;
}
if (e.isMeihuo()) {
r += 3;
break;
}
if (e.control()) {
r += 2;
break;
}
} while (0);
n.spriteFrame = this.sfs.getSpriteFrame("img" + r);
};
i([ _(cc.SpriteAtlas) ], e.prototype, "sfs", void 0);
i([ _(cc.SpriteFrame) ], e.prototype, "redBlock", void 0);
i([ _(cc.SpriteAtlas) ], e.prototype, "weather", void 0);
return i([ f ], e);
}(s.default);
r.default = h;
cc._RF.pop();
}, {
"./BattleConfg": "BattleConfg",
"./Config": "Config",
"./UILayer": "UILayer"
} ],
Model: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "8b151RKNNpIOIdm/Cdww0xS", "Model");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n, a = t("./Manager"), i = t("./Config"), o = t("./ItemStore"), s = t("./Tool"), c = t("./Unit"), l = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
(function(t) {
t[t.unit = 0] = "unit";
t[t.ITEM = 1] = "ITEM";
t[t.SHOP = 2] = "SHOP";
t[t.ARM = 3] = "ARM";
t[t.TERRAIN = 4] = "TERRAIN";
t[t.MAGIC = 5] = "MAGIC";
})(n || (n = {}));
var u = function() {
function t() {
this._units = [];
this._itemStore = new o.default();
this._eventName = "";
this._stageName = "";
this._game = {
money: 0,
stage: 0,
ambition: 50,
level: 0
};
this.vars = {};
this.gvars = {};
this._unitData = {};
this._exData = a.getManager().getExData();
var e = this._exData.config;
for (var r in e) t[r] = e[r];
}
t.prototype.unit = function(t) {
var e, r, n = void 0;
try {
for (var a = l(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (o.id() == t) {
n = o;
break;
}
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
return n;
};
t.prototype.save = function(t) {
var e, r;
t.eventName = this._eventName;
t.stageName = this._stageName;
t.game = this._game;
var n = [];
try {
for (var a = l(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value, s = {};
o.save(s);
n.push(s);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
t.units = n;
t.vars = this.vars;
t.exVars = this.gvars;
t.hallTempData = this._hallTempData;
t.unitData = this._unitData;
var c = [];
this._itemStore.save(c);
t.itemStore = c;
};
t.prototype.loadGame = function(t) {
var e, r;
this._eventName = t.eventName;
this._stageName = t.stageName;
this._game = t.game;
this.vars = t.vars;
this.gvars = t.exVars;
this._hallTempData = t.hallTempData;
this._unitData = t.unitData;
this._itemStore = o.default.createWithData(t.itemStore);
var n = t.units;
try {
for (var a = l(n), i = a.next(); !i.done; i = a.next()) {
var s = i.value;
this._units.push(c.default.createWithData(s));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
};
t.instance = function() {
this._instance || (this._instance = new t());
return this._instance;
};
t.destoryInstance = function() {
this._instance = void 0;
};
t.prototype.addMoney = function(t) {
this._game.money += t;
a.default.getInstance().dispatchEvent("MONEY_CHANGE", this._game.money);
};
t.prototype.eventName = function() {
return this._eventName;
};
t.prototype.setEventName = function(t) {
this._eventName = t;
};
t.prototype.stageName = function() {
return this._stageName;
};
t.prototype.setStageName = function(t) {
this._stageName = t;
a.default.getInstance().dispatchEvent("STAGE_NAME_CHANGE");
};
t.prototype.ambition = function() {
return this._game.ambition;
};
t.prototype.setAmbition = function(t) {
this._game.ambition = t;
};
t.prototype.battleName = function() {
return this._exData.stages[this.stage()].name;
};
t.prototype.lv = function() {
return this._game.level;
};
t.prototype.setLv = function(t) {
this._game.level = t;
};
t.prototype.getGVars = function(t) {
var e = String(t);
return this.gvars.hasOwnProperty(e) ? this.gvars[e] : 0;
};
t.prototype.money = function() {
return this._game.money;
};
t.prototype.stageSrc = function() {
return this._game.stage;
};
t.prototype.stage = function() {
return Math.floor(this.stageSrc() / 2);
};
t.prototype.nextStage = function() {
this._game.stage++;
};
t.prototype.setStage = function(t) {
this._game.stage = t;
};
t.prototype.setBattleUnits = function(t) {
this._battleunits = t;
};
t.prototype.getBattleUnits = function() {
var t, e, r;
do {
if (this._battleunits) {
r = this._battleunits;
break;
}
r = [];
try {
for (var n = (t = void 0, l(this._units)), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
i.leave() || r.push(i);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
} while (0);
return r;
};
t.prototype.units = function() {
var t, e, r = [];
try {
for (var n = l(this._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
i.leave() || r.push(i);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
return r;
};
t.prototype.itemStore = function() {
return this._itemStore;
};
t.prototype.characterInfoById = function() {};
t.prototype.isFamous = function(e) {
var r = t.SOLDIERS;
return !(e >= r[0] && e <= r[1]);
};
t.prototype.getMineunitById = function(t) {
var e, r;
try {
for (var n = l(this._units), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
if (i.id() == t) return i;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
a && !a.done && (r = n.return) && r.call(n);
} finally {
if (e) throw e.error;
}
}
};
t.prototype.unitJoin = function(e, r) {
var n, a;
void 0 === r && (r = 0);
try {
for (var i = l(this._units), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
if (s.id() == e) {
s.leave() && s.setLeave(!1);
return;
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
o && !o.done && (a = i.return) && a.call(i);
} finally {
if (n) throw n.error;
}
}
r += t.instance().averageLv();
var u = c.default.createWithId(!0, e, r);
this._units.push(u);
};
t.prototype.itemData = function(t, e) {
var r;
do {
var n = this._exData.item.data[t], a = String(e);
if (n.hasOwnProperty(a)) {
r = n[a];
break;
}
if ((n = this._exData.item.ex_data[n[String(i.ITEM_ATTR_NAME.TYPE)]]).hasOwnProperty(a)) {
r = n[a];
break;
}
if ((n = this._exData.item.def).hasOwnProperty(a)) {
r = n[a];
break;
}
} while (0);
return r;
};
t.prototype.unitAttrName = function(t) {
return this._exData.unit.attr_names[t];
};
t.prototype.armData = function(t, e) {
var r;
do {
var n = this._exData.arm, a = n.data[t], o = String(e);
if (a.hasOwnProperty(o)) {
r = a[o];
break;
}
if ((a = n.ex_data[a[String(i.ARM_ATTR_NAME.ARM_BELONG)]]).hasOwnProperty(o)) {
r = a[o];
break;
}
if ((a = n.def).hasOwnProperty(o)) {
r = a[o];
break;
}
} while (0);
return r;
};
t.prototype.unitData = function(t, e) {
for (var r, n = String(e), a = this._unitData; ;) {
var o = String(t), s = void 0;
if (a.hasOwnProperty(o) && (s = a[o]).hasOwnProperty(n)) {
r = s[n];
break;
}
if ((s = this._exData.unit.data[t]).hasOwnProperty(n)) {
r = s[n];
break;
}
var c = String(i.UNIT_ATTR_NAME.REF);
if (!s.hasOwnProperty(c)) break;
t = s[c];
}
return r;
};
t.prototype.skillConflict = function(t) {
return this._exData.skill.conflict[String(t)];
};
t.prototype.findFirstIdByType = function(t, e) {
var r = this._exData.item.ex_data[t][String(i.ITEM_ATTR_NAME.UPGRADE_PHASE)];
return r[e = Math.min(e, r.length - 1)];
};
t.prototype.magicData = function(t, e) {
var r;
do {
var n = this._exData.magic.data[t], a = String(e);
if (n.hasOwnProperty(a)) {
r = n[a];
break;
}
var o = this._exData.magic.def;
if (o.hasOwnProperty(a)) {
r = o[a];
break;
}
var s = String(i.MAGIC_ATTR_NAME.BELONG_CLASS);
if (!n.hasOwnProperty(s)) break;
if ((n = this._exData.magic.ex_data[n[s]]).hasOwnProperty(a)) {
r = n[a];
break;
}
} while (0);
return r;
};
t.prototype.magicClassData = function(t, e) {
var r, n = this._exData.magic.ex_data[t], a = String(e);
n.hasOwnProperty(a) && (r = n[a]);
return r;
};
t.prototype.allArmExData = function() {
return this._exData.arm.ex_data;
};
t.prototype.allArmData = function() {
return this._exData.arm.data;
};
t.prototype.allItemData = function() {
return this._exData.item.data;
};
t.prototype.allItemExData = function() {
return this._exData.item.ex_data;
};
t.prototype.Terrain = function() {
return this._exData.terrain[n.TERRAIN];
};
t.prototype.learnMagick = function(t, e, r) {
var n, a, o, s, c = new Set(), u = this._exData.magic.data, f = 0, _ = String(i.MAGIC_ATTR_NAME.LEARN_LEVEL);
try {
for (var h = (n = void 0, l(u)), p = h.next(); !p.done; p = h.next()) {
var d = p.value;
if (d.hasOwnProperty(_)) {
var y = d[_];
try {
for (var v = (o = void 0, l(y)), A = v.next(); !A.done; A = v.next()) {
var T = A.value;
if (T[0] == t) {
var m = T[1];
if (!(m <= e || m > r)) {
c.add(f);
break;
}
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
A && !A.done && (s = v.return) && s.call(v);
} finally {
if (o) throw o.error;
}
}
}
f++;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
p && !p.done && (a = h.return) && a.call(h);
} finally {
if (n) throw n.error;
}
}
return c;
};
t.prototype.averageLv = function() {
var e, r, n = 1;
do {
var a = this.units();
if (a.length < 1) break;
var i = [];
try {
for (var o = (e = void 0, l(a)), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
i.push(c.lv());
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
i.sort(function(t, e) {
return e - t;
});
for (var u = 0, f = 0; f < t.AVAGER_UNIT_N; f++) u += i[f];
n = Math.floor(u / t.AVAGER_UNIT_N);
} while (0);
return n;
};
t.prototype.itemTotal = function(t) {
var e, r, n = this._itemStore.countItem1(t.id()), a = t.category(), o = n;
if (a <= i.ITEM_CATEGORY.AUXILIARY) try {
for (var s = l(this._units), c = s.next(); !c.done; c = s.next()) {
var u = c.value.equip(a);
u && u.id() == t.id() && (o += 1);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
return {
tn: o,
cn: n
};
};
t.prototype.items = function(t, e) {
var r, n, a, o, s;
do {
if (!e) {
s = this._itemStore.allItem(t);
break;
}
s = [];
var c = this._itemStore.allItem(t);
try {
for (var u = (r = void 0, l(c)), f = u.next(); !f.done; f = u.next()) {
var _ = f.value;
s.push({
item: _
});
}
} catch (t) {
r = {
error: t
};
} finally {
try {
f && !f.done && (n = u.return) && n.call(u);
} finally {
if (r) throw r.error;
}
}
if (0 != (t & (i.ITEM_CATEGORY_FLAG.WEAPONS | i.ITEM_CATEGORY_FLAG.ARMOR | i.ITEM_CATEGORY_FLAG.AUXILIARY))) try {
for (var h = (a = void 0, l(this._units)), p = h.next(); !p.done; p = h.next()) {
var d = p.value;
t & i.ITEM_CATEGORY_FLAG.WEAPONS ? (_ = d.equip(0)) && s.push({
item: _,
unit: d
}) : t & i.ITEM_CATEGORY_FLAG.ARMOR ? (_ = d.equip(1)) && s.push({
item: _,
unit: d
}) : t & i.ITEM_CATEGORY_FLAG.AUXILIARY && (_ = d.equip(2)) && s.push({
item: _,
unit: d
});
}
} catch (t) {
a = {
error: t
};
} finally {
try {
p && !p.done && (o = h.return) && o.call(h);
} finally {
if (a) throw a.error;
}
}
} while (0);
return s;
};
t.prototype.getEquipUpgradeId = function(t) {
var e = -1;
do {
var r = String(t), n = this._exData.item.upgradeInfo;
if (!n.hasOwnProperty(r)) break;
if (!(n = n[r]).hasOwnProperty("next")) break;
e = n.next;
} while (0);
return e;
};
t.prototype.getMagicIntro = function(t) {
return this._exData.skill.intro[t];
};
t.prototype.getTerrainName = function(t) {
return this._exData.terrain[t].name;
};
t.prototype.getTerrainInfo = function(t) {
return this._exData.terrain[t];
};
t.prototype.getAttEffAreaName = function(t) {
return this._exData.area.effarea[t].name;
};
t.prototype.magicTerrain = function(t) {
var e, r = this._exData.terrain[t];
r && r.hasOwnProperty("magic") && (e = r.magic);
return e;
};
t.prototype.terrainResume = function(t) {
var e = {
hp: 0,
mp: 0
};
do {
var r = this._exData.terrain[t];
if (!r) break;
r.hasOwnProperty("resume_hp") && (e.hp = r.resume_hp);
r.hasOwnProperty("resume_mp") && (e.mp = r.resume_mp);
} while (0);
return e;
};
t.prototype.hitarea = function(t) {
return this._exData.area.hitarea[t];
};
t.prototype.hitareaPoints = function(t) {
return this._exData.area.hitarea[t].data;
};
t.prototype.attackRangeName = function(t) {
return this._exData.area.hitarea[t].name;
};
t.prototype.effarea = function(t) {
return this._exData.area.effarea[t];
};
t.prototype.meff = function(t) {
return this._exData.meff[t];
};
t.prototype.stateExInfoByIdx = function(t) {
return this._exData.unit.states[t];
};
t.prototype.getStageNameByIdx = function(t) {
return this._exData.stages[t].name;
};
t.prototype.stageCount = function() {
return this._exData.stages.length;
};
t.prototype.fAvatarGroup = function(t) {
var e;
do {
var r = this.unitData(t, i.UNIT_ATTR_NAME.S_AVATAR);
if (null == r) break;
e = this._exData.unit.avatarGroup[String(r)];
} while (0);
return e;
};
t.prototype.setUnitData = function(t, e, r) {
do {
var n = String(t);
if (null == r) {
if (!this._unitData.hasOwnProperty(n)) break;
delete (i = this._unitData[n])[e];
s.default.len(i) < 1 && delete this._unitData[n];
} else {
this._unitData.hasOwnProperty(n) || (this._unitData[n] = {});
var i;
(i = this._unitData[n])[e] = r;
}
a.getManager().dispatchEvent("UNIT_ATTR_CHANGE", {
id: t,
attr: e
});
} while (0);
};
t.prototype.filterUnits = function(t) {
var e, r, n = [];
try {
for (var a = l(this._units), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
1 & t && !o.leave() || 2 & t && o.leave() || n.push(o.id());
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
return n;
};
t.prototype.getUnitIdByName = function(t) {
var e, r, n = -1, a = this._exData.unit.data, o = 0, s = String(i.UNIT_ATTR_NAME.NAME);
try {
for (var c = (e = void 0, l(a)), u = c.next(); !u.done; u = c.next()) {
if (u.value[s] == t) {
n = o;
break;
}
o++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
u && !u.done && (r = c.return) && r.call(c);
} finally {
if (e) throw e.error;
}
}
return n;
};
t.prototype.getIdByName = function(t) {
var e, r = this._exData.unit.data;
for (var n in r) if (r[n].name.endsWith(t)) {
e = n;
break;
}
return e;
};
t.prototype.skillIntro = function(t) {
return this._exData.skill.data[t].intro;
};
t.prototype.getSkill = function(t) {
return this._exData.skill.data[t];
};
t.prototype.itemConfig = function(t) {
return this._exData.item.config[t];
};
t.prototype.magicConfig = function(t) {
return this._exData.magic.config[t];
};
t.prototype.atkAreaUpgrade = function(t) {
var e = t;
do {
var r = String(t), n = this._exData.area.upgrade;
if (!n.hasOwnProperty(r)) break;
e = n[r];
} while (0);
return e;
};
t.prototype.weatherConfig = function(t) {
return this._exData.weather[t];
};
t.prototype.skillIntroProcess = function(e) {
var r, n, a, o, s, u, f, _, h, p, d, y, v = e.intro;
do {
var A = v.match(/\$\{.*?\}/g);
if (!A) break;
try {
for (var T = (r = void 0, l(A)), m = T.next(); !m.done; m = T.next()) {
var E = m.value;
if ("${temp}" != E) {
var I = E.substring(2, E.length - 1), g = void 0;
switch (I) {
case "unit":
g = c.default.unitName(e[I]);
break;

case "item":
g = t.instance().itemData(e[I], i.ITEM_ATTR_NAME.NAME);
break;

case "weathers":
g = "任意天气";
if (e.hasOwnProperty(I)) {
var b = e[I];
if (b.length < 1) break;
g = "";
try {
for (var N = (a = void 0, l(b)), L = N.next(); !L.done; L = N.next()) {
var S = L.value;
g += t.instance().weatherConfig(S).name + "、";
}
} catch (t) {
a = {
error: t
};
} finally {
try {
L && !L.done && (o = N.return) && o.call(N);
} finally {
if (a) throw a.error;
}
}
g = g.substring(0, g.length - 1);
break;
}
break;

case "magics":
g = "任意法术";
if (e.hasOwnProperty(I)) {
var U = e[I];
if (U.length < 1) break;
g = "";
try {
for (var O = (s = void 0, l(U)), M = O.next(); !M.done; M = O.next()) {
var C = M.value;
g += t.instance().magicData(C, i.MAGIC_ATTR_NAME.NAME) + "、";
}
} catch (t) {
s = {
error: t
};
} finally {
try {
M && !M.done && (u = O.return) && u.call(O);
} finally {
if (s) throw s.error;
}
}
g = g.substring(0, g.length - 1);
break;
}
break;

case "terrains":
g = "任意地形";
if (e.hasOwnProperty("terrains")) {
var R = e.terrains;
if (R.length < 1) break;
g = "";
try {
for (var P = (f = void 0, l(R)), x = P.next(); !x.done; x = P.next()) {
var k = x.value;
g += t.instance().getTerrainName(k) + "、";
}
} catch (t) {
f = {
error: t
};
} finally {
try {
x && !x.done && (_ = P.return) && _.call(P);
} finally {
if (f) throw f.error;
}
}
g = g.substring(0, g.length - 1);
break;
}
break;

case "magics_class":
g = "任意法术";
if (e.hasOwnProperty(I)) {
var w = e[I];
if (w.length < 1) break;
g = "";
try {
for (var G = (h = void 0, l(w)), B = G.next(); !B.done; B = G.next()) {
var D = B.value;
g += t.instance().magicClassData(D, i.MAGIC_ATTR_NAME.CLASS_NAME) + "、";
}
} catch (t) {
h = {
error: t
};
} finally {
try {
B && !B.done && (p = G.return) && p.call(G);
} finally {
if (h) throw h.error;
}
}
g = g.substring(0, g.length - 1);
break;
}
break;

case "hitareas":
var H = e[I];
g = "";
try {
for (var F = (d = void 0, l(H)), Y = F.next(); !Y.done; Y = F.next()) {
var j = Y.value;
g += t.instance().attackRangeName(j) + "、";
}
} catch (t) {
d = {
error: t
};
} finally {
try {
Y && !Y.done && (y = F.return) && y.call(F);
} finally {
if (d) throw d.error;
}
}
g = g.substring(0, g.length - 1);
break;

default:
if (0 == I.indexOf("hitarea")) {
g = t.instance().attackRangeName(e[I]);
break;
}
if (0 == I.indexOf("effarea")) {
g = t.instance().getAttEffAreaName(e[I]);
break;
}
var J = 0;
e.hasOwnProperty(I) && (J = e[I]);
g = String(J);
}
v = v.replace(E, g);
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
m && !m.done && (n = T.return) && n.call(T);
} finally {
if (r) throw r.error;
}
}
} while (0);
e.intro = v;
};
t.prototype.skillData = function(t) {
return this._exData.skill.data[t];
};
t.prototype.initLocalVar = function() {
for (var t = 0; t < 300; t++) delete this.vars[t];
};
t.EXP_LIMIT = 100;
t.UNIT_MAX_LEVEL = 50;
t.PHASE_LV = 15;
t.UNIT_BASE_VAL_MAX = 255;
t.PROPERTY_LIMIT = 999;
t.SOLDIERS = [ 210, 850 ];
t.AVAGER_UNIT_N = 3;
return t;
}();
r.default = u;
cc._RF.pop();
}, {
"./Config": "Config",
"./ItemStore": "ItemStore",
"./Manager": "Manager",
"./Tool": "Tool",
"./Unit": "Unit"
} ],
MsgBox2: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "79f7700M61Dv4CwJtX1z7jF", "MsgBox2");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this;
this._setBg("bg0");
for (var r = function(r) {
var a = n.seekNodeByName("bg0/button" + r);
a.tag2 = r;
n.addTouchEventListener(a, function(r, n) {
if (2 == n) {
var i = a.tag2;
e.removeFromParent();
t(i);
}
});
}, n = this, a = 0; a < 2; a++) r(a);
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
MsgBox3: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "d1717qmnT1DqoaU222I5O5A", "MsgBox3");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Instance"), c = cc._decorator, l = c.ccclass, u = (c.property, 
function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._n = 1;
return e;
}
e.prototype.onCreate = function(t) {
var e = this;
this._setBg("bg0");
var r = t.func;
this._count = t.count;
this._txt = t.txt;
this.seekCompByName(cc.Label, "bg0/button0/Background/Label").string = t.lab0;
var n = this.seekCompByName(cc.Label, "bg0/label");
n.string = s.default.format(this._txt, this._count);
this._lab = n;
for (var a = function(t) {
var n = i.seekNodeByName("bg0/button" + t);
n.tag2 = t;
i.addTouchEventListener(n, function(t, a) {
if (2 == a) {
e.removeFromParent();
var i = n.tag2;
i = 0 == i ? e._n : 0;
r(i);
}
});
}, i = this, o = 0; o < 2; o++) a(o);
var c = this.seekCompByName(cc.EditBox, "bg0/box1/editbox");
c.string = String(this._n);
this.m_manager.addEvent(this, c.node, "textChanged", null, "cc.EditBox", "textChanged");
};
e.prototype.textChanged = function(t, e) {
var r = Number(t);
r = Math.max(1, Math.min(r, this._count));
var n = String(r);
n != t && (e.string = n);
if (this._n != r) {
this._n = r;
this.dispatchEvent("INPUT_CHANGE", r);
}
};
return i([ l ], e);
}(o.default));
r.default = u;
cc._RF.pop();
}, {
"./Instance": "Instance",
"./UILayer": "UILayer"
} ],
MsgBox4: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0a930Y4YGNEobXFdODsTvc0", "MsgBox4");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UserDefault"), s = t("./MsgBox"), c = cc._decorator, l = c.ccclass, u = (c.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(e) {
t.prototype.onCreate.call(this, e);
this.tuoguan = this.seekCompByName(cc.Toggle, "bg0/tuoguan");
1 == o.default.getInstance().getIntegerForKey("TUOGUAN", 0) ? this.tuoguan.check() : this.tuoguan.uncheck();
};
e.prototype._callback = function(t, e) {
if (2 == e) {
var r = t.tag2;
o.default.getInstance().setIntegerForKey("TUOGUAN", this.tuoguan.isChecked ? 1 : 0);
this.tuoguan.isChecked && (r |= 2);
this._fn && this._fn(r);
this.removeFromParent();
}
};
return i([ l ], e);
}(s.default));
r.default = u;
cc._RF.pop();
}, {
"./MsgBox": "MsgBox",
"./UserDefault": "UserDefault"
} ],
MsgBox: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "2bce5heY8RI8ZHpSgHQE022", "MsgBox");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = cc._decorator, l = c.ccclass, u = (c.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
this._setBg("bg0");
this._fn = t.fn;
this.node.zIndex = s.Z_INDEX.MSGBOX;
var e = 3;
t.hasOwnProperty("flag") && (e = t.flag);
t.txt && (this.seekCompByName(cc.Label, "bg0/label").string = t.txt);
var r = this.seekNodeByName("Panel_cancel");
r.tag2 = 1;
this.addTouchEventListener(r, this._callback.bind(this));
for (var n = [], a = 0; a < 2; a++) {
var i = this.seekNodeByName("bg0/button" + a);
if (e & 1 << a) {
n.push(i);
i.tag2 = a;
this.addTouchEventListener(i, this._callback.bind(this));
} else i.active = !1;
}
if (1 == n.length) {
var o = n[0].position;
o.x = 0;
n[0].position = o;
}
};
e.prototype._callback = function(t, e) {
if (2 == e) {
var r = t.tag2;
this._fn && this._fn(r);
this.removeFromParent();
}
};
return i([ l ], e);
}(o.default));
r.default = u;
cc._RF.pop();
}, {
"./Config": "Config",
"./UILayer": "UILayer"
} ],
NoticeInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "9a890+nD5lJ84e7dRpcSl64", "NoticeInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = s.property, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.sv = null;
e.item = null;
e._show = !0;
e._items = [];
return e;
}
e.prototype.onCreate = function() {
var t = this, e = this.seekNodeByName("bg"), r = this.seekCompByName(cc.Button, "button", e), n = e.getContentSize();
this._posShow = e.position;
this._posHide = cc.v2(this._posShow.x, e.position.y - n.height);
this.addTouchEventListener(r, function(r, n) {
if (2 == n) {
e.stopAllActions();
e.runAction(cc.moveTo(.6, t._show ? t._posHide : t._posShow).easing(cc.easeQuarticActionOut()));
t._show = !t._show;
}
});
this.addEventListener("NOTICE_MSG", function(e) {
var r = void 0;
if (0 == t._items.length) {
(r = t.item).active = !0;
t._items.push(r);
} else if (t._items.length < 100) {
(r = cc.instantiate(t.item)).parent = t.item.parent;
t._items.push(r);
} else {
(r = t._items.splice(0, 1)[0]).removeFromParent(!1);
t.sv.content.getComponent(cc.Layout).node.addChild(r);
t._items.push(r);
}
var n = t.seekCompByName(cc.Label, "lab", r);
n.string = e.txt;
n._forceUpdateRenderData(!0);
var a = n.node.getContentSize();
a.height += 8;
r.setContentSize(a);
t.sv.scrollToBottom();
});
};
i([ l(cc.ScrollView) ], e.prototype, "sv", void 0);
i([ l(cc.Node) ], e.prototype, "item", void 0);
return i([ c ], e);
}(o.default);
r.default = u;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
OtherUnitInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "626e6UrAW1J06gWrkzWb+1f", "OtherUnitInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./InfoBaseLayer"), s = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, c = cc._decorator, l = c.ccclass, u = (c.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(e) {
var r, n, a, i;
t.prototype.onCreate.call(this, e);
var o = e.data, c = o.c, l = c.unit(), u = [ l.name(), l.lv(), l.armName() ], f = this.seekNodeByName("bg"), _ = 0;
try {
for (var h = s(u), p = h.next(); !p.done; p = h.next()) {
var d = p.value;
(g = this.seekCompByName(cc.Label, "label" + _, f)).string = String(d);
_++;
}
} catch (t) {
r = {
error: t
};
} finally {
try {
p && !p.done && (n = h.return) && n.call(h);
} finally {
if (r) throw r.error;
}
}
var y = c.hp_cur();
o.hasOwnProperty("hp") && (y = o.hp);
var v = c.mp_cur();
o.hasOwnProperty("mp") && (v = o.mp);
try {
for (var A = s([ "hp_add", "mp_add" ]), T = A.next(); !T.done; T = A.next()) {
var m = T.value;
if (o.hasOwnProperty(m)) switch (m) {
case "hp_add":
this._kvs.push({
idx: 0,
src: y,
dsc: y + o.hp_add,
max: c.hp()
});
break;

case "mp_add":
this._kvs.push({
idx: 1,
src: v,
dsc: v + o.mp_add,
max: c.mp()
});
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
T && !T.done && (i = A.return) && i.call(A);
} finally {
if (a) throw a.error;
}
}
for (var E = [ [ y, c.hp() ], [ v, c.mp() ] ], I = 0; I < 2; I++) {
d = E[I];
var g, b = this.seekCompByName(cc.ProgressBar, "p" + I, f);
this._bars.push(b);
b.progress = d[0] / d[1];
(g = this.seekCompByName(cc.Label, "label0", b.node)).string = String(d[0]);
this._labs.push(g);
(g = this.seekCompByName(cc.Label, "label1", b.node)).string = String(d[1]);
}
this._next();
};
return i([ l ], e);
}(o.default));
r.default = u;
cc._RF.pop();
}, {
"./InfoBaseLayer": "InfoBaseLayer"
} ],
ProgressLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "88c14jmB4xMyarmQE+rSokl", "ProgressLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.m_label = null;
e.m_process = null;
return e;
}
e.prototype.onCreate = function() {
this.m_label = this.seekCompByName(cc.Label, "label");
this.addEventListener("setProgress", this.onProcess.bind(this));
};
e.prototype.onProcess = function(t) {
this.m_label.string = "资源加载中" + Math.floor(100 * t) + "%";
};
e.prototype.releaseSelf = function() {};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
PropertyLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "83681isdFdEW5RDlyQOHEGk", "PropertyLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Instance"), l = t("./Model"), u = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, f = cc._decorator, _ = f.ccclass, h = (f.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._panel = [];
e._btns = [];
e._flag = 0;
e._nodePools = [];
return e;
}
e.prototype.releaseSelf = function() {
var t, e;
try {
for (var r = u(this._nodePools), n = r.next(); !n.done; n = r.next()) n.value.clear();
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
};
e.prototype.onCreate = function() {
var t, e, r = this;
this._setBg("bg");
for (var n = 0; n < 2; n++) this._nodePools.push(new cc.NodePool());
var a = this.seekNodeByName("bg");
this._contents = [];
for (var i = 0; i < 2; i++) {
var o = this.seekNodeByName("panel" + i, a);
this._panel.push(o);
var s = this.seekNodeByName("scrollview/view/content", o);
this._contents.push(s);
try {
for (var c = (t = void 0, u(s.children)), l = c.next(); !l.done; l = c.next()) {
var f = l.value;
this.addTouchEventListener(f, this._onEquipOnClick.bind(this));
}
} catch (e) {
t = {
error: e
};
} finally {
try {
l && !l.done && (e = c.return) && e.call(c);
} finally {
if (t) throw t.error;
}
}
}
this.addTouchEventListener(this.seekNodeByName("Panel_cancel"), function(t, e) {
2 == e && r.removeFromParent();
});
for (i = 0; i < 3; i++) {
var _ = this.seekCompByName(cc.Button, "button" + i, a);
_.node.tag2 = i;
this.addTouchEventListener(_, function(t, e) {
if (2 == e) {
var n = t.node.tag2;
2 == n ? r.removeFromParent() : r._currentSel(n);
}
});
this._btns.push(_);
}
this._currentSel(0);
};
e.prototype._onEquipOnClick = function(t, e) {
if (2 == e) {
var r = t.tag2;
this.addLayer(c.default.LAYER.ItemLayer, r);
}
};
e.prototype._currentSel = function(t) {
var e = this, r = function() {
if (n._sel == t) return "break";
n._sel = t;
for (var r = 0; r < 2; r++) {
n._btns[r].interactable = t != r;
n._panel[r].active = t == r;
}
var a = 1 << t;
if (n._flag & a) return "break";
n._flag |= a;
for (var i = n._contents[t]; i.children.length > 0; ) n._nodePools[t].put(i.children[0]);
var o = l.default.instance().itemStore();
if (0 == t) {
var c, f = o.allItem(s.ITEM_CATEGORY_FLAG.WEAPONS | s.ITEM_CATEGORY_FLAG.ARMOR | s.ITEM_CATEGORY_FLAG.AUXILIARY);
n.fastInitList(f, 5, function(r) {
var n = function() {
if (r.category() == s.ITEM_CATEGORY.PROPERTY) return "break";
if (e._nodePools[t].size() > 0) c = e._nodePools[t].get(); else {
c = cc.instantiate(c);
e.addTouchEventListener(c, e._onEquipOnClick.bind(e));
}
c.parent = e._contents[t];
c.tag2 = r;
var n = "---";
switch (r.category()) {
case s.ITEM_CATEGORY.WEAPONS:
case s.ITEM_CATEGORY.ARMOR:
n = r.lv();
r.intro_add_attr();
break;

case s.ITEM_CATEGORY.AUXILIARY:
}
for (var a = r.exp(), i = l.default.EXP_LIMIT, o = (r.name_skills(), [ r.name(), "仓库", r.name_property(), n, a >= i ? "MAX" : a ]), u = [], f = 0; f < 5; f++) {
var _ = e.seekCompByName(cc.Label, "label" + f, c);
_.string = String(o[f]);
u.push(_);
}
var h = "Global/texture/Item/" + r.icon() + "-1", p = c;
e.loadByUrl(function(t) {
t.err || (e.seekCompByName(cc.Sprite, "box2/icon", p).spriteFrame = t.ret);
}, h, cc.SpriteFrame);
u[4].node.color = a >= i ? cc.color(0, 0, 192) : cc.color(0);
u[1].node.color = "仓库" == u[1].string ? cc.color(139, 33, 33) : cc.color(0);
};
do {
if ("break" === n()) break;
} while (0);
});
return "break";
}
var _, h = o.allItem(s.ITEM_CATEGORY_FLAG.PROPERTY);
n.fastInitList(h, 5, function(r) {
var n, a;
if (e._nodePools[t].size() > 0) _ = e._nodePools[t].get(); else {
_ = cc.instantiate(_);
e.addTouchEventListener(_, e._onEquipOnClick.bind(e));
}
_.parent = e._contents[t];
_.tag2 = r;
var i = [ r.name(), r.count() ], o = 0;
try {
for (var s = (n = void 0, u(i)), c = s.next(); !c.done; c = s.next()) {
c.value;
e.seekCompByName(cc.Label, "label" + o, _).string = String(i[o]);
o++;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
c && !c.done && (a = s.return) && a.call(s);
} finally {
if (n) throw n.error;
}
}
var l = "Global/texture/Item/" + r.icon() + "-1", f = _;
e.loadByUrl(function(t) {
t.err || (e.seekCompByName(cc.Sprite, "box2/icon", f).spriteFrame = t.ret);
}, l, cc.SpriteFrame);
});
}, n = this;
do {
if ("break" === r()) break;
} while (0);
};
return i([ _ ], e);
}(o.default));
r.default = h;
cc._RF.pop();
}, {
"./Config": "Config",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
PyManager: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "cc60bLpYL1CLZUCdK588e8A", "PyManager");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n, a, i = t("./Tool"), o = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, s = cc._decorator;
s.ccclass, s.property;
(function(t) {
t[t.LOAD_CONST = 0] = "LOAD_CONST";
t[t.MAKE_FUNCTION = 1] = "MAKE_FUNCTION";
t[t.STORE_NAME = 2] = "STORE_NAME";
t[t.LOAD_NAME = 3] = "LOAD_NAME";
t[t.CALL_FUNCTION = 4] = "CALL_FUNCTION";
t[t.COMPARE_OP = 5] = "COMPARE_OP";
t[t.POP_JUMP_IF_FALSE = 6] = "POP_JUMP_IF_FALSE";
t[t.POP_TOP = 7] = "POP_TOP";
t[t.JUMP_FORWARD = 8] = "JUMP_FORWARD";
t[t.JUMP_ABSOLUTE = 9] = "JUMP_ABSOLUTE";
t[t.RETURN_VALUE = 10] = "RETURN_VALUE";
t[t.LOAD_GLOBAL = 11] = "LOAD_GLOBAL";
t[t.EXTENDED_ARG = 12] = "EXTENDED_ARG";
t[t.BUILD_LIST = 13] = "BUILD_LIST";
t[t.POP_JUMP_IF_TRUE = 14] = "POP_JUMP_IF_TRUE";
t[t.STORE_FAST = 15] = "STORE_FAST";
t[t.LOAD_FAST = 16] = "LOAD_FAST";
t[t.BINARY_ADD = 17] = "BINARY_ADD";
t[t.BINARY_SUBTRACT = 18] = "BINARY_SUBTRACT";
t[t.BINARY_MULTIPLY = 19] = "BINARY_MULTIPLY";
t[t.STORE_GLOBAL = 20] = "STORE_GLOBAL";
t[t.GET_ITER = 21] = "GET_ITER";
t[t.FOR_ITER = 22] = "FOR_ITER";
t[t.INPLACE_ADD = 23] = "INPLACE_ADD";
t[t.BINARY_SUBSCR = 24] = "BINARY_SUBSCR";
t[t.STORE_SUBSCR = 25] = "STORE_SUBSCR";
t[t.DUP_TOP_TWO = 26] = "DUP_TOP_TWO";
t[t.INPLACE_SUBTRACT = 27] = "INPLACE_SUBTRACT";
t[t.ROT_THREE = 28] = "ROT_THREE";
t[t.STORE_ATTR = 29] = "STORE_ATTR";
t[t.LOAD_ATTR = 30] = "LOAD_ATTR";
t[t.BUILD_CONST_KEY_MAP = 31] = "BUILD_CONST_KEY_MAP";
t[t.DUP_TOP = 32] = "DUP_TOP";
t[t.ROT_TWO = 33] = "ROT_TWO";
t[t.BUILD_MAP = 34] = "BUILD_MAP";
t[t.JUMP_IF_FALSE_OR_POP = 35] = "JUMP_IF_FALSE_OR_POP";
t[t.LOAD_METHOD = 36] = "LOAD_METHOD";
t[t.CALL_METHOD = 37] = "CALL_METHOD";
t[t.BINARY_MODULO = 38] = "BINARY_MODULO";
t[t.JUMP_IF_TRUE_OR_POP = 39] = "JUMP_IF_TRUE_OR_POP";
t[t.UNARY_NEGATIVE = 40] = "UNARY_NEGATIVE";
t[t.BINARY_FLOOR_DIVIDE = 41] = "BINARY_FLOOR_DIVIDE";
t[t.IMPORT_NAME = 42] = "IMPORT_NAME";
t[t.IMPORT_STAR = 43] = "IMPORT_STAR";
t[t.DELETE_SUBSCR = 44] = "DELETE_SUBSCR";
t[t.BINARY_TRUE_DIVIDE = 45] = "BINARY_TRUE_DIVIDE";
t[t.UNARY_NOT = 46] = "UNARY_NOT";
t[t.NOP = 47] = "NOP";
t[t.LIST_EXTEND = 48] = "LIST_EXTEND";
t[t.BUILD_TUPLE = 49] = "BUILD_TUPLE";
t[t.LIST_APPEND = 50] = "LIST_APPEND";
t[t.FORMAT_VALUE = 51] = "FORMAT_VALUE";
t[t.BUILD_STRING = 52] = "BUILD_STRING";
})(n || (n = {}));
(function(t) {
t[t.Function = 0] = "Function";
t[t.JSFunction = 1] = "JSFunction";
t[t.Range = 2] = "Range";
t[t.Iterator = 3] = "Iterator";
t[t.Address = 4] = "Address";
t[t.Tuple = 5] = "Tuple";
t[t.Method_Function = 6] = "Method_Function";
})(a || (a = {}));
var c = function() {
function t(t) {
var e = this;
this._index = 0;
this._buffer = null;
this._funcs = {};
this._module = {};
this._yieldCount = 0;
this._running = !0;
this._state1 = !1;
this._ex_param = 0;
this.reset();
this._helper = t;
this.add_function("print", function(t) {
var e, r, n = t.params();
try {
for (var a = o(n), i = a.next(); !i.done; i = a.next()) i.value;
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
});
this.add_function("range", function(t) {
var e = t.params();
return {
__pyType: a.Range,
start: e[0],
end: e[1]
};
});
this.add_function("len", function(t) {
return t.params()[0].length;
}, !0);
this.add_function("call", function(t) {
var r = t.params()[0];
e.call(r);
}, !1);
this.add_function("hasFunc", this.hasFunc.bind(this));
this.add_var("Math", Math);
this.add_var("System", this);
this.add_function("int", function(t) {
var e = t.params()[0];
return Number(e);
}, !0);
this.add_function("str", function(t) {
var e = t.params()[0];
return String(e);
}, !0);
this.add_function("random", function(t) {
var e = t.params();
return i.default.random(e[0], e[1]);
}, !0);
this.add_var("list", "list");
}
t.prototype.running = function() {
return this._running;
};
t.prototype._setIsPause = function() {
this._state1 = !0;
};
t.prototype.destory = function() {
this._running = !1;
};
t.prototype.pauseState = function() {
return 0 != this._yieldCount;
};
t.prototype.pause = function() {
this._yieldCount++;
};
t.prototype.resume = function() {
this._yieldCount--;
if (0 == this._yieldCount && this._state1) {
this._state1 = !1;
this._helper.next();
}
};
t.prototype.setRet = function(t) {
this._return = t;
};
t.prototype.ret = function() {
return this._return;
};
t.prototype.setArgv = function(t) {
this._argv = t;
};
t.prototype.argv = function() {
return this._argv;
};
t.prototype.params = function() {
return this._params;
};
t.prototype.reset = function() {
this._stack = [];
this._funcStack = [];
this._global = {};
this._yieldCount = 0;
this._running = !0;
this._state1 = !1;
this._return = void 0;
this._argv = void 0;
};
t.prototype.setHelper = function(t) {
this._helper = t;
};
t.prototype.push = function(t) {
this._stack.push(t);
};
t.prototype.add_function = function(t, e, r) {
void 0 === r && (r = !0);
this._module[t] = {
__pyType: a.JSFunction,
func: e,
hasRet: r
};
};
t.prototype.add_var = function(t, e) {
this._module[t] = e;
};
t.prototype.stackTop = function() {
return this._stack[this._stack.length - 1];
};
t.prototype.haveFunction = function(t) {
return this._funcs.hasOwnProperty(t);
};
t.prototype.loadBin = function(t) {
var e = 0;
do {
var r = t._buffer;
this._buffer = new Uint8Array(r);
if (!this.readString().endsWith("python")) {
e = 1;
break;
}
for (var n = this.readInteger(), i = 0; i < n; i++) {
for (var o = this.readString(), s = [], c = this.readInteger(), l = 0; l < c; l++) {
var u = this.readString(), f = u.charCodeAt(0);
if (60 != f) if (40 != f) if (39 != f) if (45 == f || f >= 48 && f <= 57) s.push(Number(u)); else switch (u) {
case "None":
s.push(void 0);
break;

case "True":
s.push(!0);
break;

case "False":
s.push(!1);
} else s.push(u.substring(1, u.length - 1)); else {
u = (u = (u = (u = (u = u.replace(/\s/g, "")).replace(/\(/g, "[")).replace(/\)/g, "]")).replace(/,\]/g, "]")).replace(/'/g, '"');
s.push({
__pyType: a.Tuple,
tuple: JSON.parse(u)
});
} else s.push({
__pyType: a.Address,
address: u.substring(1, u.length - 1)
});
}
var _ = [];
c = this.readInteger();
for (l = 0; l < c; l++) _.push(this.readString());
var h = [];
c = this.readInteger();
for (l = 0; l < c; l++) h.push(this.readString());
var p = {};
c = this.readInteger();
for (l = 0; l < c; l++) {
var d = this.readInteger(), y = this.readInteger();
p[String(d)] = y;
}
c = this.readInteger();
this._funcs[o] = {
consts: s,
names: _,
globals: h,
lines: p,
bytes: this._index
};
this._index += c;
}
} while (0);
return e;
};
t.prototype.call = function(t, e) {
void 0 === e && (e = []);
this._funcStack.push({
name: t,
fast: e,
func: this._funcs[t],
ip: 0
});
};
t.prototype.hasFunc = function(t) {
var e = t.params()[0];
return !!this._funcs.hasOwnProperty(e);
};
t.prototype.getExArg = function(t) {
var e = this._buffer[t + 1];
if (0 != this._ex_param) {
e = this._ex_param << 8 | e;
this._ex_param = 0;
}
return e;
};
t.prototype.run = function() {
var t, e, r, i, s, c, l = this._funcStack[this._funcStack.length - 1], u = l.func, f = u.bytes + l.ip, _ = this._buffer[f];
l.ip += 2;
switch (_) {
case n.LOAD_CONST:
var h = this.getExArg(f), p = u.consts[h];
this._stack.push(p);
break;

case n.MAKE_FUNCTION:
var d = this._stack.pop(), y = this._stack.pop(), v = this.getExArg(f), A = void 0;
4 & v && (A = this._stack.pop());
var T = void 0;
1 & v && (T = this._stack.pop());
this._stack.push({
__pyType: a.Function,
name: d,
address: y.address,
annotations: A,
defaults: T
});
break;

case n.STORE_NAME:
h = this.getExArg(f), d = u.names[h];
this._global[d] = this._stack.pop();
break;

case n.LOAD_GLOBAL:
h = this.getExArg(f), d = u.globals[h];
this._global.hasOwnProperty(d) ? this._stack.push(this._global[d]) : this._stack.push(this._module[d]);
break;

case n.LOAD_NAME:
h = this.getExArg(f), d = u.names[h];
this._global.hasOwnProperty(d) ? this._stack.push(this._global[d]) : this._stack.push(this._module[d]);
break;

case n.CALL_FUNCTION:
for (var m = this.getExArg(f), E = [], I = 0; I < m; I++) E.unshift(this._stack.pop());
if ((ht = this._stack.pop()).hasOwnProperty("__pyType")) switch (ht.__pyType) {
case a.Function:
this._funcStack.push({
name: ht.name,
fast: E,
func: this._funcs[ht.address],
ip: 0,
defaults: ht.defaults
});
break;

case a.JSFunction:
this._params = E;
var g = ht.func(this);
this._params = void 0;
ht.hasRet && this._stack.push(g);
} else {
var b = {
__proto__: ht.prototype
};
ht.apply(b, E);
this._stack.push(b);
}
break;

case n.COMPARE_OP:
var N = this._stack.pop(), L = typeof (j = this._stack.pop()), S = typeof N, U = this.getExArg(f), O = !1;
if ("number" == L && "number" == S) switch (U) {
case 0:
O = j < N;
break;

case 1:
O = j <= N;
break;

case 2:
O = j == N;
break;

case 3:
O = j != N;
break;

case 4:
O = j > N;
break;

case 5:
O = j >= N;
} else switch (U) {
case 2:
O = j == N;
break;

case 3:
O = j != N;
}
this._stack.push(O);
break;

case n.JUMP_IF_TRUE_OR_POP:
var M = this._stack.pop(), C = this.getExArg(f);
if (M) {
l.ip = C << 1;
this._stack.push(M);
}
break;

case n.POP_JUMP_IF_TRUE:
M = this._stack.pop(), C = this.getExArg(f);
M && (l.ip = C << 1);
break;

case n.JUMP_IF_FALSE_OR_POP:
M = this._stack.pop(), C = this.getExArg(f);
if (!M) {
l.ip = C << 1;
this._stack.push(M);
}
break;

case n.POP_JUMP_IF_FALSE:
M = this._stack.pop(), C = this.getExArg(f);
M || (l.ip = C << 1);
break;

case n.JUMP_ABSOLUTE:
l.ip = this.getExArg(f) << 1;
break;

case n.RETURN_VALUE:
this._funcStack.pop();
this._running = this._funcStack.length > 0;
break;

case n.EXTENDED_ARG:
this._ex_param = this._buffer[f + 1];
break;

case n.BUILD_LIST:
var R = this.getExArg(f), P = [];
for (I = 0; I < R; I++) {
var x = this._stack.pop();
P.unshift(x);
}
this._stack.push(P);
break;

case n.LIST_APPEND:
case n.LIST_EXTEND:
R = this.getExArg(f);
var k = [];
for (I = 0; I < R; I++) k.push(this._stack.pop());
var w = this.stackTop();
try {
for (var G = o(k), B = G.next(); !B.done; B = G.next()) if (($ = B.value).hasOwnProperty("__pyType") && $.__pyType == a.Tuple) try {
for (var D = (r = void 0, o($.tuple)), H = D.next(); !H.done; H = D.next()) {
var F = H.value;
w.push(F);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
H && !H.done && (i = D.return) && i.call(D);
} finally {
if (r) throw r.error;
}
} else w.push($);
} catch (e) {
t = {
error: e
};
} finally {
try {
B && !B.done && (e = G.return) && e.call(G);
} finally {
if (t) throw t.error;
}
}
break;

case n.STORE_FAST:
h = this.getExArg(f);
l.fast[h] = this._stack.pop();
break;

case n.LOAD_FAST:
h = this.getExArg(f);
var Y = l.fast;
this._stack.push(Y[h]);
break;

case n.INPLACE_SUBTRACT:
N = this._stack.pop();
var j = this._stack.pop();
this._stack.push(j - N);
break;

case n.BINARY_MODULO:
N = this._stack.pop(), j = this._stack.pop();
this._stack.push(j % N);
break;

case n.BINARY_ADD:
case n.INPLACE_ADD:
N = this._stack.pop(), j = this._stack.pop();
this._stack.push(j + N);
break;

case n.BINARY_SUBTRACT:
N = this._stack.pop(), j = this._stack.pop();
this._stack.push(j - N);
break;

case n.BINARY_MULTIPLY:
N = this._stack.pop(), j = this._stack.pop();
this._stack.push(j * N);
break;

case n.BINARY_FLOOR_DIVIDE:
N = this._stack.pop(), j = this._stack.pop();
this._stack.push(Math.floor(j / N));
break;

case n.BINARY_TRUE_DIVIDE:
N = this._stack.pop(), j = this._stack.pop();
this._stack.push(j / N);
break;

case n.POP_TOP:
this._stack.pop();
break;

case n.JUMP_FORWARD:
h = this.getExArg(f) << 1;
l.ip += h;
break;

case n.GET_ITER:
var J = this._stack.pop();
if (J instanceof Array) {
this._stack.push({
__pyType: a.Iterator,
obj: J,
idx: 0
});
break;
}
if (J.hasOwnProperty("__pyType")) {
this._stack.push({
__pyType: a.Iterator,
obj: J,
idx: 0
});
break;
}
var K = [];
for (var W in J) K.push(W);
this._stack.push({
__pyType: a.Iterator,
obj: K,
idx: 0
});
break;

case n.DELETE_SUBSCR:
var X = this._stack.pop();
delete (b = this._stack.pop())[X];
break;

case n.BINARY_SUBSCR:
X = this._stack.pop(), b = this._stack.pop();
this._stack.push(b[X]);
break;

case n.FOR_ITER:
var Z = void 0;
do {
var V = this._stack[this._stack.length - 1];
b = V.obj, h = V.idx;
if (b instanceof Array) {
h < b.length && (Z = b[h]);
V.idx++;
break;
}
var Q = b.start + h;
if (Q < b.end) {
Z = Q;
V.idx++;
break;
}
} while (0);
if (null != Z) this._stack.push(Z); else {
this._stack.pop();
var z = this.getExArg(f) << 1;
l.ip += z;
}
break;

case n.LOAD_ATTR:
b = this._stack.pop(), h = this.getExArg(f);
var q = u.globals[h];
this._stack.push(b[q]);
break;

case n.STORE_ATTR:
b = this._stack.pop(), M = this._stack.pop(), h = this.getExArg(f);
b[q = u.globals[h]] = M;
break;

case n.STORE_SUBSCR:
X = this._stack.pop(), b = this._stack.pop();
var $ = this._stack.pop();
b[X] = $;
break;

case n.DUP_TOP:
var tt = this._stack[this._stack.length - 1];
this._stack.push(tt);
break;

case n.DUP_TOP_TWO:
var et = this._stack[this._stack.length - 2], rt = this._stack[this._stack.length - 1];
this._stack.push(et);
this._stack.push(rt);
break;

case n.ROT_THREE:
var nt = this._stack.length, at = this._stack[nt - 1], it = this._stack[nt - 2], ot = this._stack[nt - 3];
this._stack[nt - 1] = it;
this._stack[nt - 2] = ot;
this._stack[nt - 3] = at;
break;

case n.ROT_TWO:
nt = this._stack.length, at = this._stack[nt - 1], it = this._stack[nt - 2];
this._stack[nt - 1] = it;
this._stack[nt - 2] = at;
break;

case n.BUILD_MAP:
R = this.getExArg(f);
var st = {};
for (I = 0; I < R; I++) {
$ = this._stack.pop();
st[this._stack.pop()] = $;
}
this._stack.push(st);
break;

case n.BUILD_CONST_KEY_MAP:
var ct = this.getExArg(f);
K = (K = this._stack.pop()).tuple;
for (var lt = [], ut = 0; ut < ct; ut++) lt.unshift(this._stack.pop());
st = {}, I = 0;
try {
for (var ft = o(K), _t = ft.next(); !_t.done; _t = ft.next()) {
st[_t.value] = lt[I];
I++;
}
} catch (t) {
s = {
error: t
};
} finally {
try {
_t && !_t.done && (c = ft.return) && c.call(ft);
} finally {
if (s) throw s.error;
}
}
this._stack.push(st);
break;

case n.LOAD_METHOD:
b = this._stack.pop(), h = this.getExArg(f), d = u.globals[h];
this._stack.push(this.loadMethod(b, d));
break;

case n.CALL_METHOD:
for (ct = this.getExArg(f), E = [], I = 0; I < ct; I++) E.unshift(this._stack.pop());
var ht, pt = (ht = this._stack.pop()).func.apply(ht.obj, E);
null !== pt && this._stack.push(pt);
break;

case n.UNARY_NEGATIVE:
$ = this._stack.pop();
this._stack.push(-$);
break;

case n.UNARY_NOT:
R = this._stack.length - 1;
this._stack[R] = !this._stack[R];
break;

case n.IMPORT_NAME:
case n.IMPORT_STAR:
case n.NOP:
break;

case n.BUILD_TUPLE:
R = this.getExArg(f);
var dt = [];
for (I = 0; I < R; I++) dt.unshift(this._stack.pop());
this._stack.push({
__pyType: a.Tuple,
tuple: dt
});
break;

case n.FORMAT_VALUE:
var yt = at = this._stack.pop();
"number" == typeof at && (yt = String(at));
this._stack.push(yt);
break;

case n.BUILD_STRING:
var vt = [];
for ($ = this.getExArg(f), I = 0; I < $; I++) vt.unshift(this._stack.pop());
yt = vt.join("");
this._stack.push(yt);
}
};
t.prototype.loadMethod = function(t, e) {
t[e];
return {
__pyType: a.Method_Function,
func: t[e],
obj: t
};
};
t.prototype.readByte = function() {
var t = this._buffer[this._index];
this._index++;
return t;
};
t.prototype.readInteger = function() {
for (var t = this.readByte(), e = 0, r = 0, n = 7; n >= 0; n--) {
var a = 1 << n;
if (0 == (t & a)) break;
r |= a;
e++;
}
t &= ~r;
for (n = 0; n < e; n++) {
t <<= 8;
t |= this.readByte();
}
return t;
};
t.prototype.readString = function() {
for (var t = "", e = this._index; ;) {
var r = this._buffer[e];
if (0 == r) {
e++;
break;
}
var n = 0;
if (0 != (128 & r)) {
n++;
if (0 != (192 & r)) {
n++;
0 != (32 & r) && n++;
}
}
if (n > 0) {
for (var a = 255, i = 0; i < n; i++) a &= ~(1 << 7 - i);
var o = a & this._buffer[e];
for (i = 1; i < n; i++) {
o <<= 6;
o |= 63 & this._buffer[e + i];
}
t += String.fromCharCode(o);
e += n - 1;
} else t += String.fromCharCode(r);
e++;
}
this._index = e;
return t;
};
return t;
}();
r.default = c;
cc._RF.pop();
}, {
"./Tool": "Tool"
} ],
RControlScript: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "c43b8O0rJ5FPJGYqHAMldaV", "RControlScript");
var n = this && this.__awaiter || function(t, e, r, n) {
return new (r || (r = Promise))(function(a, i) {
function o(t) {
try {
c(n.next(t));
} catch (t) {
i(t);
}
}
function s(t) {
try {
c(n.throw(t));
} catch (t) {
i(t);
}
}
function c(t) {
t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r(function(t) {
t(e);
})).then(o, s);
var e;
}
c((n = n.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(r, "__esModule", {
value: !0
});
r.RControlScript = void 0;
var i, o = t("./PyManager");
r.RControlScript = function(t) {
return n(this, void 0, void 0, function() {
var e, r, n, s, c, l, u;
return a(this, function(a) {
switch (a.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = a.sent();
i = e.delegate;
r = [];
e.hasOwnProperty("params") && (r = e.params);
n = i.scriptInfo();
t = e.helper;
if (!n) return [ 3, 2 ];
n.setHelper(t);
return [ 3, 4 ];

case 2:
s = e.filename;
i.loadBinFile(s, t);
return [ 4, t.wait() ];

case 3:
c = a.sent();
n = new o.default(t);
i.setPyManager(n);
n.loadBin(c);
i.setScriptInfo(n);
a.label = 4;

case 4:
e.hasOwnProperty("argv") && (l = e.argv);
n.reset();
n.setArgv(l);
u = "";
e.hasOwnProperty("func_name") && (u = e.func_name);
n.call(u, r);
a.label = 5;

case 5:
if (!n.running()) return [ 3, 8 ];
n.run();
if (!n.pauseState()) return [ 3, 7 ];
n._setIsPause();
return [ 4, t.wait() ];

case 6:
a.sent();
a.label = 7;

case 7:
return [ 3, 5 ];

case 8:
e.func && e.func(n.ret());
n.reset();
return [ 2 ];
}
});
});
};
cc._RF.pop();
}, {
"./PyManager": "PyManager"
} ],
RewardLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "b3d2anL2qlJBKf4G8F/Vd6f", "RewardLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
}, o = this && this.__awaiter || function(t, e, r, n) {
return new (r || (r = Promise))(function(a, i) {
function o(t) {
try {
c(n.next(t));
} catch (t) {
i(t);
}
}
function s(t) {
try {
c(n.throw(t));
} catch (t) {
i(t);
}
}
function c(t) {
t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r(function(t) {
t(e);
})).then(o, s);
var e;
}
c((n = n.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var r, n, a, i, o = {
label: 0,
sent: function() {
if (1 & a[0]) throw a[1];
return a[1];
},
trys: [],
ops: []
};
return i = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
return this;
}), i;
function s(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(i) {
if (r) throw new TypeError("Generator is already executing.");
for (;o; ) try {
if (r = 1, n && (a = 2 & i[0] ? n.return : i[0] ? n.throw || ((a = n.return) && a.call(n), 
0) : n.next) && !(a = a.call(n, i[1])).done) return a;
(n = 0, a) && (i = [ 2 & i[0], a.value ]);
switch (i[0]) {
case 0:
case 1:
a = i;
break;

case 4:
o.label++;
return {
value: i[1],
done: !1
};

case 5:
o.label++;
n = i[1];
i = [ 0 ];
continue;

case 7:
i = o.ops.pop();
o.trys.pop();
continue;

default:
if (!(a = o.trys, a = a.length > 0 && a[a.length - 1]) && (6 === i[0] || 2 === i[0])) {
o = 0;
continue;
}
if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
o.label = i[1];
break;
}
if (6 === i[0] && o.label < a[1]) {
o.label = a[1];
a = i;
break;
}
if (a && o.label < a[2]) {
o.label = a[2];
o.ops.push(i);
break;
}
a[2] && o.ops.pop();
o.trys.pop();
continue;
}
i = e.call(t, o);
} catch (t) {
i = [ 6, t ];
n = 0;
} finally {
r = a = 0;
}
if (5 & i[0]) throw i[1];
return {
value: i[0] ? i[1] : void 0,
done: !0
};
}
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var c = t("./UILayer"), l = t("./UserDefault"), u = t("./Config"), f = t("./CoroutineHelper"), _ = cc._decorator, h = _.ccclass;
_.property;
function p(t) {
return o(this, void 0, void 0, function() {
var e, r, n, a, i, o, c, u, f, _, h, p, d, y, v, A, T;
return s(this, function(m) {
switch (m.label) {
case 0:
return [ 4, t.wait() ];

case 1:
e = m.sent();
r = e.delegate;
n = [];
for (d = 0; d < 3; d++) {
(a = r.seekNodeByName("bg" + d)).active = !1;
n.push(a);
}
i = 2 - l.default.getInstance().getIntegerForKey("MSG_SPEED", 1) + 1;
t = e.helper;
if (!(o = e.data).end) return [ 3, 5 ];
if (!(o.money > 0)) return [ 3, 4 ];
n[2].active = !0;
c = [];
for (d = 0; d < 2; d++) {
(u = r.seekNodeByName("label" + d, n[2])).active = !1;
c.push(u);
}
r.scheduleOnce(function() {
c[0].active = !0;
t.next();
}, .5 * i);
return [ 4, t.wait() ];

case 2:
m.sent();
r.scheduleOnce(function() {
c[1].active = !0;
t.next();
}, .5 * i);
return [ 4, t.wait() ];

case 3:
m.sent();
m.label = 4;

case 4:
return [ 3, 11 ];

case 5:
if (!(o.money > 0)) return [ 3, 7 ];
n[0].active = !0;
(u = r.seekCompByName(cc.Label, "label0", n[0])).string = String(o.money);
r.scheduleOnce(function() {
t.next();
}, i);
return [ 4, t.wait() ];

case 6:
m.sent();
m.label = 7;

case 7:
if (!o.hasOwnProperty("items")) return [ 3, 11 ];
if (!((f = o.items) && f.length > 0)) return [ 3, 11 ];
n[0].active = !1;
n[1].active = !0;
_ = [];
for (h = 0; h < 3; h++) {
(p = r.seekNodeByName("item" + h, n[1])).active = !1;
_.push(p);
}
d = 0;
y = function(e) {
var n;
return s(this, function(a) {
switch (a.label) {
case 0:
(n = _[d]).active = !0;
r.seekCompByName(cc.Label, "label", n).string = e.name();
r.loadByUrl(function(t) {
t.err || (r.seekCompByName(cc.Sprite, "icon", n).spriteFrame = t.ret);
}, "Global/texture/Item/" + e.icon() + "-1", cc.SpriteFrame);
d++;
r.scheduleOnce(function() {
t.next();
}, .5 * i);
return [ 4, t.wait() ];

case 1:
a.sent();
return [ 2 ];
}
});
};
v = 0, A = f;
m.label = 8;

case 8:
if (!(v < A.length)) return [ 3, 11 ];
T = A[v];
return [ 5, y(T) ];

case 9:
m.sent();
m.label = 10;

case 10:
v++;
return [ 3, 8 ];

case 11:
r.scheduleOnce(function() {
t.next();
}, i + 2);
return [ 4, t.wait() ];

case 12:
m.sent();
r.removeFromParent();
o.func();
return [ 2 ];
}
});
});
}
var d = function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
this.playBackgroundSound(u.BG_SOUND_IDX.REWARD);
var e = f.createCoroutine();
p(e);
e.next({
delegate: this,
data: t,
helper: e
});
};
return i([ h ], e);
}(c.default);
r.default = d;
cc._RF.pop();
}, {
"./Config": "Config",
"./CoroutineHelper": "CoroutineHelper",
"./UILayer": "UILayer",
"./UserDefault": "UserDefault"
} ],
RoundLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "5562aQxbp9GMpgjhUZIqGwI", "RoundLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this, r = t.round, n = t.fn, a = this.seekCompByName(cc.Label, "label0"), i = this.seekCompByName(cc.Label, "label1"), o = this.seekCompByName(cc.Label, "label2"), s = !1;
if (r) {
s = !0;
var c = !1;
t.hasOwnProperty("end") && (c = t.end);
i.string = c ? "最终回合" : "第" + r + "回合";
this.dispatchEvent("SAVE_GAME", {
idx: 20
});
}
a.node.active = s;
i.node.active = s;
o.node.active = !s;
this.scheduleOnce(function() {
e.removeFromParent();
n();
}, 2);
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
SaveLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "1028cfQuo1FzYcYjZG1DV3k", "SaveLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./UserDefault"), c = t("./Instance"), l = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, u = cc._decorator, f = u.ccclass, _ = u.property, h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.imgs = [];
e._isTip = !0;
return e;
}
e.prototype.releaseSelf = function() {
this._nodePool.clear();
};
e.prototype.onCreate = function(t) {
var e, r, n, a, i = this;
if (t) {
this._callback = t.func;
this._isTip = t.tip;
}
this._setBg("bg1");
try {
for (var o = l([ "Panel_cancel", "bg1/button" ]), c = o.next(); !c.done; c = o.next()) {
var u = c.value, f = this.seekCompByName(cc.Button, u);
this.addTouchEventListener(f, function(t, e) {
if (2 == e) {
i._callback && i._callback();
i.removeFromParent();
}
});
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
for (var _, h = s.default.getInstance(), p = [], d = 0; d < 20; d++) {
var y = h.getStringForKey("save" + d, "");
if (y.length < 1) p.push({
index: d,
time: 0
}); else {
(E = JSON.parse(y)).index = d;
p.push(E);
}
}
p.sort(function(t, e) {
return t.time - e.time;
});
this._content = this.seekNodeByName("bg1/box2/scrollview/view/content");
this._nodePool = new cc.NodePool();
for (;;) {
var v = this._content.children;
if (v.length < 1) break;
var A = v[0];
this.addTouchEventListener(A, this._onClick.bind(this));
this._nodePool.put(A);
}
try {
for (var T = l(p), m = T.next(); !m.done; m = T.next()) {
var E = m.value;
if (this._nodePool.size() > 0) _ = this._nodePool.get(); else {
_ = cc.instantiate(_);
this.addTouchEventListener(_, this._onClick.bind(this));
}
_.parent = this._content;
d = E.index;
_.tag2 = d;
var I = this.seekCompByName(cc.Label, "label0", _), g = String(d + 1);
1 == g.length && (g = " " + g);
I.string = "No." + g;
var b = this.seekCompByName(cc.Label, "label1", _), N = this.seekCompByName(cc.Label, "label2", _);
if (E.hasOwnProperty("name")) {
b.string = "战役" + E.model.game.stage;
N.string = E.name;
} else {
b.string = "---";
N.string = "未使用保存进度";
}
}
} catch (t) {
n = {
error: t
};
} finally {
try {
m && !m.done && (a = T.return) && a.call(T);
} finally {
if (n) throw n.error;
}
}
};
e.prototype._onClick = function(t, e) {
var r = this;
1 != e && (t.getComponent(cc.Sprite).spriteFrame = this.imgs[0 == e ? 1 : 0]);
if (2 == e) {
var n = t.tag2, a = this.seekCompByName(cc.Label, "label2", t);
this.addLayer(c.default.LAYER.MsgBox, {
txt: "进度No." + (n + 1) + ":" + a.string + "，可以保存吗？",
fn: function(t) {
if (0 == t) {
r.dispatchEvent("SAVE_GAME", {
idx: n,
func: function() {
r._isTip ? r.addLayer(c.default.LAYER.MsgBox, {
txt: "保存完毕。",
flag: 1,
fn: function() {
r.removeLayer(c.default.LAYER.SaveLayer);
}
}) : r.removeLayer(c.default.LAYER.SaveLayer);
}
}, !0);
r._callback && r._callback();
}
}
});
}
};
i([ _(cc.SpriteFrame) ], e.prototype, "imgs", void 0);
return i([ f ], e);
}(o.default);
r.default = h;
cc._RF.pop();
}, {
"./Instance": "Instance",
"./UILayer": "UILayer",
"./UserDefault": "UserDefault"
} ],
SayLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "0427aBFHxZDq7KyklcWMOpn", "SayLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./Battle"), s = t("./UILayer"), c = t("./Unit"), l = t("./Model"), u = t("./BattleConfg"), f = t("./Config"), _ = cc._decorator, h = _.ccclass, p = (_.property, 
function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._index = 0;
return e;
}
e.prototype.onCreate = function(t) {
var e = this, r = u.SAY_FLAG.CAN_CLOSE | u.SAY_FLAG.ARROW;
t.hasOwnProperty("flag") && (r = t.flag);
this._flag = r;
this._autoClose = 0 == this.m_ud.getIntegerForKey("MSGBOX_AUTO_CLOSE", 1);
var n = t.txt;
this._callback = t.fn;
for (var a, i = [], o = 0; o < 3; o++) {
var s = this.seekNodeByName("bg" + o);
s.active = !1;
i.push(s);
}
a = r & u.SAY_FLAG.ARROW ? 0 : r & u.SAY_FLAG.CENTER ? 1 : 2;
this._bg = i[a];
this._bg.active = !0;
this._strings = n.split("\n");
this._maxCount = this._strings.length;
this._next();
var c = this.seekNodeByName("Panel_cancel");
r & u.SAY_FLAG.CAN_CLOSE ? this.addTouchEventListener(c, function(t, r) {
if (2 == r) do {
if (e._handle) {
e._curLab.string += e._nextString;
e.unschedule(e._handle);
e._handle = void 0;
e._enabledAutoClose();
break;
}
e._disAutoClose();
e._next();
} while (0);
}) : this._autoClose = !0;
};
e.prototype._disAutoClose = function() {
do {
if (!this._handleOver) break;
this.unschedule(this._handleOver);
this._handleOver = null;
} while (0);
};
e.prototype._enabledAutoClose = function() {
var t = this;
if (this._autoClose) {
var e = .5 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.scheduleOnce(this._handleOver = function() {
t._next();
}, e);
}
};
e.prototype._next = function() {
var t = this, e = !0;
this._nextString = void 0;
for (;;) {
if (this._index >= this._maxCount) {
if (e) {
this.dispatchEvent("HIDE_SAY", null, !0);
1 & this._flag && this.removeFromParent();
this._callback();
}
break;
}
var r = this._strings[this._index];
if ("&" == r.charAt(0)) {
if (!e) break;
e = !1;
this._index++;
r = r.substring(1);
var n = Number(r), a = this.getLayer(o.default.LAYER.BattleLayer), i = a.unit(n);
if (this._flag & u.SAY_FLAG.CENTER) {
i && i.visible() && this.dispatchEvent("SHOW_SAY", i, !0);
this.seekCompByName(cc.Label, "label", this._bg).string = c.default.unitName(n);
} else {
if (!i || !i.visible()) {
this.dispatchEvent("HIDE_SAY", null, !0);
this.removeFromParent();
this._callback();
return;
}
this._flag & u.SAY_FLAG.ARROW && this._resetPos(a, i);
this.seekCompByName(cc.Label, "label", this._bg).string = i.unit().name();
this.dispatchEvent("SHOW_SAY", i, !0);
}
var s = this.seekCompByName(cc.Label, "bg2/label", this._bg);
s.string = "";
this._curLab = s;
this._nextString = this._strings[this._index++];
this._line = 1;
var _ = "Global/texture/Head/" + l.default.instance().unitData(n, f.UNIT_ATTR_NAME.FACE);
this.loadByUrl(function(e) {
e.err || (t.seekCompByName(cc.Sprite, "face", t._bg).spriteFrame = e.ret);
}, _, cc.SpriteFrame);
} else {
var h = void 0;
if (this._line < 3) h = this._nextString + "\n"; else {
this._curLab.string = "";
h = "";
this._line = 0;
}
this._nextString = h + this._strings[this._index++];
this._line++;
}
e = !1;
if (this._line % 3 == 0) break;
}
if (this._nextString) {
var p = .02 * (2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1);
this.schedule(this._handle = function() {
t._curLab.string += t._nextString.substring(0, 1);
t._nextString = t._nextString.substring(1);
if (0 == t._nextString.length) {
t.unschedule(t._handle);
t._handle = null;
t._enabledAutoClose();
}
}, p, cc.macro.REPEAT_FOREVER);
}
};
e.prototype._resetPos = function(t, e) {
t.centerUnit(e);
var r = this.convertToWorldSpaceAR(e.node()), n = this._bg.position, a = this._bg.getContentSize().height / 2;
n.x = 0;
var i = r.y < 0 ? 1 : -1;
n.y = r.y + (a + 48 + 32) * i;
this._bg.position = cc.v3(n);
};
return i([ h ], e);
}(s.default));
r.default = p;
cc._RF.pop();
}, {
"./Battle": "Battle",
"./BattleConfg": "BattleConfg",
"./Config": "Config",
"./Model": "Model",
"./UILayer": "UILayer",
"./Unit": "Unit"
} ],
SectionLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "73b13qf8g1B9K07p9tZiMv+", "SectionLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._count = 0;
return e;
}
e.prototype.onCreate = function(t) {
var e = this, r = [ "十", "一", "二", "三", "四", "五", "六", "七", "八", "九" ];
this._data = t;
var n = this.seekCompByName(cc.Label, "bg0/label");
this._lab = n;
for (var a = "章", i = t.idx; i > 0; ) {
a = r[i % 10] + a;
i = Math.floor(i / 10);
}
a = "第" + a;
n.string = a;
var o = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(o, function(t, r) {
2 == r && e.next();
});
var s = 2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1;
this.schedule(function() {
e.next();
}, s);
};
e.prototype.next = function() {
this._count++;
if (1 == this._count) this._lab.string = this._data.name; else if (2 == this._count) {
this._data.func();
this.removeFromParent();
}
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
SellLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "305f2MSkiVCbrsX+yheZC1q", "SellLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Instance"), l = t("./Model"), u = t("./Hall"), f = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, _ = cc._decorator, h = _.ccclass, p = _.property, d = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.bgimg = null;
e._panel = [];
e._btns = [];
e._nodePools = [];
e._contents = [];
e._flag = 0;
return e;
}
e.prototype.onCreate = function(t) {
var e, r, n = this;
this._unit_id = t;
this._setBg("bg1");
this._itemStore = l.default.instance().itemStore();
for (var a = 0; a < 2; a++) this._nodePools.push(new cc.NodePool());
var i = [ this.seekNodeByName("Panel_cancel"), this.seekNodeByName("bg1/button7") ];
try {
for (var o = f(i), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
this.addTouchEventListener(c, this._cancelClick.bind(this));
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
this.refMoney();
for (a = 0; a < 2; a++) {
this._contents.push(this.seekNodeByName("bg1/box1/box" + a + "/scrollview/view/content"));
this._panel.push(this.seekNodeByName("bg1/box1/box" + a));
var _ = this.seekCompByName(cc.Button, "bg1/box1/button" + a);
this._btns.push(_);
_.node.tag2 = a;
this.addTouchEventListener(_, function(t, e) {
2 == e && n.sel(t.node.tag2);
});
}
this.sel(0);
this.addEventListener("INPUT_CHANGE", function(t) {
var e = t + "个" + n._item.name() + "可卖" + n._item.sellPrice() * t + "。\n要卖掉吗？";
n.getLayer(u.default.LAYER.DialogueLayer).setTxt(e);
});
};
e.prototype.onClick = function(t, e) {
var r = this;
if (1 != e) {
var n = 0 == this._sel ? this._items1 : this._items2, a = 0 == this._sel ? this._bags1 : this._bags2, i = t.tag2, o = n[i];
switch (e) {
case 0:
var f = a[i];
o.getComponent(cc.Sprite).spriteFrame = this.bgimg;
this._unHandle();
this.scheduleOnce(this._handle = function() {
r._handle = void 0;
o.getComponent(cc.Sprite).spriteFrame = null;
r.addLayer(c.default.LAYER.ItemLayer, f);
}, 1);
break;

case 2:
if (this._handle) {
o.getComponent(cc.Sprite).spriteFrame = null;
this._unHandle();
var _ = a[i], h = _.sellPrice();
if (-1 == h) return;
var p = this._unit_id, d = _.category();
if (d == s.ITEM_CATEGORY.WEAPONS || d == s.ITEM_CATEGORY.ARMOR) {
var y = "&" + p + "\nLv." + _.lv() + "的" + _.name() + "可卖" + h + "。\n要卖掉吗？";
this.addLayer(u.default.LAYER.DialogueLayer, {
txt: y,
flag: 0
});
this.addLayer(c.default.LAYER.MsgBox2, function(t) {
r.removeLayer(u.default.LAYER.DialogueLayer);
do {
if (0 != t) break;
r.playSoundEffect(s.SOUND_INDEX.ADD_MONEY);
l.default.instance().addMoney(h);
r.refMoney();
r.dispatchEvent("ITEM_SELL", _);
r._itemStore.del(_);
r.initList(0);
} while (0);
});
} else {
this._item = _;
y = "&" + p + "\n1个" + _.name() + "可卖" + h + "。\n要卖掉吗？";
this.addLayer(u.default.LAYER.DialogueLayer, {
txt: y,
flag: 0
});
this.addLayer(c.default.LAYER.MsgBox3, {
lab0: "卖出",
txt: "卖出数(1 - %d)：",
count: _.count(),
func: function(t) {
r.removeLayer(u.default.LAYER.DialogueLayer);
if (0 != t) {
r.playSoundEffect(s.SOUND_INDEX.ADD_MONEY);
l.default.instance().addMoney(_.sellPrice() * t);
r.refMoney();
_.addCount(-t);
_.count() < 1 && r._itemStore.del(_);
r.initList(1);
}
}
});
}
}
break;

case 3:
if (this._handle) {
this._unHandle();
o.getComponent(cc.Sprite).spriteFrame = null;
}
}
}
};
e.prototype._unHandle = function() {
if (this._handle) {
this.unschedule(this._handle);
this._handle = void 0;
}
};
e.prototype._cancelClick = function(t, e) {
2 == e && this.removeFromParent();
};
e.prototype.refMoney = function() {
this.seekCompByName(cc.Label, "bg1/box2/label").string = String(l.default.instance().money());
};
e.prototype.sel = function(t) {
do {
if (this._sel == t) break;
this._sel = t;
for (var e = 0; e < 2; e++) {
this._panel[e].active = t == e;
this._btns[e].interactable = t != e;
}
var r = 1 << t;
if (this._flag & r) break;
this._flag |= r;
this.initList(t);
} while (0);
};
e.prototype.initList = function(t) {
var e = this, r = function() {
for (;n._contents[t].children.length > 0; ) n._nodePools[t].put(n._contents[t].children[0]);
if (0 == t) {
n._bags1 = l.default.instance().itemStore().allItem(s.ITEM_CATEGORY_FLAG.WEAPONS | s.ITEM_CATEGORY_FLAG.ARMOR);
if (n._bags1.length < 1) return "break";
n._bags1.sort(function(t, e) {
return t.id() - e.id();
});
var r = cc.color(0), a = cc.color(100, 100, 100);
n._items1 = [];
var i, o = 0;
n.fastInitList(n._bags1, 5, function(n) {
var s, c;
(i = 0 == o ? e._nodePools[t].get() : cc.instantiate(i)).parent = e._contents[t];
i.tag2 = o;
e.addTouchEventListener(i, e.onClick.bind(e));
e._items1.push(i);
var l = e.seekCompByName(cc.Sprite, "box2/icon", i);
e.loadByUrl(function(t) {
t.err || (l.spriteFrame = t.ret);
}, "Global/texture/Item/" + n.icon() + "-1", cc.SpriteFrame);
var u = n.sellPrice(), _ = -1 != u, h = n.exp(), p = [ n.name(), n.name_property(), n.lv(), 100 == h ? "MAX" : h, _ ? u : "---" ], d = _ ? r : a, y = 0;
try {
for (var v = (s = void 0, f(p)), A = v.next(); !A.done; A = v.next()) {
var T = A.value, m = e.seekCompByName(cc.Label, "label" + y, i);
m.string = String(T);
m.node.color = d;
y++;
}
} catch (t) {
s = {
error: t
};
} finally {
try {
A && !A.done && (c = v.return) && c.call(v);
} finally {
if (s) throw s.error;
}
}
o++;
});
return "break";
}
n._bags2 = l.default.instance().itemStore().allItem(s.ITEM_CATEGORY_FLAG.PROPERTY);
if (n._bags2.length < 1) return "break";
n._bags2.sort(function(t, e) {
return t.id() - e.id();
});
var c = cc.color(0), u = cc.color(100, 100, 100);
n._items2 = [];
var _, h = 0;
n.fastInitList(n._bags2, 5, function(r) {
var n, a;
(_ = 0 == h ? e._nodePools[t].get() : cc.instantiate(_)).parent = e._contents[t];
_.tag2 = h;
e.addTouchEventListener(_, e.onClick.bind(e));
e._items2.push(_);
var i = e.seekCompByName(cc.Sprite, "box2/icon", _);
e.loadByUrl(function(t) {
t.err || (i.spriteFrame = t.ret);
}, "Global/texture/Item/" + r.icon() + "-1", cc.SpriteFrame);
var o = r.sellPrice(), s = -1 != o, l = s ? c : u, p = [ r.name(), r.count(), s ? o : "---" ], d = 0;
try {
for (var y = (n = void 0, f(p)), v = y.next(); !v.done; v = y.next()) {
var A = v.value, T = e.seekCompByName(cc.Label, "label" + d, _);
T.string = String(A);
T.node.color = l;
d++;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
v && !v.done && (a = y.return) && a.call(y);
} finally {
if (n) throw n.error;
}
}
h++;
});
}, n = this;
do {
if ("break" === r()) break;
} while (0);
};
i([ p(cc.SpriteFrame) ], e.prototype, "bgimg", void 0);
return i([ h ], e);
}(o.default);
r.default = d;
cc._RF.pop();
}, {
"./Config": "Config",
"./Hall": "Hall",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
SettingLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "5059aEWOwNPpJ+yC5kxVgpo", "SettingLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Sound"), c = t("./UserDefault"), l = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, u = cc._decorator, f = u.ccclass, _ = (u.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._names = [ "", "", "MINI_MAP", "MSGBOX_AUTO_CLOSE" ];
e._names2 = [ "MSG_SPEED", "GAME_SPEED", "NOTIFY_LV" ];
e._flag = 0;
e._slid = void 0;
return e;
}
e.prototype.check = function(t) {
do {
var e = t.node.tag2, r = t.isChecked;
if (0 == e) {
s.default.getInstance().setMusicON(r);
break;
}
if (1 == e) {
s.default.getInstance().setEffectON(r);
break;
}
c.default.getInstance().setIntegerForKey(this._names[e], r ? 1 : 0);
} while (0);
};
e.prototype.onDestroy = function() {
if (1 & this._flag) {
var t = 10 * this._slid.progress;
c.default.getInstance().setIntegerForKey("GAME_SPEED", t);
cc.director.getScheduler().setTimeScale(t + 1);
}
};
e.prototype.check2 = function(t) {
var e = t.node.tag2, r = e >> 8 & 255, n = 255 & e;
c.default.getInstance().setIntegerForKey(this._names2[r], n);
};
e.prototype.onCreate = function() {
var t, e, r = this;
this._setBg("bg");
try {
for (var n = l([ "Panel_cancel", "bg/button" ]), a = n.next(); !a.done; a = n.next()) {
var i = a.value, o = this.seekNodeByName(i);
this.addTouchEventListener(o, function(t, e) {
2 == e && r.removeFromParent();
});
}
} catch (e) {
t = {
error: e
};
} finally {
try {
a && !a.done && (e = n.return) && e.call(n);
} finally {
if (t) throw t.error;
}
}
for (var s = 0; s < 4; s++) {
var u = this.seekCompByName(cc.Toggle, "bg/button" + s + "/toggle");
u.node.tag2 = s;
0 == c.default.getInstance().getIntegerForKey(this._names[s], 1) ? u.uncheck() : u.check();
(d = new cc.Component.EventHandler()).target = this.node;
d.component = "SettingLayer";
d.handler = "check";
u.checkEvents.push(d);
}
for (s = 0; s < 4; s++) {
var f = this.seekNodeByName("bg/panel3/item" + s);
f.tag2 = s;
this.addTouchEventListener(f, function(t, e) {
if (2 == e) {
var n = t.tag2;
r._selItem(n);
c.default.getInstance().setIntegerForKey("BG_IDX", n);
r._setBg("bg");
}
});
}
for (s = 0; s < 3; s++) if (1 != s) for (var _ = c.default.getInstance().getIntegerForKey(this._names2[s], 1), h = 3 == s ? 5 : 3, p = 0; p < h; p++) {
var d, y = this.seekCompByName(cc.Toggle, "bg/panel" + s + "/toggleContainer/toggle" + p);
y.node.tag2 = s << 8 | p;
p == _ && y.check();
(d = new cc.Component.EventHandler()).target = this.node;
d.component = "SettingLayer";
d.handler = "check2";
y.checkEvents.push(d);
}
var v = this.seekCompByName(cc.Slider, "bg/panel1/slider");
this._slid = v;
v.progress = c.default.getInstance().getIntegerForKey("GAME_SPEED", 0) / 10;
var A = c.default.getInstance().getIntegerForKey("BG_IDX", 0);
this._selItem(A);
};
e.prototype.onSlider = function() {
this._flag |= 1;
};
e.prototype._selItem = function(t) {
for (var e = 0; e < 4; e++) {
var r = this.seekNodeByName("bg/panel3/item" + e + "/box6"), n = e == t;
r.active = n;
r.stopAllActions();
n && r.runAction(cc.sequence(cc.fadeIn(.3), cc.fadeOut(.3)).repeatForever());
}
};
return i([ f ], e);
}(o.default));
r.default = _;
cc._RF.pop();
}, {
"./Sound": "Sound",
"./UILayer": "UILayer",
"./UserDefault": "UserDefault"
} ],
SkipLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "706e6S6RTtBFaVgHdjwo8RG", "SkipLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Instance"), l = cc._decorator, u = l.ccclass, f = (l.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
var t = this;
this._panel = this.seekNodeByName("panel");
this._panel.active = !1;
this.node.zIndex = s.Z_INDEX.SKIP_LAYER;
this._skipBtn = this.seekCompByName(cc.Button, "button");
this.addTouchEventListener(this._skipBtn, function(e, r) {
2 == r && t.addLayer(c.default.LAYER.MsgBox, {
txt: "跳过剧情吗？",
fn: function(r) {
if (0 == r) {
e.node.active = !1;
t._panel.active = !0;
t.dispatchEvent("SKIP");
}
}
});
});
};
e.prototype.swap = function() {
this._panel.active = !this._panel.active;
this._skipBtn.node.active = !this._skipBtn.node.active;
};
return i([ u ], e);
}(o.default));
r.default = f;
cc._RF.pop();
}, {
"./Config": "Config",
"./Instance": "Instance",
"./UILayer": "UILayer"
} ],
Sound: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "21317TgF/xNZqrciQZSIaxF", "Sound");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = t("./UserDefault"), a = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, i = function() {
function t() {
this.m_musicOn = !0;
this.m_soundOn = !0;
this.m_ud = null;
this._bgSoundRes = null;
this.m_effectFlag = null;
this._loopEffs = [];
this.m_ud = n.default.getInstance();
this.m_effectFlag = {};
cc.audioEngine.setMusicVolume(this.getMusicVolume());
cc.audioEngine.setEffectsVolume(this.getEffectsVolume());
this.m_musicOn = 1 == this.m_ud.getIntegerForKey("musicon", 1);
this.m_soundOn = 1 == this.m_ud.getIntegerForKey("soundon", 1);
}
t.getInstance = function() {
t.m_instance || (t.m_instance = new t());
return t.m_instance;
};
t.prototype.getMusicON = function() {
return this.m_musicOn;
};
t.prototype.getEffectON = function() {
return this.m_soundOn;
};
t.prototype.setMusicON = function(t) {
do {
if (this.m_musicOn == t) break;
this.m_musicOn = t;
this.m_ud.setIntegerForKey("musicon", t ? 1 : 0);
if (t) {
this._bgSoundRes && cc.audioEngine.playMusic(this._bgSoundRes, !0);
break;
}
this._bgSoundRes && cc.audioEngine.stopMusic();
} while (0);
};
t.prototype.setEffectON = function(t) {
do {
if (this.m_soundOn == t) break;
this.m_soundOn = t;
this.m_ud.setIntegerForKey("soundon", t ? 1 : 0);
t || cc.audioEngine.stopAllEffects();
} while (0);
};
t.prototype.setMusicVolume = function(t) {
cc.audioEngine.setMusicVolume(t);
this.m_ud.setFloatForKey("musicVolume", t);
};
t.prototype.getMusicVolume = function() {
return this.m_ud.getFloatForKey("musicVolume", .5);
};
t.prototype.getEffectsVolume = function() {
return this.m_ud.getFloatForKey("soundVolume", 1);
};
t.prototype.setEffectsVolume = function(t) {
cc.audioEngine.setEffectsVolume(t);
this.m_ud.setFloatForKey("soundVolume", t);
};
t.prototype.PlayBgSound = function(t) {
this._bgSoundRes = t;
if (this.m_musicOn) return cc.audioEngine.playMusic(t, !0);
};
t.prototype.stopBgSound = function() {
this._bgSoundRes = null;
cc.audioEngine.stopMusic();
};
t.prototype.playEffect = function(t, e) {
void 0 === e && (e = !1);
if (this.m_soundOn) {
var r = t.name;
this.m_effectFlag[r] || (this.m_effectFlag[r] = 0);
var n = new Date().getTime();
if (!(n - this.m_effectFlag[r] < 100)) {
this.m_effectFlag[r] = n;
var a = cc.audioEngine.playEffect(t, e);
e && this._loopEffs.push(a);
}
}
};
t.prototype.stopEffect = function(t) {
null == t || null == t || cc.audioEngine.stopEffect(t);
};
t.prototype.stopAllEffects = function(t) {
var e, r;
void 0 === t && (t = !1);
if (t) cc.audioEngine.stopAllEffects(); else try {
for (var n = a(this._loopEffs), i = n.next(); !i.done; i = n.next()) {
var o = i.value;
cc.audioEngine.stopEffect(o);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = n.return) && r.call(n);
} finally {
if (e) throw e.error;
}
}
this._loopEffs = [];
};
t.prototype.getBackMusic = function() {
return this._bgSoundRes;
};
t.prototype.isPlaying = function() {
return cc.audioEngine.isMusicPlaying();
};
t.m_instance = null;
return t;
}();
r.default = i;
cc._RF.pop();
}, {
"./UserDefault": "UserDefault"
} ],
StageLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "ba655vqODlMOpWJm7CnRkcg", "StageLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Instance"), l = t("./Item"), u = t("./Model"), f = t("./Unit"), _ = cc._decorator, h = _.ccclass, p = (_.property, 
function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._menuVisible = !1;
e._sceneIndex = 0;
e._isEnd = !1;
e._skip = !1;
e._isDraw = !1;
return e;
}
e.prototype.sceneIndex = function() {
return this._sceneIndex;
};
e.prototype.incSceneIdx = function() {
this._sceneIndex++;
};
e.prototype.save = function(t) {
t.menuVisible = this._menuVisible;
t.sceneIndex = this._sceneIndex;
t.soundIdx = this._soundIdx;
};
e.prototype.end = function() {
this._isEnd = !0;
};
e.prototype.isEnd = function() {
return this._isEnd;
};
e.prototype.draw = function() {};
e.prototype.say = function() {};
e.prototype.choice = function() {};
e.prototype.loadGame = function(t) {
this._menuVisible = t.menuVisible;
this._sceneIndex = t.sceneIndex;
this._soundIdx = t.soundIdx;
};
e.prototype.onCreate = function() {
this._model = u.default.instance();
};
e.prototype.loadBinFile = function(t, e) {
this.loadByUrl(function(t) {
t.err || e.next(t.ret);
}, t, cc.BufferAsset);
};
e.prototype.menuVisible = function() {
return this._menuVisible;
};
e.prototype.setMenuVisible = function(t) {
if (this._menuVisible != t) {
this._menuVisible = t;
this.dispatchEvent("CHANGE_MENU_STATE", t);
}
};
e.prototype.setPyManager = function(t) {
t.add_var("model", u.default.instance());
t.add_var("itemStore", u.default.instance().itemStore());
t.add_var("vars", u.default.instance().vars);
t.add_var("gvars", u.default.instance().gvars);
t.add_var("Item", l.default);
t.add_var("Unit", f.default);
t.add_var("Math", Math);
};
e.prototype.delItem = function(t) {
var e = t.params()[0];
u.default.instance().itemStore().delById(e);
};
e.prototype.setStageName = function(t) {
u.default.instance().setStageName(t);
if (!this._skip && this._isDraw) {
this.pause();
this.info2(t, this.resume.bind(this));
}
};
e.prototype.setEventName = function(t) {
u.default.instance().setEventName(t);
if (!this._skip && this._isDraw) {
this.pause();
this.info2(t, this.resume.bind(this));
}
};
e.prototype.isDraw = function() {
return this._isDraw;
};
e.prototype.isSkip = function() {
return this._skip;
};
e.prototype.setScriptInfo = function(t) {
this._script = t;
};
e.prototype.scriptInfo = function() {
return this._script;
};
e.prototype.pause = function() {
this._script.pause();
};
e.prototype.resume = function() {
this._script.resume();
};
e.prototype.scriptPush = function(t) {
this._script.push(t);
};
e.prototype.jumpScene = function(t) {
var e = t.params()[0] + 1;
u.default.instance().setStage(e);
t.destory();
this.replaceScene(e % 2 == 0 ? s.STAGE.HALL_SCENE : s.STAGE.BATTLE_SCENE);
};
e.prototype.endScene = function() {};
e.prototype.bgSound = function(t) {
this._soundIdx = t;
this._skip || this.playBackgroundSound(t);
};
e.prototype.delay = function(t) {
if (!this._skip) {
this.pause();
this.scheduleOnce(this.resume.bind(this), .1 * t);
}
};
e.prototype.effectSound = function(t, e) {
this._skip && 0 != e || this.playSoundEffect(t, e);
};
e.prototype.info = function(t, e) {
var r = this;
void 0 === e && (e = 1);
if (!this._skip) {
this._script.pause();
this.info2(t, function() {
r._script.resume();
}, e);
}
};
e.prototype.info2 = function(t, e, r) {
void 0 === e && (e = void 0);
void 0 === r && (r = 1);
this.addLayer(c.default.LAYER.InfoLayer, {
txt: t,
delay: r,
func: e
});
};
return i([ h ], e);
}(o.default));
r.default = p;
cc._RF.pop();
}, {
"./Config": "Config",
"./Instance": "Instance",
"./Item": "Item",
"./Model": "Model",
"./UILayer": "UILayer",
"./Unit": "Unit"
} ],
StartBattleLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "af790soFW5Ktp2rpDDv5ezz", "StartBattleLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./BattleUnit"), s = t("./UILayer"), c = t("./UserDefault"), l = t("./Config"), u = t("./Instance"), f = t("./Model"), _ = t("./Hall"), h = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, p = cc._decorator, d = p.ccclass, y = p.property, v = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item1 = null;
e.item2 = null;
e.nodes = [];
e.content = null;
e._selunits = [];
e._units = {};
e._fights = new Set();
e._string = "出阵武将 - %d/%d";
e._units2 = [];
return e;
}
e.prototype._touchBegin = function(t) {
var e = this;
this._unHandle();
this.scheduleOnce(this._handle = function() {
var r, n;
e._handle = void 0;
var a = e._units2, i = 0;
try {
for (var o = h(a), s = o.next(); !s.done && s.value.id() != t; s = o.next()) i++;
} catch (t) {
r = {
error: t
};
} finally {
try {
s && !s.done && (n = o.return) && n.call(o);
} finally {
if (r) throw r.error;
}
}
e.addLayer(u.default.LAYER.UnitInfoLayer, {
index: i,
units: a,
flag: 0
});
}, 1);
};
e.prototype._onClick = function(t, e) {
var r = t.tag2;
switch (e) {
case 0:
this._refInfo(r);
this._touchBegin(r);
break;

case 2:
if (this._handle) {
this._unHandle();
if (this._mastFights.has(r)) break;
this._fights.has(r) ? this._cancel(r) : this._fight(r);
}
break;

case 3:
this._unHandle();
}
};
e.prototype._sel = function(t) {
if (this._selidx != t) {
this._selidx = t;
c.default.getInstance().setIntegerForKey("BATTLE_SORT", t);
this._btnLabel.string = [ "部队属性", "攻击力", "精神力", "防御力", "等级" ][t];
}
};
e.prototype._sort = function(t) {
var e = this._units2;
switch (t) {
case 0:
e.sort(function(t, e) {
var r = t.arm(), n = e.arm();
return r != n ? r - n : t.id() - e.id();
});
break;

case 1:
e.sort(function(t, e) {
var r = t.att(), n = e.att();
return r != n ? n - r : t.id() - e.id();
});
break;

case 2:
e.sort(function(t, e) {
var r = t.spr(), n = e.spr();
return r != n ? n - r : t.id() - e.id();
});
break;

case 3:
e.sort(function(t, e) {
var r = t.def1(), n = e.def1();
return r != n ? n - r : t.id() - e.id();
});
break;

case 4:
e.sort(function(t, e) {
var r = t.lv(), n = e.lv();
return r != n ? n - r : t.id() - e.id();
});
}
return e;
};
e.prototype.releaseSelf = function() {
this.removeLayer(_.default.LAYER.BattleViewLayer);
};
e.prototype.max = function() {
return this._max;
};
e.prototype.onCreate = function(t) {
var e, r, n, a, i, s, p, d, y, v, A = this;
this._setBg("bg");
var T = 0;
t.hasOwnProperty("flag") && (T = t.flag);
var m = this.seekNodeByName("bg");
this._label = this.seekCompByName(cc.Label, "label2", m);
var E = this.seekCompByName(cc.Button, "button1_0", m);
this._btnLabel = this.seekCompByName(cc.Label, "Background/Label", E.node);
this.addTouchEventListener(E, function(t, e) {
if (2 == e) {
var r = A.convertToWorldSpaceAR(E.node), n = E.node.getContentSize();
r.y -= n.height / 2;
A.addLayer(_.default.LAYER.BattleSortLayer, {
pos: r,
func: function(t) {
var e, r;
A._sel(t);
var n = A._sort(t), a = A.item1.parent;
a.removeAllChildren(!1);
try {
for (var i = h(n), o = i.next(); !o.done; o = i.next()) {
var s = o.value, c = A._units[String(s.id())];
a.addChild(c);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (r = i.return) && r.call(i);
} finally {
if (e) throw e.error;
}
}
}
});
}
});
var I = this.seekCompByName(cc.Button, "button1_1", m);
this.addTouchEventListener(I, function(t, e) {
2 == e && A.dispatchEvent("AUTO_DEPLOY");
});
this.addEventListener("AUTO_DEPLOY_OVER", function(t) {
var e, r, n, a, i = [];
try {
for (var o = h(A._fights), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
A._mastFights.has(c) || i.push(c);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
s && !s.done && (r = o.return) && r.call(o);
} finally {
if (e) throw e.error;
}
}
for (var l = i.length - 1; l >= 0; l--) {
c = i[l];
A._mastFights.has(c) || A._cancel(c);
}
try {
for (var u = h(t), f = u.next(); !f.done; f = u.next()) {
c = f.value;
A._fight(c);
}
} catch (t) {
n = {
error: t
};
} finally {
try {
f && !f.done && (a = u.return) && a.call(u);
} finally {
if (n) throw n.error;
}
}
});
var g = t.enterLimit, b = (g[0], g[1]), N = g[2], L = g[3];
N || (N = []);
L || (L = []);
this._func = t.func;
this._mastFights = new Set();
this._max = Math.floor(b);
this._min = Math.max(1, 2 * Math.floor(this._max / 3));
if (1 & T) {
I.node.active = !1;
this.seekNodeByName("bg/button2").active = !1;
} else this._mastFights.add(0);
var S = f.default.instance().units();
0 == N.length && this._refInfo(S[0].id());
try {
for (var U = h(N), O = U.next(); !O.done; O = U.next()) {
var M = O.value;
this._mastFights.add(M);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
O && !O.done && (r = U.return) && r.call(U);
} finally {
if (e) throw e.error;
}
}
var C = new Set();
try {
for (var R = h(L), P = R.next(); !P.done; P = R.next()) {
M = P.value;
this._mastFights.delete(M);
C.add(M);
}
} catch (t) {
n = {
error: t
};
} finally {
try {
P && !P.done && (a = R.return) && a.call(R);
} finally {
if (n) throw n.error;
}
}
this._mastJoin = [];
this._mastFights.has(0) && this._mastJoin.push(0);
try {
for (var x = h(N), k = x.next(); !k.done; k = x.next()) {
M = k.value;
this._mastFights.has(M) && this._mastJoin.push(M);
}
} catch (t) {
i = {
error: t
};
} finally {
try {
k && !k.done && (s = x.return) && s.call(x);
} finally {
if (i) throw i.error;
}
}
try {
for (var w = h(S), G = w.next(); !G.done; G = w.next()) {
var B = G.value;
C.has(B.id()) || this._units2.push(B);
}
} catch (t) {
p = {
error: t
};
} finally {
try {
G && !G.done && (d = w.return) && d.call(w);
} finally {
if (p) throw p.error;
}
}
var D = c.default.getInstance().getIntegerForKey("BATTLE_SORT", 0), H = this._sort(D);
this._sel(D);
var F = H.length, Y = !0, j = function(t) {
var e;
if (Y) {
e = J.item1;
Y = !1;
} else (e = cc.instantiate(J.item1)).parent = J.item1.parent;
e.tag2 = t.id();
J._units[String(t.id())] = e;
var r = J.seekCompByName(cc.Sprite, "testet", e);
J._mastFights.has(t.id()) ? r.node.color = cc.color(127, 127, 127) : r.node.color = cc.color(255, 255, 255);
J.addTouchEventListener(e, J._onClick.bind(J));
J.seekCompByName(cc.Label, "label0", e).string = String(t.lv());
J.seekCompByName(cc.Label, "label1", e).string = t.name(!1);
var n = "Global/texture/Unit_mov/" + o.default.countBattleAvatar(t, l.UNIT_TYPE.MINE);
J.loadByUrl(function(t) {
if (!t.err) {
var r = A.seekNodeByName("testet", e).getComponent(cc.Sprite);
r.sizeMode = cc.Sprite.SizeMode.CUSTOM;
r.type = cc.Sprite.Type.SIMPLE;
r.trim = !1;
var n = t.ret;
r.spriteFrame = new cc.SpriteFrame(n, cc.rect(0, 301, 48, 48), !1, cc.v2(0, 0), cc.rect(0, 0, 48, 48));
0 == --F && A._nextCreate();
}
}, n, cc.Texture2D);
}, J = this;
try {
for (var K = h(H), W = K.next(); !W.done; W = K.next()) j(W.value);
} catch (t) {
y = {
error: t
};
} finally {
try {
W && !W.done && (v = K.return) && v.call(K);
} finally {
if (y) throw y.error;
}
}
for (var X = 0; X < 3; X++) {
var Z = this.seekNodeByName("bg/button" + X);
0 == X && (this._okbtn = Z.getComponent(cc.Button));
Z.tag2 = X;
this.addTouchEventListener(Z, function(t, e) {
var r, n;
if (2 == e) {
var a = t.tag2;
if (2 == a) do {
var i = A.getLayer(_.default.LAYER.BattleViewLayer);
if (i) {
i.node.active = !i.node.active;
break;
}
var o = A.getLayer(_.default.LAYER.HallLayer);
A.addLayer(_.default.LAYER.BattleViewLayer, o.battlePos());
} while (0); else {
A.removeFromParent();
if (0 == a) {
var s = [];
try {
for (var c = (r = void 0, h(A._selunits)), l = c.next(); !l.done; l = c.next()) {
var u = l.value[1];
if (-1 == u) break;
A._mastFights.has(u) || s.push(u);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
l && !l.done && (n = c.return) && n.call(c);
} finally {
if (r) throw r.error;
}
}
var f = A._mastJoin.concat(s);
A._func(f);
} else A._func();
}
}
});
}
this._refBtn();
this.addEventListener("BATTLE_VIEW_INIT_OVER", function() {
A._dispunitChange();
});
this.addEventListener("UNIT_EQUIP_CHANGE", function(t) {
A._curunit && t != A._curunit.id() || A._refInfo(t);
});
for (X = 0; X < 3; X++) {
var V = this.seekCompByName(cc.Button, "node" + X + "/bg/Item_4-1", this.content);
V.node.tag2 = X;
this.addTouchEventListener(V, function(t, e) {
if (2 == e) {
var r = t.node.tag2;
if (A._curunit) {
var n = A._curunit.equip(r);
n && A.addLayer(u.default.LAYER.ItemLayer, n);
}
}
});
}
};
e.prototype._refInfo = function(t) {
var e, r, n, a, i = f.default.instance().unit(t);
this._curunit = i;
var o = [ i.name(), i.armName() ], s = 0;
try {
for (var c = h(o), u = c.next(); !u.done; u = c.next()) {
var _ = u.value;
this.seekCompByName(cc.Label, "bg/label" + s).string = String(_);
s++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
u && !u.done && (r = c.return) && r.call(c);
} finally {
if (e) throw e.error;
}
}
o = [ i.lv(), i.exp(), i.hp(), i.mp(), i.wl(), i.ts(), i.zl(), i.mj(), i.yq(), i.att(), i.spr(), i.def1(), i.cri(), i.mor(), i.mov() ];
s = 0;
var p = this.seekNodeByName("box1", this.content);
try {
for (var d = h(o), y = d.next(); !y.done; y = d.next()) {
_ = y.value;
this.seekCompByName(cc.Label, "label" + s, p).string = String(_);
s++;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
y && !y.done && (a = d.return) && a.call(d);
} finally {
if (n) throw n.error;
}
}
var v = "Global/texture/Head/" + f.default.instance().unitData(t, l.UNIT_ATTR_NAME.FACE), A = this.seekCompByName(cc.Sprite, "mask/face", p);
this.loadByUrl(function(t) {
t.err || (A.spriteFrame = t.ret);
}, v, cc.SpriteFrame);
this._refEquips(this.content, i);
};
e.prototype._unHandle = function() {
if (this._handle) {
this.unschedule(this._handle);
this._handle = void 0;
}
};
e.prototype._refEquips = function(t, e) {
for (var r, n = function() {
for (var n = a.seekNodeByName("node" + i, t), o = e.equip(i), s = null != (r = o ? [ o.name(), o.lv(), o.exp(), o.icon() ] : void 0), c = 0; c < 4; c++) {
var l = a.seekCompByName(cc.Label, "label" + c, n);
l.node.active = s;
c < 2 && r && (l.string = String(r[c]));
}
var u = a.seekCompByName(cc.ProgressBar, "progressBar", n), _ = a.seekCompByName(cc.Label, "label1", u.node);
u.node.active = s;
_.node.active = s;
if (s) {
var h = r[2];
u.progress = h / 100;
var p = f.default.EXP_LIMIT;
if (h == p) {
_.string = "MAX";
_.node.color = cc.color(0, 0, 192);
} else {
_.string = h + "/" + p;
_.node.color = cc.color(0);
}
}
var d = a.seekCompByName(cc.Sprite, "bg/Item_4-1", n);
if (r) {
var y = r[3];
a.loadByUrl(function(t) {
t.err || (d.spriteFrame = t.ret);
}, "Global/texture/Item/" + y + "-1", cc.SpriteFrame);
} else d.spriteFrame = null;
}, a = this, i = 0; i < 3; i++) n();
};
e.prototype._nextCreate = function() {
for (var t, e, r = this, n = this._mastFights.size, a = !0, i = function(t) {
var e = void 0;
if (a) {
a = !1;
e = o.item2;
} else (e = cc.instantiate(o.item2)).parent = o.item2.parent;
e.tag2 = t;
o._selunits.push([ e, -1 ]);
var i, s = o.seekCompByName(cc.Sprite, "bg", e);
i = t < n ? 0 : t < o._min ? 1 : 2;
s.spriteFrame = o.nodes[i];
o.addTouchEventListener(e, function(t, e) {
var n = t.tag2, a = r._selunits[n][1];
if (-1 != a) switch (e) {
case 0:
r._refInfo(a);
r._touchBegin(a);
break;

case 2:
if (r._handle) {
r._unHandle();
if (i <= 0) break;
r._cancel(a);
}
break;

case 3:
r._unHandle();
}
});
}, o = this, s = 0; s < this._max; s++) i(s);
try {
for (var c = h(this._mastFights), l = c.next(); !l.done; l = c.next()) {
var u = l.value;
this._fight(u, !0);
}
} catch (e) {
t = {
error: e
};
} finally {
try {
l && !l.done && (e = c.return) && e.call(c);
} finally {
if (t) throw t.error;
}
}
};
e.prototype._fight = function(t, e) {
var r, n;
void 0 === e && (e = !1);
try {
for (var a = h(this._selunits), i = a.next(); !i.done; i = a.next()) {
var o = i.value;
if (-1 == o[1]) {
var s = o[0], c = this.seekCompByName(cc.Sprite, "testet", s);
e ? c.node.color = cc.color(127, 127, 127) : this.playSoundEffect(l.SOUND_INDEX.UNIT_SHOW);
var u = this.seekCompByName(cc.Sprite, "testet", this._units[String(t)]);
u.node.color = cc.color(127, 127, 127);
c.spriteFrame = u.spriteFrame;
o[1] = t;
this._fights.add(t);
this._dispunitChange();
this._refBtn();
break;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
if (!this._init) {
this._refInfo(t);
this._init = !0;
}
};
e.prototype._refBtn = function() {
var t = this._fights.size, e = u.default.format(this._string, t, this._max);
this._label.string = e;
this._okbtn.interactable = t >= this._min;
};
e.prototype._dispunitChange = function() {
this.dispatchEvent("BATTLE_UNIT_N", this._fights.size);
};
e.prototype._cancel = function(t) {
var e, r, n = !1, a = 0;
try {
for (var i = h(this._selunits), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
if (s[1] == t) {
var c = String(t), l = this._units[c];
this.seekCompByName(cc.Sprite, "testet", l).node.color = cc.color(255, 255, 255);
this._fights.delete(t);
(d = this.seekCompByName(cc.Sprite, "testet", s[0])).spriteFrame = null;
s[1] = -1;
this._dispunitChange();
n = !0;
break;
}
a++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (r = i.return) && r.call(i);
} finally {
if (e) throw e.error;
}
}
if (n) {
for (var u = a; u < this._max - 1; u++) {
var f = this._selunits[u], _ = this._selunits[u + 1], p = this.seekCompByName(cc.Sprite, "testet", f[0]), d = this.seekCompByName(cc.Sprite, "testet", _[0]);
p.spriteFrame = d.spriteFrame;
f[1] = _[1];
}
var y = this._selunits[this._max - 1];
this.seekCompByName(cc.Sprite, "testet", y[0]).spriteFrame = null;
y[1] = -1;
this._refBtn();
}
};
i([ y(cc.Node) ], e.prototype, "item1", void 0);
i([ y(cc.Node) ], e.prototype, "item2", void 0);
i([ y(cc.SpriteFrame) ], e.prototype, "nodes", void 0);
i([ y(cc.Node) ], e.prototype, "content", void 0);
return i([ d ], e);
}(s.default);
r.default = v;
cc._RF.pop();
}, {
"./BattleUnit": "BattleUnit",
"./Config": "Config",
"./Hall": "Hall",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer",
"./UserDefault": "UserDefault"
} ],
StartItemLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "ae2e7JiRKlDZJGKPx+odsH5", "StartItemLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
var t = this;
this._setBg("bg1");
var e = this.searchNodeByName("Panel_cancel");
this.addTouchEventListener(e, function(e, r) {
2 == r && (t.node.active = !1);
});
for (var r = function(e) {
var r = n.seekCompByName(cc.Button, "bg1/button" + e);
r.node.tag2 = e;
n.addTouchEventListener(r, function(e, n) {
if (2 == n) {
t.dispatchEvent("START_ITEM_CHOICE", r.node.tag2);
t.node.active = !1;
}
});
}, n = this, a = 0; a < 4; a++) r(a);
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
TerrainInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "ef01fWMgZdOqJyQA49vqV/I", "TerrainInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./Manager"), s = t("./UILayer"), c = t("./Config"), l = t("./Model"), u = cc._decorator, f = u.ccclass, _ = u.property, h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.gray = null;
return e;
}
e.prototype._setpos = function(t) {
var e = this.convertToWorldSpaceAR(t), r = this.seekNodeByName("bg"), n = r.getContentSize(), a = cc.v2(e.x + 48 + n.width / 2, e.y - n.height / 2 + 48), i = this.node.getContentSize(), o = i.width / 2, s = i.height / 2, c = n.width / 2, l = n.height / 2;
-a.y + l > s && (a.y += n.height - 96);
a.x + c > o && (a.x -= n.width + 96);
a.y = Math.min(a.y, s - l);
r.position = cc.v3(a);
};
e.prototype.onCreate = function(t) {
var e = this, r = t.idx;
this._setpos(t.node);
var n = 1;
t.hasOwnProperty("flag") && (n = t.flag);
var a = this.seekCompByName(cc.Label, "bg/label0"), i = l.default.instance().terrainResume(r), s = "";
i.hp > 0 && (s += "可恢复HP");
i.mp > 0 && (s += "、MP");
a.string = s;
1 & n && this.scheduleOnce(function() {
e.removeFromParent();
}, 3);
var u = this.seekCompByName(cc.Sprite, "bg/terrain0");
o.getManager().getCurScene()._battleLayer.setTerrainSprite(u, t.x, t.y);
if (r == c.TERRAIN.HUO) {
var f = new cc.Node();
f.parent = u.node.parent;
f.setContentSize(u.node.getContentSize());
f.position = u.node.position;
f.opacity = 153;
var _ = f.addComponent(cc.Sprite);
_.type = cc.Sprite.Type.SIMPLE;
_.sizeMode = cc.Sprite.SizeMode.CUSTOM;
_.trim = !1;
this.loadByUrl(function(t) {
if (!t.err) {
var e = t.ret;
_.spriteFrame = new cc.SpriteFrame(e, cc.rect(0, 0, c.TITLE_SIZE, c.TITLE_SIZE), !1, cc.v2(0, 0), cc.rect(0, 0, c.TITLE_SIZE, c.TITLE_SIZE));
}
}, "Global/texture/Mark/huo_tex", cc.Texture2D);
}
this.seekCompByName(cc.Label, "bg/label").string = l.default.instance().getTerrainName(r);
for (var h = l.default.instance().magicTerrain(r), p = 0; p < 4; p++) h & 1 << p || this.seekCompByName(cc.Sprite, "bg/skill_" + p).setMaterial(0, this.gray);
};
i([ _(cc.Material) ], e.prototype, "gray", void 0);
return i([ f ], e);
}(s.default);
r.default = h;
cc._RF.pop();
}, {
"./Config": "Config",
"./Manager": "Manager",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
ToastLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "45c7dLu2mNNDJv87u0JCF/1", "ToastLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, l = cc._decorator, u = l.ccclass, f = (l.property, function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.m_item = null;
e.m_items = [];
return e;
}
e.prototype.onCreate = function(t) {
this.m_item = this.seekNodeByName("sprite_bg");
this.m_item.active = !1;
this.createItem(t);
this.node.zIndex = s.Z_INDEX.TOAST;
};
e.prototype.createItem = function(t) {
var e, r, n = this;
if ("" != t) {
var a, i = this.m_item.y;
if (5 == this.m_items.length) {
(a = this.m_items.shift()).stopAllActions();
a.opacity = 255;
a.y = i;
} else {
(a = cc.instantiate(this.m_item)).parent = this.m_item.parent;
a.x = 0;
a.active = !0;
}
this.seekCompByName(cc.Label, "label", a).string = t;
var o = 0;
try {
for (var s = c(this.m_items), l = s.next(); !l.done; l = s.next()) {
var u = l.value, f = cc.moveTo(.2, cc.v2(0, 85 * (this.m_items.length - o) + i));
o++;
u.stopActionByTag(222);
f.setTag(222);
u.runAction(f);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
l && !l.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
this.m_items.push(a);
var _ = cc.sequence(cc.delayTime(4), cc.fadeOut(1), cc.callFunc(function(t) {
var e, r, a = 0;
try {
for (var i = c(n.m_items), o = i.next(); !o.done; o = i.next()) {
if (o.value == t) {
n.m_items.splice(a, 1);
0 == n.m_items.length && n.removeFromParent();
break;
}
a++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (r = i.return) && r.call(i);
} finally {
if (e) throw e.error;
}
}
t.destroy();
}));
_.setTag(111);
a.runAction(_);
} else this.removeFromParent();
};
e.prototype.onBack = function() {
return !1;
};
return i([ u ], e);
}(o.default));
r.default = f;
cc._RF.pop();
}, {
"./Config": "Config",
"./UILayer": "UILayer"
} ],
Tool: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "d22c62TQTBG4LcuNqv7o3+R", "Tool");
var n = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var a = cc._decorator, i = a.ccclass, o = (a.property, function() {
function t() {}
e = t;
t.len = function(t) {
var e = 0;
for (var r in t) e++;
return e;
};
t.clone = function(t) {
if (null == t || "object" != typeof t) return t;
if (t instanceof cc.Node) return t;
if (t instanceof Array) {
for (var r = [], n = 0, a = t.length; n < a; ++n) r[n] = e.clone(t[n]);
return r;
}
if (t instanceof Object) {
r = {};
for (var i in t) t.hasOwnProperty(i) && (r[i] = e.clone(t[i]));
return r;
}
};
t.random = function(t, e) {
if (t == e) return t;
var r = e + 1 - t;
return Math.floor(Math.random() * (100 + r)) % r + t;
};
var e;
return e = n([ i ], t);
}());
r.default = o;
cc._RF.pop();
}, {} ],
TreasureLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "7a8deYqEqVA2KKJIKudEj3o", "TreasureLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
TuoGuanLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "c0c8cJCsjROI4QATh0guQM/", "TuoGuanLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
var t = this, e = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(e, function(e, r) {
if (2 == r) {
t.dispatchEvent("CANCEL_TUOGUAN");
t.removeFromParent();
}
});
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
UIFrame: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "1ba66neyblPuoRKsyunZgZx", "UIFrame");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
});
Object.defineProperty(r, "__esModule", {
value: !0
});
var i = t("./Manager"), o = t("./UserDefault"), s = t("./JSEvent"), c = t("./Sound"), l = t("./EngineCfg"), u = t("./Config"), f = t("./Tool"), _ = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, h = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.m_manager = null;
e.m_ud = null;
return e;
}
e.prototype.onCreate = function() {};
e.prototype.releaseSelf = function() {};
e.prototype.getMeta = function(t, e) {
void 0 === e && (e = void 0);
return this.m_manager.getMeta(t, e);
};
e.prototype.getMetaInt = function(t, e) {
void 0 === e && (e = 0);
return this.m_manager.getMetaInt(t, e);
};
e.prototype._onInit = function(t) {
this.m_manager = i.default.getInstance();
this.m_ud = o.default.getInstance();
try {
this.onCreate(t);
do {
var e = this.m_animeType;
if (!e) break;
if (this.node.childrenCount < 2) break;
var r = this.node.children[1];
r.removeComponent(cc.Widget);
switch (e) {
case l.LAYER_ANIME.SCALE_DEATH:
case l.LAYER_ANIME.SCALE:
var n = this.m_bornPoint;
r.scale = .1;
r.opacity = 88;
if (n) {
r.position = n;
var a = this.node.getContentSize();
cc.tween(r).to(.1, {
x: a.width / 2,
y: a.height / 2,
scale: 1.1,
opacity: 255
}).to(.05, {
scale: 1
}).start();
} else cc.tween(r).to(.1, {
scale: 1.1,
opacity: 255
}, {
easing: "elasticInOut"
}).to(.05, {
scale: 1
}).start();
break;

case l.LAYER_ANIME.FALLING:
r.y += this.node.height;
cc.tween(r).to(.3, {
y: 0
}, {
easing: "elasticInOut"
}).start();
}
} while (0);
} catch (t) {
i.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
};
e.prototype._onRelease = function() {
try {
s.default.getInstance().removeEventListenerByTarget(this);
this.m_manager.removeCmdByTarget(this);
this.releaseSelf();
} catch (t) {
i.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
};
e.prototype.convertToWorldSpaceAR = function(t) {
var e = t.convertToWorldSpaceAR(cc.v2(0, 0));
return this.node.convertToNodeSpaceAR(e);
};
e.prototype.convertToWorldSpace = function(t) {
var e = t.convertToWorldSpace(cc.v2(0, 0));
return this.node.convertToNodeSpace(e);
};
e.prototype.seekCompByName = function(t, e, r) {
void 0 === r && (r = null);
return this.seekNodeByName(e, r).getComponent(t);
};
e.prototype.seekNodeByName = function(t, e) {
void 0 === e && (e = null);
return i.getManager().seekNodeByName(t, e || this.node);
};
e.prototype.searchNodeByName = function(t, e) {
void 0 === e && (e = null);
null == e && (e = this.node);
if (e.name == t) return e;
var r = e.children;
for (var n in r) {
var a = r[n];
if (null != a) {
var i = this.searchNodeByName(t, a);
if (null != i) return i;
}
}
};
e.prototype.addEventListener = function(t, e) {
return i.getManager().addEventListener(t, this, e);
};
e.prototype.addEventListenerOnce = function(t, e) {
return i.getManager().addEventListener(t, this, e, !0);
};
e.prototype.removeEventListener = function(t) {
i.getManager().removeEventListener(t);
};
e.prototype.dispatchEvent = function(t, e, r) {
void 0 === e && (e = !0);
void 0 === r && (r = !1);
i.getManager().dispatchEvent(t, e, r);
};
e.prototype.dispatchEventOnce = function(t, e, r) {
void 0 === e && (e = !0);
void 0 === r && (r = !1);
i.getManager().dispatchEvent(t, e, r, !0);
};
e.prototype.getLoadResByName = function(t) {
return i.getManager().getLoadResByName(t);
};
e.prototype.addCmd = function(t, e, r) {
void 0 === e && (e = null);
void 0 === r && (r = !1);
i.getManager().addCmd(this, t, e, r);
};
e.prototype.replaceScene = function(t, e) {
void 0 === e && (e = null);
i.getManager().replaceScene(t, e);
};
e.prototype.nextFrameExec = function(t, e) {
void 0 === e && (e = null);
this.addCmd(l.CMDS.CALL_FUNC, [ t, e ]);
};
e.prototype.getResource = function() {
return null;
};
e.prototype.addLayer = function(t, e, r) {
void 0 === e && (e = null);
void 0 === r && (r = !1);
};
e.prototype.fastInitList = function(t, e, r) {
var n, a, i = 0;
try {
for (var o = _(t), s = o.next(); !s.done; s = o.next()) {
var c = s.value;
i < e ? r(c) : this.nextFrameExec(r, c);
i++;
}
} catch (t) {
n = {
error: t
};
} finally {
try {
s && !s.done && (a = o.return) && a.call(o);
} finally {
if (n) throw n.error;
}
}
};
e.prototype.createTime = function(t, e, r) {
void 0 === r && (r = null);
r ? this.scheduleOnce(t, e) : this.schedule(t, e, cc.macro.REPEAT_FOREVER, 0);
return t;
};
e.prototype.removeTime = function(t) {
this.unschedule(t);
};
e.prototype.loadByUrl = function(t, e, r) {
void 0 === r && (r = null);
if (e && 0 != e.length) {
var n = s.default.getInstance().getNextIdx();
this.addEventListener(n, t);
r ? cc.resources.load(e, r, function(t, e) {
i.getManager().dispatchEvent(n, {
err: t,
ret: e
}, !0, !0);
}) : cc.loader.load(e, function(t, e) {
i.getManager().dispatchEvent(n, {
err: t,
ret: e
}, !0, !0);
});
} else t({
err: new Error("url is undefine")
});
};
e.prototype.createAction = function(t) {
var e = null;
do {
var r = this.m_manager.getCurScene().getActionByPath(t);
if (!r) break;
var n = new cc.Node();
n.addComponent(sp.Skeleton);
(e = n.getComponent(sp.Skeleton)).skeletonData = r;
e.premultipliedAlpha = !1;
} while (0);
return e;
};
e.prototype.loadTexture = function(t, e, r) {
void 0 === r && (r = 0);
var n = t.getComponent(cc.Sprite);
e.lastIndexOf(".") >= 0 && (e = e.substring(0, e.lastIndexOf(".")));
if (n) {
var a = this.m_manager.getCurScene().getTextureByPath(e);
a && (n.spriteFrame = a);
}
};
e.prototype.setTouchEnabled = function(t, e) {
e ? delete t.touchEnabled : t.touchEnabled = !1;
};
e.prototype.getSize = function() {
return this.node.getContentSize();
};
e.prototype.playBackgroundSound = function(t) {
do {
if (1 != this.m_ud.getIntegerForKey("musicon", 1)) break;
if (t < 0) {
c.default.getInstance().stopBgSound();
break;
}
var e = "Global/SoundTrk/" + (t += 2) + "-AudioTrack " + t;
this.loadByUrl(function(t) {
t.err || c.default.getInstance().PlayBgSound(t.ret);
}, e, cc.AudioClip);
} while (0);
};
e.prototype.playSoundEffect = function(t, e) {
var r = this;
void 0 === e && (e = 1);
var n = function() {
if (-1 == t) return "break";
if (1 != a.m_ud.getIntegerForKey("SOUND_EFFECT_ENABLED", 1)) return "break";
var n, i = String(t);
if (0 == e) {
var o = a._soundEffects;
if (!o) return "break";
if (!o.hasOwnProperty(i)) return "break";
c.default.getInstance().stopEffect(o[i]);
delete o[i];
return "break";
}
n = t >= 200 ? "Global/Sound/Se_e_" + (t - 200) : t >= 100 ? "Global/Sound/Se_m_" + (t - 100) : "Global/Sound/Se" + t;
a.loadByUrl(function(t) {
if (!t.err) {
null == r._soundEffects && (r._soundEffects = {});
r._soundEffects[i] = c.default.getInstance().playEffect(t.ret, e < 0);
}
}, n, cc.AudioClip);
}, a = this;
do {
if ("break" === n()) break;
} while (0);
};
e.prototype.removeTouchEventListener = function(t) {
var e;
(e = t instanceof cc.Component ? t.node : t).off(cc.Node.EventType.TOUCH_START);
e.off(cc.Node.EventType.TOUCH_MOVE);
e.off(cc.Node.EventType.TOUCH_END);
e.off(cc.Node.EventType.TOUCH_CANCEL);
};
e.prototype.addTouchEventListener = function(t, e) {
var r, n = this;
(r = t instanceof cc.Component ? t.node : t).on(cc.Node.EventType.TOUCH_START, function(a) {
if (n.isInteractable(r)) try {
e(t, l.TouchEventType.began, a);
} catch (t) {
i.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
}, this, !0);
r.on(cc.Node.EventType.TOUCH_MOVE, function(a) {
if (n.isInteractable(r)) try {
e(t, l.TouchEventType.moved, a);
} catch (t) {
i.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
});
r.on(cc.Node.EventType.TOUCH_END, function(a) {
if (n.isInteractable(r)) try {
r.getComponent(cc.Button) && c.default.getInstance().playEffect(i.getManager().clickEff);
e(t, l.TouchEventType.ended, a);
} catch (t) {
i.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
});
r.on(cc.Node.EventType.TOUCH_CANCEL, function(a) {
if (n.isInteractable(r)) try {
e(t, l.TouchEventType.canceled, a);
} catch (t) {
i.getManager().dispatchEvent("UPLOAD_TXT", {
stack: t.stack
});
}
});
};
e.prototype.isInteractable = function(t) {
var e = t.getComponent(cc.Button);
if (e) return e.interactable;
var r = t.touchEnabled;
return null == r || 0 != r;
};
e.prototype.setNodeVisible = function(t, e) {
for (var r = 0; r < t.length; r++) t[r].active = e == r;
};
e.prototype.setButtonDisabled = function(t, e) {
for (var r = 0; r < t.length; r++) t[r].interactable = e != r;
};
e.prototype.cmdToast = function(t, e) {
void 0 === e && (e = !1);
e ? i.getManager().addCmd(i.getManager(), u.EX_CMDS.TOAST, [ t ]) : i.getManager().cmdToast(t);
};
e.CreateAnime2 = function(t, e, r, n, a) {
var i = t.addComponent(cc.Sprite);
i.type = cc.Sprite.Type.SIMPLE;
i.sizeMode = cc.Sprite.SizeMode.TRIMMED;
i.trim = !1;
for (var o = t.addComponent(cc.Animation), s = e.width, c = Math.floor(e.height / r), l = [], u = 0, f = 0, _ = 0; _ < c; _++) {
var h = new cc.SpriteFrame(e, cc.rect(0, _ * (r + a), s, r), !1, cc.v2(0, 0), cc.size(s, r));
l.push({
frame: u,
value: h
});
u += 1 / 24 * n;
f += n;
}
var p = new cc.AnimationClip();
p.sample = 24;
p._duration = f / p.sample;
p.curveData = {
comps: {
"cc.Sprite": {
spriteFrame: l
}
}
};
p.name = "anime";
p.speed = 1;
p.wrapMode = cc.WrapMode.Loop;
o.addClip(p);
o.play("anime");
return o;
};
e.CreateAnime = function(t, e, r, n, a, i) {
var o, s, c, l, u, h;
void 0 === i && (i = 0);
var p = t.addComponent(cc.Sprite);
p.type = cc.Sprite.Type.SIMPLE;
p.sizeMode = cc.Sprite.SizeMode.TRIMMED;
p.trim = !1;
var d = e.json, y = t.addComponent(cc.Animation);
for (var v in d) {
var A = d[v], T = 1;
2 & i && (T = -1 != v.indexOf("_3") ? 2 : 1);
4 & i && (T = 2);
for (var m = 0; m < T; m++) {
var E = {};
A = f.default.clone(A);
if (1 & i) {
var I = void 0;
(N = A[0]).hasOwnProperty("props") || (N.props = {});
(I = N.props).hasOwnProperty("position") || (I.position = [ [ 0, 0, 0 ] ]);
I.hasOwnProperty("scaleX") || (I.scaleX = [ t.scaleX ]);
I.hasOwnProperty("color") || (I.color = [ 16777215 ]);
I.hasOwnProperty("opacity") || (I.opacity = [ 255 ]);
}
if (1 == m) try {
for (var g = (o = void 0, _(A)), b = g.next(); !b.done; b = g.next()) {
var N;
if ((N = b.value).hasOwnProperty("props")) {
var L = N.props;
L.hasOwnProperty("position") && (L.position[0][0] *= -1);
L.hasOwnProperty("scaleX") && (L.scaleX[0] *= -1);
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
b && !b.done && (s = g.return) && s.call(g);
} finally {
if (o) throw o.error;
}
}
var S = void 0, U = 0, O = void 0, M = 0;
try {
for (var C = (c = void 0, _(A)), R = C.next(); !R.done; R = C.next()) {
var P = R.value;
if (P.hasOwnProperty("sprite")) {
var x = P.sprite;
if (x.hasOwnProperty("idx")) {
var k = x.t, w = x.idx, G = n[k], B = G >> 8 & 255, D = 255 & G, H = new cc.SpriteFrame(r[k], cc.rect(0, w * (D + 2 * a) + a, B, D), !1, cc.v2(0, 0), cc.size(B, D));
H.name = String(w << 24 | k << 16 | G);
E.hasOwnProperty("spriteFrame") || (E.spriteFrame = []);
E.spriteFrame.push({
frame: U,
value: H
});
}
if (x.hasOwnProperty("fillType")) {
E.hasOwnProperty("fillType") || (E.fillType = []);
E.fillType.push({
frame: U,
value: x.fillType
});
}
if (x.hasOwnProperty("fillStart")) {
E.hasOwnProperty("fillStart") || (E.fillStart = []);
E.fillStart.push({
frame: U,
value: x.fillStart
});
}
if (x.hasOwnProperty("fillRange")) {
E.hasOwnProperty("fillRange") || (E.fillRange = []);
E.fillRange.push({
frame: U,
value: x.fillRange
});
}
}
var F = P.hasOwnProperty("frame") ? P.frame : 1, Y = void 0;
P.hasOwnProperty("props") && (Y = P.props);
var j = void 0;
P.hasOwnProperty("events") && (j = P.events);
if (j) {
O || (O = []);
for (var J in j) {
var K = j[J];
try {
for (var W = (u = void 0, _(K)), X = W.next(); !X.done; X = W.next()) {
var Z = X.value;
O.push({
frame: U,
func: "__cb" + J,
params: [ Z ]
});
}
} catch (t) {
u = {
error: t
};
} finally {
try {
X && !X.done && (h = W.return) && h.call(W);
} finally {
if (u) throw u.error;
}
}
}
}
if (Y) {
S || (S = {});
for (var J in Y) {
K = Y[J];
S.hasOwnProperty(J) || (S[J] = []);
var V = {
frame: U
};
if ("color" == J) {
var Q = K[0], z = Q >> 16 & 255, q = Q >> 8 & 255, $ = 255 & Q;
V.value = cc.color(z, q, $);
} else V.value = K[0];
K.length > 1 && 1 == K[1] || (V.curve = "constant");
S[J].push(V);
}
}
U += 1 / 24 * F;
M += F;
}
} catch (t) {
c = {
error: t
};
} finally {
try {
R && !R.done && (l = C.return) && l.call(C);
} finally {
if (c) throw c.error;
}
}
var tt = new cc.AnimationClip();
tt.sample = 24;
tt._duration = M / tt.sample;
tt.curveData = {
comps: {
"cc.Sprite": E
}
};
var et = v;
2 & i ? 1 == m && (et = et.replace("_3", "_1")) : 4 & i && 1 == m && (et = -1 != v.indexOf("_0") ? et.replace("_0", "_3") : et.replace("_2", "_1"));
tt.name = et;
tt.speed = 1;
tt.wrapMode = cc.WrapMode.Normal;
S && (tt.curveData.props = S);
O && (tt.events = O);
y.addClip(tt);
}
}
return y;
};
return e;
}(cc.Component);
r.default = h;
cc._RF.pop();
}, {
"./Config": "Config",
"./EngineCfg": "EngineCfg",
"./JSEvent": "JSEvent",
"./Manager": "Manager",
"./Sound": "Sound",
"./Tool": "Tool",
"./UserDefault": "UserDefault"
} ],
UILayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "e7cd3jQBdBIwqJVjKGndB4k", "UILayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./EngineCfg"), s = t("./UIFrame"), c = t("./Sound"), l = cc._decorator, u = l.ccclass, f = (l.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.addLayer = function(t, e, r) {
void 0 === e && (e = null);
void 0 === r && (r = !1);
return this.m_scene.addLayer(t, e, r);
};
e.prototype._onRelease = function() {
c.default.getInstance().stopAllEffects(!1);
t.prototype._onRelease.call(this);
};
e.prototype.removeLayer = function(t) {
this.m_scene.removeLayer(t);
};
e.prototype.getLayer = function(t) {
return this.m_scene.getLayer(t);
};
e.prototype.onBack = function() {
this.cmdToast("返回键" + this.m_name);
return !0;
};
e.prototype.cancelCallback = function(t) {
1 == t && this.m_manager.addCmd(this, o.CMDS.END_GAME);
};
e.prototype.hasLayer = function(t) {
return this.m_scene.hasLayer(t);
};
e.prototype.removeFromParent = function() {
this.m_scene.removeLayer([ this.m_id ]);
};
e.prototype._setBg = function(t) {
this.seekCompByName(cc.Sprite, t).spriteFrame = this.m_manager.m_imgs[this.m_ud.getIntegerForKey("BG_IDX", 0)];
};
return i([ u ], e);
}(s.default));
r.default = f;
cc._RF.pop();
}, {
"./EngineCfg": "EngineCfg",
"./Sound": "Sound",
"./UIFrame": "UIFrame"
} ],
UIScene: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "6de59xU7fNCNqgT9ca5R8o0", "UIScene");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
});
Object.defineProperty(r, "__esModule", {
value: !0
});
var i = t("./UIFrame"), o = t("./Manager"), s = t("./Sound"), c = t("./EngineCfg"), l = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, u = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.m_name = null;
e.m_modeling = !1;
return e;
}
e.prototype._onInit = function(e) {
var r = this;
this.m_layers = [];
this.m_layerStack = [];
t.prototype._onInit.call(this, e);
this.addEventListener("_pushLayer1", function(t) {
r.m_manager.setLoadProgress(t);
});
this.addEventListener("_pushLayer2", function(t) {
r.m_manager.showLoading(!1);
r._onLoadLayer(t.info, t.data, t.is_model, t.resource);
});
};
e.prototype._onRelease = function() {
s.default.getInstance().stopAllEffects(!0);
s.default.getInstance().stopBgSound();
for (var e in this.m_layers) this.m_layers[e]._onRelease();
t.prototype._onRelease.call(this);
};
e.prototype.transformBgSoundPath = function() {
return null;
};
e.prototype.getBackground = function() {
return null;
};
e.prototype.transformEffectPath = function() {
return null;
};
e.prototype.onBack = function() {
for (var t = this.m_layerStack.length - 1; t >= 0 && !this.getLayer([ this.m_layerStack[t] ]).onBack(); ) t--;
};
e.prototype._haveModel = function() {
var t, e;
try {
for (var r = l(this.m_layerStack), n = r.next(); !n.done; n = r.next()) {
var a = n.value;
if (this.getLayer([ a ]).m_isModel) return !0;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
return !1;
};
e.prototype.addLayer = function(t, e, r) {
void 0 === e && (e = null);
void 0 === r && (r = !1);
if (r) {
var n = !1;
do {
if (this._haveModel()) {
n = !0;
break;
}
if (!this.m_modeling) {
this.m_modeling = !0;
break;
}
n = !0;
} while (0);
if (n) {
this.m_layerInfoStack || (this.m_layerInfoStack = []);
this.m_layerInfoStack.push([ t, e ]);
return;
}
}
var a = this.getLoadResByName(t[1]);
a || (a = this.getResource(t[1]));
if (a) return this._onLoadLayer(t, e, r, a);
this.m_manager.addCmd(this, c.CMDS.PUSH_LAYER, [ t, e, r ]);
return null;
};
e.prototype.removeLayer = function(t) {
t && this._removeLayer(t[0]);
};
e.prototype.getLayer = function(t) {
var e, r;
if (!t) return null;
try {
for (var n = l(this.m_layers), a = n.next(); !a.done; a = n.next()) {
var i = a.value;
if (i.m_id == t[0]) return i;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
a && !a.done && (r = n.return) && r.call(n);
} finally {
if (e) throw e.error;
}
}
return null;
};
e.prototype.hasLayer = function(t) {
var e, r;
if (!t) return !1;
try {
for (var n = l(this.m_layers), a = n.next(); !a.done; a = n.next()) if (a.value.m_id == t[0]) return !0;
} catch (t) {
e = {
error: t
};
} finally {
try {
a && !a.done && (r = n.return) && r.call(n);
} finally {
if (e) throw e.error;
}
}
return !1;
};
e.prototype.getTopLayer = function() {
if (this.m_layerStack.length < 1) return null;
var t = this.m_layerStack[this.m_layerStack.length - 1];
return this.getLayer([ t ]);
};
e.prototype._removeLayer = function(t) {
for (var e = this, r = 0; r < this.m_layerStack.length; r++) if (this.m_layerStack[r] == t) {
this.m_layerStack.splice(r, 1);
break;
}
var n = null;
for (r = 0; r < this.m_layers.length; r++) {
var a = this.m_layers[r];
if (a.m_id == t) {
n = a;
this.m_layers.splice(r, 1);
break;
}
}
if (n) {
var i = n.m_animeType;
do {
var o = n.node;
if (o.childrenCount < 2) ; else {
var s = o.children[1];
if (i == c.LAYER_ANIME.FALLING) {
cc.tween(s).to(.4, {
y: this.node.height
}, {
easing: "backOut"
}).call(function() {
e._removeLayerOver(n);
}).start();
break;
}
if (i == c.LAYER_ANIME.SCALE_DEATH) {
var l = n.m_bornPoint;
if (!l) {
var u = o.getContentSize();
l = cc.v3(u.width / 2, u.height / 2, 0);
}
cc.tween(s).to(.1, {
x: l.x,
y: l.y,
scale: .1,
opacity: 88
}).call(function() {
e._removeLayerOver(n);
}).start();
break;
}
}
this._removeLayerOver(n);
} while (0);
}
};
e.prototype._removeLayerOver = function(t) {
var e = t.m_isModel;
this._releaseLayer(t);
do {
if (!e) break;
if (!this.m_layerInfoStack || this.m_layerInfoStack.length < 1) break;
var r = this.m_layerInfoStack.shift();
this.addLayer(r[0], r[1], !0);
} while (0);
};
e.prototype._releaseLayer = function(t) {
t._onRelease();
t.node.destroy();
};
e.prototype._onLoadLayer = function(t, e, r, n) {
var a = t[0], i = t[1], o = cc.instantiate(n);
o.parent = this.node;
var s = i.lastIndexOf("/");
if (-1 != s) {
s++;
i = i.substring(s);
}
var c = o.getComponent(i);
c.m_id = a;
c.m_scene = this;
c.m_name = i;
c.m_isModel = r;
this.hasLayer(t) && this.removeLayer(t);
this.m_layers.push(c);
this.m_layerStack.push(a);
c.node.getComponent(cc.Widget) || c.node.addComponent(cc.Widget);
var l = c.node.getComponent(cc.Widget);
l.isAlignTop = l.isAlignBottom = l.isAlignLeft = l.isAlignRight = !0;
l.top = 0;
l.bottom = l.left = l.right = 0;
this._updateAlignment(c.node);
this.m_manager.onInitLayer(c);
t.length > 2 && (c.m_animeType = t[2]);
c._onInit(e);
this.m_modeling = !1;
return c;
};
e.prototype._updateAlignment = function(t) {
var e, r;
do {
var n = t.getComponent(cc.Widget);
n && n.updateAlignment();
if (t.childrenCount < 1) break;
var a = t.children;
try {
for (var i = (e = void 0, l(a)), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
this._updateAlignment(s);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (r = i.return) && r.call(i);
} finally {
if (e) throw e.error;
}
}
} while (0);
};
e.prototype.pushLayer = function(t, e, r) {
var n = this, a = t[1], i = cc.loader.getRes(a);
if (i) this._onLoadLayer(t, e, r, i); else {
this.m_manager.showLoading(!0);
cc.loader.loadRes(a, cc.Prefab, function(t, e) {
var r = t / e;
o.getManager().dispatchEvent("_pushLayer1", r, !0);
}, function(a, i) {
a || n.dispatchEvent("_pushLayer2", {
info: t,
data: e,
is_model: r,
resource: i
}, !0);
});
}
};
e.prototype.onBackHomeEvent = function() {};
e.prototype.tcpGameOverIdx = function() {
return -1;
};
return e;
}(i.default);
r.default = u;
cc._RF.pop();
}, {
"./EngineCfg": "EngineCfg",
"./Manager": "Manager",
"./Sound": "Sound",
"./UIFrame": "UIFrame"
} ],
UnitInfoBaseLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "1d08cyF3iJH6ZRzz1TuGKmO", "UnitInfoBaseLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Config"), c = t("./Instance"), l = t("./Model"), u = t("./Hall"), f = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, _ = cc._decorator, h = _.ccclass, p = _.property, d = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = null;
e.bgimg = null;
e._idx = 0;
e._units = null;
e._color1 = cc.color(0);
e._color2 = cc.color(192, 0, 0);
e._color3 = cc.color(100, 100, 100);
e._nodePools = [];
return e;
}
e.prototype.releaseSelf = function() {
var t, e;
try {
for (var r = f(this._nodePools), n = r.next(); !n.done; n = r.next()) n.value.destroy();
} catch (e) {
t = {
error: e
};
} finally {
try {
n && !n.done && (e = r.return) && e.call(r);
} finally {
if (t) throw t.error;
}
}
this.removeLayer(u.default.LAYER.UnitListLayer);
};
e.prototype.onCreate = function() {
var t, e, r = this;
this._content = this.item.parent;
this._units = l.default.instance().units();
var n = this.seekNodeByName("bg1/button0");
this.addTouchEventListener(n, function(t, e) {
if (2 == e) if (r.hasLayer(u.default.LAYER.UnitListLayer)) r.getLayer(u.default.LAYER.UnitListLayer).node.active = !0; else {
var n = r.convertToWorldSpaceAR(t), a = t.getContentSize();
n.y -= a.height / 2;
r.addLayer(u.default.LAYER.UnitListLayer, {
pos: n
});
}
});
var a = [ this.seekNodeByName("Panel_cancel"), this.seekNodeByName("bg1/button7") ];
try {
for (var i = f(a), o = i.next(); !o.done; o = i.next()) {
var s = o.value;
this.addTouchEventListener(s, this._cancelClick.bind(this));
}
} catch (e) {
t = {
error: e
};
} finally {
try {
o && !o.done && (e = i.return) && e.call(i);
} finally {
if (t) throw t.error;
}
}
for (var c = 0; c < 2; c++) {
(s = this.seekNodeByName("bg1/button" + (5 + c))).tag2 = c;
this.addTouchEventListener(s, function(t, e) {
if (2 == e) {
0 == t.tag2 ? r._idx-- : r._idx++;
var n = r._units.length;
r._idx = (r._idx + n) % n;
r._unit = r._units[r._idx];
r.refUnitInfo();
}
});
}
var _ = this.seekNodeByName("bg1/scrollview/view/content");
for (c = 0; c < 3; c++) {
var h = this.seekCompByName(cc.Button, "bg" + c + "/box2", _);
h.node.tag2 = c;
this.addTouchEventListener(h, function(t, e) {
var n = t.node.tag2;
r.equip(e, n);
});
}
this._unit = this._units[this._idx];
this.refUnitInfo();
this.addEventListener("CHANGE_UNIT", function(t) {
var e, n;
if (t && t != r._unit) {
r._unit = t;
r.refUnitInfo();
var a = 0;
try {
for (var i = f(r._units), o = i.next(); !o.done && t != o.value; o = i.next()) a++;
} catch (t) {
e = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (e) throw e.error;
}
}
r._idx = a;
}
});
this.addTouchEventListener(this.item, this.onClick.bind(this));
};
e.prototype.onClick = function(t, e) {
var r = this;
if (1 != e) {
var n = t.tag2;
switch (e) {
case 0:
var a = this._bags[n];
t.getComponent(cc.Sprite).spriteFrame = this.bgimg;
this._unHandle();
this.scheduleOnce(this._handle = function() {
r._handle = void 0;
t.getComponent(cc.Sprite).spriteFrame = null;
r.addLayer(c.default.LAYER.ItemLayer, a);
}, 1);
break;

case 2:
if (this._handle) {
t.getComponent(cc.Sprite).spriteFrame = null;
this._unHandle();
var i = this._unit, o = this._bags[n];
if (!this.clickFront(o)) break;
var s = i.canEquip(o);
if (0 == s) {
var l = this._values(i), f = o.category(), _ = i.equipItem(o, f, 2), h = this._values(i);
i.equipItem(_, f);
for (var p = [], d = 0; d < 8; d++) p.push(h[d] - l[d]);
this.addLayer(u.default.LAYER.EquipConfirmLayer, {
values: p,
func: function() {
r.clickItem(o);
}
});
} else -1 == s ? this.cmdToast('该部队无法装备"' + o.name() + '"') : this.cmdToast("人物等级需(" + 5 * s + ')级才可装备"' + o.name() + '"');
}
break;

case 3:
if (this._handle) {
this._unHandle();
t.getComponent(cc.Sprite).spriteFrame = null;
}
}
}
};
e.prototype.clickFront = function() {
return !0;
};
e.prototype.clickItem = function() {};
e.prototype.equip = function() {};
e.prototype._unHandle = function() {
if (this._handle) {
this.unschedule(this._handle);
this._handle = void 0;
}
};
e.prototype._cancelClick = function(t, e) {
2 == e && this.removeFromParent();
};
e.prototype._values = function(t) {
return [ t.hp(), t.mp(), t.att(), t.spr(), t.def1(), t.cri(), t.mor(), t.mov() ];
};
e.prototype.bags = function() {};
e.prototype._ref = function() {
var t = this;
this.m_manager.removeCmdByTarget(this);
for (var e = this._content.children, r = e.length - 1; r >= 0; r--) {
var n = e[r];
if (n && -1 == this._nodePools.indexOf(n)) {
n.removeFromParent(!1);
this._nodePools.push(n);
}
}
var a = 0, i = this._unit;
this._bags = this.bags();
this._bags.sort(function(e, r) {
var n = 0 == t._unit.canEquip(e) ? 0 : 1, a = 0 == t._unit.canEquip(r) ? 0 : 1;
if (n != a) return n - a;
var i = -1 == e.price() ? 0 : 1, o = -1 == r.price() ? 0 : 1;
if (i != o) return i - o;
var s = e.category(), c = r.category();
return s != c ? s - c : r.id() - e.id();
});
this.fastInitList(this._bags, 5, function(e) {
if (!(e.count() < 1)) {
var r;
if (t._nodePools.length > 0) {
(r = t._nodePools.shift()).parent = t._content;
r.active = !0;
} else {
(r = cc.instantiate(t.item)).parent = t._content;
t.addTouchEventListener(r, t.onClick.bind(t));
}
t.loadByUrl(function(e) {
e.err || (t.seekCompByName(cc.Sprite, "box2/icon", r).spriteFrame = e.ret);
}, "Global/texture/Item/" + e.icon() + "-1", cc.SpriteFrame);
t.refItem(i, a, e, r);
r.tag2 = a++;
}
});
};
e.prototype.refItem = function() {};
e.prototype.refUnitInfo = function() {
var t = this, e = this._unit;
this._ref();
var r = this.seekNodeByName("bg1/scrollview/view/content");
this.seekCompByName(cc.Label, "bg1/button0/label0").string = e.name();
this.seekCompByName(cc.Label, "bg1/button0/label1").string = e.armName();
this.seekCompByName(cc.Label, "box1/label0", r).string = e.name();
this.seekCompByName(cc.Label, "box1/label1", r).string = e.armName();
this.seekCompByName(cc.Label, "box1/label2", r).string = String(e.lv());
var n = this.seekCompByName(cc.ProgressBar, "box1/progressBar", r), a = l.default.EXP_LIMIT;
n.progress = e.exp() / a;
this.seekCompByName(cc.Label, "label", n.node).string = e.exp() + "/" + a;
for (var i = this._values(e), o = 0; o < 8; o++) this.seekCompByName(cc.Label, "box1/bg" + o + "/label", r).string = String(i[o]);
this.loadByUrl(function(e) {
e.err || (t.seekCompByName(cc.Sprite, "box1/face", r).spriteFrame = e.ret);
}, "Global/texture/Head/" + l.default.instance().unitData(e.id(), s.UNIT_ATTR_NAME.FACE), cc.SpriteFrame);
var c = function(n) {
var a, i, o = e.equip(n), s = u.seekNodeByName("bg" + n, r), c = !1;
if (o) {
c = !0;
var _;
_ = [ o.name(), o.lv() ];
var h = u.seekCompByName(cc.ProgressBar, "progressBar", s);
h.node.active = !0;
var p = l.default.EXP_LIMIT, d = o.exp();
h.progress = d / p;
u.seekCompByName(cc.Label, "label", h.node).string = d == p ? "MAX" : o.exp() + "/" + p;
var y = 0;
try {
for (var v = (a = void 0, f(_)), A = v.next(); !A.done; A = v.next()) {
A.value;
var T = u.seekCompByName(cc.Label, "label" + y, s);
T.node.active = !0;
T.string = String(_[y]);
y++;
}
} catch (t) {
a = {
error: t
};
} finally {
try {
A && !A.done && (i = v.return) && i.call(v);
} finally {
if (a) throw a.error;
}
}
u.loadByUrl(function(e) {
if (!e.err) {
var r = t.seekCompByName(cc.Sprite, "box2/icon", s);
r.node.active = !0;
r.spriteFrame = e.ret;
}
}, "Global/texture/Item/" + o.icon() + "-1", cc.SpriteFrame);
} else {
u.seekCompByName(cc.Label, "label0", s).string = "无";
u.seekNodeByName("box2/icon", s).active = !1;
u.seekNodeByName("progressBar", s).active = !1;
for (y = 0; y < 2; y++) u.seekNodeByName("label" + y, s).active = !1;
}
for (y = 0; y < 2; y++) u.seekNodeByName("label_" + y, s).active = c;
}, u = this;
for (o = 0; o < 3; o++) c(o);
};
i([ p(cc.Node) ], e.prototype, "item", void 0);
i([ p(cc.SpriteFrame) ], e.prototype, "bgimg", void 0);
return i([ h ], e);
}(o.default);
r.default = d;
cc._RF.pop();
}, {
"./Config": "Config",
"./Hall": "Hall",
"./Instance": "Instance",
"./Model": "Model",
"./UILayer": "UILayer"
} ],
UnitInfoLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "a9ff3JKCNBP3qtPzoymWPrz", "UnitInfoLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./BattleConfg"), s = t("./BattleUnit"), c = t("./UIFrame"), l = t("./UILayer"), u = t("./Config"), f = t("./Instance"), _ = t("./Model"), h = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, p = cc._decorator, d = p.ccclass, y = p.property, v = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e._panels = [];
e._btns = [];
e._refControl = {};
e.unitAnime = null;
return e;
}
e.prototype.releaseSelf = function() {
this._nodePool.clear();
};
e.prototype.onCreate = function(t) {
var e = this;
this._setBg("bg1");
this._units = t.units;
this._index = t.index;
this._flag = t.flag;
var r = this.seekCompByName(cc.Button, "Panel_cancel");
this.addTouchEventListener(r, function(t, r) {
2 == r && e.removeFromParent();
});
for (var n = 0; n < 8; n++) {
(a = this.seekCompByName(cc.Button, "bg1/button" + n)).node.tag2 = n;
this.addTouchEventListener(a, function(t, r) {
if (2 == r) {
var n = t.node.tag2;
if (7 != n) if (n < 5) e._changeSel(n); else switch (n) {
case 5:
e._index--;
e._refUnit();
break;

case 6:
e._index++;
e._refUnit();
} else e.removeFromParent();
}
});
this._btns.push(a);
n < 5 && this._panels.push(this.seekNodeByName("bg1/panel" + n));
}
for (n = 0; n < 3; n++) {
var a;
(a = this.seekCompByName(cc.Button, "node" + n + "/bg/Item_4-1", this._panels[3])).node.tag2 = n;
this.addTouchEventListener(a, function(t, r) {
if (2 == r) {
var n = t.node.tag2, a = e._unit.equip(n);
a && e.addLayer(f.default.LAYER.ItemLayer, a);
}
});
}
this._magicContent = this.seekNodeByName("bg1/panel4/scrollview/view/content");
this._nodePool = new cc.NodePool();
for (;;) {
var i = this._magicContent.children;
if (i.length < 1) break;
var o = i[0];
this._nodePool.put(o);
this.addTouchEventListener(o, this._onMagickClick.bind(this));
}
this._refUnit();
};
e.prototype._onMagickClick = function(t, e) {
if (2 == e) {
var r = t.tag2, n = this._battle_unit ? this._battle_unit.magics() : this._unit.magics();
this.addLayer(f.default.LAYER.MagicLayer, n[r]);
}
};
e.prototype._refUnit = function() {
this._index < 0 && (this._index = this._units.length - 1);
this._index = this._index % this._units.length;
if (1 & this._flag) {
this._battle_unit = this._units[this._index];
this._unit = this._battle_unit.unit();
} else this._unit = this._units[this._index];
this.ref();
this._refControl = {};
var t = this.m_ud.getIntegerForKey("unit_DEF_IDX", 0);
this._changeSel(t, !0);
};
e.prototype._changeSel = function(t, e) {
void 0 === e && (e = !1);
if (e || t != this._sel) {
this._sel = t;
this.m_ud.setIntegerForKey("unit_DEF_IDX", t);
for (var r = 0; r < 5; r++) {
this._panels[r].active = r == t;
this._btns[r].interactable = r != t;
}
if (!this._refControl.hasOwnProperty(String(t))) {
this._refControl[String(t)] = 1;
this["_ref" + t](this._panels[t]);
}
}
};
e.prototype.ref = function() {
var t = this, e = this.seekNodeByName("bg1/scrollview/view/content"), r = this.seekNodeByName("box1", e);
this.loadByUrl(function(e) {
e.err || (t.seekCompByName(cc.Sprite, "face", r).spriteFrame = e.ret);
}, "Global/texture/Head/" + _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.FACE), cc.SpriteFrame);
this.seekCompByName(cc.Label, "label0", r).string = this._unit.name();
var n, a = this.seekCompByName(cc.Label, "label1", r);
if (this._battle_unit) {
a.string = [ "[ 我军 ]", "[ 友军 ]", "[ 敌军 ]" ][Math.min(this._battle_unit.type(), u.UNIT_TYPE.ENEMY)];
n = this._battle_unit.type() == u.UNIT_TYPE.MINE;
} else {
n = !0;
a.node.active = !1;
}
var i = this.seekNodeByName("box1", r);
i.active = n;
n && (this.seekCompByName(cc.Label, "label", i).string = String(_.default.instance().money()));
for (var o = this.seekNodeByName("bg0", r), s = [ this._unit.armName(), this._unit.lv() ], c = 0; c < 2; c++) this.seekCompByName(cc.Label, "label" + c, o).string = String(s[c]);
var l = _.default.EXP_LIMIT, f = this.seekCompByName(cc.ProgressBar, "bar", o), h = this._unit.exp();
f.progress = h / l;
var p, d, y, v, A = this.seekCompByName(cc.Label, "label1", f.node);
if (h == l) {
A.string = "MAX";
A.node.color = cc.color(0, 0, 192);
} else A.string = h + "/" + l;
if (this._battle_unit) {
p = this._battle_unit.hp_cur();
d = this._battle_unit.hp();
y = this._battle_unit.mp_cur();
v = this._battle_unit.mp();
} else {
p = d = this._unit.hp();
y = v = this._unit.mp();
}
o = this.seekNodeByName("bg1", r);
(f = this.seekCompByName(cc.ProgressBar, "hp_bar", o)).progress = p / d;
this.seekCompByName(cc.Label, "label1", f.node).string = p + "/" + d;
o = this.seekNodeByName("bg1", r);
(f = this.seekCompByName(cc.ProgressBar, "mp_bar", o)).progress = y / v;
this.seekCompByName(cc.Label, "label1", f.node).string = y + "/" + v;
this.seekCompByName(cc.Label, "bg2/label", e).string = this._battle_unit ? this._battle_unit.stateInfo() : "正常";
this.seekCompByName(cc.Label, "bg3/label", e).string = this._unit.skillIntro();
};
e.prototype._ref0 = function(t) {
for (var e = this.seekNodeByName("scrollview/view/content", t), r = [ _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.WL), _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.TS), _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.ZL), _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.MJ), _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.YQ) ], n = 0; n < 5; n++) this.seekCompByName(cc.Label, "bg2/label" + n, e).string = String(r[n]);
var a = this.seekCompByName(cc.Label, "label", t), i = !this._battle_unit || this._battle_unit.type() == u.UNIT_TYPE.MINE;
a.node.active = i;
if (i) {
this._defLabStr || (this._defLabStr = a.string);
var o = this._unit.battle_n(), s = this._unit.retreatCount();
a.string = f.default.format(this._defLabStr, o, s);
}
(a = this.seekCompByName(cc.Label, "bg1/label", e)).string = _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.SKILL_INTRO) || "无";
(a = this.seekCompByName(cc.Label, "bg3/label", e)).string = _.default.instance().unitData(this._unit.id(), u.UNIT_ATTR_NAME.INTRO) || "无";
};
e.prototype._ref1 = function(t) {
var e, r, n = this, a = [ this._unit.armName(), _.default.instance().allItemExData()[_.default.instance().armData(this._unit.arm(), u.ARM_ATTR_NAME.WEAPON_TYPE)][String(u.ITEM_ATTR_NAME.CLASS_NAME)], _.default.instance().allItemExData()[_.default.instance().armData(this._unit.arm(), u.ARM_ATTR_NAME.ARMOR_TYPE)][String(u.ITEM_ATTR_NAME.CLASS_NAME)] ], i = this.seekNodeByName("bg0/view/content", t), o = 0;
try {
for (var l = h(a), f = l.next(); !f.done; f = l.next()) {
var p = f.value;
(T = this.seekCompByName(cc.Label, "box1/label_" + o, i)).string = String(p);
o++;
}
} catch (t) {
e = {
error: t
};
} finally {
try {
f && !f.done && (r = l.return) && r.call(l);
} finally {
if (e) throw e.error;
}
}
var d = [ "D", "C", "B", "B+", "A", "A+", "S", "S+", "X", "X+" ];
o = 0;
for (var y, v = this._unit.skill(u.SKILL_TYPE.SMFT), A = u.ARM_ATTR_NAME.ATT; A <= u.ARM_ATTR_NAME.MOR; A++) {
var T = this.seekCompByName(cc.Label, "box1/label_" + (A + 3), i), m = _.default.instance().armData(this._unit.arm(), A), E = this._unit._tx(A);
v && (E = Math.max(v.v, E));
var I = " (" + d[m - 1] + ")";
m != E && (I = I + (m < E ? "↑" : "↓") + d[E - 1]);
T.string = I;
}
y = this._battle_unit ? this._battle_unit.mov() : this._unit.mov();
this.seekCompByName(cc.Label, "box1/label_8", i).string = y;
this.seekCompByName(cc.Label, "box2/label", i).string = _.default.instance().armData(this._unit.arm(), u.ARM_ATTR_NAME.SKILL_INTRO) || "无";
var g = _.default.instance().armData(this._unit.arm(), u.ARM_ATTR_NAME.INTRO);
this._unit.isMine() && this._unit.canUpgreadArm() > 0 && (g += " (可升级兵种)");
this.seekCompByName(cc.Label, "box3/label", i).string = g;
var b = "Global/texture/Hitarea/" + ((this._battle_unit ? this._battle_unit.hitareaIdx() : this._unit.hitarea()) + 1) + "-1";
this.loadByUrl(function(t) {
t.err || (n.seekCompByName(cc.Sprite, "box1/img", i).spriteFrame = t.ret);
}, b, cc.SpriteFrame);
b = "Global/texture/Unit_mov/" + (this._battle_unit ? this._battle_unit.avatar() : s.default.countBattleAvatar(this._unit, u.UNIT_TYPE.MINE));
this.loadByUrl(function(t) {
if (!t.err) {
var e = n.seekNodeByName("box1/bg", i);
e.removeAllChildren();
var r = new cc.Node();
r.scale = 2;
r.parent = e;
r.setContentSize(48, 48);
c.default.CreateAnime(r, n.unitAnime, [ t.ret ], [ 12336 ], 1).play("anime").wrapMode = cc.WrapMode.Loop;
}
}, b, cc.Texture2D);
};
e.prototype._ref2 = function(t) {
var e, r, n, a;
if (this._battle_unit) {
n = [ this._battle_unit.att_base(), this._battle_unit.spr_base(), this._battle_unit.def_base(), this._battle_unit.cri_base(), this._battle_unit.mor_base(), this._battle_unit.mov_base() ];
a = [ this._battle_unit.att(), this._battle_unit.spr(), this._battle_unit.def(), this._battle_unit.cri(), this._battle_unit.mor(), this._battle_unit.mov() ];
} else a = n = [ this._unit.att(), this._unit.spr(), this._unit.def1(), this._unit.cri(), this._unit.mor(), this._unit.mov() ];
var i = 0;
try {
for (var s = h(a), c = s.next(); !c.done; c = s.next()) {
var l = c.value;
i = Math.max(i, l);
}
} catch (t) {
e = {
error: t
};
} finally {
try {
c && !c.done && (r = s.return) && r.call(s);
} finally {
if (e) throw e.error;
}
}
i = i - i % 100 + 100;
for (var u = 0; u < 6; u++) {
var f = a[u];
if (u < 5) {
l = n[u];
var _ = this.seekCompByName(cc.ProgressBar, "bg" + u + "/hpAdd_bar", t), p = this.seekCompByName(cc.ProgressBar, "bg" + u + "/hpSub_bar", t), d = this.seekCompByName(cc.ProgressBar, "bg" + u + "/hp_bar", t);
_.node.active = !1;
p.node.active = !1;
if (f < l) {
p.node.active = !0;
d.progress = f / i;
p.progress = l / i;
} else if (f > l) {
_.node.active = !0;
d.progress = l / i;
_.progress = f / i;
} else d.progress = l / i;
this.seekCompByName(cc.Label, "label", d.node).string = f != l ? f + "/" + l : String(f);
} else {
var y = String(f);
if (this._battle_unit) {
var v = this._battle_unit.status(o.BATTLE_UNIT_STATUS.MOV_STATUS);
v == o.UNIT_STATUS_LIFT.UP ? y += " ( +2 )" : v == o.UNIT_STATUS_LIFT.DOWN && (y += " ( -2 )");
}
this.seekCompByName(cc.Label, "bg" + u + "/label0", t).string = y;
}
}
};
e.prototype._ref3 = function(t) {
for (var e = function() {
var e = r.seekNodeByName("node" + n, t), a = r._unit.equip(n), i = r.seekCompByName(cc.Label, "label0", e), o = r.seekCompByName(cc.Sprite, "bg/Item_4-1", e);
if (a) {
i.string = a.name();
var s = "Global/texture/Item/" + a.icon() + "-1";
r.loadByUrl(function(t) {
t.err || (o.spriteFrame = t.ret);
}, s, cc.SpriteFrame);
} else {
i.string = "无";
o.spriteFrame = null;
}
for (var c = null != a, l = 1; l <= 3; l++) r.seekCompByName(cc.Label, "label" + l, e).node.active = c;
r.seekNodeByName("progressBar", e).active = c;
if (a) {
r.seekCompByName(cc.Label, "label1", e).string = String(a.lv());
var u = r.seekCompByName(cc.ProgressBar, "progressBar", e), f = r.seekCompByName(cc.Label, "progressBar/label1", e), h = _.default.EXP_LIMIT;
u.progress = a.exp() / h;
if (a.exp() == h) {
f.string = "MAX";
f.node.color = cc.color(0, 0, 192);
} else f.string = String(a.exp() + "/" + h);
}
}, r = this, n = 0; n < 3; n++) e();
};
e.prototype._ref4 = function() {
for (var t, e, r = this._battle_unit ? this._battle_unit.magics() : this._unit.magics(); ;) {
var n = this._magicContent.children;
if (n.length < 1) break;
this._nodePool.put(n[0]);
}
var a, i = 0, o = function(t) {
var e = [ _.default.instance().magicData(t, u.MAGIC_ATTR_NAME.NAME), _.default.instance().magicData(t, u.MAGIC_ATTR_NAME.EXPEND_MP), _.default.instance().magicData(t, u.MAGIC_ATTR_NAME.ICON) ];
if (s._nodePool.size() > 0) a = s._nodePool.get(); else {
a = cc.instantiate(a);
s.addTouchEventListener(a, s._onMagickClick.bind(s));
}
a.parent = s._magicContent;
a.tag2 = i;
for (var r = 0; r < 2; r++) s.seekCompByName(cc.Label, "label" + r, a).string = String(e[r]);
var n = s.seekCompByName(cc.Sprite, "icon", a);
s.loadByUrl(function(t) {
t.err || (n.spriteFrame = t.ret);
}, "Global/texture/Magic/" + (e[2] + 1) + "-1", cc.SpriteFrame);
i++;
}, s = this;
try {
for (var c = h(r), l = c.next(); !l.done; l = c.next()) o(l.value);
} catch (e) {
t = {
error: e
};
} finally {
try {
l && !l.done && (e = c.return) && e.call(c);
} finally {
if (t) throw t.error;
}
}
};
i([ y(cc.JsonAsset) ], e.prototype, "unitAnime", void 0);
return i([ d ], e);
}(l.default);
r.default = v;
cc._RF.pop();
}, {
"./BattleConfg": "BattleConfg",
"./BattleUnit": "BattleUnit",
"./Config": "Config",
"./Instance": "Instance",
"./Model": "Model",
"./UIFrame": "UIFrame",
"./UILayer": "UILayer"
} ],
UnitListLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "043feE+zMlFi4dyI+kW60wv", "UnitListLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = t("./Model"), c = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, l = cc._decorator, u = l.ccclass, f = l.property, _ = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.item = null;
return e;
}
e.prototype.onCreate = function(t) {
var e, r, n = this;
this._setBg("bg1");
var a = this.seekNodeByName("Panel_cancel");
this.addTouchEventListener(a, function(t, e) {
2 == e && (n.node.active = !1);
});
this.seekNodeByName("bg1").position = t.pos;
var i = s.default.instance().units();
i.sort(function(t, e) {
return t.id() - e.id();
});
var o = 0, l = function(t) {
var e;
0 == o ? e = u.item : (e = cc.instantiate(u.item)).parent = u.item.parent;
e.tag2 = o;
for (var r = [ t.name(), t.armName() ], a = 0; a < 2; a++) u.seekCompByName(cc.Label, "label" + a, e).string = r[a];
u.addTouchEventListener(e, function(t, r) {
if (2 == r) {
var a = e.tag2;
n.node.active = !1;
n.dispatchEvent("CHANGE_UNIT", i[a]);
}
});
o++;
}, u = this;
try {
for (var f = c(i), _ = f.next(); !_.done; _ = f.next()) l(_.value);
} catch (t) {
e = {
error: t
};
} finally {
try {
_ && !_.done && (r = f.return) && r.call(f);
} finally {
if (e) throw e.error;
}
}
};
i([ f(cc.Node) ], e.prototype, "item", void 0);
return i([ u ], e);
}(o.default);
r.default = _;
cc._RF.pop();
}, {
"./Model": "Model",
"./UILayer": "UILayer"
} ],
Unit: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "ad918Su465HR4AiY0AZ7bJF", "Unit");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = t("./EngineCfg"), a = t("./Manager"), i = t("./Config"), o = t("./Instance"), s = t("./Item"), c = t("./Model"), l = t("./Tool"), u = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, f = function() {
function t(t) {
this._skills = {};
this._src_magics = [];
this._id = 0;
this._lv = 0;
this._exp = 0;
this._arm = 0;
this._mine_flag = !1;
this._leave = !1;
this._modify = !1;
this._id = t;
}
t.prototype.save = function(t) {
t[String(i.UNIT_ATTR_NAME.UNIT_LEVEL)] = this._lv;
t[String(i.UNIT_ATTR_NAME.UNIT_EXP)] = this._exp;
t[String(i.UNIT_ATTR_NAME.ARM)] = this._arm;
t[String(i.UNIT_ATTR_NAME.MINE_FLAG)] = this._mine_flag;
this._leave && (t.leave = !0);
t.id = this._id;
for (var e = {}, r = 0; r < 3; r++) {
var n = this._equips[r];
if (n) {
var a = [];
n.save(a);
e[String(r)] = a;
}
}
l.default.len(e) > 0 && (t.equips = e);
var o = {}, s = this.skills();
for (var c in s) {
var u = s[c];
u.hasOwnProperty("temp") && (o[c] = u.temp);
}
l.default.len(o) > 0 && (t.skill = o);
t.upgrade_attr = this._upgrade_attr;
this._add_attr && l.default.len(this._add_attr) > 0 && (t.add_attr = this._add_attr);
};
t.prototype.setExSkill = function(t) {
this._ex_skill = t;
this.modify();
};
t.createWithData = function(e) {
var r = new t(e.id);
r._lv = e[String(i.UNIT_ATTR_NAME.UNIT_LEVEL)];
r._exp = e[String(i.UNIT_ATTR_NAME.UNIT_EXP)];
r._arm = e[String(i.UNIT_ATTR_NAME.ARM)];
r._mine_flag = e[String(i.UNIT_ATTR_NAME.MINE_FLAG)];
e.hasOwnProperty("leave") && (r._leave = e.leave);
var n = [ void 0, void 0, void 0 ];
if (e.hasOwnProperty("equips")) {
var a = e.equips;
for (var o in a) n[Number(o)] = s.default.createWithData(a[o]);
}
r._equips = n;
r._upgrade_attr = e.upgrade_attr;
e.hasOwnProperty("add_attr") && (r._add_attr = e.add_attr);
r.refMagick(0, r.lv());
r.modify(!0);
do {
var c = e.skill;
if (!c) break;
var l = r.skills();
if (!l) break;
for (var u in c) l.hasOwnProperty(u) && (l[u].temp = c[u]);
} while (0);
return r;
};
t.prototype.modify = function(t) {
void 0 === t && (t = !1);
this._modify = !0;
t ? this._update() : a.getManager().addCmd(this, n.CMDS.CALL_FUNC, [ this._update.bind(this) ]);
};
t.prototype._update = function() {
var t, e, r, n, o, s, l, f;
if (this._modify) {
this._modify = !1;
var _ = {}, h = {};
this._ex_skill && this._pushSkill(h, this._ex_skill);
for (var p = 0; p < 3; p++) {
var d = this._equips[p];
if (d) {
this._appendAttr(_, d.attrs());
this._pushSkill(h, d.skills());
}
}
var y = c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.FUNCTION);
if (y) {
var v = a.getManager().callPyScript(y, {
model: c.default.instance()
}, [ this ]);
this._pushSkill(h, v);
}
var A = this.data(i.UNIT_ATTR_NAME.FUNCTION);
if (A) {
var T = a.getManager().callPyScript(A, {
model: c.default.instance()
}, [ this ]);
this._pushSkill(h, T.skills);
this._appendAttr(_, T.attrs);
}
var m = {}, E = this.skills();
for (var I in E) if ((Y = E[I]).hasOwnProperty("temp")) {
var g = Y.temp;
0 != g && (m[I] = g);
}
var b = {}, N = [];
if (h.hasOwnProperty("index")) {
var L = h.index;
N = L;
try {
for (var S = u(L), U = S.next(); !U.done; U = S.next()) {
var O = U.value, M = h[I = String(O)], C = M.length;
for (p = 0; p < C; p++) if (!(p < 1)) {
var R = M[p];
if (R.hasOwnProperty("inc")) {
delete R.inc;
M[p - 1].hasOwnProperty("v") && (R.v += M[p - 1].v);
}
}
var P = M[C - 1], x = c.default.instance().skillData(O), k = {};
for (var w in x) k[w] = x[w];
for (var G in P) k[G] = P[G];
c.default.instance().skillIntroProcess(k);
b[I] = k;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
U && !U.done && (e = S.return) && e.call(S);
} finally {
if (t) throw t.error;
}
}
}
b.index = N;
this._skills = b;
var B, D = {}, H = this.skill(i.SKILL_TYPE.SMFT);
if (H) {
var F = this.lv() * H.v;
B = [ F, F, F, F, F ];
} else B = [ this._upgrade_attr[String(i.UNIT_ATTR_NAME.ATT)], this._upgrade_attr[String(i.UNIT_ATTR_NAME.DEF)], this._upgrade_attr[String(i.UNIT_ATTR_NAME.SPR)], this._upgrade_attr[String(i.UNIT_ATTR_NAME.CRI)], this._upgrade_attr[String(i.UNIT_ATTR_NAME.MOR)] ];
D[String(i.UNIT_ATTR_NAME.ATT)] = this.wl() + B[0];
D[String(i.UNIT_ATTR_NAME.DEF)] = this.ts() + B[1];
D[String(i.UNIT_ATTR_NAME.SPR)] = this.zl() + B[2];
D[String(i.UNIT_ATTR_NAME.CRI)] = this.mj() + B[3];
D[String(i.UNIT_ATTR_NAME.MOR)] = this.yq() + B[4];
D[String(i.UNIT_ATTR_NAME.HP)] = c.default.instance().unitData(this._id, i.UNIT_ATTR_NAME.HP) + this._upgrade_attr[String(i.UNIT_ATTR_NAME.HP)];
D[String(i.UNIT_ATTR_NAME.MP)] = c.default.instance().unitData(this._id, i.UNIT_ATTR_NAME.MP) + this._upgrade_attr[String(i.UNIT_ATTR_NAME.MP)];
D[String(i.UNIT_ATTR_NAME.MOV)] = c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.MOV);
this._base_attr = D;
for (var I in m) if (b.hasOwnProperty(I)) {
var Y = m[I];
b[I].temp = Y;
}
for (var I in _) D.hasOwnProperty(I) && (D[I] += _[I]);
var j = this.skill(i.SKILL_TYPE.XIDE);
if (j) {
var J = new Set();
try {
for (var K = u(this._src_magics), W = K.next(); !W.done; W = K.next()) {
var X = W.value;
J.add(X);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
W && !W.done && (n = K.return) && n.call(K);
} finally {
if (r) throw r.error;
}
}
var Z = j.magics;
try {
for (var V = u(Z), Q = V.next(); !Q.done; Q = V.next()) {
var z = Q.value;
J.add(z);
}
} catch (t) {
o = {
error: t
};
} finally {
try {
Q && !Q.done && (s = V.return) && s.call(V);
} finally {
if (o) throw o.error;
}
}
var q = [];
try {
for (var $ = u(J), tt = $.next(); !tt.done; tt = $.next()) {
z = tt.value;
q.push(z);
}
} catch (t) {
l = {
error: t
};
} finally {
try {
tt && !tt.done && (f = $.return) && f.call($);
} finally {
if (l) throw l.error;
}
}
q = q.sort(function(t, e) {
return t - e;
});
this._magics = q;
} else this._magics = this._src_magics;
(j = this.skill(i.SKILL_TYPE.JQFY)) && (j.temp = j.v0);
}
};
t.prototype.arm_att = function(t) {
this._tx(t.DEF);
};
t.prototype.skills = function() {
return this._skills;
};
t.prototype.id = function() {
return this._id;
};
t.prototype.countDefEquip = function(e) {
var r, n = this.lv(), a = t.countEquipLevel(n);
do {
var o = t.countEquipPhase(n), s = void 0;
if ((r = this.data(e == i.ITEM_CATEGORY.WEAPONS ? i.UNIT_ATTR_NAME.DEF_WEAPON : i.UNIT_ATTR_NAME.DEF_ARMOR)) < 0) s = c.default.instance().armData(this.arm(), e == i.ITEM_CATEGORY.WEAPONS ? i.ARM_ATTR_NAME.WEAPON_TYPE : i.ARM_ATTR_NAME.ARMOR_TYPE); else {
if (null == c.default.instance().itemData(r, i.ITEM_ATTR_NAME.PHASE)) break;
s = c.default.instance().itemData(r, i.ITEM_ATTR_NAME.TYPE);
}
if (null == s) break;
if (-1 == (r = c.default.instance().findFirstIdByType(s, o))) break;
a -= 3 * o;
} while (0);
return {
id: r,
lv: a
};
};
t.prototype.leave = function() {
return this._leave;
};
t.prototype.setLeave = function(t) {
do {
if (this._leave == t) break;
this._leave = t;
if (t) {
c.default.instance().itemStore();
for (var e = 0; e < 3; e++) this.equipItem(void 0, e, 1);
}
} while (0);
};
t.createWithId = function(e, r, n, a) {
var l, f;
void 0 === a && (a = 2);
var _ = new t(r);
_._mine_flag = e;
for (var h = {}, p = i.UNIT_ATTR_NAME.ATT; p <= i.UNIT_ATTR_NAME.MP; p++) h[String(p)] = 0;
_._upgrade_attr = h;
_._equips = [ void 0, void 0, void 0 ];
var d = _.data(i.UNIT_ATTR_NAME.ARM);
if (c.default.instance().armData(d, i.ARM_ATTR_NAME.CAN_UPGRADE)) {
var y = c.default.instance().armData(d, i.ARM_ATTR_NAME.ARM_PHASE), v = c.default.instance().armData(d, i.ARM_ATTR_NAME.ARM_GROUP);
d = v[o.default.range(Math.floor(n / c.default.PHASE_LV), y, Math.min(a, v.length - 1))];
}
_._arm = d;
_.setLevel(n);
var A = [];
A.push(_.countDefEquip(i.ITEM_CATEGORY.WEAPONS));
A.push(_.countDefEquip(i.ITEM_CATEGORY.ARMOR));
var T = _.data(i.UNIT_ATTR_NAME.DEF_ASSIST);
-1 != T && A.push({
id: T,
lv: 1
});
var m = i.ITEM_CATEGORY.WEAPONS;
try {
for (var E = u(A), I = E.next(); !I.done; I = E.next()) {
var g = I.value, b = new s.default(g.id, g.lv);
_.equipItem(b, m, 1);
m++;
}
} catch (t) {
l = {
error: t
};
} finally {
try {
I && !I.done && (f = E.return) && f.call(E);
} finally {
if (l) throw l.error;
}
}
_.modify(!0);
return _;
};
t.prototype.isMine = function() {
return this._mine_flag;
};
t.prototype.magicFlag = function() {
return this._magicFlag;
};
t.prototype.canSiegle = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.SIEGE);
};
t.prototype.battle_n = function() {
return c.default.instance().unitData(this._id, i.UNIT_ATTR_NAME.BATTLE_N) || 0;
};
t.prototype.retreatCount = function() {
return c.default.instance().unitData(this._id, i.UNIT_ATTR_NAME.RETREAT_N) || 0;
};
t.prototype.incEnter = function() {
this._mine_flag && c.default.instance().setUnitData(this._id, i.UNIT_ATTR_NAME.BATTLE_N, this.battle_n() + 1);
};
t.prototype.incRetreat = function() {
this._mine_flag && c.default.instance().setUnitData(this._id, i.UNIT_ATTR_NAME.BATTLE_N, this.retreatCount() + 1);
};
t.prototype.magics = function() {
return this._magics;
};
t.countEquipLevel = function(t) {
return o.default.range(Math.floor(t / 5), 0, 8) + 1;
};
t.countEquipPhase = function(t) {
return o.default.range(Math.floor(t / 15), 0, 2);
};
t.prototype.setArm = function(t) {
do {
if (this.arm() == t) break;
this._arm = t;
this.refMagick(0, this.lv());
this.modify();
} while (0);
};
t.prototype.arm = function() {
return this._arm;
};
t.prototype.armCategory = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.ARM_BELONG);
};
t.prototype.armPhase = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.ARM_PHASE);
};
t.prototype.armName = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.NAME);
};
t.prototype.hitarea = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.HITAREA);
};
t.prototype.canEquip = function(t) {
var e = -1;
do {
if (!t.armCanEquip(this.arm())) break;
if (Math.floor(this.lv() / 5) < (e = t.canEquipLv())) break;
e = 0;
} while (0);
return e;
};
t.prototype.skill = function(t) {
return this._skills[String(t)];
};
t.prototype.equip = function(t) {
return this._equips[t];
};
t.prototype.clsSkillTemp = function() {
var t = this.skills();
for (var e in t) delete t[e].temp;
};
t.prototype.data = function(t) {
return c.default.instance().unitData(this._id, t);
};
t.prototype._appendAttr = function(t, e) {
var r, n;
if (e) try {
for (var a = u(e), i = a.next(); !i.done; i = a.next()) {
var o = i.value, s = !1;
o.hasOwnProperty("replace") && (s = o.replace);
var c = String(o.i);
if (s) t[c] = o.v; else {
t.hasOwnProperty(c) || (t[c] = 0);
t[c] += o.v;
}
}
} catch (t) {
r = {
error: t
};
} finally {
try {
i && !i.done && (n = a.return) && n.call(a);
} finally {
if (r) throw r.error;
}
}
};
t.prototype._pushSkill = function(t, e) {
var r, n;
if (e) {
t.hasOwnProperty("index") || (t.index = []);
var a = t.index;
try {
for (var i = u(e), o = i.next(); !o.done; o = i.next()) {
var s = o.value, c = String(s.i);
if (!t.hasOwnProperty(c)) {
t[c] = [];
a.push(s.i);
}
t[c].push(s);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
o && !o.done && (n = i.return) && n.call(i);
} finally {
if (r) throw r.error;
}
}
}
};
t.prototype.hex2int = function(t) {
for (var e, r = t.length, n = new Array(r), a = 0; a < r; a++) {
48 <= (e = t.charCodeAt(a)) && e < 58 ? e -= 48 : e = (223 & e) - 65 + 10;
n[a] = e;
}
return n.reduce(function(t, e) {
return 16 * t + e;
}, 0);
};
t.prototype.armType = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.ARM_TYPE);
};
t.prototype.isRemoteArm = function() {
return c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.REMOTE_ARM);
};
t.prototype.equipItem = function(t, e, r) {
void 0 === r && (r = 0);
var n;
t && (e = t.category());
n = this._equips[e];
this._equips[e] = t;
this._mine_flag && n && 1 & r && c.default.instance().itemStore().push(n);
this.modify(0 != (2 & r));
return n;
};
t.prototype.canAddExp = function() {
return this.lv() < c.default.UNIT_MAX_LEVEL;
};
t.prototype.addExp = function(t) {
var e = !1;
do {
if (!this.canAddExp()) break;
var r = c.default.EXP_LIMIT, n = Math.min(this.exp() + t, r);
this.setExp(n);
if (n < r) break;
if (!(e = this.setLevel(this.lv() + 1))) break;
if (this._lv >= c.default.UNIT_MAX_LEVEL) break;
this.setExp(0);
break;
} while (0);
return e;
};
t.prototype.setExp = function(t) {
"number" != typeof t && (void 0)();
this._exp = t;
};
t.prototype.equipAddExp = function(t, e) {
var r = 0;
do {
if (e < 1) break;
var n = this.equip(t);
if (!n) break;
var i = n.canEquipLv();
if (Math.floor(this.lv() / 5) <= i) {
a.default.getInstance().dispatchEvent("DONT_ADD_EQUIP_EXP", {
type: t,
unit: this,
lv: 5 * (i + 1)
});
break;
}
r = e;
if (n._addExp(e)) {
r = -1;
this.modify(!0);
}
} while (0);
return r;
};
t.prototype.equipSetLevel = function(t, e) {
do {
var r = this.equip(t);
if (!r) break;
r.setLevel(e) && this.modify();
} while (0);
};
t.prototype.addLv = function(t) {
this.setLevel(this.lv() + t);
};
t.prototype.setLevel = function(t) {
var e = !1;
do {
t = o.default.range(t, 1, c.default.UNIT_MAX_LEVEL);
var r = this.lv(), n = t - r;
if (0 == n) break;
this._lv = t;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.ATT)] += this._tx(i.ARM_ATTR_NAME.ATT) * n;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.DEF)] += this._tx(i.ARM_ATTR_NAME.DEF) * n;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.SPR)] += this._tx(i.ARM_ATTR_NAME.SPR) * n;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.CRI)] += this._tx(i.ARM_ATTR_NAME.CRI) * n;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.MOR)] += this._tx(i.ARM_ATTR_NAME.MOR) * n;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.HP)] += c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.HP) * n;
this._upgrade_attr[String(i.UNIT_ATTR_NAME.MP)] += c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.MP) * n;
this.refMagick(r, t);
this.modify();
e = !0;
} while (0);
return e;
};
t.prototype.refMagick = function(t, e) {
var r, n, a, o, s, l;
do {
var f = new Set();
if (0 == t) {
this._src_magics = [];
this._magicFlag = 0;
} else try {
for (var _ = (r = void 0, u(this._src_magics)), h = _.next(); !h.done; h = _.next()) {
var p = h.value;
f.add(p);
}
} catch (t) {
r = {
error: t
};
} finally {
try {
h && !h.done && (n = _.return) && n.call(_);
} finally {
if (r) throw r.error;
}
}
var d = new Set(), y = c.default.instance().learnMagick(this.arm(), t, e);
try {
for (var v = (a = void 0, u(y)), A = v.next(); !A.done; A = v.next()) {
p = A.value;
if (!f.has(p)) {
this._src_magics.push(p);
f.add(p);
d.add(p);
}
}
} catch (t) {
a = {
error: t
};
} finally {
try {
A && !A.done && (o = v.return) && o.call(v);
} finally {
if (a) throw a.error;
}
}
if (d.size < 1) break;
if (3 == this._magicFlag) break;
try {
for (var T = (s = void 0, u(d)), m = T.next(); !m.done; m = T.next()) {
var E = m.value;
switch (c.default.instance().magicData(E, i.MAGIC_ATTR_NAME.BELONG_CLASS)) {
case i.MAGIC_CLASS.HUO:
case i.MAGIC_CLASS.SHUI:
case i.MAGIC_CLASS.FENG:
case i.MAGIC_CLASS.TU:
case i.MAGIC_CLASS.LEI:
case i.MAGIC_CLASS.YISHANG:
case i.MAGIC_CLASS.GANRAO:
this._magicFlag |= i.MAGIC_FLAG.ATTACK;
break;

case i.MAGIC_CLASS.HUIXUE:
this._magicFlag |= i.MAGIC_FLAG.RESUME_HP;
break;

default:
continue;
}
if (3 == this._magicFlag) break;
}
} catch (t) {
s = {
error: t
};
} finally {
try {
m && !m.done && (l = T.return) && l.call(T);
} finally {
if (s) throw s.error;
}
}
} while (0);
};
t.prototype.exp = function() {
return this._exp;
};
t.prototype.lv = function() {
return this._lv;
};
t.prototype.att = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.ATT)] + this._attr(i.UNIT_ATTR_NAME.ATT);
};
t.prototype.def1 = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.DEF)] + this._attr(i.UNIT_ATTR_NAME.DEF);
};
t.prototype.spr = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.SPR)] + this._attr(i.UNIT_ATTR_NAME.SPR);
};
t.prototype.cri = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.CRI)] + this._attr(i.UNIT_ATTR_NAME.CRI);
};
t.prototype.mor = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.MOR)] + this._attr(i.UNIT_ATTR_NAME.MOR);
};
t.prototype.mov = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.MOV)] + this._attr(i.UNIT_ATTR_NAME.MOV);
};
t.prototype.hp = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.HP)] + this._attr(i.UNIT_ATTR_NAME.HP);
};
t.prototype.mp = function() {
return this._base_attr[String(i.UNIT_ATTR_NAME.MP)] + this._attr(i.UNIT_ATTR_NAME.MP);
};
t.prototype._attr = function() {
var t = 0;
do {
if (!this._add_attr) break;
var e = String(i.UNIT_ATTR_NAME.MP);
if (!this._add_attr.hasOwnProperty(e)) break;
t = this._add_attr[e];
} while (0);
return t;
};
t.prototype._addAttr = function(t, e) {
this._add_attr || (this._add_attr = {});
var r = String(t);
this._add_attr.hasOwnProperty(r) || (this._add_attr[r] = 0);
this._add_attr[r] += e;
0 == this._add_attr[r] && delete this._add_attr[r];
l.default.len(this._add_attr) < 1 && (this._add_attr = void 0);
};
t.prototype.addAtt = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.ATT, t);
};
t.prototype.addDef = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.DEF, t);
};
t.prototype.addSpr = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.SPR, t);
};
t.prototype.addCri = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.CRI, t);
};
t.prototype.addMor = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.MOR, t);
};
t.prototype.addHp = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.HP, t);
};
t.prototype.addMp = function(t) {
this._addAttr(i.UNIT_ATTR_NAME.MP, t);
};
t.prototype.wl = function() {
return this.data(i.UNIT_ATTR_NAME.WL);
};
t.prototype.ts = function() {
return this.data(i.UNIT_ATTR_NAME.TS);
};
t.prototype.zl = function() {
return this.data(i.UNIT_ATTR_NAME.ZL);
};
t.prototype.yq = function() {
return this.data(i.UNIT_ATTR_NAME.YQ);
};
t.prototype.mj = function() {
return this.data(i.UNIT_ATTR_NAME.MJ);
};
t.unitName = function(t, e) {
void 0 === e && (e = !0);
var r;
r = c.default.instance().unitData(t, i.UNIT_ATTR_NAME.NAME);
if (e) {
var n = r.search(/\d/);
-1 != n && (r = r.substring(0, n));
}
return r;
};
t.prototype.name = function(e) {
void 0 === e && (e = !0);
var r;
do {
if (e && this._name) {
r = this._name;
break;
}
r = t.unitName(this._id, e);
e && (this._name = r);
} while (0);
return r;
};
t.prototype.isFamous = function() {
return c.default.instance().isFamous(this.id());
};
t.prototype._tx = function(t) {
var e;
switch (t) {
case i.ARM_ATTR_NAME.ATT:
e = this.skill(i.SKILL_TYPE.JIANXIONG) ? i.UNIT_ATTR_NAME.ZL : i.UNIT_ATTR_NAME.WL;
break;

case i.ARM_ATTR_NAME.DEF:
e = i.UNIT_ATTR_NAME.TS;
break;

case i.ARM_ATTR_NAME.SPR:
e = i.UNIT_ATTR_NAME.ZL;
break;

case i.ARM_ATTR_NAME.CRI:
e = i.UNIT_ATTR_NAME.MJ;
break;

case i.ARM_ATTR_NAME.MOR:
e = i.UNIT_ATTR_NAME.YQ;
}
e = this.data(e);
var r = o.default.range(Math.floor(e / 10) - 3, 1, 8), n = o.default.range(c.default.instance().armData(this.arm(), t), 1, 8);
return 2 + Math.floor((r - 1) / 2) + Math.floor(n / 2);
};
t.prototype.skillIntro = function() {
var t, e, r = "", n = this.skills(), a = n.index;
try {
for (var i = u(a), o = i.next(); !o.done; o = i.next()) {
var s = o.value, c = n[String(s)], l = c.intro;
if (-1 != l.indexOf("${temp}")) {
var f = 0;
c.hasOwnProperty("temp") && (f = c.temp);
l = l.replace("${temp}", String(f));
}
r += "【" + c.name + "】\n※ " + l + "\n\n";
}
} catch (e) {
t = {
error: e
};
} finally {
try {
o && !o.done && (e = i.return) && e.call(i);
} finally {
if (t) throw t.error;
}
}
return r;
};
t.prototype.skillName = function() {
var t = "无";
do {
var e = this.data(i.UNIT_ATTR_NAME.SKILL_INTRO);
if (!e) break;
t = e;
} while (0);
return t;
};
t.prototype.armSkillName = function() {
var t = "无";
do {
var e = c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.SKILL_INTRO);
if (!e) break;
t = e;
} while (0);
return t;
};
t.prototype.getCritTxt = function() {
var t;
do {
if (t = this.data(i.UNIT_ATTR_NAME.CRIT_TXT)) break;
t = c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.CRIT_MSG);
} while (0);
return "&" + this.id() + "\n" + t[l.default.random(0, t.length - 1)];
};
t.prototype.retireMessage = function() {
return this.data(i.UNIT_ATTR_NAME.RETREAT_TXT);
};
t.prototype.canUpgreadArm = function() {
var t, e, r = 0;
do {
var n = this.arm();
if (!c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.CAN_UPGRADE)) break;
var a = c.default.instance().armData(this.arm(), i.ARM_ATTR_NAME.ARM_GROUP), o = 0, s = !1;
try {
for (var l = (t = void 0, u(a)), f = l.next(); !f.done; f = l.next()) {
if (n == f.value) {
s = !0;
break;
}
o++;
}
} catch (e) {
t = {
error: e
};
} finally {
try {
f && !f.done && (e = l.return) && e.call(l);
} finally {
if (t) throw t.error;
}
}
o++;
if (!s || o >= a.length) break;
var _ = o * c.default.PHASE_LV;
if (this.lv() < _) {
r = -_;
break;
}
r = o << 8 | a[o];
} while (0);
return r;
};
return t;
}();
r.default = f;
cc._RF.pop();
}, {
"./Config": "Config",
"./EngineCfg": "EngineCfg",
"./Instance": "Instance",
"./Item": "Item",
"./Manager": "Manager",
"./Model": "Model",
"./Tool": "Tool"
} ],
UsePropertyLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "694657En99HQJq6Ii/M0Abt", "UsePropertyLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./Config"), s = t("./Instance"), c = t("./Model"), l = t("./InfoBaseLayer"), u = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, f = cc._decorator, _ = f.ccclass, h = (f.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.releaseSelf = function() {
this._nodePool.clear();
};
e.prototype._unHandle = function() {
if (this._handle3) {
this.unschedule(this._handle3);
this._handle3 = void 0;
}
};
e.prototype.onCreate = function(e) {
var r, n, a, i, s = this;
this._setBg("bg");
t.prototype.onCreate.call(this, e);
this._callback2 = e.func;
try {
for (var l = u([ "bg/button", "Panel_cancel" ]), f = l.next(); !f.done; f = l.next()) {
var _ = f.value, h = this.seekNodeByName(_);
this.addTouchEventListener(h, function(t, r) {
if (2 == r) {
s.removeFromParent();
e.func();
}
});
}
} catch (t) {
r = {
error: t
};
} finally {
try {
f && !f.done && (n = l.return) && n.call(l);
} finally {
if (r) throw r.error;
}
}
var p = c.default.instance().itemStore().allItem(o.ITEM_CATEGORY_FLAG.PROPERTY);
this._bags = p;
this._nodePool = new cc.NodePool();
this._content = this.seekNodeByName("bg/box2/scrollview/view/content");
for (;;) {
var d = this._content.children;
if (d.length < 1) break;
var y = d[0];
this.addTouchEventListener(y, this._onClick.bind(this));
this._nodePool.put(y);
}
var v, A = 0, T = function(t) {
if (m._nodePool.size() > 0) v = m._nodePool.get(); else {
v = cc.instantiate(v);
m.addTouchEventListener(v, m._onClick.bind(m));
}
v.parent = m._content;
v.tag2 = A;
var e = m.seekCompByName(cc.Sprite, "box2/icon", v);
m.loadByUrl(function(t) {
t.err || (e.spriteFrame = t.ret);
}, "Global/texture/Item/" + t.icon() + "-1", cc.SpriteFrame);
for (var r = t.skills()[0], n = c.default.instance().getSkill(r.i), a = [ t.name(), n.name, t.count() ], i = 0; i < 3; i++) m.seekCompByName(cc.Label, "label" + i, v).string = String(a[i]);
A++;
}, m = this;
try {
for (var E = u(p), I = E.next(); !I.done; I = E.next()) T(I.value);
} catch (t) {
a = {
error: t
};
} finally {
try {
I && !I.done && (i = E.return) && i.call(E);
} finally {
if (a) throw a.error;
}
}
this.seekCompByName(cc.ScrollView, "bg/box2/scrollview").scrollToTop();
};
e.prototype._onClick = function(t, e) {
var r = this, n = t.tag2;
switch (e) {
case 0:
this._unHandle();
this.scheduleOnce(this._handle3 = function() {
r._handle3 = void 0;
r.addLayer(s.default.LAYER.ItemLayer, r._bags[n]);
}, 1);
break;

case 2:
if (this._handle3) {
this._unHandle();
this.removeFromParent();
this._callback2(this._bags[n]);
}
break;

case 3:
this._unHandle();
}
};
return i([ _ ], e);
}(l.default));
r.default = h;
cc._RF.pop();
}, {
"./Config": "Config",
"./InfoBaseLayer": "InfoBaseLayer",
"./Instance": "Instance",
"./Model": "Model"
} ],
UserDefault: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "b1336vrCe5FRob3xnAb1Ald", "UserDefault");
Object.defineProperty(r, "__esModule", {
value: !0
});
var n = function() {
function t() {}
t.getInstance = function() {
t.m_instance || (t.m_instance = new t());
return t.m_instance;
};
t.prototype.setStringForKey = function(t, e) {
cc.sys.localStorage.setItem(t, e);
};
t.prototype.getStringForKey = function(t, e) {
var r = cc.sys.localStorage.getItem(t);
return null == r ? e : String(r);
};
t.prototype.setIntegerForKey = function(t, e) {
cc.sys.localStorage.setItem(t, e);
};
t.prototype.getIntegerForKey = function(t, e) {
var r = cc.sys.localStorage.getItem(t);
return null == r ? e : r = Number(r);
};
t.prototype.deleteValueForKey = function(t) {
cc.sys.localStorage.removeItem(t);
};
t.prototype.setFloatForKey = function(t, e) {
this.setStringForKey(t, e.toString());
};
t.prototype.getFloatForKey = function(t, e) {
return parseFloat(this.getStringForKey(t, e.toString()));
};
t.m_instance = null;
return t;
}();
r.default = n;
cc._RF.pop();
}, {} ],
Welcome: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "07884xxtU5H2L/liQf2RmY4", "Welcome");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UIScene"), s = t("./Config"), c = cc._decorator, l = c.ccclass, u = (c.property, 
function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function() {
this.replaceScene(s.STAGE.LOGIN_SCENE);
};
return i([ l ], e);
}(o.default));
r.default = u;
cc._RF.pop();
}, {
"./Config": "Config",
"./UIScene": "UIScene"
} ],
WinConBoxLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "3ef27VUF5ZMI65Xyq4ZSopx", "WinConBoxLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, r = e && t[e], n = 0;
if (r) return r.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && n >= t.length && (t = void 0);
return {
value: t && t[n++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, c = cc._decorator, l = c.ccclass, u = c.property, f = function(t) {
a(e, t);
function e() {
var e = t.apply(this, arguments) || this;
e.lab = null;
return e;
}
e.prototype.onCreate = function(t) {
var e, r, n = this;
this._setBg("bg0");
this.lab.string = t.info;
this.seekCompByName(cc.ScrollView, "bg0/scrollview").scrollToTop();
try {
for (var a = s([ "bg0/button", "Panel_cancel" ]), i = a.next(); !i.done; i = a.next()) {
var o = i.value, c = this.seekNodeByName(o);
this.addTouchEventListener(c, function(e, r) {
if (2 == r) {
n.removeFromParent();
t.func();
}
});
}
} catch (t) {
e = {
error: t
};
} finally {
try {
i && !i.done && (r = a.return) && r.call(a);
} finally {
if (e) throw e.error;
}
}
};
i([ u(cc.Label) ], e.prototype, "lab", void 0);
return i([ l ], e);
}(o.default);
r.default = f;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ],
WinConditionsLayer: [ function(t, e, r) {
"use strict";
cc._RF.push(e, "bead9ImkRBAOYRnm8b+4Eu/", "WinConditionsLayer");
var n, a = this && this.__extends || (n = function(t, e) {
return (n = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
})(t, e);
}, function(t, e) {
n(t, e);
function r() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r());
}), i = this && this.__decorate || function(t, e, r, n) {
var a, i = arguments.length, o = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, r) : n;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, n); else for (var s = t.length - 1; s >= 0; s--) (a = t[s]) && (o = (i < 3 ? a(o) : i > 3 ? a(e, r, o) : a(e, r)) || o);
return i > 3 && o && Object.defineProperty(e, r, o), o;
};
Object.defineProperty(r, "__esModule", {
value: !0
});
var o = t("./UILayer"), s = cc._decorator, c = s.ccclass, l = (s.property, function(t) {
a(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.onCreate = function(t) {
var e = this, r = t.txt, n = t.fn, a = t.round;
this.seekCompByName(cc.Label, "label1").string = r;
this.seekCompByName(cc.Label, "label2").string = "限制回合数 " + a;
var i = 2 - this.m_ud.getIntegerForKey("MSG_SPEED", 1) + 1;
this.scheduleOnce(function() {
n();
e.removeFromParent();
}, i);
};
return i([ c ], e);
}(o.default));
r.default = l;
cc._RF.pop();
}, {
"./UILayer": "UILayer"
} ]
}, {}, [ "Battle", "BattleConfg", "BattleInitLayer", "BattleLayer", "BattleSortLayer", "BattleUnit", "BattleUnitInfoLayer", "BattleViewLayer", "BuyLayer", "ChooseLayer", "CommandLayer", "Config", "ControlScript", "CoroutineHelper", "DialogueLayer", "EditLayer", "EditLayer2", "EditLayer3", "EditLayer4", "EngineCfg", "EquipConfirmLayer", "EquipLayer", "FightLayer", "FightUnit", "ForcesListLayer", "GLoger", "Hall", "HallCfg", "HallCommandLayer", "HallLayer", "HallMenuLayer", "HallUnit", "Head", "HelpLayer", "IProcess", "InfoBaseLayer", "InfoLayer", "Instance", "Item", "ItemLayer", "ItemStore", "ItemUpgradeLayer", "JSEvent", "LoadGameLayer", "LoadLayer", "Login", "Lose", "MD5", "MagicLayer", "MagickListLayer", "Manager", "MapInfoLayer", "MenuLayer", "MineUnitInfoLayer", "MiniMapLayer", "Model", "MsgBox", "MsgBox2", "MsgBox3", "MsgBox4", "NoticeInfoLayer", "OtherUnitInfoLayer", "ProgressLayer", "PropertyLayer", "PyManager", "RControlScript", "RewardLayer", "RoundLayer", "SaveLayer", "SayLayer", "SectionLayer", "SellLayer", "SettingLayer", "SkipLayer", "Sound", "StageLayer", "StartBattleLayer", "StartItemLayer", "TerrainInfoLayer", "ToastLayer", "Tool", "TreasureLayer", "TuoGuanLayer", "UIFrame", "UILayer", "UIScene", "Unit", "UnitInfoBaseLayer", "UnitInfoLayer", "UnitListLayer", "UsePropertyLayer", "UserDefault", "Welcome", "WinConBoxLayer", "WinConditionsLayer" ]);