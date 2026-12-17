#!/usr/bin/env python3
"""누끼 PNG 기울기 보정: 알파 마스크의 주축(PCA)을 수직/수평으로 정렬.

사용: python3 tools/straighten.py <파일...>        # 자동 보정
      python3 tools/straighten.py <파일> --angle 3  # 수동 각도(CCW, 도 단위)
"""
import math
import sys

from PIL import Image

MAX_AUTO_DEG = 8.0  # 자동 보정 상한 (이보다 크면 PCA 오판 가능성이 높아 건너뜀)


def principal_angle(img):
    """알파 마스크 픽셀의 주축 각도(도, x축 기준 y-down 좌표계)를 반환."""
    alpha = img.getchannel("A").resize((img.width // 4, img.height // 4))
    w, h = alpha.size
    data = alpha.load()
    sw = sx = sy = sxx = syy = sxy = 0.0
    for y in range(h):
        for x in range(w):
            a = data[x, y]
            if a < 32:
                continue
            sw += a
            sx += a * x
            sy += a * y
            sxx += a * x * x
            syy += a * y * y
            sxy += a * x * y
    mx, my = sx / sw, sy / sw
    cxx = sxx / sw - mx * mx
    cyy = syy / sw - my * my
    cxy = sxy / sw - mx * my
    theta = 0.5 * math.atan2(2 * cxy, cxx - cyy)
    return math.degrees(theta), (cxx, cyy)


def straighten(path, manual=None):
    img = Image.open(path).convert("RGBA")
    if manual is not None:
        rot = manual
    else:
        theta, (cxx, cyy) = principal_angle(img)
        # 퍼진 쪽(분산 큰 축)이 세로면 90도에, 가로면 0도에 맞춘다
        target = 90.0 if cyy > cxx else 0.0
        # theta를 target 기준 -45~+45 범위의 편차로 변환
        dev = theta - target
        while dev > 45:
            dev -= 90
        while dev < -45:
            dev += 90
        if abs(dev) < 0.3:
            print(f"{path}: 편차 {dev:+.1f}도 — 보정 불필요")
            return
        if abs(dev) > MAX_AUTO_DEG:
            print(f"{path}: 편차 {dev:+.1f}도 — 상한 초과, 건너뜀 (수동 확인)")
            return
        # y-down 좌표계의 +편차는 화면상 시계방향 기울기 → 반시계로 되돌린다
        rot = dev
    # PIL rotate(+angle)는 화면 기준 반시계 회전
    out = img.rotate(rot, expand=True, resample=Image.BICUBIC,
                     fillcolor=(0, 0, 0, 0))
    out = out.crop(out.getbbox())  # 회전으로 생긴 투명 여백 제거
    out.save(path)
    print(f"{path}: {rot:+.1f}도 보정 완료 ({out.width}x{out.height})")


if __name__ == "__main__":
    args = sys.argv[1:]
    manual = None
    if "--angle" in args:
        i = args.index("--angle")
        manual = float(args[i + 1])
        args = args[:i] + args[i + 2:]
    for p in args:
        straighten(p, manual)
