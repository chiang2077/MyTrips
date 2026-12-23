"""海灣滿版的水墨：構圖照著實景照的位置畫，捲動時才能暈成同一張照片。

輪廓從照片量出來，墨色、皴筆、留白都是重新畫的，不是照片套效果。
重畫：python tools/vietnam_ink/build.py peak
"""
from pathlib import Path

from xieyi import *

ROOT = Path(__file__).resolve().parents[2] / '2027vietnam'


def canvas(name, seed):
    im = Image.open(ROOT / 'img' / f'{name}.webp').convert('RGB')
    g = Ink(320, 320 * im.height / im.width, 5, seed)
    a = np.asarray(im.resize((g.W, g.H), Image.LANCZOS), np.float32) / 255
    return g, a @ np.array([.3, .59, .11], np.float32)


def cruise(g, S):
    W, H = g.w, g.h
    yl = .663 * H
    up = g.yy < yl * g.k
    wet(g, g.blur(g.mask(ell(W * .5, H * .60, W * .62, H * .17), 6), 26 * g.k) * (.4 + .8 * g.big) * np.clip((yl * g.k - g.yy) / 8, 0, 1), (238, 190, 124), .55, 0, edge=0)
    sky = np.median(S[int(.3 * g.H):int(.5 * g.H), int(.3 * g.W):int(.45 * g.W)])
    solid = np.clip((sky - .055 - g.blur(S, 2)) * 30, 0, 1) * up
    for x0, x1, near in ((.455, .53, .30), (.28, .405, .42), (.845, 1.0, .36), (0, .185, 1.0)):
        m = solid.copy(); m[:, :int(x0 * g.W)] = 0; m[:, int(x1 * g.W):] = 0
        q = crest(g, m, x0 * W, x1 * W)
        if len(q) > 6: hill(g, [tuple(p) for p in smooth(q[::3])], [(q[0][0], yl), (q[-1][0], yl)], near, n=380, foot=.45)
    # 帆船：輪廓照照片，帆用朱磦、船身用濃墨
    m = np.clip((.30 - S) * 14, 0, 1) * up; m[:, :int(.505 * g.W)] = 0; m[:, int(.885 * g.W):] = 0
    m = np.maximum(np.clip((g.blur(m, 3.2) - .38) * 4.2, 0, 1), .55 * g.blur(m, .8)); g.knock(g.blur(m, 1), amt=1.0)
    sail = m * (g.yy < .600 * g.H); hull = m * (g.yy >= .592 * g.H)
    wet(g, sail, (206, 58, 34), 1.05, 0, var=.6); wet(g, sail * g.blur(g.big, 5), INK, .34, 0); wet(g, hull, INK, 1.05, 0, var=.5)
    for x0, x1, y0, y1 in ((.528, .605, .455, .592), (.607, .706, .415, .590), (.700, .768, .447, .585)):
        for i in range(6):
            y = y0 + (y1 - y0) * (i + .7) / 6.4
            brush(g, f'M{x0*W} {(y+.004)*H}Q{(x0+x1)/2*W} {(y-.010)*H} {x1*W} {(y+.002)*H}', (1, 1.5, 1), INK, .95, .5, .1, sail)
        brush(g, f'M{(x0*.25+x1*.75)*W} {(y0+.02)*H}Q{(x0*.1+x1*.9)*W} {(y0+y1)/2*H} {(x0*.2+x1*.8)*W} {y1*H}', (3, 8, 5), INK, .7, .7, .5, sail)
    brush(g, f'M{.525*W} {.628*H}Q{.66*W} {.655*H} {.80*W} {.622*H}', (1, 2, 1), OCHRE, .9, .6, .1)
    # 水：倒影用橫筆，其餘留白
    for i in range(60):
        t = g.r.random() ** 1.1; y = yl + (H - yl) * (.05 + .95 * t); c = g.r.choice((.565, .655, .735)); w = g.r.uniform(8, 26) * (1 - .35 * t)
        x = c * W + g.r.normal(0, 7); brush(g, f'M{x-w/2} {y}q{w*.5} {g.r.normal(0,1.2):.1f} {w} 0', (1, 3.4 - 1.4 * t, .8), INK if i % 3 else (206, 74, 46), .72 * (1 - .55 * t), .7, .4)
    for i in range(26):
        t = g.r.random(); x = g.r.uniform(0, .20) * W; w = g.r.uniform(12, 34); brush(g, f'M{x-8} {yl+2+(H-yl)*t*.8}q{w*.5} -1 {w} 0', (1, 3, .8), INDIGO, .5 * (1 - .5 * t), .75, .5)
    s = ''.join(f'M{x:.0f} {y:.0f}q{w*.25:.1f} -1 {w*.5:.1f} 0t{w*.5:.1f} 0' for x, y, w in zip(g.r.uniform(0, W, 74), yl + (H - yl) * g.r.random(74) ** .8, g.r.uniform(8, 26, 74)))
    g.ink(s, .6, INDIGO, .5, .8, (.2, .1)); line(g, f'M0 {yl}H{.19*W}', 1.2, INK, .7, .8)


PEAKS = {'cruise-ship': cruise}


def paint_peak(name, out):
    g, S = canvas(name, sum(map(ord, name)))
    PEAKS[name](g, S)
    a = g.rgb(PAPER, .07)
    for m, c in g.glows:
        a = a * (1 - m[..., None]) + c * m[..., None]
    Image.fromarray((a * 255 + .5).astype(np.uint8)).save(out, 'WEBP', quality=72, method=6)
