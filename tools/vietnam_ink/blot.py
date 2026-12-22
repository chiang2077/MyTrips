"""畫一團墨漬遮罩（中間實、邊緣毛），給照片現身與換日動畫用。輸出 2027vietnam/art/ink-blot.webp"""
from pathlib import Path
import numpy as np
from PIL import Image
from photo_ink import fbm, ss

N = 720
r = np.random.default_rng(21)
y, x = np.mgrid[-1:1:N * 1j, -1:1:N * 1j]
rad, ang = np.hypot(x, y), np.arctan2(y, x)
# 沿角度的指狀滲出：在圓上取雜訊，首尾才接得起來
ring = sum(np.cos(ang * k + r.uniform(0, 6.28)) * r.uniform(.4, 1) / k ** .55 for k in range(3, 60))
ring /= np.abs(ring).max()
n, f = fbm(r, N, N, 90), fbm(r, N, N, 14, 3)
edge = .88 + .055 * ring + (n - .5) * .16 + (f - .5) * .07
A = 1 - ss(rad, edge - .05, edge + .012)
A = np.maximum(A, ss(f, .70, .78) * (1 - ss(rad, .90, .99)) * .9)
A[rad > .995] = 0
Image.fromarray(np.dstack([np.zeros((N, N, 3)), A * 255]).astype('uint8'), 'RGBA').save(Path(__file__).resolve().parents[2] / '2027vietnam/art/ink-blot.webp', quality=70, alpha_quality=70, method=6)
