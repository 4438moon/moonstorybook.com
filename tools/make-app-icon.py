#!/usr/bin/env python3
"""새 웹앱의 홈 화면 아이콘(180·512px)을 만들고, 넣을 <head> 태그를 출력합니다.
사용: python3 tools/make-app-icon.py <앱id> <제목> <그림> [--bg 위색 아래색] [--scale 0.74] [--bottom]
  예) python3 tools/make-app-icon.py board "우리의 보드" felt-logo --bg "#fcec96" "#f4d464"
  그림은 assets/ 안의 이름(확장자 제외). 바탕색은 #rrggbb 두 개(위→아래 그라데이션).
  --bottom : 그림을 아래쪽에 붙여 아래 가장자리 밖으로 이어지게(줄기 같은 그림용)
결과: assets/icons/<앱id>-180.png, <앱id>-512.png  (Pillow 필요)"""
import sys, argparse
from PIL import Image, ImageDraw
p = argparse.ArgumentParser()
p.add_argument('id'); p.add_argument('title'); p.add_argument('art')
p.add_argument('--bg', nargs=2, default=['#faf4e6', '#f0e5cd'])
p.add_argument('--scale', type=float, default=0.74)
p.add_argument('--bottom', action='store_true')
a = p.parse_args()
S = 1024
hx = lambda h: tuple(int(h.lstrip('#')[i:i+2], 16) for i in (0, 2, 4))
c1, c2 = hx(a.bg[0]), hx(a.bg[1])
bg = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(bg)
for y in range(S):
    t = y / (S - 1)
    d.line([(0, y), (S, y)], fill=tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)) + (255,))
im = Image.open(f'assets/{a.art}.webp').convert('RGBA')
im = im.crop(im.getbbox())
k = S * a.scale / max(im.size); im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS)
y = S - im.height + int(S * .06) if a.bottom else (S - im.height) // 2 + 20
bg.alpha_composite(im, ((S - im.width) // 2, y))
for n in (180, 512):  # iOS가 모서리를 직접 둥글리므로 투명·둥근 모서리 없이 꽉 채웁니다
    bg.convert('RGB').resize((n, n), Image.LANCZOS).save(f'assets/icons/{a.id}-{n}.png', optimize=True)
print(f'''만들었습니다: assets/icons/{a.id}-180.png, {a.id}-512.png
아래 3줄을 앱의 index.html(와 privacy/index.html) <head> 안, favicon 줄 바로 아래에 넣으세요:
<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/{a.id}-180.png">
<link rel="icon" type="image/png" sizes="512x512" href="/assets/icons/{a.id}-512.png">
<meta name="apple-mobile-web-app-title" content="{a.title}">''')
