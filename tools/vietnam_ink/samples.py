"""筆法樣張：一格一種筆法，輸出 tools/vietnam_ink/samples.webp。新增筆法時在 CELLS 補一格。"""
from pathlib import Path

from PIL import ImageFont

from xieyi import *


def _tone(g):
    for i, k in enumerate((1.2, .8, .5, .3, .15)):
        brush(g, f'M{10+i*17} 14V56', (9, 13, 6), INK, k, .3, .3)


def _wet(g):
    wet(g, ell(32, 34, 20, 17), INDIGO, .8, 3); wet(g, ell(62, 36, 20, 17), ROUGE, .7, 3)


def _drop(g):
    wet(g, ell(48, 35, 32, 21), JADE, .6, 2); drop(g, 40, 32, 9, INK, 1.0); drop(g, 62, 40, 6, INDIGO, .9)


def _lift(g):
    d = box(12, 12, 72, 46); wet(g, d, INDIGO, 1.1, .5)
    lift(g, ''.join(f'M{x} 35l8-10 8 10-8 10Z' for x in range(16, 72, 16)) + 'M12 20h72M12 50h72', 1.2)


def _hill(g):
    q = [tuple(p) for p in smooth([(6, 56), (18, 26), (32, 14), (46, 24), (58, 18), (74, 34), (90, 56)])]
    hill(g, q, [(6, 60), (90, 60)], 1.0, n=260)


def _flat(g):
    a = g.rgb(PAPER, .05)
    for m, c in g.glows: a = a * (1 - m[..., None]) + c * m[..., None]
    return a


def _cliff(g):
    E = crag([(40, -4), (38, 10), (30, 14), (31, 28), (24, 32), (27, 46), (25, 62)], .10, 8)
    cliff(g, E, 64, 5, 1, 16, [(100, 64), (100, -4)], [('M62-4L56 30 50 54', (5, 9, 3), .5)])


def _light(g):
    wet(g, box(0, 0, 96, 70), (18, 46, 42), 2.4, 0)
    light(g, lambda: [brush(g, f'M{48-w/2} {y}h{w}', (.8, 2.2, .5), INK, 1, .6, .3) for y, w in ((22, 14), (30, 24), (38, 20), (46, 34), (55, 28))], (246, 224, 170), .85)


def _snow_hill(g):
    g.add(np.clip(1.1 - g.yy / g.H, 0, 1) * (.3 + .5 * g.big) * .7, (58, 72, 88))       # 先壓天色，雪才會白
    snow_hill(g, [(-6, 60), (14, 34), (26, 40), (46, 10), (60, 28), (74, 24), (104, 60)], 66, 1.0, 11, 26, 24)


CELLS = [
    ('brush 大筆飛白', lambda g: [brush(g, f'M8 {y}Q40 {y-10} 88 {y+2}', w, INK, 1, d) for y, w, d in ((20, 10, .3), (36, 13, .7), (52, 7, 1.0))]),
    ('brush 墨分五色', _tone), ('wet 濕筆渲染', _wet), ('drop 破墨', _drop),
    ('line 斷續輪廓', lambda g: [line(g, 'M14 50C20 8 44 60 56 26S84 20 84 48', 2.4), line(g, 'M14 60Q48 52 84 60', 1.2)]),
    ('leaf 一筆葉', lambda g: [leaf(g, 12, 50, 56, -30, .36, JADE), leaf(g, 40, 56, 46, -8, .4, LEAF)]),
    ('blossoms 沒骨花', lambda g: [branch(g, 'M8 56Q40 48 86 16'), blossoms(g, ((34, 44), (54, 34), (70, 24)), ROUGE, 1.2)]),
    ('lift 蠟染留白', _lift), ('hill 皴筆山石', _hill), ('mist 淡墨托底', lambda g: [mist(g, 48, 36, 34, 18, k=.4), brush(g, 'M30 40q18-14 38-2', 8, INK, 1)]),
    ('bowl 青花碗', lambda g: [bowl(g, 48, 26, 34, 30), filling(g, 48, 26, 32, OCHRE), rim(g, 48, 26, 34)]), ('lotus 荷花', lambda g: lotus(g, 48, 54, 1.5)),
    ('wall 破墨牆／arch 拱門', lambda g: [wall(g, 'M8 14H88V60H8Z', OCHRE, .7), arch(g, 48, 60, 20, 34, trim=CREAM_)]), ('eaves 飛簷', lambda g: [eaves(g, 48, 30, 58, 14, CLAY), eaves(g, 48, 58, 82, 14, CLAY)]),
    ('tree 點葉樹', lambda g: [tree(g, 32, 62, 1.1), tree(g, 70, 62, .8, LEAF)]), ('dill 蒔蘿／beans 豆', lambda g: [dill(g, 10, 56, 50, -38), dill(g, 34, 60, 44, -62), beans(g, ((70, 48, 20), (82, 56, -30)), 1.1)]),
    ('cliff 潑墨巨岩／crag 岩緣', _cliff), ('rocks 成群小岩', lambda g: rocks(g, [(16, 52, 26, 30, .8), (36, 50, 22, 40, .9), (56, 54, 28, 34, 1), (78, 51, 24, 26, .8), (70, 62, 18, 18, 1)])),
    ('far_hill 化霧遠山', lambda g: [far_hill(g, crag([(x - w / 2, 56), (x - w * .3, 56 - h * .7), (x, 56 - h), (x + w * .3, 56 - h * .6), (x + w / 2, 56)], .08, x), 57, 26, SHADE, .3) for x, w, h in ((22, 34, 30), (50, 24, 42), (76, 32, 24))]), ('moss 崖上一叢', lambda g: moss(g, 50, 34, 15, 130)),
    ('paddies 稻浪', lambda g: paddies(g, 16, 66, 48, 2)), ('blades 稻叢', lambda g: blades(g, 66, 44, 4)),
    ('sail 紅帆／skiff 舢舨', lambda g: [sail(g, 28, 52, .8), skiff(g, 74, 54, .7)]), ('canopy 垂樹', lambda g: canopy(g, (('M92 66C86 40 70 24 30 18', 8), ('M74 30C60 34 48 36 34 40', 4)), r=9, n=40)),
    ('light 用毛筆畫光', _light),
    ('snow_hill 雪山', _snow_hill), ('snow_pine 雪壓松', lambda g: snow_pine(g, 48, 66, 62, 24, 8)),
]


def main():
    font = next((p for p in ('C:/Windows/Fonts/msjh.ttc', '/System/Library/Fonts/PingFang.ttc') if Path(p).exists()), None)
    sheet = Image.new('RGB', (4 * 300, -(-len(CELLS) // 4) * 250), PAPER)
    for i, (name, f) in enumerate(CELLS):
        g = Ink(96, 70, 5, i + 3)
        f(g)
        cell = Image.fromarray((_flat(g) * 255).astype(np.uint8)).resize((288, 210), Image.LANCZOS)
        x, y = i % 4 * 300 + 6, i // 4 * 250 + 4
        sheet.paste(cell, (x, y))
        if font:
            ImageDraw.Draw(sheet).text((x + 10, y + 208), name, fill=INK, font=ImageFont.truetype(font, 19))
    sheet.save(Path(__file__).parent / 'samples.webp', 'WEBP', quality=82, method=6)


if __name__ == '__main__':
    main()
