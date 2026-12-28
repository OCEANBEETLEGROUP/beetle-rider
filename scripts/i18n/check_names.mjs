// 点検: 「日本語のページで英語の所は、どの言語でも英語。日本語の所は、その国の言葉」（W332・12/27 TAKE）。組むたびに走り、1件でもあれば止まる
//  1) 訳の中: 日本語の文で英字の乗り物の名前・札（E-BIKE・E-MOPED・CHOPPER・8 HOURS・Online Store など）が、訳でも同じ英字か
//  2) 出来上がったページ: 日本語と英語のページで同じ字の所（メニュー・タイトル・飛び先・仕様の表）が、どの言語でもその英語のままか
//  3) 並ぶ仲間の混ざり: 日本語のページでは日本語なのに、訳が無くて英語が残っている所が無いか
//  4) 話しかけ方: 言語ごとに1つ（ドイツ語 du・フランス語 vous など。規約のページだけは別・W341）
//  決まりの表: OCEANBEETLE_OS の 01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/BEETLE_RIDER_言葉の使い分け.md
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { units, hasWords, idOf } from './core.mjs';
import { LANGS, EN_ONLY } from './langs.mjs';
import { toneBad } from './tone.mjs';
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : f === 'index.html' ? [p] : []; });
const TM = Object.fromEntries(LANGS.map((l) => [l.code, read(`i18n/tm/${l.code}.json`)])), live = read('i18n/live.json'), U = read('i18n/units.json');
const bad = new Map(), add = (s) => bad.set(s, (bad.get(s) ?? 0) + 1);
const flat = (s) => s.replace(/[\u2060\u200e\u200f\u2066-\u2069]/g, '').replace(/\u2011/g, '-').replace(/\u00a0/g, ' ');
const bare = (s) => flat(s).replace(/<\/?\d+\/?>/g, '').replace(/↖/g, '↗').replace(/\s+(?=↗)/g, '').replace(/\s+/g, ' ').trim();
const JA = /[\u3040-\u30ff\u3400-\u9fff]/;

// ── 1) 訳の中の英字
const WORDS = /E-BIKE|E-MOPED|CHOPPER|LICENSE CHECK|Online Store|WORLDWIDE SHIPPING|Motorcycle Sales|Custom Parts|\d+ (?:HOURS|DAYS)|ON GOOGLE|ROUTE GUIDE|RIDER TIPS|CULTURE/g;
for (const k of live) {
  const u = U[k]; if (!u) continue;
  const en = bare(u.en).toLowerCase(), want = [...new Set(bare(u.ja ?? '').match(WORDS) ?? [])].filter((w) => w === 'LICENSE CHECK' || en.includes(w.toLowerCase()));
  const native = /e.?バイク|電動|電気/.test(u.ja ?? '');
  for (const L of LANGS) {
    const t = TM[L.code][k]; if (!t) continue; const s = bare(t);
    for (const w of want) if (!s.includes(w)) add(`${L.code} ${k}: 日本語では「${w}」なのに、訳は「${s.slice(0, 70)}」`);
    if (!native && /(?<![\w@./-])[eE]-(?:[bB]ike|[mM]oped)s?(?![\w./])/.test(s) && !/E-bike/.test(u.ja ?? '')) add(`${L.code} ${k}: 乗り物の名前が大文字でない「${s.slice(0, 70)}」`);
  }
}
// ── 4) 話しかけ方
const LEGAL = ['important', 'privacy', 'tokushoho'];
for (const k of live) { if (!U[k] || U[k].p.every((p) => LEGAL.includes(p))) continue; for (const L of LANGS) { const w = toneBad(L.code, TM[L.code][k] ?? ''); if (w) add(`${L.code} ${k}: 話しかけ方がほかの文と違う「${w}」: ${bare(TM[L.code][k]).slice(0, 70)}`); } }
// ── 2)・3) 出来上がったページを、日本語・英語のページと同じ場所で比べる
const SKIP = new RegExp(`^(${EN_ONLY.join('|')})/`);
let n = 0, same = 0;
for (const f of files('dist/en')) {
  const pg = f.slice(8), jf = `dist/${pg}`; if (SKIP.test(pg) || !existsSync(jf)) continue;
  const get = (p) => units(readFileSync(p, 'utf8')).filter((u) => u.k === 'html' && hasWords(u.key));
  const ja = new Map(get(jf).map((u) => [u.path, bare(u.key)])), en = get(f), jaAll = new Set(ja.values());
  const keep = en.filter((u) => ja.get(u.path) === bare(u.key)).map((u) => bare(u.key)), only = en.filter((u) => ja.has(u.path) && JA.test(ja.get(u.path)) && !jaAll.has(bare(u.key)));
  for (const L of LANGS) {
    const lf = `dist/${L.code}/${pg}`; if (!existsSync(lf)) continue; n++;
    const w2 = readFileSync(lf, 'utf8').match(/.{0,20}¥\d[\d,]*,[\u2066\u2069]?\s?[,،、，;；.。・）)].{0,10}/)?.[0]; if (w2) add(`${L.code} ${pg}: 値段のコンマが重なっている「${w2}」`); // 「¥25,000,,」（12/28）
    const have = new Map(); for (const u of get(lf)) { const b = bare(u.key).replace(/←/g, '→'); have.set(b, (have.get(b) ?? 0) + 1); }
    const need = new Map(); for (const k of keep) need.set(k, (need.get(k) ?? 0) + 1);
    for (const [k, c] of need) { same += c; if ((have.get(k) ?? 0) < c) add(`${L.code} ${pg}: 日本語のページでは英語の「${k.slice(0, 50)}」が、英語のまま出ていない`); }
    for (const u of only) if (TM[L.code][idOf(u.key)] === undefined && /[a-z]{3}/.test(u.key)) add(`${L.code} ${pg}: 日本語では「${ja.get(u.path).slice(0, 24)}」なのに英語が残っている「${bare(u.key).slice(0, 50)}」`);
  }
}
if (bad.size) { for (const [s, c] of [...bad].slice(0, +(process.env.NAMES_MAX ?? 60))) console.error(`  ${s}${c > 1 ? `（${c} か所）` : ''}`); console.error(`言葉の決まりと違う所: ${bad.size} 件`); process.exit(1); }
console.log(`言葉の決まりと違う所: 0 件（${LANGS.length} 言語・${n} 枚・英語のままの所 ${same} か所）`);
