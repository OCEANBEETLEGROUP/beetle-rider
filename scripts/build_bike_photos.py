#!/usr/bin/env python3
"""車両の写真を元の写真（Drive）から作る（12/23 夜・TAKE「他の車両画像も画質荒いから、使うならドライブのしゃしんから」）。
使い方: python3 -I scripts/build_bike_photos.py <元の写真のフォルダ（中に one/ indigo/ …）>
出力: public/assets/bikes/<slug>-<n>@480|960|1280|1920.webp（n=1 が表紙）と <slug>-og.jpg、src/data/bikePhotos.json（枚数と比）
元の置き場所: 会社の Drive OB_BEETLERIDER/CHOPPER/レンタル車両写真（one_update・indigo_update・hellfire・Newseat_Coke・新車両ハープん＝VISION・Shogun_newseat・Miles）。RILEY は microCMS の 3500px"""
import json, os, sys
from PIL import Image, ImageOps
SRC = sys.argv[1]; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public/assets/bikes'); os.makedirs(OUT, exist_ok=True)
D = lambda *n: [f'DSCF{x}_1_1' for x in n]; I = lambda *n: [f'IMG_{x}_1' for x in n]; A = lambda *n: [f'674A{x}' for x in n]
PICK = {
    'one': D(5212, 5194, 5205, 5198, 5196, 5195, 5203, 5189, 5199, 5192),
    'indigo': I(4312, 4319, 4327, 4314, 4324, 4323, 4316),
    'hellfire': A(5832, 5833, 5839, 5836),
    'coke': I(3715, 3717, 3721, 3719, 3725),
    'vision': A(9978, 9992, 9994, 9984, 9988, 9981, 9985, 9995),
    'shogun': [x + '_1' for x in I(3453, 3446, 3452, 3449, 3445)],
    'miles': A(8931, 8933, 8923, 8830),
    'riley': ['riley_1', 'riley_2', 'riley_3', 'riley_4'],
}
meta = {}
for slug, names in PICK.items():
    for k, nm in enumerate(names, 1):
        im = ImageOps.exif_transpose(Image.open(f'{SRC}/{slug}/{nm}.jpg')).convert('RGB')
        assert im.width > im.height, (slug, nm, '縦の写真は使わない')
        for w, q in ((480, 82), (960, 84), (1280, 82), (1920, 82)):
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f'{OUT}/{slug}-{k}@{w}.webp', quality=q, method=6)
        if k == 1:
            ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(.5, .62)).save(f'{OUT}/{slug}-og.jpg', quality=86)
    meta[slug] = len(names)
json.dump(meta, open(os.path.join(ROOT, 'src/data/bikePhotos.json'), 'w'), indent=1); print(meta)
