"""重畫越南頁的水墨圖。用法：python tools/vietnam_ink/build.py [名稱…]（不給名稱＝全部）。
輸出到 2027vietnam/art/；同一份程式每次畫出來都一樣。"""
import sys
import time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).parent))
OUT = Path(__file__).resolve().parents[2] / '2027vietnam' / 'art'


def draw(job):
    kind, name = job
    from ink import Ink
    if kind == 'icon':
        from icons import ICONS
        g = Ink(64, 64, 10, sum(map(ord, name)), 2)
        ICONS[name](g)
        g.save(OUT / f'icon-{name}.webp', (224, 224), quality=82)
    else:
        from scenes import SCENES, BANDS, melt
        if kind == 'scene':
            g = Ink(320, 180, 5, sum(map(ord, name)))
            SCENES[name](g)
            melt(g)
            g.save(OUT / f'scene-{name}.webp', (960, 540), (255, 251, 242), 80)
        else:
            BANDS[name](OUT / f'band-{name}.webp')
    return name


def main():
    T = time.time()
    from icons import ICONS
    jobs = [('icon', n) for n in ICONS]
    try:
        from scenes import SCENES, BANDS
        jobs += [('scene', n) for n in SCENES] + [('band', n) for n in BANDS]
    except ImportError:
        pass
    want = set(sys.argv[1:])
    jobs = [j for j in jobs if not want or j[1] in want or j[0] in want]
    OUT.mkdir(exist_ok=True)
    with ProcessPoolExecutor(6) as ex:
        fs = {n: ex.submit(draw, n) for n in jobs}
        for n, f in fs.items():
            try:
                f.result()
            except Exception as e:
                print('失敗', n, type(e).__name__, e)
    print('完成', len(jobs), '張，', round(time.time() - T), '秒')


if __name__ == '__main__':
    main()
