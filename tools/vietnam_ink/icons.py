"""小圖示：作畫範圍 64×64。主體要大、輪廓要清楚，縮到 30px 仍認得出來。"""
from motifs import *


def sampan_(g):
    karst(g, 33, 43, 25, 38, .95, 1)
    karst(g, 18, 43, 20, 25, .42, 5)
    karst(g, 52, 44, 13, 21, .5, 8)
    sun(g, 11, 13, 4.6)
    water(g, -1, 65, 42, 62, k=.6, fade=True)
    sampan(g, 31, 56, 1.12)


def junk(g):
    karst(g, 44, 46, 19, 26, .5, 3)
    karst(g, 1, 46, 15, 17, .4, 4)
    water(g, -1, 65, 45, 62, k=.6, fade=True)
    g.ink('M31 46V3', 1.3, BROWN, 1, .2, (1, .8))
    main = 'M32.500 5c13 5 20 19 18 36-6 1.600-12 1.800-18 .8 2-12 2-25 0-36.800Z'
    fore = 'M29 11C18 16 10 27 9 40c7 1.800 13 2 19 1 1.800-10 2-20 1-30Z'
    for d in (main, fore):
        g.knock(d)
        g.wash(d, VERMILION, .82, edge=.9, var=.6, grad=(90, .75, 1.15))
        g.wash(d, GAMBOGE, .4, edge=0, var=.9)
        g.ink(d, 1.0, INK, .95, .5)
    g.ink('M33.800 12.500q5 1.500 9.500-.6M34.300 20q7 2 13.300-.4M34.400 27.500q8 2 15.600-.2M34 35q8 2 16.600-.2', .75, BROWN, .95, .3)
    g.ink('M28.900 19q-6 1.500-10.400 0M29 26.500q-8 2-15-.2M28.600 34q-9 2-17.600-.2', .75, BROWN, .95, .3)
    g.ink('M37 8q5 15 3.500 33.500M41.500 12q5 13 4 29.200M24 14.500q-4 12-4 27M18 20.500q-4 9-4.200 20.800', .3, BROWN, .7, .5)
    hull = 'M5 44.500c17 3 36 3 54-1-2 7-6 11-12 12H18c-7-1-11-5-13-11Z'
    g.knock(hull)
    g.wash(hull, BROWN, .95, grad=(90, .7, 1.3))
    g.ink('M4 44.300c18 3.400 37 3.400 56-1', 1.4, INK, .95, .4)
    g.ink('M5.500 45c2 6 6 9.500 12.500 10.500h29c6-1 10-5 12-11.500', 1.1, INK, .95, .5)
    g.ink('M9 48.500c15 2.400 33 2.400 47-.6M12.500 52c13 1.600 27 1.600 40-.3', .4, INK, .75, .6)
    cab = 'M41 45v-5.500q4.500-2.500 9.500-.5V44Z'
    g.knock(cab)
    g.wash(cab, OCHRE, .8)
    g.ink(cab, .6)
    g.ink('M31 3l5.500 1.300-5.300 1.800', .7, VERMILION, 1, .1)
    g.ink('M2 57.500q7-2 14 0t14 0 14 0 14 0M10 60.500q6-1.600 12 0t12 0 12 0', .6, INDIGO, .7, .8, (.2, .1))


def _house(g, x, y, w, h, c, k=.75):
    g.knock(box(x, y, w, h))
    g.wash(box(x, y, w, h), c, k, edge=.8, var=.7, grad=(90, .8, 1.15))


def oldtown(g):
    _house(g, 4, 23, 17, 34, JADE, .6)
    _house(g, 21, 10, 21, 47, GAMBOGE, .78)
    _house(g, 42, 26, 18, 31, ROUGE, .5)
    roof = 'M2 24.500 12 15l10.500 9.500Z'
    g.knock(roof); g.wash(roof, VERMILION, .9); tiles(g, roof, 2, 22, 15, 24.5, 2, slope=.6)
    roof2 = 'M40.500 27.500 51 18.500l10.500 9Z'
    g.knock(roof2); g.wash(roof2, VERMILION, .9); tiles(g, roof2, 41, 61, 18.5, 27.5, 2, slope=.6)
    par = 'M19.500 11h24l-1.500-3h-21ZM25 8V4.500q6.500-4 13 0V8Z'
    g.knock(par); g.wash(par, OCHRE, .7)
    g.ink('M2 24.700 12 15l10.500 9.700M40.500 27.700 51 18.500l10.500 9.200M19.500 11.200h24M21 8h21M25 8V4.500q6.500-4 13 0V8', .95)
    g.ink('M4.200 25v32M21 11v46M42 11v46M60 28v29', .95)
    for x, y in ((25, 15), (33.5, 15), (25, 28), (33.5, 28)):
        window(g, x, y, 5.2, 8, INDIGO, arch=True)
    g.ink('M22.500 24.700h18M22.500 37.700h18' + ''.join(f'M{23.5+i*2} 24.700v2.400M{23.5+i*2} 37.700v2.300' for i in range(9)), .42)
    window(g, 7, 29, 4.4, 7.5, AZURE); window(g, 13.6, 29, 4.4, 7.5, AZURE)
    window(g, 45.5, 32, 4.6, 7.5, JADE); window(g, 52.4, 32, 4.6, 7.5, JADE)
    aw = 'M22.500 42h18.500l2.500 4.500h-23.500Z'
    g.knock(aw); g.wash(aw, VERMILION, .9); g.ink(aw, .6); g.ink('M27 42l-1 4.500M31.700 42v4.500M36.500 42l1 4.500', .5)
    for d in ('M27.500 57v-9h8.500v9Z', 'M8 57V43h9v14Z', 'M46.500 57V45h9v12Z'):
        g.wash(d, BROWN, .95); g.ink(d, .6)
    g.ink('M12.500 43v14M51 45v12M31.700 48v9', .45)
    for x, y in ((20.6, 38), (42.8, 41)):
        g.ink(f'M{x} {y-4}v2', .4)
        g.wash(ell(x, y, 2.5, 2.1), VERMILION, 1.1); g.ink(ell(x, y, 2.5, 2.1), .5); g.ink(f'M{x-1} {y-2}q-1 2 0 4M{x+1} {y-2}q1 2 0 4M{x} {y+2}v2.400', .3)
    g.ink('M0 20q10 6 21 3M42 22q10 5 22 0M0 22.500q10 6 21 3', .3, INK, .7, .2)
    ground(g, 1, 63, 57.5)


def palace(g):
    bush(g, 5, 56, 10, 11, 60); bush(g, 59, 56, 10, 12, 60)
    b = box(8, 26, 48, 31)
    g.knock(b); g.wash(b, (238, 226, 198), .9, var=.4, grad=(0, .6, 1.4))
    roof = 'M5.500 26.500 13 12.500h38l7.500 14Z'
    g.knock(roof); g.wash(roof, INDIGO, .95, grad=(90, 1.2, .7)); tiles(g, roof, 6, 58, 12.5, 26.5, 2.1, slope=.2)
    g.ink('M5 26.700h54M6 26 13 12.500h38l7 13.500', 1.05)
    g.ink('M7 29h50', .5)
    for x in (15.5, 28.5, 41.5):
        d = f'M{x} 24.500v-5q3.500-5 7 0v5Z'
        g.knock(d); g.wash(d, (240, 228, 200), .9); g.ink(d, .7); window(g, x + 1.7, 20, 3.6, 4, AZURE)
    for x in (11, 18.3, 41.2, 48.5):
        window(g, x, 32, 4.6, 8, JADE, arch=True); window(g, x, 46, 4.6, 8, JADE)
        g.ink(f'M{x-.8} 41.300h6.200' + ''.join(f'M{x-.4+i*1.35} 41.300v2' for i in range(5)) + f'M{x-.8} 43.300h6.200', .32)
    for x in (26, 33.4):
        window(g, x, 32, 4.6, 8, JADE, arch=True)
    g.wash('M24.500 57V48q7.500-9 15 0v9Z', BROWN, .9); g.ink('M24.500 57V48q7.500-9 15 0v9M32 43.500V57M28.200 45v12M35.800 45v12', .6)
    can = 'M22 47l2-3.500h16l2 3.500Z'; g.knock(can); g.wash(can, VERMILION, .9); g.ink(can, .6)
    g.ink('M32 12.500V4', .7); g.wash('M32 4l7 1.500-7 2.500Z', VERMILION, 1.1); g.ink('M32 4l7 1.500-7 2.500', .4)
    g.ink('M8.300 27v30M55.700 27v30', .9)
    ground(g, 1, 63, 57.5)


def plane(g):
    for x, y, a, b in ((14, 50, 12, 5), (24, 53, 11, 4), (50, 49, 11, 4), (7, 54, 8, 3)):
        g.wash(ell(x, y, a, b), WATER, .42, edge=.5, var=.9, bleed=2.5, rough=1.3)
    g.ink('M4 50q3-6 8-4 3-6 9-2 6-2 7 4M41 48q3-5 8-2 5-2 7 3', .5, INDIGO, .55, .9, (.3, .1))
    sun(g, 52, 13, 5)
    with g.at(31, 29, 1.05, 52):
        parts = ['M-3.800-3 -27 10l.5 4 23.500-6.500Z', 'M3.800-3 27 10l-.5 4L3-0.500Z'.replace('L3-0.500', 'L3 7.500'),
                 'M-2.500 17-10 23.500v3l8.500-2.500ZM2.500 17 10 23.500v3L1.500 24Z']
        for d in parts:
            g.knock(d); g.wash(d, JADE, .85, grad=(90, .7, 1.2)); g.ink(d, .8)
        g.ink('M-8 1.500-22 9.500M8 1.500 22 9.500M-6 5-23 11.500M6 5 23 11.500', .32, INK, .7)
        body = 'M0-27c4 3 5 9 4.600 17L3 21c-.6 4-1.600 6-3 7.500C-1.400 27-2.400 25-3 21l-1.600-31C-5-18-4-24 0-27Z'
        g.knock(body); g.wash(body, (240, 224, 190), 1, grad=(0, .5, 1.7), var=.35); g.ink(body, 1.0)
        g.wash('M-3.200-20.500q3.200-3.500 6.400 0l-.6 3q-2.600-1.500-5.200 0Z', INDIGO, 1.1); g.ink('M-3.200-20.500q3.200-3.500 6.400 0', .4)
        g.dabs([(sx, y) for y in range(-13, 16, 3) for sx in (-2.9, 2.9)], .95, INK, .9, .7, 90, 5)
        g.wash('M-1.100 14h2.200l.5 13.500h-3.200Z', VERMILION, 1.1); g.ink('M0 13v15', .7)
        for x in (-12.5, 12.5):
            e = ell(x, 3.2, 1.7, 3.4); g.knock(e); g.wash(e, OCHRE, .95); g.ink(e, .6)
    g.ink('M3 41q5-4 10-6M7 45.500q3-3 6.500-4.500', .7, INDIGO, .6, 1, (.2, .1))


def suv(g):
    karst(g, 40, 37, 19, 26, .5, 6); karst(g, 5, 37, 17, 19, .4, 9)
    bag = 'M21 12.500q0-3 3-3h8q3 0 3 3v5H21Z'
    g.wash(bag, BROWN, .9); g.ink(bag, .7); g.ink('M24.500 9.500v8M31.500 9.500v8', .4)
    bag2 = 'M36 12h8.500v5.500H36Z'; g.wash(bag2, VERMILION, .85); g.ink(bag2, .7); g.ink('M38.500 12v-1.700h3.500V12', .5)
    body = 'M3 45V35.500q1-2.500 10-4l7-12q1-2 4-2h20q3 0 5 2.500l8 11.500q5 1 5 5V45q0 3-3 3H6q-3 0-3-3Z'
    g.knock(body); g.wash(body, JADE, .95, grad=(90, .7, 1.25), var=.5); g.wash('M4 41h57v6H4Z', INDIGO, .45, var=.8)
    g.ink(body, 1.2)
    for d in ('M17 31l5-9q.7-1.300 2-1.300h6.500V31Z', 'M33 20.700h10q1.700 0 2.700 1.500L51.500 31H33Z'):
        g.knock(d); g.wash(d, WATER, .7, grad=(35, .3, 1.4)); g.ink(d, .7)
    g.ink('M20.500 29.500l5.500-7.500M36 29l5-7M40.500 29.500l3-4.500', .35, INK, .5)
    g.ink('M18 17.500h28M20.500 17.500v1.500M43.500 17.500v1.500', .8)
    g.ink('M31.700 21v24M17 31.500q-1 7 .5 13M51.500 31.500q1 5 .5 7M4 37.500q28-2.500 57 0M34.500 34.500h3.500M20 34.500h3.500', .42, INK, .85)
    g.wash(ell(58.5, 36.2, 2.2, 1.6), GAMBOGE, 1.1); g.ink(ell(58.5, 36.2, 2.2, 1.6), .45)
    g.wash(box(3.4, 36, 2.4, 4), VERMILION, 1.1)
    for x in (16.5, 48):
        g.knock(ell(x, 47, 7.8)); g.wash(ell(x, 47, 7.2), (58, 62, 66), 1.1, var=.5); g.ink(ell(x, 47, 7.2), 1.2)
        g.knock(ell(x, 47, 4)); g.wash(ell(x, 47, 4), STONE, .6); g.ink(ell(x, 47, 4), .55)
        g.ink(''.join(f'M{x} 47l{3.8*math.cos(a):.2f} {3.8*math.sin(a):.2f}' for a in np.linspace(0, 6.28, 7)[:-1]), .4)
    ground(g, 1, 63, 54.5)


def stay(g):
    karst(g, 1, 42, 21, 30, .5, 11)
    palm(g, 51.5, 56, 1.0, 2, 4)
    w = box(9, 34, 32, 22)
    g.knock(w); g.wash(w, (232, 206, 156), .95, grad=(0, .7, 1.3))
    g.ink(''.join(f'M{x} 35v20.500' for x in np.arange(11.5, 40, 2.6)), .3, BROWN, .7)
    roof = 'M3 36.500Q14 27 22 13.500h6Q36 27 47 36.500Q25 40 3 36.500Z'
    g.knock(roof); g.wash(roof, OCHRE, .95, grad=(90, .7, 1.3)); m = g.mask(roof, .2)
    s = ''
    for _ in range(230):
        t = g.r.random() ** .7; u = g.r.uniform(-1, 1)
        x = 25 + u * (2 + 19 * t); y = 14 + 21 * t
        s += f'M{x:.1f} {y:.1f}q{u*1.2:.1f} 1.400 {u*2.6:.1f} 3.600'
    g.ink(s, .42, BROWN, .9, .6, clip=m); g.ink(s[:len(s)//3].rsplit('M', 1)[0], .4, INK, .8, .6, clip=m)
    g.ink('M3 36.700Q14 27 22 13.500h6Q36 27 47 36.700', 1.1); g.ink('M3 36.700q4 1.600 8 .6t7 1 7-.6 7 .8 7-.8 8-1', .7)
    g.ink('M21 13.700h8M22.500 11.500l5 3.500M27.500 11.500l-5 3.500', .8)
    g.ink('M9.200 37.500V56M40.800 37.500V56M25 38v0', 1.1)
    g.wash(box(20.5, 42, 9, 14), BROWN, 1); g.ink('M20.500 56V42h9v14M25 42v14', .7)
    window(g, 12, 42.5, 5.6, 6.5, JADE); window(g, 32.7, 42.5, 5.6, 6.5, JADE)
    g.ink('M17.500 56.500h15M16 58.300h18', .6)
    bush(g, 6, 57, 8, 8, 40); bush(g, 44, 57.5, 8, 7, 40)
    ground(g, 1, 63, 57.8, LEAF, .55)


def _hip(g, x, y, w, h, over):
    """翹角屋簷：中心 x，簷口 y。"""
    d = (f'M{x-w-over} {y-2.2}q{over*1.1} 1 {over+w*.34} -{h*.42}Q{x-w*.52} {y-h*.62} {x-w*.46} {y-h}H{x+w*.46}'
         f'Q{x+w*.52} {y-h*.62} {x+w*.66} {y-2.2-h*.42}q{w*.34} {h*.42} {w*.34+over} {h*.42}q-2 3.200-{over+2} 3.400H{x-w}q-{over-2}-.2-{over}-3.400Z')
    g.knock(d); g.wash(d, VERMILION, 1.0, grad=(90, .75, 1.25)); tiles(g, d, x - w - over, x + w + over, y - h, y + 1.5, 1.9, slope=.45, k=.75)
    g.ink(d, .95)
    g.ink(f'M{x-w*.5} {y-h}h{w}', 1.5)


def temple(g):
    bush(g, 4, 57, 9, 14, 60); bush(g, 60, 57, 9, 14, 60)
    g.wash(box(14, 26, 36, 9), OCHRE, .75); g.wash(box(10, 40, 44, 16), OCHRE, .8, grad=(90, 1.2, .7))
    for x in (13, 21.5, 40.5, 49):
        d = box(x, 41, 2.6, 15); g.knock(d); g.wash(d, VERMILION, 1.05); g.ink(d, .5)
    for a, b in ((16.3, 4.6), (43.6, 4.8)):
        d = box(a, 43, b, 9); g.wash(d, BROWN, .8); g.ink(d, .45)
        g.ink(''.join(f'M{a+b*i/4:.2f} 43v9' for i in range(1, 4)) + ''.join(f'M{a} {43+9*i/5:.2f}h{b}' for i in range(1, 5)), .28)
    door = 'M25.500 56V46.500q6.500-8 13 0V56Z'
    g.wash(door, BROWN, 1.15); g.ink(door, .7); g.ink('M32 42.600V56M28.500 45v11M35.500 45v11', .4); g.dabs([(31, 50), (33, 50)], .9, GAMBOGE, 1.2, 1)
    _hip(g, 32, 41, 25, 10, 6)
    g.ink('M18 27v4M23 27v4M28 27v4M36 27v4M41 27v4M46 27v4M15.500 31.200h33', .55)
    _hip(g, 32, 26, 17, 11, 6)
    # 脊上雙龍朝日
    g.ink('M24 14.500q1-4 4-2.500 1 1.500-.5 2.500M40 14.500q-1-4-4-2.500-1 1.500.5 2.500', .7, JADE, 1.1, .2)
    sun(g, 32, 9.7, 2.6, VERMILION, 1.1); g.ink('M32 6.500V4.500M28.800 8l-1.300-1.200M35.200 8l1.300-1.200', .5, VERMILION, 1)
    for x in (9.5, 54.5):
        g.ink(f'M{x} 39.500v2.500', .4); g.wash(ell(x, 44.3, 2.1, 2.4), VERMILION, 1.15); g.ink(ell(x, 44.3, 2.1, 2.4), .45); g.ink(f'M{x} 46.700v2.800', .4, GAMBOGE, 1)
    g.wash(box(6, 56, 52, 3), STONE, .6); g.ink('M6 56h52M4 59h56M8 57.500h48', .7)


def kayak(g):
    karst(g, 30, 43, 28, 40, .9, 14); karst(g, 6, 43, 18, 22, .42, 15)
    # 海蝕拱門
    arch = 'M36 44q1-12 8-13 7 1 7.500 13Z'; g.knock(arch); g.wash(arch, WATER, .35); g.ink('M36 44q1-12 8-13 7 1 7.500 13', .7)
    water(g, -1, 65, 42, 62, k=.65, fade=True)
    hull = 'M2 49q30 8 60-3-3 9-14 11.500-20 3-34-.5Q5 55 2 49Z'
    body = 'M20 48q-1-12 4-14.500 7-1.500 9.500 3l2 12Z'
    g.knock(body); g.wash(body, GAMBOGE, 1.05); g.ink(body, .8); g.ink('M27 35.500q-1 6 0 13M23.500 40q4 1.500 9 .2', .5, BROWN, .9)
    g.knock(ell(27.6, 28.5, 4)); g.wash(ell(27.6, 28.5, 3.7, 4), OCHRE, .75); g.ink(ell(27.6, 28.5, 3.7, 4), .6)
    hat = 'M19.500 27q8.200-10.500 17 .3-8.500 2.500-17-.3Z'; g.knock(hat); g.wash(hat, GAMBOGE, .95); g.ink(hat, .7); g.ink('M28 21l-4 6.500M28 21l0 7M28 21l4.500 6.500', .3, BROWN)
    g.knock(hull); g.wash(hull, VERMILION, 1.05, grad=(90, .7, 1.3)); g.ink(hull, 1.1)
    g.ink('M6 51.500q27 6 52-2.500', .5); g.ink('M20 50.500q8-3 16 .6', 1.0)
    g.ink('M11 32.500 47 47', 1.15, BROWN, 1.1, .1, (1, 1)); g.ink('M33 38l4 5M22 38l-1-1.500', 1.4, OCHRE, .9)
    for d in ('M12 33.500q-7 .5-9-3.500 1-3.500 5-2.500 4 1.200 4 6Z', 'M46.500 46q1-3 5-2 5 2 4.500 5-4 3-8 0Z'):
        g.knock(d); g.wash(d, AZURE, 1); g.ink(d, .65)
    g.ink('M0 59q7-2 14 0t14 0 14 0 14 0M8 62q6-1.500 12 0t12 0 12 0', .6, INDIGO, .7, .8, (.2, .1))


def hat(g):
    d = 'M3.500 41.500Q20 28 32 8q12 20 28.500 33.500Q50 49 32 49T3.500 41.500Z'
    g.wash(d, GAMBOGE, .8, grad=(0, .55, 1.5), var=.5); g.wash('M32 8q12 20 28.500 33.500Q50 49 34 49Z', OCHRE, .5, var=.7, edge=.1)
    m = g.mask(d, .1)
    for i in range(1, 12):
        t = i / 12; w = 28.5 * t ** 1.08; y = 8 + 33.5 * t ** .92; b = 7.5 * t
        g.ink(f'M{32-w:.1f} {y:.1f}Q{32-w*.5:.1f} {y+b:.1f} 32 {y+b:.1f}T{32+w:.1f} {y:.1f}', .42 + .3 * (i == 6), BROWN, .85, .4)
    s = ''
    for a in np.linspace(-1, 1, 41):
        s += f'M32 8Q{32+a*11:.1f} {27+4*(1-a*a):.1f} {32+a*28.3:.1f} {41.7+7.2*(1-a*a)**.6:.1f}'
    g.ink(s, .28, BROWN, .62, .7, clip=m)
    g.ink(d, 1.3); g.ink('M3.500 41.500Q14 49 32 49T60.500 41.500', 1.1, INK, 1, .4)
    g.ink('M29.500 10.500Q32 4 34.500 10.500', 1.2)
    g.ink('M15 46.300q0 12 13.500 14.200M49 46.300q0 12-13.500 14.200', 1.0, ROUGE, 1.05, .3); g.wash(ell(32, 60.2, 2.6, 1.8), ROUGE, 1.1)
    g.ink('M29.500 60q-7-2.500-6.500 1.800 2 1.800 6.500-1.800M34.500 60q7-2.500 6.500 1.800-2 1.800-6.500-1.800', .8, ROUGE, 1.1, .2)
    for x, y, a in ((21, 34, -20), (43, 35, 20)):   # 彩繪荷花
        with g.at(x, y, .8, a):
            for k in (-50, -25, 0, 25, 50):
                with g.at(0, 0, 1, k):
                    g.wash('M0 0q-2.400-3 0-7 2.400 4 0 7Z', ROUGE, .85); g.ink('M0 0q-2.400-3 0-7 2.400 4 0 7', .3, ROUGE, .9)
            g.wash('M-6 1.500q6-2.500 12 0-6 3-12 0Z', LEAF, .9)


def _steam(g, xs, y, h=11):
    for i, x in enumerate(xs):
        g.ink(f'M{x} {y}q-3.500-{h*.25} 0-{h*.5}t0-{h*.5}', 1.1, STONE, .5, .9, (.3, .1))


def _bowl(g, x, y, w, h, c=INDIGO):
    d = f'M{x-w} {y}Q{x-w*.9} {y+h} {x-w*.42} {y+h}H{x+w*.42}Q{x+w*.9} {y+h} {x+w} {y}Q{x} {y+w*.34} {x-w} {y}Z'
    g.knock(d); g.wash(d, (226, 226, 214), .9, var=.4, grad=(0, .5, 1.6)); m = g.mask(d, .1)
    s = ''
    n = 9
    for i in range(n):
        u = -1 + 2 * (i + .5) / n
        px, py = x + u * w * .82, y + w * .2 * (1 - u * u) + h * .36
        s += f'M{px-w*.075:.2f} {py:.2f}q{w*.075:.2f}-{h*.24:.2f} {w*.15:.2f} 0-{w*.075:.2f} {h*.24:.2f}-{w*.15:.2f} 0M{px:.2f} {py-h*.17:.2f}v{h*.32:.2f}'
    g.ink(s, w * .028, c, 1, .2, clip=m)
    g.ink(f'M{x-w} {y+h*.1}Q{x} {y+w*.34+h*.12} {x+w} {y+h*.1}M{x-w*.82} {y+h*.6}Q{x} {y+w*.3+h*.62} {x+w*.82} {y+h*.6}', w * .04, c, .95, .3, clip=m)
    g.ink(f'M{x-w} {y}Q{x-w*.9} {y+h} {x-w*.42} {y+h}H{x+w*.42}Q{x+w*.9} {y+h} {x+w} {y}', w * .045)
    f = f'M{x-w*.4} {y+h}l-{w*.05} {h*.12}h{w*.9}l-{w*.05}-{h*.12}Z'; g.knock(f); g.wash(f, (226, 226, 214), .9); g.ink(f, w * .03)


def pho(g):
    top = ell(31, 33, 26, 8.2)
    _bowl(g, 31, 33, 26.5, 23)
    g.knock(top); g.wash(top, OCHRE, .7, var=.6); m = g.mask(ell(31, 33, 24.6, 7.2), .1)
    s = ''
    for i in range(34):
        x = g.r.uniform(8, 46); y = g.r.uniform(28, 37)
        s += f'M{x:.1f} {y:.1f}q{g.r.uniform(2,5):.1f}-{g.r.uniform(1,3):.1f} {g.r.uniform(6,10):.1f} {g.r.uniform(-1,1):.1f}t{g.r.uniform(4,8):.1f} {g.r.uniform(-1,1.5):.1f}'
    g.ink(s, 1.25, (244, 232, 204), .9, .1, clip=m); g.ink(s, .28, BROWN, .75, .4, clip=m)
    for x, y, a in ((18, 31.5, -12), (25, 34.5, 10), (31, 30.5, -4)):
        with g.at(x, y, 1, a):
            d = 'M-5.500 0q1.500-3.500 6-2.800t5 2.500q-2 3-6 2.600T-5.500 0Z'; g.knock(d, clip=m); g.wash(d, (176, 92, 72), .95, var=.8); g.ink(d, .5); g.ink('M-3.500 0q3-1.500 7 0M-2.500 1.200q3-1 5 0', .28, ROUGE, .9)
    for x, y in ((40, 32), (45, 34), (37, 36)):
        with g.at(x, y, 1, g.r.uniform(-40, 40)):
            g.wash('M0 0q-4-1.500-5-4 4-.5 5 4Zm0 0q0-4 3-6 2.500 3-3 6Zm0 0q3-2.500 6-1-2 3.200-6 1Z', LEAF, 1.2); g.ink('M0 0q-3-1.500-4.500-3.500M0 0q.8-3.500 2.600-5.300M0 0q3-1.400 5.300-.7', .35, (52, 92, 52))
    g.dabs([(g.r.uniform(12, 50), g.r.uniform(29, 37)) for _ in range(26)], (.9, 1.7), LEAF, 1.1, .5, clip=m)
    for x, y in ((14, 34.5), (48, 30.5), (33, 34)):
        g.wash(ell(x, y, 1.5, .9), VERMILION, 1.3); g.ink(ell(x, y, 1.5, .9), .3)
    g.ink(top, 1.0)
    g.ink('M36 30 60 7M39.500 31.500 63 12', 1.5, BROWN, 1.15, .2, (.6, 1)); g.ink('M36.500 29.700 60 7.200M40 31.200 63 12.200', .4, INK, .8)
    _steam(g, (14, 23, 32), 22, 17)


def phin(g):
    g.wash(ell(33, 58, 25, 3.4), OCHRE, .4, edge=.2, var=.8, bleed=1.5)
    sa = ell(33, 57.5, 17, 2.9); g.wash(sa, INDIGO, .55); g.ink(sa, .8)
    glass = 'M19.500 34 22.500 57h21l3-23Z'; g.knock(glass); g.wash(glass, WATER, .28, var=.6)
    cof = 'M20.900 44 22.600 56.500h20.800L45.100 44Z'; g.wash(cof, (84, 48, 30), 1.05, grad=(90, .75, 1.2), var=.4)
    mk = 'M22 52.500l.6 4.200h20.800l.6-4.200q-11 2.500-22 0Z'; g.knock(mk, amt=.9); g.wash(mk, (240, 220, 180), .9)
    g.ink(glass, .95); g.ink(ell(33, 44, 12.1, 1.5), .4); g.ink('M24.500 37.500l1.800 15M42 37l-.9 6', .8, (255, 255, 250), 0, .1)
    body = 'M21 15.500h24L43.800 32H22.200Z'; g.knock(body); g.wash(body, STONE, .8, grad=(0, .35, 1.7), var=.4); g.ink(body, 1.0)
    g.ink(''.join(f'M{x} 17.500l{(33-x)*.05:.2f} 13' for x in np.arange(23.5, 44, 1.7)), .26, INK, .55); g.ink('M21.300 19.500q12 1.500 23.500 0M22 29q11 1.500 22 0', .4)
    pl = 'M13.500 32h39l-3 2.800h-33Z'; g.knock(pl); g.wash(pl, STONE, .75, grad=(0, .5, 1.5)); g.ink(pl, .9)
    lid = 'M19 15.500q1-4.500 14-4.500t14 4.500Z'; g.knock(lid); g.wash(lid, STONE, .7, grad=(0, .4, 1.5)); g.ink(lid, .95)
    g.wash(ell(33, 8.8, 2.2, 2), INK, .8); g.ink(ell(33, 8.8, 2.2, 2), .5)
    g.ink('M45 20q8-1 7.500 4t-8.300 4', 1.2); g.ink('M33 35v3.500M33 40v1.500', .8, (84, 48, 30), 1.2, .1)
    for x, y, a in ((7, 57, 20), (11, 60, -30), (56, 58, 40), (4.5, 61, 80)):
        with g.at(x, y, 1, a):
            g.wash(ell(0, 0, 2.6, 1.7), (92, 54, 34), 1.2); g.ink('M-2.200 0q2-1 4.500 0', .4)
    _steam(g, (8, 14), 48, 14)


def vase(g):
    g.wash(ell(33, 59, 20, 2.6), OCHRE, .4, edge=.1, bleed=1.5)
    # 荷花與蓮蓬
    g.ink('M31 16Q28 9 21 6M34 16Q38 9 44 7.500M32.500 16V9', .8, LEAF, 1.2, .2)
    for a in (-60, -30, 0, 30, 60):
        with g.at(45, 9, 1, a + 18):
            g.wash('M0 0q-3-3.500 0-8.500 3 5 0 8.500Z', ROUGE, .8, grad=(90, 1.4, .5)); g.ink('M0 0q-3-3.500 0-8.500 3 5 0 8.500', .35, ROUGE, 1)
    pod = 'M15.500 5.500q5-3 10-.5-1 5-4.500 5.500-4-.5-5.500-5Z'; g.wash(pod, LEAF, 1.1); g.ink(pod, .5); g.dabs([(18.5, 5.4), (21, 5), (23.4, 5.4)], .9, INK, .9, .9)
    lf = 'M26 12q5-5.500 12-2.500-4 6-12 2.500Z'; g.wash(lf, JADE, 1); g.ink(lf, .45)
    d = 'M27 15.500h12v5c0 5.500 13 9.500 13 22 0 9.500-6.500 14-12 16H26c-5.500-2-12-6.500-12-16 0-12.500 13-16.500 13-22Z'
    g.knock(d); g.wash(d, (196, 214, 202), .95, var=.4, grad=(0, .45, 1.7)); g.wash('M40 24c5 5 12 8 12 18.500 0 9.500-6.500 14-12 16H36Q46 42 40 24Z', JADE, .5, edge=.05, var=.7)
    m = g.mask(d, .1)
    # 青花：遠山、小舟、帶飾
    for x, w, h in ((17, 11, 12), (26, 13, 17), (37, 11, 11)):
        s = f'M{x} 47Q{x+w*.15} {47-h} {x+w*.45} {47-h}T{x+w} 47Z'
        g.wash(s, INDIGO, .75, grad=(90, 1.4, .2), clip=m); g.ink(s[:-1], .6, INDIGO, 1.1, .5, clip=m)
    g.ink('M16 49.500q4-1.300 8 0t8 0 8 0 8 0M19 51.700q4-1.300 8 0t8 0 8 0', .45, INDIGO, .95, .5, clip=m)
    g.ink('M29 49q4 1.500 8 0M33 49v-4.500l2.500 3.500H33', .5, INDIGO, 1.2, clip=m)
    g.ink('M26.500 22.500q6.500 2 13 0M20.500 28.500q12.500 4 25 0M17.500 32q15.500 4.500 31 0M16.500 55q16 3.500 32 0', .6, INDIGO, 1.1, .2, clip=m)
    g.ink(''.join(f'M{x:.1f} {31.5-((x-33)/16)**2*1.9:.1f}q1-2.200 2 0t-2 0' for x in np.arange(19, 46, 3)), .42, INDIGO, 1.1, .1, clip=m)
    g.ink(''.join(f'M{x} 17v3.500' for x in np.arange(28.5, 38.5, 1.6)), .45, INDIGO, 1, .2)
    g.ink(d, 1.15); g.knock(ell(33, 15.5, 7.4, 1.7)); g.wash(ell(33, 15.5, 7.2, 1.6), INDIGO, .6); g.ink(ell(33, 15.5, 7.4, 1.7), .8)
    g.ink('M26.500 58.700h13', 1.0)


def textile(g):
    cl = 'M9 17h46v36c-3 4.500-6 4.500-9 .5-3 4.500-6.500 4.500-9.500 0-3 4.500-6.500 4.500-9.500 0-3 4.500-6.500 4.500-9.500 0-3 4-6 4-8.500-.5Z'
    g.wash(cl, INDIGO, 1.05, var=.6, grad=(90, .8, 1.25)); m = g.mask(cl, .1)
    for x in (18, 27, 36.5, 46):
        g.wash(box(x - 1.5, 17, 3, 40), INK, .35, edge=0, var=.8, clip=m)
    # 蠟染留白
    lt = (244, 238, 222)
    def lift(d, w):
        im = np.zeros((g.H, g.W, 3), np.float32); keep = g.D.copy(); g.D = im; g.ink(d, w, (20, 20, 20), 1, .1); a = np.clip(g.D[..., 0] / 1.6, 0, 1); g.D = keep * (1 - .92 * a[..., None])
    s = ''
    for i, x in enumerate(np.arange(14.5, 53, 7.2)):
        s += f'M{x} 24.500l3 4-3 4-3-4ZM{x} 26.800l1.300 1.700-1.300 1.700-1.300-1.700Z'
        s += f'M{x} 41q-3-1-2.800-3.200 1.200-1.800 2.800 0 1.600-1.800 2.800 0T{x} 41M{x} 41v3.500'
    s += 'M9 22.500h46M9 34.500h46M9 47h46' + 'M9 49.500' + 'l2.300-2 2.300 2' * 10
    lift(s, .6)
    g.wash('M9 34.800h46v2H9ZM9 20.200h46v2H9Z', VERMILION, 1, clip=m); g.wash('M9 46.200h46v1.500H9Z', GAMBOGE, 1.1, clip=m)
    g.ink(cl, 1.05)
    g.ink(''.join(f'M{x:.1f} {55+math.sin(x)*1.2:.1f}v4.500' for x in np.arange(10.5, 54, 1.9)), .42, VERMILION, 1, .3)
    rod = 'M4 10.500h56v6H4Z'; g.knock(rod); g.wash(rod, OCHRE, .95, grad=(90, .5, 1.6)); g.ink(rod, .9); g.ink('M8 12.500h47M12 14.500h42', .3, BROWN, .8, .7)
    for x in (4, 60):
        g.wash(ell(x, 13.5, 2.6, 3.8), BROWN, 1); g.ink(ell(x, 13.5, 2.6, 3.8), .7)
    g.ink('M10 10.500Q32-2 54 10.500', .8, BROWN, 1, .3); g.wash(ell(32, 4.2, 1.5), VERMILION, 1)


def spa(g):
    b = 'M6 40.500h52q-2 12-12 17H18Q8 52.500 6 40.500Z'
    for a, k, L in ((-74, .7, 24), (74, .7, 24), (-48, .85, 25), (48, .85, 25), (-23, 1, 26.5), (23, 1, 26.5), (0, 1.1, 28)):
        with g.at(32, 38, 1, a):
            d = f'M0 0q-7-{L*.45} 0-{L} 7 {L*.55} 0 {L}Z'; g.knock(d); g.wash(d, ROUGE, .75 * k, grad=(90, 1.5, .25), var=.5); g.ink(d, .65)
            g.ink(f'M0-2v-{L*.7}M-1-3q-2.600-{L*.3}-.8-{L*.62}M1-3q2.600-{L*.3}.8-{L*.62}', .24, ROUGE, .95, .5)
    g.wash(ell(32, 34.5, 4, 2.6), GAMBOGE, 1.3); g.dabs([(28 + i * 1.1, 33 - (i % 3)) for i in range(8)], .9, BROWN, 1)
    g.knock(b); g.wash(b, BROWN, .85, grad=(0, .6, 1.4)); m = g.mask(b, .1)
    g.ink(''.join(f'M{x} 41q{(32-x)*.06:.1f} 9 {(32-x)*.25:.1f} 17' for x in range(9, 57, 5)), .45, INK, .75, clip=m)
    g.ink('M8.500 47q23.500 4 47 0M12.500 52.500q19.500 3.500 39 0', .95, GAMBOGE, 1.1, .3, clip=m); g.ink('M8.500 48q23.500 4 47 0M12.500 53.500q19.500 3.500 39 0', .4, INK, .8, clip=m)
    rim = ell(32, 40.5, 26.3, 4.2); g.knock(rim); g.wash(rim, WATER, .85, var=.8); g.ink(rim, 1.05); g.ink('M14 40.500q5-1.500 10 0t10 0M34 42.500q5-1.200 9 0', .4, INDIGO, .8)
    for x, y, a in ((20, 39.5, -20), (44, 40, 15), (31, 41.8, 5)):
        with g.at(x, y, 1, a):
            g.wash('M-4 0q4-3 8 0-4 3-8 0Z', LEAF, 1.2); g.ink('M-4 0q4-3 8 0-4 3-8 0ZM-3 0h6', .3)
    g.ink(b.replace('h52', 'm52 0').replace('Z', ''), 1.05)
    _steam(g, (6, 58), 34, 15)


def museum(g):
    bush(g, 4, 56, 8, 12, 50); bush(g, 60, 56, 8, 12, 50)
    g.wash(box(9, 26, 46, 26), OCHRE, .45)
    for x in (19.5, 29.2, 39):
        window(g, x, 33, 5.6, 14, INDIGO, arch=True, bars=(2, 4))
    for x in (9.5, 15, 25.7, 35.3, 45, 50.5):
        d = f'M{x} 29.500h4V49h-4Z'; g.knock(d); g.wash(d, (240, 226, 192), 1, grad=(0, .4, 1.8)); g.ink(d, .55); g.ink(f'M{x+1.2} 30.500v17.500M{x+2.6} 30.500v17.500', .25, INK, .6)
        for y in (28, 48.6):
            c = box(x - .7, y, 5.4, 1.8); g.knock(c); g.wash(c, OCHRE, .6); g.ink(c, .45)
    ped = 'M4 24.500 32 6l28 18.500Z'; g.knock(ped); g.wash(ped, VERMILION, .75, var=.6); g.ink(ped, 1.15)
    p2 = 'M11.500 22.500 32 9.800l20.500 12.700Z'; g.knock(p2); g.wash(p2, (240, 226, 192), 1); g.ink(p2, .55)
    # 銅鼓紋
    g.wash(ell(32, 17.8, 4.4), JADE, .9); g.ink(ell(32, 17.8, 4.4), .55); g.ink(ell(32, 17.8, 2.8), .3)
    g.ink(''.join(f'M32 17.800l{2.7*math.cos(a):.2f} {2.7*math.sin(a):.2f}' for a in np.linspace(0, 6.28, 13)), .35)
    g.ink('M18 21.300q3-3 5.500 0M40.500 21.300q3-3 5.500 0', .5, JADE, 1)
    e = box(6, 24.5, 52, 3.4); g.knock(e); g.wash(e, (236, 216, 178), 1); g.ink(e, .75); g.ink(''.join(f'M{x} 25v2.500' for x in range(8, 58, 2)), .28)
    for i, (x, w) in enumerate(((7, 50), (4.5, 55), (2, 60))):
        d = box(x, 50.4 + i * 2.8, w, 2.8); g.knock(d); g.wash(d, STONE, .5 + .12 * i); g.ink(d, .6)


def cable(g):
    karst(g, 36, 57, 26, 30, .75, 23); karst(g, 0, 57, 24, 21, .55, 24)
    water(g, -1, 65, 55, 63, k=.6, fade=True)
    g.ink('M0 11.500 64 3M0 13.300 64 4.800', .75, INK, 1, .1, (1, 1))
    g.ink('M32 8.500V17M27.500 9.300 36.500 8.100', 1.5); g.wash(ell(28.5, 8, 1.8), STONE, .9); g.ink(ell(28.5, 8, 1.8), .6); g.wash(ell(35.5, 7, 1.8), STONE, .9); g.ink(ell(35.5, 7, 1.8), .6)
    b = 'M16 17h32q3.500 0 3.500 3.500V43q0 5-5 5h-29q-5 0-5-5V20.500Q12.500 17 16 17Z'
    g.knock(b); g.wash(b, VERMILION, 1.05, grad=(0, .75, 1.3), var=.5); g.ink(b, 1.2)
    for y in (20.5, 35):
        d = f'M15.500 {y}h33v9h-33Z'; g.knock(d); g.wash(d, WATER, .75, grad=(30, .3, 1.5)); g.ink(d, .7)
        g.ink(''.join(f'M{x} {y}v9' for x in (22, 28.7, 35.3, 42)), .7)
        for x in (18.7, 25.3, 32, 38.6, 45.2):
            if g.r.random() < .82:
                g.wash(ell(x, y + 4.8, 1.25, 1.4), OCHRE, .9); g.wash(f'M{x-2} {y+9}q0-3 2-3t2 3Z', [INDIGO, JADE, ROUGE, GAMBOGE][int(g.r.integers(4))], 1); g.ink(f'M{x-1.2} {y+4.300}q1.200-1.800 2.400 0', .55)
        g.ink(f'M17 {y+7.5}l4-6M37 {y+7.500}l3-5', .35, (255, 255, 255), 0)
    g.wash(box(13, 30.5, 38, 3), GAMBOGE, 1.05); g.ink('M12.700 30.500h38.600M12.700 33.500h38.600', .7); g.ink('M17 46h30', .5)
    g.ink('M54 24q2-2 3.500 0 1.500-2 3.500 0M3 27q1.500-1.500 3 0 1.500-1.500 3 0', .5)


def cave(g):
    out = 'M2 58Q3 22 18 9 32 0 46 9 61 22 62 58Z'
    g.wash(out, INDIGO, .95, var=.8, grad=(90, .8, 1.2)); g.wash(out, JADE, .5, var=.9)
    mo = 'M12 58Q13 32 22 22 32 14 42 22 51 32 52 58Z'; g.knock(mo, .8); g.wash(mo, GAMBOGE, .5, edge=.4, var=.6, grad=(90, .5, 1.3)); g.wash(ell(32, 38, 10, 12), VERMILION, .25, edge=0, bleed=4, rough=1)
    s = ''
    for _ in range(150):
        a = g.r.uniform(3.25, 6.17); q = g.r.uniform(.8, .99); x, y = 32 + 30 * q * math.cos(a), 57 + 52 * q * math.sin(a); L = g.r.uniform(1.5, 5)
        s += f'M{x:.1f} {y:.1f}q{g.r.uniform(-1,1):.1f} {L*.5:.1f} {g.r.uniform(-.6,.6):.1f} {L:.1f}'
    g.ink(s, .5, INK, .75, .8)
    for i, x in enumerate(np.arange(15, 50, 2.9)):
        t = abs(x - 32) / 20; y0 = 17.5 + 17 * t ** 2.1; L = g.r.uniform(5, 15) * (1 - .3 * t); w = g.r.uniform(1.3, 2.3)
        d = f'M{x-w:.1f} {y0:.1f}Q{x-w*.3:.1f} {y0+L*.6:.1f} {x:.1f} {y0+L:.1f}Q{x+w*.4:.1f} {y0+L*.5:.1f} {x+w:.1f} {y0:.1f}Z'
        g.knock(d); g.wash(d, OCHRE, .95, grad=(0, .5, 1.5)); g.wash(d, INDIGO, .4, grad=(90, 1.5, 0)); g.ink(d, .5); g.ink(f'M{x:.1f} {y0+1:.1f}v{L*.6:.1f}', .25, INK, .7)
    for x, h, w in ((18, 11, 3), (23, 7, 2.4), (45, 13, 3.2), (40, 7, 2.4), (48.5, 7, 2)):
        d = f'M{x-w} 53Q{x-w*.4} {53-h*.5} {x} {53-h}Q{x+w*.5} {53-h*.5} {x+w} 53Z'; g.knock(d); g.wash(d, OCHRE, 1, grad=(0, .6, 1.5)); g.ink(d, .55); g.ink(f'M{x-w*.4} {53-h*.3}h{w*.7}M{x-w*.2} {53-h*.6}h{w*.5}', .3)
    water(g, 9, 55, 51.5, 59, k=.95)
    sampan(g, 32, 56.5, .42)
    g.ink('M2 58Q3 22 18 9 32 0 46 9 61 22 62 58', 1.4, INK, .95, .8); g.ink('M12 57Q13 32 22 22 32 14 42 22 51 32 52 57', .9, INK, .9, .8)
    g.dabs([(32 + 30 * math.cos(a), 57 + 51 * math.sin(a)) for a in g.r.uniform(3.5, 5.9, 46)], (1.2, 2.8), LEAF, 1, .6); g.dabs([(32 + 29 * math.cos(a), 57 + 50 * math.sin(a)) for a in g.r.uniform(3.4, 6, 34)], (.7, 1.6), INK, .8, .6)


def gift(g):
    b = 'M9 31.500h46V57H9Z'; g.wash(b, VERMILION, 1, grad=(0, .8, 1.25)); m = g.mask(b, .1)
    s = ''
    for y in np.arange(34, 58, 5.2):
        for x in np.arange(11.5 + (int(y) % 2) * 2.6, 55, 5.4):
            s += f'M{x:.1f} {y:.1f}q1.500-2.200 3 0-1.500 2.200-3 0M{x+1.5:.1f} {y-1.6:.1f}v3.200'
    g.ink(s, .4, GAMBOGE, .0); g.ink(s, .38, BROWN, .75, .2, clip=m)
    g.ink(b, 1.1)
    l = 'M5.500 22.500h53v9h-53Z'; g.knock(l); g.wash(l, VERMILION, 1.15, grad=(90, .75, 1.3)); g.ink(l, 1.1); g.ink('M7 29.500h50', .4)
    for d in ('M28 31.500h8V57h-8Z', 'M27.500 22.500h9v9h-9Z'):
        g.knock(d); g.wash(d, GAMBOGE, 1.05, grad=(0, .8, 1.3)); g.ink(d, .65)
    g.ink('M30 32v25M34 32v25', .28, BROWN, .9)
    for sg in (1, -1):
        with g.at(32, 21.5, 1, 0, sx=sg):
            d = 'M0 0Q4-17 17-17.500 26-15 20-6.500 13-.5 0 0Z'; g.knock(d); g.wash(d, GAMBOGE, 1.05, grad=(0, 1.4, .7)); g.ink(d, .85)
            i = 'M3-2Q8-12 16-13 21-11.500 16.500-6.500 11-2.500 3-2Z'; g.wash(i, OCHRE, .85); g.ink(i, .5); g.ink('M2-2.500Q9-9 19-15M3-1.500Q11-4 20-9', .3, BROWN)
            t = 'M0 0Q5 3 11 11l-5-.5-1.500 4.500Q1 7-1 1Z'; g.knock(t); g.wash(t, GAMBOGE, 1.05); g.ink(t, .65)
    k = 'M27.500 17.500q4.500-2.500 9 0 1 4 0 7-4.500 2-9 0-1-3.500 0-7Z'; g.knock(k); g.wash(k, GAMBOGE, 1.2); g.ink(k, .8); g.ink('M30 18.500q-.6 3 0 5.500M34 18.500q.6 3 0 5.500', .35)


def dine(g):
    """路邊小店：矮桌、塑膠凳、一碗熱湯。"""
    aw = 'M3 13.500 8 5h48l5 8.500Z'; g.wash(aw, VERMILION, .95); m = g.mask(aw, .1)
    for i in range(5):
        x = 9 + i * 10; g.knock(f'M{x} 5h4.500l{(x-32)*.1:.1f} 8.500h-5Z', clip=m)
    g.ink(aw, .95); g.ink('M3 13.500q2.900 4 5.800 0t5.800 0 5.800 0 5.800 0 5.800 0 5.800 0 5.800 0 5.800 0 5.800 0 5.800 0', .8)
    for x in (13, 51):
        g.ink(f'M{x} 16v3', .5); g.wash(ell(x, 23, 3.4, 3.9), VERMILION, 1.15); g.ink(ell(x, 23, 3.4, 3.9), .6); g.ink(f'M{x-1.500} 19.300q-1.500 3.700 0 7.400M{x+1.500} 19.300q1.500 3.700 0 7.400M{x} 27v3.500', .35)
    _bowl(g, 32, 30, 11.5, 10)
    t = ell(32, 30, 11.2, 3.3); g.knock(t); g.wash(t, OCHRE, .9); g.ink(''.join(f'M{x} {y}q2-1.500 4 0t4 0' for x, y in ((23, 30), (26, 31.8), (31, 29), (32, 31), (28, 28.6))), .6, (246, 232, 200), .5); g.ink(''.join(f'M{x} {y}q2-1.500 4 0t4 0' for x, y in ((23, 30), (26, 31.8), (31, 29), (32, 31), (28, 28.6))), .28, BROWN)
    g.dabs([(g.r.uniform(24, 40), g.r.uniform(28.6, 31.6)) for _ in range(14)], (1, 1.8), LEAF, 1.2, .5); g.wash(ell(36, 29.6, 1.4, .8), VERMILION, 1.3); g.ink(t, .7)
    g.ink('M36 29 49 17.500M38.500 30 51 20', .95, BROWN, 1.1, .1, (.7, 1))
    tb = 'M10 41h44l3 4H7Z'; g.knock(tb); g.wash(tb, AZURE, .95); g.ink(tb, .9); g.wash('M7 45h50v2H7Z', INDIGO, 1); g.ink('M7 47h50', .7)
    g.ink('M12 47l-2 12M52 47l2 12M15 53h34', 1.2, INDIGO, 1.1, .1, (1, 1))
    for x, c in ((20, VERMILION), (43, GAMBOGE)):
        st = f'M{x-6} 51h12l-.8 2.500h-10.400Z'; g.knock(st); g.wash(st, c, 1.1); g.ink(st, .7)
        lg = f'M{x-4.800} 53.500 {x-6} 60h2.500l1.300-6.500ZM{x+4.800} 53.500 {x+6} 60h-2.500l-1.300-6.500Z'; g.knock(lg); g.wash(lg, c, 1.1); g.ink(lg, .55); g.ink(f'M{x-4.500} 56.500h9', .6)
    _steam(g, (26, 32), 26, 9)
    ground(g, 2, 62, 60)


def passport(g):
    bp = 'M27 9 56 4.500 60 30 31 34.500Z'; g.wash(bp, (240, 222, 180), 1); g.ink(bp, .8); g.wash('M27 9 56 4.500l.8 5L27.800 14Z', VERMILION, 1); g.ink('M48.500 6l4 25M34 18l11-1.700M34.500 21.500l9-1.400', .45); g.ink(''.join(f'M{50.5+i*1.1:.1f} {14-i*.17:.1f}l1.700 11' for i in range(6)), .35)
    b = 'M9 12.500q0-3 3-3h31q3 0 3 3V56q0 3-3 3H12q-3 0-3-3Z'; g.knock(b); g.wash(b, (44, 104, 88), 1.05, var=.55, grad=(0, 1.15, .85)); g.ink(b, 1.15); g.ink('M13.500 9.800v49', .6)
    gold = (250, 214, 120)
    def lift(d, w):
        keep = g.D.copy(); g.D = np.zeros_like(keep); g.ink(d, w, (20, 20, 20), 1, .1); a = np.clip(g.D[..., 0] / 1.5, 0, 1)[..., None]
        g.D = keep * (1 - .95 * a) + a * -np.log(np.array(gold, np.float32) / 255)
    lift(ell(29.5, 30, 10.5) + ell(29.5, 30, 4.6, 10.5) + 'M19 30h21M20.700 24.500q8.800 2.500 17.600 0M20.700 35.500q8.800-2.500 17.600 0M29.500 19.500v21', .75)
    lift('M20 47.500h19M23.500 51.500h12M22 14.500h15', 1.1)
    with g.at(43, 45, 1, -14):
        r = ell(0, 0, 9.5, 9.5); g.ink(r, 1.1, VERMILION, 1.05, .7); g.ink(ell(0, 0, 7), .5, VERMILION, 1, .7)
        with g.at(0, 0, .36, 60):
            g.wash('M0-14q3 2 3 8l14 9v4L3 3v8l4 4v2l-7-2-7 2v-2l4-4V3l-14 4V3l14-9q0-6 3-8Z', VERMILION, 1.2)


def _ear(g, x, y, s=1.0, bend=1, seed=1, k=1.0):
    """一支稻穗：莖基部 (x,y)，高約 52×s。"""
    r = np.random.default_rng(seed)
    with g.at(x, y, s, 0, sx=s * bend):
        g.ink('M0 0C1-20 4-38 17-48q6-3.500 11 2', 1.0, LEAF, 1.1 * k, .4, (1, .5)); g.ink('M0 0C1-20 4-38 17-48q6-3.500 11 2', .32, INK, .75 * k, .6)
        t = np.linspace(0, 1, 26); P = []
        for q in t:
            if q < .55:
                a = q / .55; P.append((4 + 13 * a ** 1.35 - 1.2, -33 - 15 * a))
            else:
                a = (q - .55) / .45; P.append((17 + 11 * a, -48 - 2.8 * math.sin(a * 2.3) + 3.4 * a * a))
        for i, (px, py) in enumerate(P):
            for sd in (-1, 1):
                if i > 22 and sd < 0: continue
                ang = 95 + (i / 26) * 60 * -1 + sd * r.uniform(16, 34) + (20 if i > 14 else 0)
                L = r.uniform(4.4, 5.8)
                with g.at(px, py + .4, 1, ang):
                    d = f'M0 0Q{L*.4:.1f}-1.900 {L:.1f} 0 {L*.4:.1f} 1.900 0 0Z'; g.knock(d, .1); g.wash(d, GAMBOGE, 1.05 * k, grad=(0, 1.3, .7), rough=.1); g.wash(d, OCHRE, .35 * k, rough=.1); g.ink(d, .34, BROWN, 1 * k, .2)
                    g.ink(f'M{L*.2:.1f} 0h{L*.6:.1f}', .2, BROWN, .8 * k); g.ink(f'M{L:.1f} 0q1.500-.4 3-1', .2, BROWN, .7 * k)


def rice(g):
    for d in ('M20 62Q12 40 3 30q14 7 21 31Z', 'M24 62Q34 42 52 37 38 47 29 62Z', 'M19 62Q14 50 1 49q12-3 21 12Z'):
        g.wash(d, LEAF, .9, grad=(90, .7, 1.2)); g.ink(d, .55); 
    g.ink('M21 61Q14 42 5 32M26 61Q34 46 48 39.500M20 61Q14 52 4 49.700', .3, (52, 92, 52), .9)
    _ear(g, 24, 62, .82, -1, 7, .85)
    _ear(g, 24, 62, 1.12, 1, 3)
    g.dabs([(g.r.uniform(36, 60), g.r.uniform(30, 58)) for _ in range(5)], (2, 3), GAMBOGE, .9, .45)


def suitcase(g):
    g.wash(ell(32, 59, 28, 2.6), OCHRE, .4, edge=.1, bleed=1.5)
    g.ink('M22 18v-8q0-3 3-3h14q3 0 3 3v8', 2.0, BROWN, 1.1, .2, (1, 1)); g.ink('M22 18v-8q0-3 3-3h14q3 0 3 3v8', .5, INK, .8)
    b = 'M9 17.500h46q4 0 4 4V53q0 4-4 4H9q-4 0-4-4V21.500q0-4 4-4Z'; g.knock(b); g.wash(b, OCHRE, 1.05, var=.65, grad=(90, .8, 1.3)); m = g.mask(b, .1)
    g.dabs([(g.r.uniform(6, 58), g.r.uniform(18, 56)) for _ in range(150)], (.4, 1.1), BROWN, .5, .6, clip=m); g.ink(b, 1.25)
    for x in (14, 45):
        s = box(x, 17.5, 5.5, 39.5); g.wash(s, BROWN, 1.05); g.ink(s, .6); g.ink(f'M{x+.9} 19v37M{x+4.600} 19v37', .28, (250, 230, 190), .2); k = box(x - .6, 26, 6.7, 5); g.knock(k); g.wash(k, GAMBOGE, 1.1); g.ink(k, .6); g.ink(f'M{x+2.700} 26v5', .5)
    for x, y in ((5, 17.5), (52.5, 17.5), (5, 50.5), (52.5, 50.5)):
        c = box(x, y, 6.5, 6.5); g.wash(c, BROWN, .9, clip=m); g.ink(c, .5, clip=m)
    # 旅行貼紙：石山與紅日、小船
    d = ell(32.3, 39, 9.3, 8.6); g.knock(d); g.wash(d, (246, 232, 200), 1); g.ink(d, .8); mm = g.mask(d, .1)
    g.wash(ell(36.5, 34.5, 2), VERMILION, 1.2)
    for x, w, h in ((24.5, 6, 7), (29.5, 6, 10), (35, 6, 6)):
        q = f'M{x} 43Q{x+w*.1} {43-h} {x+w*.5} {43-h}T{x+w} 43Z'; g.wash(q, JADE, 1.1, grad=(90, 1.4, .4), clip=mm); g.ink(q[:-1], .5, clip=mm)
    g.ink('M24 43.500q3-1 6 0t6 0 6 0M26 45.500q3-1 6 0t6 0', .4, INDIGO, 1, clip=mm)
    g.ink('M10 57v2.500M54 57v2.500', 2.2, INK, 1, .1, (1, 1))


def ticket(g):
    with g.at(0, 0, 1, 0):
        b2 = 'M10 12 58 8.500l1 14-48 3.500Z'; g.wash(b2, ROUGE, .7); g.ink(b2, .8)
    t = 'M4 19.500h56v10a5.500 5.500 0 0 0 0 11v11H4v-11a5.500 5.500 0 0 0 0-11Z'; g.knock(t); g.wash(t, (244, 214, 146), 1.05, var=.5); g.ink(t, 1.1); m = g.mask(t, .1)
    g.ink('M44.500 20v32', .7, BROWN, 1, .1); g.knock(''.join(ell(44.5, y, .7) for y in np.arange(22, 51, 2.6)), .05)
    i = box(9.5, 23.5, 31, 24); g.knock(i); g.wash(i, (250, 240, 214), 1); mm = g.mask(i, .1)
    with g.at(0, 0, 1):
        sun(g, 15.5, 29, 2.4, VERMILION, 1.1)
        for x, w, h in ((11, 9, 11), (17, 11, 17), (27, 12, 13)):
            q = f'M{x} 42.500Q{x+w*.08} {42.5-h} {x+w*.45} {42.5-h}T{x+w} 42.500Z'; g.knock(q); g.wash(q, JADE, 1, grad=(90, 1.3, .3)); g.wash(q, INDIGO, .55, grad=(0, .1, 1.6)); g.ink(q[:-1], .7)
            g.ink(''.join(f'M{x+w*u:.1f} {42.5-h*v:.1f}q.4 1.500 .2 3' for u, v in zip(g.r.uniform(.2, .8, 9), g.r.uniform(.35, .85, 9))), .3)
        g.wash(box(9.5, 41.5, 31, 6), WATER, .9, clip=mm); g.ink('M10 44q3-1 6 0t6 0 6 0 6 0 6 0M13 46q3-1 6 0t6 0 6 0', .4, INDIGO, .9, clip=mm)
        sampan(g, 26, 45.8, .28)
    g.ink(i, .65); g.wash(ell(52.3, 28.5, 3.6), VERMILION, .9); g.ink(ell(52.3, 28.5, 3.6), .5); g.ink('M49 36.500h7M49 39h5M49 41.500h7', .55, BROWN); g.ink(''.join(f'M{48.5+k*1.15:.1f} 44.500v4.500' for k in range(8)), .5)


def note(g):
    d = 'M12 6h29l12 12v41H12Z'; g.wash(d, (246, 230, 190), 1.05, var=.5); g.ink(d, 1.15); f = 'M41 6v12h12Z'; g.knock(f); g.wash(f, OCHRE, .8); g.ink(f, .8)
    for y in (24, 34, 44):
        b = box(17.5, y - 3.5, 6, 6); g.ink(b, .7); g.ink(f'M27.500 {y}q5-1 9 0t10 0', .9, INDIGO, .95, .7)
    g.ink('M18.500 23.500l2 2.300 5-6M18.500 33.500l2 2.300 5-6', 1.3, VERMILION, 1.1, .3); g.ink('M18 53q6-1.500 12 0', .7, INDIGO, .8)
    with g.at(41, 58, .92, 30):
        b = 'M-1.700-7V-38h3.400V-7Z'; g.knock(b); g.wash(b, OCHRE, 1.1, grad=(0, .6, 1.5)); g.ink(b, .65); h = 'M-1.900-7Q-3.500 0 0 7 3.500 0 1.900-7Z'; g.knock(h); g.wash(h, INK, 1, grad=(90, .6, 1.3)); g.ink(h, .5); g.ink('M0-38v-3.500q2-.8 2 1', .5, VERMILION, 1)


def boat(g):
    """首頁長景上會輕輕搖晃的小船。"""
    sampan(g, 32, 44, 1.15)


ICONS = dict(boat=boat, sampan=sampan_, junk=junk, oldtown=oldtown, palace=palace, plane=plane, suv=suv, stay=stay, temple=temple, kayak=kayak,
             hat=hat, pho=pho, phin=phin, vase=vase, textile=textile, spa=spa, museum=museum, cable=cable, cave=cave, gift=gift,
             dine=dine, passport=passport, rice=rice, suitcase=suitcase, ticket=ticket, note=note)
