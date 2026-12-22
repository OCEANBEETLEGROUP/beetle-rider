// d9（12/22 夜・段0・0-8）: 設計書 3 章で名前を挙げた写真を webp にして public/assets/d9/ に置く。
//   node scripts/d9_photos.mjs [元の写真のフォルダ（既定 ~/brdesign_work/1222night/photos）]
//   ・スマホ用 幅 800（<名前>.webp）・PC 用 幅 1600（<名前>@1600.webp）。質 78 前後で、スマホ用が 150KB を超えたら質を下げる
//   ・E-BIKE の切り抜き（ebike_moped の 0008・0007・0005）は先に scripts/d9_lift.swift（macOS の Vision で背景を外す）で PNG にしてから、透過の webp に
//       swiftc -O scripts/d9_lift.swift -o /tmp/d9_lift && /tmp/d9_lift <元.jpg> <出.png>
//   ・🔴 scripts/banned_photos.txt の写真は使わない（ここで止める）
import sharp from 'sharp';
import { readFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = fileURLToPath(new URL('..', import.meta.url));
const SRC = process.argv[2] || join(homedir(), 'brdesign_work/1222night/photos');
const OUT = join(root, 'public/assets/d9');
const banned = readFileSync(join(root, 'scripts/banned_photos.txt'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

const DEST = ['hak_lake', 'hak_torii', 'hak_mtn', 'eno_sunset', 'coast_sunset', 'fuji_snow', 'fuji_sunrise', 'fuji_a', 'fuji_road2', 'fuji_bike', 'night_elev', 'night_hwy', 'night_trail', 'kama_daibutsu', 'kama_sea', 'kama_enoden', 'izu_beach', 'izu_cliff', 'izu_rock', 'moto_road', 'moto_mtn'];
const STORE = ['674A2928', '674A2933', '674A2937', '674A2940', '674A2943', '674A2944', '674A2951'];
const CUT = ['0008', '0007', '0005'];

async function out(input, dir, name, { alpha = false } = {}) {
  if (banned.some((b) => name.includes(b) || input.includes(b))) throw new Error(`使ってはいけない写真: ${name}`);
  mkdirSync(join(OUT, dir), { recursive: true });
  for (const [w, suf] of [[800, ''], [1600, '@1600']]) {
    const f = join(OUT, dir, `${name}${suf}.webp`);
    let q = 78;
    for (;;) {
      await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: q, alphaQuality: 90, effort: 5 }).toFile(f);
      const kb = statSync(f).size / 1024;
      if (suf || kb <= 150 || q <= 60) { console.log(`${dir}/${name}${suf}.webp ${kb.toFixed(0)}KB q${q}`); break; }
      q -= 6;
    }
  }
}
for (const n of DEST) await out(join(SRC, 'destinations', `${n}.jpg`), 'dest', n);
for (const n of STORE) await out(join(SRC, 'store', `${n}.jpg`), 'store', n);
for (const n of CUT) {
  const png = join(SRC, '_cut', `cut_${n}.png`);
  if (!existsSync(png)) { console.log(`切り抜きが無い: ${png}（d9_lift.swift で作る）`); continue; }
  await out(png, 'ebike', `ebike_${n}`, { alpha: true });
}
