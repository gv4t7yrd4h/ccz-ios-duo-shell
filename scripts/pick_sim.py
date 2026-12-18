#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从 simctl -j 输出里挑一个可用的 iPhone Duo（或任意 iPhone）设备 UDID。
用法: xcrun simctl list devices available -j | python3 pick_sim.py <runtime_suffix>
  runtime_suffix 例: iOS-27-2 / iOS-27-1
"""
import json
import sys


def main() -> int:
    suffix = sys.argv[1] if len(sys.argv) > 1 else "iOS-27-2"
    data = json.load(sys.stdin)
    groups = list(data.get("devices", {}).items())

    def find(name_pred):
        for _key, devs in groups:
            if suffix not in _key:
                continue
            for d in devs:
                if d.get("isAvailable") and name_pred(d.get("name", "")):
                    return d.get("udid", "")
        return ""

    udid = find(lambda n: "Duo" in n)
    if not udid:
        udid = find(lambda n: "iPhone" in n)
    print(udid)
    return 0 if udid else 1


if __name__ == "__main__":
    raise SystemExit(main())
