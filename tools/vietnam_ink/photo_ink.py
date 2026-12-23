"""把實景照轉成青綠水墨版，另外算一張遠近圖，給首屏的即時水墨效果用。
python tools/vietnam_ink/photo_ink.py 來源照片 輸出前綴 水面線（0～1，從上往下）

輸出 <前綴>-ink.webp（水墨版，與照片同構圖）與 <前綴>-depth.webp（紅＝遠近、綠＝水面、藍＝墨暈雜訊）。

一般照片（街景、店面、稻田）用 paint()，不必有水面：
python tools/vietnam_ink/photo_ink.py --all   重畫越南頁用到的全部照片水墨版，設定在 PAINT
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

W = 1600


def blur(a, r):
    if a.ndim == 3:
        return np.dstack([blur(a[..., i], r) for i in range(a.shape[2])])
    lo, hi = a.min(), a.max() + 1e-6
    k = max(1, int(r / 4))
    im = Image.fromarray(((a - lo) / (hi - lo) * 255).astype('uint8'))
    if k > 1:
        im = im.resize((a.shape[1] // k, a.shape[0] // k), Image.BOX)
    im = im.filter(ImageFilter.GaussianBlur(r / k)).resize((a.shape[1], a.shape[0]), Image.BICUBIC)
    return np.asarray(im, np.float32) / 255 * (hi - lo) + lo


def box(a, r):
    c = np.cumsum(np.cumsum(np.pad(a, ((r + 1, r), (r + 1, r)), mode='edge'), 0, np.float64), 1)
    n = 2 * r + 1
    return ((c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]) / n**2).astype('float32')


def kuwahara(rgb, r):
    """把細節收成一塊一塊的筆觸。"""
    g = rgb.mean(2)
    m, v = box(g, r), box(g * g, r)
    v = v - m * m
    cs = [box(rgb[..., i], r) for i in range(3)]
    best = np.full(g.shape, 1e9, 'float32')
    out = np.zeros_like(rgb)
    for dy in (-r, r):
        for dx in (-r, r):
            vv = np.roll(v, (dy, dx), (0, 1))
            t = vv < best
            best = np.where(t, vv, best)
            for i in range(3):
                out[..., i] = np.where(t, np.roll(cs[i], (dy, dx), (0, 1)), out[..., i])
    return out


def fbm(r, h, w, cell, octs=5):
    a, amp = np.zeros((h, w), 'float32'), 1
    for _ in range(octs):
        q = Image.fromarray(r.integers(0, 255, (max(2, int(h / cell) + 2), max(2, int(w / cell) + 2)), 'uint8'))
        a += np.asarray(q.resize((w, h), Image.BICUBIC), 'float32') / 255 * amp
        cell, amp = max(1.5, cell / 2), amp * .5
    return (a - a.min()) / (a.max() - a.min())


def ss(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def main(src, pre, line):
    r = np.random.default_rng(3)
    im = Image.open(src).convert('RGB')
    H = round(W * im.height / im.width)
    a = np.asarray(im.resize((W, H), Image.LANCZOS), 'float32') / 255
    yy = np.linspace(0, 1, H)[:, None] * np.ones((1, W))
    L = a @ np.array([.3, .59, .11], 'float32')
    water = ss(yy, line - .004, line + .02)
    # 遠近：空氣透視，越暗越近；天空為 0
    chroma = blur(L, 14)
    near = (1 - ss(chroma, .16, .80)) * (1 - water)
    dn = near * (1 - water) + water * (.25 + .75 * ss(yy, line, 1.05))
    # 筆觸
    p = kuwahara(kuwahara(np.pad(a, ((24, 24), (24, 24), (0, 0)), mode='edge'), 5), 3)[24:-24, 24:-24]
    P = p @ np.array([.3, .59, .11], 'float32')
    n1, n2, fine = fbm(r, H, W, 220), fbm(r, H, W, 60), fbm(r, H, W, 5, 2)
    tone = np.clip((P - .05) / .85, 0, 1)
    paper = np.array([249, 240, 219], 'float32') / 255
    jade, indigo, ochre, ink = (np.array(c, 'float32') / 255 for c in ((74, 140, 120), (38, 66, 92), (196, 146, 84), (22, 28, 32)))
    rock = (1 - ss(blur(L, 3), .58, .80)) * (1 - water)
    base = paper[None, None] * (1 - .10 * n1[..., None] * np.array([.3, .7, 1.5]))
    glow = ss(yy, .05, .62) * (1 - ss(yy, .62, .8))
    base = base * (1 - (glow * (.10 + .2 * n1))[..., None] * np.array([.05, .45, 1.0]))
    # 岩石：石綠打底、花青壓暗、赭石點亮，墨分五色
    d = np.clip(1 - tone, 0, 1) * (.72 + .56 * n2)
    absorb = lambda c, k: np.exp(np.log(np.maximum(c, .02))[None, None] * k[..., None])
    R = base * absorb(jade, d * .95) * absorb(indigo, ss(d, .45, 1.1) * .85) * absorb(ochre, ss(n1, .5, .85) * .5 * d) * absorb(ink, ss(d, .80, 1.3) * .75)
    out = base * (1 - rock[..., None]) + R * rock[..., None]
    # 水面：淡石綠，遠淡近濃，橫向水紋
    wd = ss(yy, line, 1.02)
    far = ss(yy, line + .035, line + .08)
    WC = base * absorb(jade, .55 + .75 * wd * (.6 + .8 * n1)) * absorb(indigo, .10 + .62 * wd * (.4 + n2))
    hx = np.asarray(Image.fromarray((np.clip(L - blur(L, 9) + .5, 0, 1) * 255).astype('uint8')).resize((W // 14, H), Image.BOX).resize((W, H), Image.BICUBIC), 'float32') / 255 - .5
    WC = WC * absorb(ink, np.clip(-hx * 8 * (.3 + wd), 0, .75) * far) + (np.clip(hx * 2.6, 0, .16) * far)[..., None]
    out = out * (1 - water[..., None]) + WC * water[..., None]
    # 勾勒與皴
    S = blur(L, 1.1)
    e = np.clip((blur(L, 3.2) - S) * 13 - .10, 0, 1) * (.35 + .9 * n2)
    vert = np.asarray(Image.fromarray((np.clip(S, 0, 1) * 255).astype('uint8')).resize((W, H // 10), Image.BOX).resize((W, H), Image.BICUBIC), 'float32') / 255
    cun = np.clip((blur(vert, 6) - vert) * 9 - .06, 0, 1) * near
    big = blur(rock, 1.6)
    gy, gx = np.gradient(big)
    contour = np.clip(np.hypot(gx, gy) * 7, 0, 1) * (.4 + .6 * near) * ss(n2, .15, .5)
    k = np.clip(e * .9 * (1 - water) * (.25 + near) + cun * .7 + contour * .75, 0, 1)
    out = out * absorb(ink, k * .85)
    # 小船：水面線附近比周圍暗的小東西，直接用濃墨點出來
    boat = ss(blur(L, 26) - blur(L, .8), .05, .20) * ss(yy, line - .035, line - .02) * (1 - ss(yy, line + .03, line + .045)) * (1 - ss(near, .45, .8))
    out = out * absorb(ink, boat * .95)
    out *= 1 - .07 * (fine[..., None] - .5) * 2
    out = np.clip(out, 0, 1)
    Image.fromarray((out * 255).astype('uint8')).save(pre + '-ink.webp', quality=76, method=6)
    dep = np.dstack([dn, water, fbm(r, H, W, 260, 6)])
    Image.fromarray((np.clip(dep, 0, 1) * 255).astype('uint8')).resize((640, round(640 * H / W)), Image.LANCZOS).save(pre + '-depth.webp', quality=82, method=6)


# 名稱: (寬, 亮處顏料, 暗處顏料, 染色比例, 濃淡, 四邊化開)
PAINT = {
    'tam-coc': (1600, (240, 184, 84), (74, 116, 98), .74, .95, 0),
    'cruise-ship': (1600, (110, 170, 158), (44, 92, 100), .45, .95, 0),
    'west-lake-hanoi': (1600, (236, 146, 98), (78, 72, 88), .78, .85, 0),
    'old-quarter': (900, (214, 176, 120), (70, 92, 88), .38, .80, .06),
    'hoan-kiem': (900, (206, 190, 130), (52, 104, 92), .38, .85, .06),
    'egg-coffee': (900, (224, 176, 110), (110, 76, 56), .30, .80, .06),
    'old-quarter-night': (900, (236, 160, 84), (104, 66, 60), .38, .72, .06),
    'hanoi-heritage': (900, (206, 186, 112), (56, 100, 80), .40, .80, .06),
    'st-joseph-hanoi': (900, (216, 186, 134), (66, 100, 96), .36, .85, .06),
}


def paint(src, out, w, light, dark_, mix, k, fade):
    """任何照片轉水墨：收成筆觸、換成顏料的吸光量、勾墨線，四邊化進紙裡。"""
    r = np.random.default_rng(5)
    im = Image.open(src).convert('RGB')
    h = round(w * im.height / im.width)
    a = np.asarray(im.resize((w, h), Image.LANCZOS), 'float32') / 255
    lum = np.array([.3, .59, .11], 'float32')
    u = w / 1600
    n1, n2, fine = fbm(r, h, w, 240 * u), fbm(r, h, w, 60 * u), fbm(r, h, w, 5, 2)
    q = max(3, round(6 * u))
    p = kuwahara(kuwahara(np.pad(a, ((24, 24), (24, 24), (0, 0)), mode='edge'), q), max(2, q // 2))[24:-24, 24:-24]
    L = p @ lum
    lo, hi = np.percentile(L, (2, 97))
    t = np.clip((L - lo) / (hi - lo), 0, 1) ** .72
    # 顏色保留照片的色相，濃淡改由墨色決定
    hue = p / np.maximum(p.max(2, keepdims=True), .05)
    hue = hue * .72 + hue.mean(2, keepdims=True) * .28          # 壓掉數位相機的螢光感
    A, B = (np.array(c, 'float32') / max(c) for c in (light, dark_))
    f = ss(blur(t, 16 * u) + (n1 - .5) * .15, .30, .72)[..., None]
    hue = hue * (1 - mix) + (A * f + B * (1 - f)) * mix
    paper = np.array([250, 243, 226], 'float32') / 255 * (1 - .07 * n1[..., None] * np.array([.3, .7, 1.4]))
    d = (1 - t) * (.70 + .60 * n2) * k
    out_ = paper * np.exp(np.log(np.clip(hue, .12, .97)) * (.35 + 2.1 * d[..., None]))
    ink = np.array([24, 30, 34], 'float32') / 255
    S = a @ lum
    line = np.clip((blur(S, 3.4 * u + 1) - blur(S, .9)) * 11 - .16, 0, 1) * (.30 + .85 * n2)
    dark = ss(d, .52, .98) * .62
    out_ = out_ * np.exp(np.log(ink)[None, None] * np.clip(line * .62 + dark, 0, 1)[..., None])
    if fade:
        yy, xx = np.mgrid[0:h, 0:w].astype('float32')
        e = np.minimum(np.minimum(xx, w - xx) / w, np.minimum(yy, h - yy) / h) + (n2 - .5) * fade
        m = ss(e, 0, fade * 1.5)[..., None]
        out_ = out_ * m + paper * (1 - m)
    out_ = out_ * (1 - .06 * (fine[..., None] - .5) * 2)
    Image.fromarray((np.clip(out_, 0, 1) * 255).astype('uint8')).save(out, quality=58, method=6)


def paint_named(name):
    from pathlib import Path
    base = Path(__file__).resolve().parents[2] / '2027vietnam'
    paint(base / 'img' / f'{name}.webp', base / 'art' / f'paint-{name}.webp', *PAINT[name])


if __name__ == '__main__' and sys.argv[1:2] == ['--all']:
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(5) as ex:
        list(ex.map(paint_named, sys.argv[2:] or PAINT))
elif __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], float(sys.argv[3]))
