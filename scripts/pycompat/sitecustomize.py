# -*- coding: utf-8 -*-
"""
Cocos Creator 2.4.x 自带控制台脚本是按 Python 2.7 / 早期 Python 3 写的。
GitHub Actions 的 xcode-27 runner 默认 python3 是 3.15，这里做一个最小兼容层，
让老脚本能在新 Python 下继续跑，不需要改 CocosCreator.app 内部的几十个文件。

通过 PYTHONPATH=<repo>/scripts/pycompat 启用。
"""

import builtins
import collections
import collections.abc
import inspect
import json


# 1) json.load(..., encoding=...) 在 Python 3.9 起被移除。
_origin_json_load = json.load
_origin_json_loads = json.loads


def _json_load(fp, *args, **kwargs):
    kwargs.pop("encoding", None)
    return _origin_json_load(fp, *args, **kwargs)


def _json_loads(s, *args, **kwargs):
    kwargs.pop("encoding", None)
    return _origin_json_loads(s, *args, **kwargs)


json.load = _json_load
json.loads = _json_loads


# 2) Python 2 时代的内置别名。
if not hasattr(builtins, "unicode"):
    builtins.unicode = str
if not hasattr(builtins, "long"):
    builtins.long = int


# 3) collections 抽象基类在 3.10 移到 collections.abc。
for _name in ("Mapping", "MutableMapping", "Sequence", "MutableSequence",
              "Iterable", "Iterator", "Callable", "Set"):
    if not hasattr(collections, _name) and hasattr(collections.abc, _name):
        setattr(collections, _name, getattr(collections.abc, _name))


# 4) inspect.getargspec 在 3.11 被移除。
if not hasattr(inspect, "getargspec"):
    def _getargspec(func):
        spec = inspect.getfullargspec(func)
        return inspect.ArgSpec(spec.args, spec.varargs, spec.varkw, spec.defaults)

    inspect.getargspec = _getargspec
