// TAKE が一度決めた所を黙って戻さないための点検（12/23・同じ指摘が6回目だったので組み立てのあとに必ず流す）
//  1) ヘッダーの項目が全部ある（JOURNAL が消えていた）  2) 言語ボタンは短い（JP／EN だけ）  3) 「All of Kamakura」のまとめカードを出さない
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const root = process.argv[2] ?? 'dist', bad = [];
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : p.endsWith('.html') ? [p] : []; });
const NAV = ['/chopper', '/ebike', '/spots', '/access', '/faq', '/journal'];
const text = (h) => h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
let n = 0;
for (const p of files(root)) {
  const s = readFileSync(p, 'utf8'), i = s.indexOf('<header');
  if (i < 0 || /http-equiv="refresh"/i.test(s)) continue;
  const h = s.slice(i, s.indexOf('</header>', i));
  if (!h.includes('data-loc')) continue; // 頭の無い特別なページ
  n++;
  for (const u of NAV) if (!new RegExp(`href="(/en)?${u}/?"`).test(h)) bad.push(`${p}: ヘッダーに ${u} が無い`);
  const sm = text(h.slice(h.indexOf('data-loc')).match(/<summary[\s\S]*?<\/summary>/)?.[0] ?? '');
  if (!/^(JP|EN)( ▾)?$/.test(sm)) bad.push(`${p}: 言語ボタンが長い「${sm}」`);
}
for (const p of ['index.html', 'ebike/index.html', 'spots/index.html']) for (const l of ['', 'en/']) {
  const s = text(readFileSync(join(root, l + p), 'utf8'));
  if (/鎌倉をひとまわり|All of Kamakura/i.test(s)) bad.push(`${l}${p}: まとめのカード（All of Kamakura）がある`);
}
// 4) スポットのカードは全部ページがある（W231）  5) 鎌倉高校前には「スラムダンク」と書く（W230）
for (const l of ['', 'en/']) {
  for (const p of ['index.html', 'ebike/index.html', 'spots/index.html']) if (/href="(\/en)?\/spots\/?#(?!chopper|ebike)[a-z]/.test(readFileSync(join(root, l + p), 'utf8'))) bad.push(`${l}${p}: ページの無いスポットがある`);
  for (const p of ['kamakura-kokomae/index.html', 'spots/index.html']) if (!(l ? /Slam Dunk/ : /スラムダンク/).test(text(readFileSync(join(root, l + p), 'utf8')))) bad.push(`${l}${p}: スラムダンクの字が無い`);
}
// 6) E-BIKE の返す時刻は 18:00 まで（営業時間と同じ・M57）。19:00 と書かない
for (const p of files(root)) if (/19:00/.test(text(readFileSync(p, 'utf8')))) bad.push(`${p}: 19:00 と書いてある（返すのは 18:00 まで）`);
if (!n) bad.push('ヘッダーを1つも見つけられなかった（点検が空回り）');
if (bad.length) { console.error(`TAKE の決まり: NG ${bad.length}\n` + bad.slice(0, 20).join('\n')); process.exit(1); }
console.log(`TAKE の決まり: OK ${n} ページ`);
