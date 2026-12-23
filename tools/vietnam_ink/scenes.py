"""旅宿插畫（320×180）與章節長景（寬 1440，透明底）。"""
from icons import _hip, _steam
from motifs import *

CREAM = (240, 226, 196)


def sky(g, x, y, r, c=(244, 196, 128)):
    """天空留白，只在太陽周圍暈一層淡色，和小圖示同一套畫法。"""
    g.wash(g.blur(g.mask(ell(x, y, r * 2.2)), r * 1.5 * g.k), c, .34, edge=0, var=.8)
    sun(g, x, y, r)
    for bx, by in ((x - 34, y + 6), (x - 26, y + 1), (x - 42, y + 12)):
        g.ink(f'M{bx-3} {by}q1.800-2 3 .3 1.200-2.300 3.200-.4', .5, INK, .7)


def melt(g):
    """四邊化進紙裡：不留方框，像畫在宣紙中央。"""
    e = np.minimum(np.minimum(g.xx, g.W - g.xx) / g.W, np.minimum(g.yy, g.H - g.yy) / g.H)
    e = e + (g.mid - .5) * .07 + (g.big - .5) * .07
    t = np.clip(e / .13, 0, 1)
    g.D *= (t * t * (3 - 2 * t))[..., None]


def wall(g, x, y, w, h, c=CREAM, k=.8, lw=.8):
    d = box(x, y, w, h)
    g.knock(d, .2)
    g.wash(d, c, k, edge=.7, var=.5, grad=(0, .6, 1.35), rough=.2)
    g.ink(d, lw, INK, .9, .5)


def roof(g, d, c=VERMILION, span=None, step=2.6, k=.95):
    g.knock(d, .2)
    g.wash(d, c, k, grad=(90, .75, 1.25), rough=.2)
    if span:
        tiles(g, d, *span, step=step, slope=.25)
    g.ink(d, .9)


def rows(g, x, y, nx, ny, dx, dy, w, h, c=AZURE, **kw):
    for i in range(nx):
        for j in range(ny):
            window(g, x + i * dx, y + j * dy, w, h, GAMBOGE if g.r.random() < .16 else c, **kw)


def rail(g, x, y, w, h=4, step=2):
    g.ink(f'M{x} {y}h{w}M{x} {y+h}h{w}' + ''.join(f'M{a:.1f} {y}v{h}' for a in np.arange(x, x + w + .1, step)), .4, INK, .8)


def pool(g, d):
    g.knock(d, .3)
    g.wash(d, AZURE, .55, edge=.9, var=.9)
    g.wash(d, JADE, .3, var=.9)
    m = g.mask(d, .2)
    s = ''
    ys, xs = np.where(m > .9)
    for i in g.r.integers(0, len(ys), 34):
        x, y = xs[i] / g.k - g.pad, ys[i] / g.k - g.pad
        s += f'M{x:.1f} {y:.1f}q2-1.300 4 0t4 0'
    g.ink(s, .5, INDIGO, .5, .8, (.2, .1), clip=m)
    g.ink(d, 1.0)


def umbrella(g, x, y, s=1, c=VERMILION):
    with g.at(x, y, s):
        g.ink('M0 0V-19', .8, BROWN)
        d = 'M-11-13Q-6-22 0-22T11-13q-2.700-1.800-5.500 0-2.700-1.800-5.500 0-2.700-1.800-5.500 0-2.800-1.800-5.500 0Z'
        g.knock(d); g.wash(d, c, 1, grad=(0, .7, 1.3)); g.ink(d, .7); g.ink('M0-22Q-5-18-5.500-13M0-22v9M0-22Q5-18 5.500-13', .4)
        g.knock('M4 0l12-5 2 2-12 6Z'); g.wash('M4 0l12-5 2 2-12 6Z', OCHRE, .9); g.ink('M4 0l12-5 2 2-12 6ZM6 2v3M16-2v3', .5)


def field(g, x0, x1, y0, y1, n, c=GAMBOGE):
    """稻浪：由遠到近越來越高。"""
    for k in range(5):
        y = y0 + (y1 - y0) * k / 5
        pts = [(x0, y + 4)] + [(x, y + 3 * math.sin(x / 26 + k * 1.7)) for x in np.linspace(x0, x1, 40)] + [(x1, y1 + 4), (x0, y1 + 4)]
        g.wash(pts, [GAMBOGE, LEAF, GAMBOGE, OCHRE, GAMBOGE][k], [.35, .3, .4, .22, .35][k], edge=.25, var=.9, rough=1)
    stem, grain, gold = '', [], []
    for _ in range(n):
        t = g.r.random() ** .75
        x, y = g.r.uniform(x0, x1), y0 + 5 + (y1 - y0) * t
        h = 4 + 11 * t; b = g.r.choice((-1, 1)) * (1 + 3.4 * t)
        stem += f'M{x:.1f} {y:.1f}q{b*.1:.1f}-{h*.6:.1f} {b:.1f}-{h:.1f}'
        for i in range(5):
            (grain if i % 2 else gold).append((x + b * (.95 + .22 * i), y - h + i * h * .085))
    g.ink(stem, .5, LEAF, .55, .3); g.ink(stem, .2, INK, .22, .5)
    g.dabs(gold, (1.5, 2.9), GAMBOGE, 1, .45, 70, 20); g.dabs(grain, (1.1, 2.1), OCHRE, .6, .45, 70, 20)


def hyatt(g):
    sky(g, 262, 38, 12)
    for a in ((58, 118, 54, 40, .4), (4, 120, 70, 60, .7), (236, 120, 84, 74, .85), (206, 118, 50, 34, .35)): karst(g, *a)
    water(g, -4, 324, 116, 184, k=.6, wave=1.4)
    sampan(g, 262, 152, .7); sampan(g, 36, 140, .4)
    wall(g, 118, 36, 84, 124)
    wall(g, 172, 40, 30, 120, (206, 214, 206), .6, .5)
    rows(g, 124, 53, 7, 7, 11, 13.2, 7.4, 9, AZURE)
    for j in range(7): rail(g, 122, 60 + j * 13.2, 77, 2.6, 1.6)
    d = 'M112 36h96l-3-7h-90Z'; roof(g, d, JADE)
    pool(g, 'M120 29q40-3 80 0l-2 4h-76Z'); palm(g, 126, 30, .34); palm(g, 196, 30, .34, -2); umbrella(g, 150, 29, .5); umbrella(g, 172, 29, .5, GAMBOGE)
    wall(g, 94, 142, 132, 20, OCHRE, .55); rows(g, 100, 147, 4, 1, 9, 0, 6, 10, GAMBOGE); rows(g, 187, 147, 4, 1, 9, 0, 6, 10, GAMBOGE)
    window(g, 141, 145, 38, 17, INDIGO, bars=(6, 2)); d = 'M134 145h52l4 4h-60Z'; roof(g, d, VERMILION)
    bush(g, 100, 164, 20, 9, 70); bush(g, 222, 164, 20, 9, 70); palm(g, 82, 166, 1.05); palm(g, 240, 167, .95, -3, 5); ground(g, 40, 284, 165, OCHRE, .5)


def vinpearl(g):
    sky(g, 60, 36, 12)
    for a in ((-10, 114, 76, 54, .5), (262, 114, 78, 72, .85), (222, 112, 48, 36, .35), (62, 112, 40, 26, .3)): karst(g, *a)
    water(g, -4, 324, 110, 184, k=.62, wave=1.4)
    isl = 'M34 148c30-24 222-24 252 0-42 16-210 16-252 0Z'; g.knock(isl); g.wash(isl, (240, 206, 140), .9, var=.7); g.ink('M34 148c42 16 210 16 252 0', .9, INK, .7, .9)
    gr = 'M54 138c40-18 172-18 212 0-50 8-160 8-212 0Z'; g.wash(gr, LEAF, .8, var=.8)
    wall(g, 88, 90, 144, 42); wall(g, 136, 68, 48, 64); wall(g, 84, 84, 16, 48); wall(g, 220, 84, 16, 48)
    roof(g, 'M96 90l7-12h34v12ZM184 90V78h33l7 12Z', JADE); roof(g, 'M131 68l12-15h34l12 15Z', VERMILION, (131, 189, 53, 68)); roof(g, 'M81 84l11-15 11 15ZM217 84l11-15 11 15Z', VERMILION)
    d = 'M150 53q0-11 10-13 10 2 10 13Z'; roof(g, d, JADE); g.ink('M160 40V30', .8); g.wash('M160 30l9 2-9 3Z', VERMILION, 1.1)
    rows(g, 104, 94, 3, 2, 10.5, 17, 6, 12, AZURE, arch=True); rows(g, 188, 94, 3, 2, 10.5, 17, 6, 12, AZURE, arch=True); rows(g, 141, 73, 4, 2, 10.5, 17, 6, 12, AZURE, arch=True)
    rows(g, 88, 90, 1, 2, 1, 18, 7, 11, AZURE, arch=True); rows(g, 225, 90, 1, 2, 1, 18, 7, 11, AZURE, arch=True)
    for x in (103, 187): rail(g, x, 105.500, 32, 3, 1.8)
    window(g, 151, 110, 18, 22, BROWN, arch=True, bars=(4, 3)); pool(g, 'M112 140q48-6 96 0-4 6-48 6.500t-48-6.500Z')
    for x, s in ((68, .85), (78, .6), (252, .85), (242, .6)): palm(g, x, 140, s, 3 if x < 100 else -3)
    bush(g, 98, 136, 18, 8, 60); bush(g, 222, 136, 18, 8, 60); umbrella(g, 122, 141, .5); umbrella(g, 196, 141, .5, GAMBOGE)
    with g.at(252, 166, .9):
        d = 'M-22-7h44l-7 8h-30Z'; g.knock(d); g.wash(d, VERMILION, 1); g.ink(d, .9); d = 'M-12-7l5-7h13l6 7Z'; g.knock(d); g.wash(d, AZURE, .8); g.ink(d, .7); g.ink('M-26 3q13-3 26 0t26 0', .7, INDIGO, .7)


def wyndham(g):
    sky(g, 160, 40, 12)
    for a in ((120, 118, 64, 48, .4), (196, 118, 78, 68, .75), (266, 118, 60, 44, .45)): karst(g, *a)
    water(g, -4, 324, 114, 184, k=.62, wave=1.4)
    for x in (198, 284):
        for i in range(9):
            t = 48 + i * 4.500; e = 9 + i * 8.500
            g.ink(f'M{x} {t}L{x-73+i*7.6:.1f} 117M{x} {t}L{x+73-i*7.6:.1f} 117', .4, INK, .55, .1, (1, 1))
        d = f'M{x-2.500} 134L{x-1.200} 42h2.400L{x+2.500} 134Z'; g.knock(d); g.wash(d, STONE, .8); g.ink(d, .8)
    d = 'M112 115.500q104-4 212 0v4q-108-4-212 0Z'; g.knock(d); g.wash(d, VERMILION, .85); g.ink(d, .7)
    g.wash('M190 134h16l3 5h-22ZM276 134h16l3 5h-22Z', STONE, .8); g.ink('M190 134h16l3 5h-22ZM276 134h16l3 5h-22Z', .7)
    junkx = 236
    with g.at(junkx, 158, .62):
        for d in ('M2-38c13 5 18 17 16 31H2Z', 'M-1-32c-10 5-16 14-17 25h17Z'): g.knock(d); g.wash(d, VERMILION, .95); g.ink(d, .9)
        g.ink('M3-28l12 2M3-18l15 1M-2-24l-9 2M-2-15l-15 1', .5); d = 'M-28-5c18 3 38 3 56-1-3 8-7 11-12 11h-32c-6 0-10-4-12-10Z'; g.knock(d); g.wash(d, BROWN, 1); g.ink(d, 1); g.ink('M-34 8q12-3 24 0t24 0 22 0', .8, INDIGO, .7)
    wall(g, 34, 30, 68, 134); wall(g, 78, 32, 24, 132, (206, 214, 206), .6, .5)
    d = 'M31 31q4-15 37-16 33 1 37 16Z'; roof(g, d, INDIGO, (31, 105, 15, 31)); g.ink('M68 15V6', .8); g.wash('M68 6l9 2-9 3Z', VERMILION, 1.1)
    rows(g, 40, 38, 6, 9, 10.2, 11.6, 6.4, 7.6, AZURE)
    for j in range(9): rail(g, 38, 44.500 + j * 11.6, 61, 2.2, 1.6)
    wall(g, 16, 144, 104, 21, OCHRE, .55); rows(g, 22, 149, 4, 1, 9, 0, 6, 10, GAMBOGE); rows(g, 81, 149, 4, 1, 9, 0, 6, 10, GAMBOGE); window(g, 57, 147, 22, 18, INDIGO, bars=(4, 2)); roof(g, 'M50 147h36l4 4H46Z')
    palm(g, 132, 168, .95); palm(g, 12, 168, .8, 3, 5); bush(g, 112, 167, 22, 9, 70); bush(g, 26, 167, 18, 8, 60); ground(g, 0, 146, 167, OCHRE, .5)


def _thatch(g, x, y, w, h, eave=5, seed=1):
    """茅草頂小屋的屋頂：屋簷左右端 x～x+w、屋簷高 y、屋頂高 h。"""
    r = np.random.default_rng(seed)
    d = f'M{x-eave} {y+1}Q{x+w*.24} {y-h*.42} {x+w*.36} {y-h}H{x+w*.64}Q{x+w*.76} {y-h*.42} {x+w+eave} {y+1}Q{x+w/2} {y+4} {x-eave} {y+1}Z'
    g.knock(d)
    g.wash(d, OCHRE, .9, grad=(90, .7, 1.3))
    m = g.mask(d, .2)
    s = ''
    for _ in range(int(w * 6)):
        t = r.random() ** .7
        u = r.uniform(-1, 1)
        s += f'M{x+w/2+u*(w*.14+w*.42*t):.1f} {y-h+h*t:.1f}q{u*1.4:.1f} 1.600 {u*2.8:.1f} 4'
    g.ink(s, .42, BROWN, .8, .6, clip=m)
    g.ink(d, .9, INK, .9, .5)


def _lounger(g, x, y, s=1.0):
    with g.at(x, y, s):
        d = 'M0 0l15-1 7-7 2.500 1.500-7 8L1 3Z'
        g.knock(d); g.wash(d, OCHRE, .9); g.ink(d, .7); g.ink('M3 2.500v4M15 1v5', .7, BROWN)


def _rice_front(g, n=150, top=170):
    stem = ''; G = []; O = []
    for _ in range(n):
        x = g.r.uniform(-4, 324); h = g.r.uniform(14, 24); b = g.r.choice((-1, 1)) * g.r.uniform(3, 7); stem += f'M{x:.1f} 184q{b*.1:.1f}-{h*.6:.1f} {b:.1f}-{h:.1f}'
        for i in range(8): (O if i % 2 else G).append((x + b * (.8 + .16 * i), 184 - h + i * 1.5))
    g.knock(f'M-6 186V{top}q40-6 84 0t84 0 84 0 84 0v16Z', 1, amt=.7); g.ink(stem, .8, LEAF, .8, .3); g.ink(stem, .25, INK, .35, .5); g.dabs(G, (2.4, 4.2), GAMBOGE, 1.1, .45, 70, 18); g.dabs(O, (2, 3.2), OCHRE, .75, .45, 70, 18)


def peaceful(g):
    """石山就在泳池後面，池邊一排茅草木屋。"""
    sky(g, 268, 30, 11)
    for a in ((150, 120, 60, 58, .35), (236, 122, 74, 50, .4), (18, 128, 92, 112, .95), (100, 128, 70, 86, .8), (206, 128, 62, 74, .75), (270, 130, 70, 92, .9)): karst(g, *a)
    g.wash([(-4, 122), (324, 122), (324, 184), (-4, 184)], LEAF, .6, var=.9, edge=.1, rough=1)
    for i, x in enumerate((44, 96, 148, 200, 252)):
        wall(g, x, 106, 36, 23, (222, 184, 130), .85, .7)
        g.ink(''.join(f'M{a:.1f} 107v21' for a in np.arange(x + 2.5, x + 35, 2.6)), .28, BROWN, .7)
        window(g, x + 4, 111, 11, 10, GAMBOGE if i % 2 else JADE, bars=(2, 2)); window(g, x + 20, 110, 11, 19, BROWN, bars=(2, 3))
        _thatch(g, x, 107, 36, 22, 5, i + 3)
    bush(g, 88, 131, 12, 7, 40); bush(g, 140, 131, 12, 7, 40); bush(g, 192, 131, 12, 7, 40); bush(g, 244, 131, 12, 7, 40)
    pool(g, 'M58 141h204l34 34H24Z'); g.ink('M55 138.500h210l37 39H18Z', .7)
    for x in (92, 160, 228): _lounger(g, x - 10, 134, .62)
    for x in (80, 150, 220): umbrella(g, x, 137, .72, (238, 224, 196))
    palm(g, 28, 162, 1.35); palm(g, 296, 160, 1.25, -3, 5); palm(g, 188, 134, .7, 2, 8)
    for x in (12, 308): g.dabs([(x + g.r.normal(0, 7), 168 + g.r.normal(0, 4)) for _ in range(28)], 2.4, ROUGE, 1, .7)


def chezcao(g):
    """稻田中央的石砌小屋，藍綠木窗，遠處一排矮石山。"""
    sky(g, 66, 34, 12)
    for a in ((-8, 104, 60, 34, .4), (44, 104, 52, 44, .5), (92, 104, 64, 36, .45), (212, 104, 54, 40, .45), (258, 104, 70, 56, .6)): karst(g, *a)
    field(g, -4, 324, 102, 176, 640)
    for x, w, y in ((150, 76, 78), (232, 52, 90)):
        h = 134 - y
        wall(g, x, y, w, h, (176, 170, 158), .8, .9)
        r = np.random.default_rng(int(x)); m = g.mask(box(x, y, w, h), .2)
        for c, k in ((STONE, .7), (BROWN, .4), (INDIGO, .35)):
            for _ in range(int(w * .7)):
                g.wash(ell(r.uniform(x, x + w), r.uniform(y, y + h), r.uniform(2, 4), r.uniform(1.4, 2.8)), c, k, edge=1.2, clip=m)
        g.ink(''.join(f'M{r.uniform(x, x+w):.1f} {r.uniform(y, y+h):.1f}q{r.uniform(1,3):.1f} {r.uniform(-2,2):.1f} {r.uniform(3,6):.1f} {r.uniform(-1,1):.1f}' for _ in range(int(w * 1.6))), .4, INK, .6, .4, clip=m)
    T = (54, 138, 150)
    window(g, 158, 90, 15, 17, T, bars=(2, 3)); window(g, 180, 88, 17, 45, T, arch=True, bars=(2, 4)); window(g, 204, 90, 15, 17, T, bars=(2, 3)); window(g, 241, 102, 13, 14, T, bars=(2, 2)); window(g, 262, 100, 13, 33, T, bars=(2, 4))
    roof(g, 'M140 80l20-26h56l20 26Z', (190, 96, 62), (140, 236, 54, 80)); roof(g, 'M224 92l14-19h40l14 19Z', (190, 96, 62), (224, 292, 73, 92))
    g.ink('M156 54h64M235 73h46', 1.5)
    g.knock('M132 134h164l14 9H118Z'); g.wash('M132 134h164l14 9H118Z', OCHRE, .7); g.ink('M132 134h164l14 9H118Z', .8)
    palm(g, 134, 142, 1.05); palm(g, 304, 142, 1.1, -3, 5); bush(g, 146, 136, 14, 8, 50); bush(g, 228, 136, 13, 8, 50, ROUGE, .9); bush(g, 288, 136, 13, 8, 50)
    _lounger(g, 76, 144, 1.25); _lounger(g, 38, 150, 1.35)
    hat_man(g, 20, 134, .8, INDIGO)
    _rice_front(g, 150, 170)


def passion(g):
    """兩層樓別墅圍著弧形泳池，遠山在屋後。"""
    sky(g, 160, 30, 11)
    for a in ((14, 112, 74, 50, .5), (92, 112, 66, 60, .55), (166, 112, 70, 52, .5), (240, 112, 84, 66, .6)): karst(g, *a)
    g.wash([(-4, 112), (324, 112), (324, 184), (-4, 184)], LEAF, .6, var=.9, edge=.1, rough=1)
    for x, w in ((26, 118), (176, 118)):
        wall(g, x, 78, w, 54, (238, 206, 160), .85)
        n = 4; step = w / n
        for i in range(n):
            a = x + i * step + 4
            window(g, a + 2, 84, step - 12, 16, BROWN, bars=(3, 2)); d = box(a, 96, step - 8, 7); g.knock(d); g.wash(d, BROWN, .35); rail(g, a, 96, step - 8, 7, 2)
            window(g, a + 2, 110, step - 12, 21, GAMBOGE if i in (1, 3) else JADE, arch=True, bars=(2, 3))
        g.ink(f'M{x} 105h{w}M{x} 107h{w}', .6)
        roof(g, f'M{x-9} 80l15-18h{w-12}l15 18Z', (92, 104, 116), (x - 9, x + w + 9, 62, 80)); g.ink(f'M{x+5} 62h{w-10}', 1.5)
    d = 'M146 133V96q14-10 28 0v37Z'; g.knock(d); g.wash(d, (230, 158, 122), .8); g.ink(d, .8); window(g, 152, 106, 16, 27, BROWN, arch=True, bars=(2, 3))
    pool(g, 'M70 150c30-12 66-2 92-6 34-6 82-8 104 6 20 14-4 26-42 24-34-2-52-8-84-2-42 8-104-4-70-22Z'); g.ink('M66 148c32-13 68-3 95-7 36-6 86-8 109 7 24 17-4 31-46 29-34-2-52-8-84-2-46 8-114-6-74-27Z', .6)
    for x in (52, 100, 196, 246, 290): bush(g, x, 136, 15, 8, 55)
    palm(g, 14, 164, 1.25); palm(g, 306, 166, 1.3, -3, 5); palm(g, 160, 138, .72, 2, 9)
    umbrella(g, 40, 164, .95, (238, 224, 196)); umbrella(g, 282, 168, .95, (238, 224, 196))
    for x in (72, 252): g.dabs([(x + g.r.normal(0, 6), 141 + g.r.normal(0, 2.5)) for _ in range(22)], 2.2, ROUGE, 1, .7)


def _lantern(g, x, y, s=1.0):
    with g.at(x, y, s):
        g.ink('M0-9V-14', .6); d = ell(0, 0, 6.5, 8); g.knock(d); g.wash(d, VERMILION, 1.2, grad=(0, .8, 1.3)); g.ink(d, .8); g.ink('M-3-7q-3 7 0 14M3-7q3 7 0 14M0-8V8', .4); g.ink('M-3.500-8h7M-3.500 8h7', 1, GAMBOGE, 1.2); g.ink('M0 9v8M-1.500 9v6M1.500 9v6', .5, VERMILION)


def _lamp_row(g, pts):
    for x, y in pts: _lantern(g, x, y, .5)


def lasiesta(g):
    sky(g, 38, 34, 10)
    karst(g, 226, 90, 90, 40, .3)
    for x, y, w, c, k in ((12, 76, 50, JADE, .65), (62, 44, 56, GAMBOGE, .8), (200, 58, 54, ROUGE, .5), (254, 82, 54, AZURE, .45), (118, 24, 82, CREAM, .85)): wall(g, x, y, w, 166 - y, c, k)
    roof(g, 'M6 78l31-19 31 19Z', VERMILION, (6, 68, 59, 78)); roof(g, 'M248 84l33-20 33 20Z', VERMILION, (248, 314, 64, 84)); roof(g, 'M112 24l13-15h68l13 15Z', INDIGO, (112, 206, 9, 24)); roof(g, 'M58 44h64l-4-6H62Z', OCHRE); roof(g, 'M196 58h62l-4-6h-54Z', OCHRE)
    for x in (134, 159, 184 - 6): window(g, x - 4, 12, 9, 10, AZURE, arch=True)
    for j in range(3):
        for i in range(3): window(g, 125 + i * 24.500, 33 + j * 32, 16, 21, JADE, arch=True, bars=(4, 5))
        d = box(121, 54 + j * 32, 76, 6); g.knock(d); g.wash(d, OCHRE, .35); rail(g, 121, 54 + j * 32, 76, 6, 2.2)
        for x in (124, 146, 170, 193): bush(g, x, 55 + j * 32, 6, 4, 18)
        g.dabs([(g.r.uniform(122, 196), 53 + j * 32 + g.r.uniform(-2, 1)) for _ in range(14)], 1.6, ROUGE, 1.1, .8)
    rows(g, 69, 52, 2, 3, 24, 28, 17, 19, JADE, bars=(4, 4)); rows(g, 206, 66, 2, 2, 24, 28, 17, 19, INDIGO, bars=(4, 4)); rows(g, 19, 86, 2, 1, 21, 0, 15, 19, AZURE, bars=(3, 3)); rows(g, 261, 92, 2, 1, 23, 0, 16, 18, JADE, bars=(3, 3))
    for x, w in ((66, 48), (203, 48)): rail(g, x, 100 if x < 100 else 114, w, 5, 2.2)
    aw = 'M114 132h90l7 13H107Z'; g.knock(aw); g.wash(aw, VERMILION, 1.05); g.ink(aw, .9); g.ink(''.join(f'M{114+i*10} 132l{(i-4.5)*1.4:.1f} 13' for i in range(1, 9)) + 'M107 145' + 'q4 4 8 0' * 13, .6)
    for x, w, c in ((146, 27, BROWN), (20, 34, INDIGO), (72, 36, BROWN), (210, 34, BROWN), (264, 34, INDIGO)): window(g, x, 146 if x == 146 else 134, w, 20 if x == 146 else 32, c, bars=(4, 3))
    for x in (126, 188): bush(g, x, 163, 12, 11, 60); g.wash(box(x - 4, 159, 8, 7), OCHRE, 1); g.ink(box(x - 4, 159, 8, 7), .6)
    for x, y in ((106, 112), (213, 126), (62, 118), (256, 120)): _lantern(g, x, y, .95)
    g.ink('M-2 50q60 18 122 2M198 42q60 24 124 8M-2 56q60 18 122 2M198 48q60 22 124 8', .5, INK, .75, .2)
    for x, c in ((42, ROUGE), (238, INDIGO), (292, LEAF)): hat_man(g, x, 171, 1.15, c)
    with g.at(88, 170, 1):
        g.ink(ell(-9, -4, 4.5) + ell(9, -4, 4.5), .9); g.ink('M-9-4l6-8h9l3 8M-3-12l4 8-10 0M6-12l-2-4h4M-5-13h5', .8); b = box(-14, -14, 9, 6); g.knock(b); g.wash(b, OCHRE, 1); g.ink(b, .6); g.dabs([(-14 + i * 1.6, -15 - (i % 2)) for i in range(6)], 3, ROUGE, 1.1, .8)
    ground(g, -4, 324, 168, OCHRE, .55)


SCENES = dict(hyatt=hyatt, vinpearl=vinpearl, wyndham=wyndham, peaceful=peaceful, chezcao=chezcao, passion=passion, lasiesta=lasiesta)

PAGE = (250, 248, 244)


def band_karst(out):
    g = Ink(1440, 150, 2, 12)
    far = [(-24, 100, 64), (60, 84, 46), (236, 78, 42), (330, 60, 26), (560, 94, 48), (650, 74, 36), (838, 96, 74), (1010, 124, 100), (1236, 100, 78), (1386, 96, 92)]
    near = [(124, 108, 80), (902, 122, 106), (1104, 138, 126), (1318, 108, 82)]
    base = [(-10, 128)] + [(x, 129 + 3 * math.sin(x / 120) + 1.5 * math.sin(x / 41)) for x in np.linspace(-5, 1445, 90)] + [(1450, 152), (-10, 152)]
    for x, w, h in far: karst(g, x, 138, w, h, .5, int(x + 60), paper=PAGE)
    for x, w, h in near: karst(g, x, 142, w, h, 1.0, int(x + 9), paper=PAGE)
    m = g.blur(g.mask(base, .8), 5); m = np.maximum(m, np.clip((g.yy / g.k - 134) / 5, 0, 1)); g.knock(m, paper=PAGE)
    s = ''.join(f'M{x:.0f} {g.r.uniform(135,147):.1f}q4-1.800 9 0t9 0 9 0' for x in g.r.uniform(0, 1420, 70)); g.ink(s, .7, INDIGO, .45, .9, (.2, .1))
    g.save(out, (2160, 225), quality=82)


def band_rice(out):
    g = Ink(1440, 84, 2, 41)
    for k in range(3):
        pts = [(-5, 88)] + [(x, 62 + k * 8 + 5 * math.sin(x / 70 + k * 2) + 3 * math.sin(x / 23 + k)) for x in np.linspace(-5, 1445, 160)] + [(1445, 88)]
        g.wash(pts, (GAMBOGE, LEAF, OCHRE)[k], .28, edge=.15, var=.95, rough=1.5)
    for layer, (n, k) in enumerate(((210, .55), (150, 1.0))):
        stem = leaf = husk = ''; G, O, A, B = [], [], [], []
        for x in np.linspace(2, 1438, n) + g.r.uniform(-3, 3, n):
            h = g.r.uniform(30, 60) * (1 if layer else 1.12); b = g.r.choice((-1, 1)); e = b * h * .2
            stem += f'M{x:.1f} 86q{b*.6:.1f}-{h*.62:.1f} {e:.1f}-{h:.1f}q{b*4:.1f}-3 {b*9:.1f} 4'
            L = g.r.uniform(16, 34); leaf += f'M{x:.1f} 86q{-b*2:.1f}-{L*.7:.1f} {-b*L*.45:.1f}-{L:.1f}'
            for i in range(15):
                t = i / 14; px = x + e + b * (9 * t - 2); py = 86 - h - 2.6 * math.sin(t * 2.6) + 6 * t * t + (i % 2) * 2.6 + 1.4
                (O if i % 3 == 0 else G).append((px, py)); (B if i % 3 == 0 else A).append((62 if b > 0 else 118) + g.r.uniform(-12, 12))
        g.ink(leaf, 1.5, LEAF, .75 * k, .4, (.9, .1)); g.ink(leaf, .35, INK, .5 * k, .5); g.ink(stem, .9, LEAF, .85 * k, .3, (1, .3)); g.ink(stem, .3, INK, .5 * k, .5)
        g.dabs(G, (4, 5.8), GAMBOGE, 1.1 * k, .4, np.array(A), 4); g.dabs(O, (3.6, 5.2), OCHRE, 1.05 * k, .4, np.array(B), 4); g.dabs(G[::2], (1, 1.8), BROWN, .9 * k, .4, np.array(A[::2]), 4)
    g.save(out, (2016, 118), quality=62)


def band_hanoi(out):
    g = Ink(1440, 132, 2.2, 97); r = np.random.default_rng(97)
    g.wash(box(-6, 20, 1452, 116), (244, 206, 150), .3, edge=0, var=1, grad=(90, .1, 1), rough=2)
    for x in np.arange(-20, 1440, 62): d = box(x, 60 + r.uniform(-14, 20), 50, 90); g.wash(d, INDIGO, .16, edge=.4, var=.9)
    cols = [(GAMBOGE, .75), (JADE, .55), (ROUGE, .42), (CREAM, .8), (AZURE, .42), (OCHRE, .5)]; x = 0; last = -1
    while x < 1440:
        if abs(x - 420) < 26:     # 聖約瑟夫大教堂
            with g.at(x, 0):
                wall(g, 36, 68, 32, 62, STONE, .55)
                for a in (10, 64):
                    wall(g, a, 40, 28, 90, STONE, .65); g.ink(f'M{a} 40l3-9M{a+28} 40l-3-9M{a+9} 40v-6M{a+19} 40v-6', 1.1)
                    window(g, a + 7, 50, 14, 17, INDIGO, arch=True, bars=(4, 4)); window(g, a + 7, 76, 14, 17, INDIGO, arch=True, bars=(4, 4)); window(g, a + 8, 106, 12, 24, BROWN, arch=True, bars=(2, 3)); g.ink(f'M{a} 46h28M{a} 71h28M{a} 98h28', .7)
                    s = ''.join(f'M{a+g.r.uniform(1,25):.1f} {g.r.uniform(42,126):.1f}v{g.r.uniform(2,7):.1f}' for _ in range(26)); g.ink(s, .5, INK, .4, .9)
                g.ink('M52 67V50M46.500 56h11', 1.4); g.wash(ell(52, 85, 7), INDIGO, .7); g.ink(ell(52, 85, 7) + ell(52, 85, 3), .7); g.ink(''.join(f'M52 85l{6.8*math.cos(t):.1f} {6.8*math.sin(t):.1f}' for t in np.linspace(0, 6.28, 13)), .4); window(g, 43, 100, 18, 30, BROWN, arch=True, bars=(4, 4))
            x += 104; last = -1; continue
        if abs(x - 1010) < 26:    # 還劍湖龜塔
            with g.at(x, 0):
                d = 'M0 131q14-14 66-14t66 14Z'; g.knock(d); g.wash(d, LEAF, .9); bush(g, 16, 124, 22, 14, 90); bush(g, 116, 124, 22, 14, 90)
                wall(g, 31, 92, 68, 31, STONE, .5); wall(g, 43, 68, 44, 25, STONE, .5); wall(g, 53, 47, 24, 22, STONE, .5)
                for a in (37, 58, 79): window(g, a, 100, 13, 22, INDIGO, arch=True, bars=(1, 1))
                for a in (49, 68): window(g, a, 75, 12, 17, INDIGO, arch=True, bars=(1, 1))
                window(g, 60, 54, 10, 14, INDIGO, arch=True, bars=(1, 1)); roof(g, 'M46 48l19-17 19 17q-19-4-38 0Z', VERMILION, (46, 84, 31, 48)); g.ink('M27 92h76M40 68h50', 1.6); g.dabs([(g.r.uniform(32, 98), g.r.uniform(50, 122)) for _ in range(60)], (.8, 2.4), INK, .4, .6)
                g.ink('M65 31v-6', 1)
            x += 134; last = -1; continue
        w = 28 + round(r.random() * 20); h = 44 + round(r.random() * 58); top = 130 - h; i = int(r.integers(6)); i = (i + 1) % 6 if i == last else i; last = i
        c, k = cols[i]; wall(g, x, top, w, h, c, k); q = r.random()
        if q > .55: roof(g, f'M{x-3} {top+1}L{x+w/2} {top-13}L{x+w+3} {top+1}Z', VERMILION, (x - 3, x + w + 3, top - 13, top + 1), 2.4)
        elif q > .25: d = f'M{x+3} {top}v-7q{w/2-3}-6 {w-6} 0v7Z'; g.knock(d); g.wash(d, c, k * 1.2); g.ink(d, .8); g.ink(ell(x + w / 2, top - 4.500, 1.8), .5)
        else: rail(g, x, top - 5, w, 5, 2.4); bush(g, x + w * .3, top - 1, 9, 7, 36)
        n = 2 if w < 40 else 3; ww = (w - 8) / n - 2; sh = [JADE, INDIGO, BROWN, AZURE][int(r.integers(4))]; y = top + 7
        while y < 98:
            for a in range(n): window(g, x + 5 + a * (ww + 2), y, ww, 12.5, GAMBOGE if r.random() < .2 else sh, arch=r.random() > .6, bars=(2, 3))
            rail(g, x + 2, y + 11.5, w - 4, 4, 1.8)
            if r.random() > .5: bush(g, x + r.uniform(6, w - 6), y + 12, 7, 4, 22)
            y += 21
        aw = f'M{x+1} 109h{w-2}l2.500 5h-{w+3}Z'; g.knock(aw); g.wash(aw, [VERMILION, JADE, INDIGO, OCHRE][int(r.integers(4))], 1); g.ink(aw, .7); window(g, x + 4, 115, w - 8, 15, BROWN, glow=r.random() > .5, bars=(3, 1))
        if r.random() > .45: _lantern(g, x + w - 1, 101, .45)
        x += w + 1
    for d in ('M0 40c200 26 330 24 420 10M524 50c150 30 330 30 490 14M1140 60c110 20 210 16 300-4', 'M0 44c200 27 330 24 420 11M524 55c150 28 330 29 490 13M1140 65c110 19 210 15 300-5'): g.ink(d, .6, INK, .8, .1, (1, 1))
    for i in range(24): x = g.r.uniform(10, 1430); (hat_man(g, x, 132, .95, [INDIGO, ROUGE, LEAF, OCHRE][i % 4]) if i % 4 else None)
    g.save(out, (2160, 198), quality=70)


def band_night(out):
    g = Ink(1440, 170, 1.8, 73); r = np.random.default_rng(73); far, near = (74, 122, 114), (44, 86, 78)
    x = -40
    while x < 1460:
        w = r.uniform(70, 140); karst(g, x, 164, w, r.uniform(54, 122) * (1 if r.random() > .3 else .6), .55, int(x + 99), paper=far, trees=False); x += w * r.uniform(.6, 1.3)
    x = -30
    while x < 1460:
        w = r.uniform(70, 130); karst(g, x, 168, w, r.uniform(34, 84), .95, int(x + 107), paper=near); x += w * r.uniform(.9, 1.9)
    wtr = np.clip((g.yy / g.k - 146) / 9, 0, 1); g.knock(wtr, paper=(26, 62, 58)); 
    s = ''.join(f'M{x:.0f} {g.r.uniform(152,168):.1f}q5-2 11 0t11 0 11 0' for x in g.r.uniform(-10, 1430, 130)); m = Ink(1440, 170, 1.8, 5); m.ink(s, .9, (20, 20, 20), 1, .8, (.2, .1)); g.glow(np.clip(m.D[..., 0] / 2, 0, 1), (150, 190, 176), .5)
    g.glow(ell(1180, 44, 27), (244, 221, 166), .3, 6); mo = g.mask(ell(1180, 44, 20), .3); g.glow(mo * (.82 + .3 * g.mid), (246, 226, 178)); g.glow(g.mask(ell(1174, 40, 5) + ell(1187, 50, 6) + ell(1185, 36, 3), .5) * g.mid, (214, 184, 128), .6)
    for _ in range(26): g.glow(ell(1180 + r.normal(0, 20), r.uniform(150, 168), r.uniform(4, 13), .7), (246, 222, 166), .4)
    def lit(x, y, s):
        with g.at(x, y, s):
            for d in ('M2-50c15 6 23 22 20 41-7 1.500-13 1.500-20 .6Z', 'M-1.500-43c-12 6-19 18-20 32 7 2 13 2 20 1.500Z'): g.knock(d, paper=(238, 140, 78)); g.wash(d, VERMILION, .55, grad=(90, .6, 1.3), var=.8); g.ink(d, 1)
            g.ink('M2-40q8 2 14 0M2-31q10 2 18 0M2-22q11 2 20 0M2-14q11 2 20 0M-2-33q-6 2-12 0M-2-24q-8 2-16 0M-2-16q-10 2-18 0', .6, BROWN); g.ink('M0-7V-56', 1.3, BROWN)
            d = 'M-31-9c20 4 42 4 62-1-3 8-8 13-14 13h-34c-7 0-11-5-14-12Z'; g.knock(d, paper=(180, 122, 74)); g.wash(d, BROWN, .7, grad=(90, .5, 1.3)); g.ink(d, 1.1); g.ink('M-26-4c17 3 35 3 52-.5', .5)
        for i in range(6): X, Y = x + (-20 + i * 8) * s, y - 2.500 * s; g.glow(ell(X, Y, 5 * s), (255, 214, 140), .42, 2.2); g.glow(ell(X, Y, 1.3 * s), (255, 240, 200)); g.glow(ell(X, y + r.uniform(8, 15), 2.600 * s, .6), (255, 206, 128), .7)
    lit(666, 150, 1.05); lit(318, 154, .68); lit(960, 156, .52)
    for _ in range(46): x, y = r.uniform(0, 1440), r.uniform(6, 84); q = r.uniform(.5, 1.1); g.glow(ell(x, y, q * 3.4), (246, 200, 110), .2, 1.4); g.glow(ell(x, y, q), (250, 218, 146), r.uniform(.5, 1))
    g.save(out, (2160, 255), quality=80)


BANDS = dict(karst=band_karst, rice=band_rice, hanoi=band_hanoi, night=band_night)
