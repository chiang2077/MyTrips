"""大字毛筆模擬：每一筆由上百根筆毛拖出來，有提按、側鋒、飛白與濺墨。

一筆＝一串 (x, y, 筆寬)，中間自動補成平滑曲線。dry 是乾筆程度（0 飽墨、1 全飛白），
可給 (起, 收) 讓收筆漸乾。stroke() 回傳濃度圖（0～1），write() 把整個字疊起來。
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def curve(P, n=40):
    """通過每個控制點的平滑曲線（centripetal Catmull-Rom），再依弧長等距重取。"""
    P = np.asarray(P, float)
    Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    out = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = Q[i:i + 4]
        d = [max(1e-6, np.hypot(*(b[:2] - a[:2]))) ** .5 for a, b in ((p0, p1), (p1, p2), (p2, p3))]
        t0, t1 = 0, d[0]
        t2, t3 = t1 + d[1], t1 + d[1] + d[2]
        t = np.linspace(t1, t2, n, endpoint=False)[:, None]
        a1 = (t1 - t) / (t1 - t0) * p0 + (t - t0) / (t1 - t0) * p1
        a2 = (t2 - t) / (t2 - t1) * p1 + (t - t1) / (t2 - t1) * p2
        a3 = (t3 - t) / (t3 - t2) * p2 + (t - t2) / (t3 - t2) * p3
        b1 = (t2 - t) / (t2 - t0) * a1 + (t - t0) / (t2 - t0) * a2
        b2 = (t3 - t) / (t3 - t1) * a2 + (t - t1) / (t3 - t1) * a3
        out.append((t2 - t) / (t2 - t1) * b1 + (t - t1) / (t2 - t1) * b2)
    C = np.vstack(out + [P[-1:]])
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(C[:, :2], axis=0).T))]
    m = max(24, int(s[-1] / 2.2))
    g = np.linspace(0, s[-1], m)
    return np.stack([np.interp(g, s, C[:, k]) for k in range(3)], 1), g


def _smooth(a, k, axis=0):
    if k < 2:
        return a
    w = np.hanning(k + 2)[1:-1]
    w /= w.sum()
    pad = [(0, 0)] * a.ndim
    pad[axis] = (k, k)
    b = np.apply_along_axis(lambda v: np.convolve(v, w, 'same'), axis, np.pad(a, pad, mode='edge'))
    return np.take(b, range(k, k + a.shape[axis]), axis)


def stroke(size, k, P, dry=(.05, .35), seed=1, bristles=170, nib=52, slant=.62, rough=.018):
    """size：畫布（寬、高）；k：放大倍率。"""
    r = np.random.default_rng(seed)
    C, s = curve(P)
    n = len(C)
    T = _smooth(np.gradient(C[:, :2], axis=0), 9)
    T /= np.maximum(1e-6, np.hypot(T[:, 0], T[:, 1]))[:, None]
    N = np.stack([-T[:, 1], T[:, 0]], 1)
    # 側鋒：筆毛排成斜的，起收筆才會有稜角，不是圓頭
    B = np.array([np.cos(np.radians(nib)), np.sin(np.radians(nib))])
    c = N @ B
    N = N + (B[None] * np.sign(c)[:, None] - N) * (slant * np.abs(c))[:, None]
    u = np.linspace(-1, 1, bristles)
    # 每根筆毛自己的墨量，加上沿途的起伏
    base = _smooth(r.normal(0, 1, bristles), 3) * 1.3 + r.normal(0, .6, bristles)
    along = _smooth(r.normal(0, 1, (n, bristles)), max(3, int(26 / (s[1] or 1))), 0)
    along = along / along.std()
    t = np.linspace(0, 1, n)
    d = np.interp(t, np.linspace(0, 1, len(dry)), dry)
    ink = 1.15 - 2.5 * d[:, None] + (base[None] * .34 + along * .30) * (.25 + 1.5 * d[:, None]) - .35 * d[:, None] * np.abs(u)[None] ** 3
    e0 = 1 + rough * _smooth(r.normal(0, 1, n), 19) * 3.4 + rough * _smooth(r.normal(0, 1, n), 3)
    e1 = 1 + rough * _smooth(r.normal(0, 1, n), 19) * 3.4 + rough * _smooth(r.normal(0, 1, n), 3)
    W = np.maximum(.2, C[:, 2]) / 2
    im = Image.new('L', (int(size[0] * k), int(size[1] * k)), 0)
    dr = ImageDraw.Draw(im)
    # 起收筆的筆毛不齊頭
    st = (np.abs(r.normal(0, 1, bristles)) * 1.5).clip(0) / (s[1] or 1)
    en = np.abs(_smooth(r.normal(0, 1, bristles), 5)) * (3 + 26 * d[-1]) / (s[1] or 1)
    for j in r.permutation(bristles):
        side = e1 if u[j] > 0 else e0
        x = (C[:, 0] + N[:, 0] * W * u[j] * side) * k
        y = (C[:, 1] + N[:, 1] * W * u[j] * side) * k
        lw = np.maximum(1, 2.5 * W * k * 2 / bristles)
        a, b = int(st[j]), n - int(en[j])
        on = ink[:, j]
        for i in range(max(0, a), max(1, b) - 1):
            v = on[i]
            if v > .12:
                dr.line((x[i], y[i], x[i + 1], y[i + 1]), fill=int(255 * min(1, .55 + v)), width=max(1, int(lw[i] * min(1, .55 + v * .6))))
    # 飽墨處補實，邊緣才不會露出筆毛格線
    full = Image.new('L', im.size, 0)
    fd = ImageDraw.Draw(full)
    for i in range(0, n - 1):
        if d[i] < .22:
            q = 1 - max(0, d[i] - .1) * 5
            a, b = (C[i, :2] * k), (C[i + 1, :2] * k)
            w0, w1 = W[i] * k * .93 * q, W[i + 1] * k * .93 * q
            fd.polygon([tuple(a + N[i] * w0 * e1[i]), tuple(b + N[i + 1] * w1 * e1[i + 1]), tuple(b - N[i + 1] * w1 * e0[i + 1]), tuple(a - N[i] * w0 * e0[i])], fill=255)
    A = np.maximum(np.asarray(im, np.float32), np.asarray(full, np.float32)) / 255
    return A


def splash(size, k, pts, seed=1):
    """pts：(x, y, 散開半徑, 顆數, 最大粒徑, 方向角或 None)。"""
    r = np.random.default_rng(seed)
    im = Image.new('L', (int(size[0] * k), int(size[1] * k)), 0)
    dr = ImageDraw.Draw(im)
    for x, y, R, n, m, ang in pts:
        for _ in range(n):
            q = abs(r.normal(0, .5)) * R
            a = r.uniform(0, 6.283) if ang is None else np.radians(ang + r.normal(0, 16))
            z = m * (r.random() ** 4 + .06) / (1 + q / R)
            cx, cy = (x + q * np.cos(a)) * k, (y + q * np.sin(a)) * k
            e = r.uniform(.7, 1)
            dr.ellipse((cx - z * k, cy - z * k * e, cx + z * k, cy + z * k * e), fill=255)
    return np.asarray(im, np.float32) / 255


def finish(A, k, seed=1, soft=.55):
    """紙的吃墨：邊緣微微咬進紙紋。"""
    r = np.random.default_rng(seed)
    h, w = A.shape
    g = Image.fromarray((A * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(soft * k))
    a = np.asarray(g, np.float32) / 255
    f = Image.fromarray(r.integers(0, 255, (int(h / k * 1.1) + 2, int(w / k * 1.1) + 2), 'uint8')).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(.35 * k))
    f = np.asarray(f, np.float32) / 255 - .5
    return np.clip((a - .42 + f * .22) * 5, 0, 1)
