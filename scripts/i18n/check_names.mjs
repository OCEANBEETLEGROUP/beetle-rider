// 点検: 1つの言語の中で、英字と母国語が混ざっていないか（W327・12/27 TAKE「韓国語だとチョッパー韓国語E-BIKE英語みたいにバラバラ」）。組むたびに走り、1件でもあれば止まる
//  1) 文・ボタン・メニューの中の乗り物の名前が、その言語の決まり（i18n/terms.tsv）どおりか   2) 横や縦に並ぶ仲間の中で、訳した物と英語のままの物が混ざっていないか
//  3) 出来上がったメニュー・フッター・飛び先に英語の言葉が残っていないか
//  決まりの表: OCEANBEETLE_OS の 01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/BEETLE_RIDER_言葉の使い分け.md
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { units, hasWords, idOf } from './core.mjs';
import { LANGS, EN_ONLY } from './langs.mjs';
import { named, TERMS, NAV, TABS, isNav, isTab } from './terms.mjs';
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : f === 'index.html' ? [p] : []; });
const TM = Object.fromEntries(LANGS.map((l) => [l.code, read(`i18n/tm/${l.code}.json`)])), live = read('i18n/live.json'), U = read('i18n/units.json');
const bad = new Map(), add = (s) => bad.set(s, (bad.get(s) ?? 0) + 1);

// ── 1) 文の中の乗り物の名前
const LABEL = new Set(['LOjWOmJ', 'GGFfhp9', 'QUgy6Sj', 'PMyTM4v', '8LeKtaV', 'JAxfvx4']);            // それだけで出る英字の札（E-BIKE など）
const CHIP = new Set(['q1u09nA', 'Q2MHkyx', 'MwgqQL3', 'dFFDLK8', 'dVVpyUB', '0P10jzB', 'MzulMlA', 'a94p1qE']); // 頭に英字の札が付く行。札のうしろの文だけ見る
const KEEP = new Set(['AZAIJeZ']);                                                                  // "Japanese chopper" という検索の言葉の説明
const SEO_ZH = (k) => U[k].en.includes('｜') || ['WRH1T7h', 'NTNOrE0', 'kBwA365'].includes(k);           // 中国語の検索用の題と説明は 電動自行車 を残す
const LATIN_EV = /e-?bike|e-?moped/i, CH = /chopper/i, CAPS = /E-BIKES?|E-MOPEDS?|CHOPPERS?/;
const scriptOf = (T) => !/[a-z]/i.test(T.chopper);
for (const L of LANGS) {
  const T = TERMS[L.code]; if (!T) { add(`${L.code}: i18n/terms.tsv に行が無い`); continue; }
  for (const h of Object.keys(TERMS.ko)) if (!T[h]) add(`${L.code}: terms.tsv の ${h} が空`);
  const loan = LATIN_EV.test(T.ebike), zh = L.code.startsWith('zh');
  for (const k of live) {
    let t = TM[L.code][k]; if (!t || LABEL.has(k) || KEEP.has(k)) continue;
    t = t.replace(/\u2060/g, '').replace(/\u2011/g, '-').replace(/@\w+/g, ''); if (CHIP.has(k)) t = t.replace(/^\s*<1>.*?<\/1>/, '');
    let ng = false;
    if (!loan) ng = LATIN_EV.test(t) || (scriptOf(T) && CH.test(t));
    else if (zh) ng = (CAPS.test(t) || /[电電][动動](自行车|自行車|腳踏車|辅助|輔助|單車|轻便|輕型)/.test(t)) && !SEO_ZH(k);
    else if (L.code !== 'tr' || !/e-moped|e-bisiklet/i.test(t)) ng = CAPS.test(t) && /\p{Ll}{3}/u.test(t.replace(/<\/?\d+\/?>|\{\w+\}/g, '').replace(CAPS, ''));
    if (L.code === 'tr') ng = /e-?bike/i.test(t);
    if (ng) add(`${L.code} ${k}: 乗り物の名前が決まりと違う「${t.slice(0, 80)}」`);
  }
}
// 会社のメニューの3つと車両の札は、その言語の言葉（英語のままの訳が入っていたら止める）
for (const L of LANGS) for (const [k, u] of Object.entries(U)) {
  const m = /^(Online Store|Motorcycle Sales|Custom Parts)<1>|PASSENGER OK/.exec(u.en), t = TM[L.code][k]; if (!m || !t) continue;
  if ((t === u.en && !(L.code === 'fil' && m[1])) || /PASSENGER OK|WORLDWIDE SHIPPING|^Motorcycle Sales/.test(t) || (t.startsWith('Custom Parts<') && L.code !== 'fil') || (m[1] === 'Online Store' && t.split('<')[0] !== TERMS[L.code].store)) add(`${L.code} ${k}: 英語のままの札「${t.slice(0, 60)}」`);
}
// ── 2) 並ぶ仲間の中の混ざり。英語のままでよいのは、飾りの大きい英語・商品名・型番・時間・国の名前だけ
const OK = /^(CHOPPER|E-BIKE|E-MOPED|DAY RIDE|QUICK RIDE|CRUISE RIDE|MULTI-DAY|ALL DAY|Meta Glasses|ETC|USA|UK|UAE|THINK YOU CAN|NO LICENSE\. JUST RIDE\.|1 OF 1\. YOUR MACHINE AWAITS\.|CHOPPER RULES\.|Evolution Sportster|BEETLE RIDER.*|OCEANBEETLE.*|@.*|'\d\d XLH?\d.*|F\d\din\/R\d\din|(<1>)?\d+(<\/1>)? (HOURS|DAYS)|¥\{1\} \/ \d DAYS|\d+<1>KM(\/H)?<\/1>)$/;
const isCountry = (u) => /^(\p{Lu}[\p{L}]+)( \p{Lu}\p{L}+)?$/u.test(u.key) && /\/(li|span)\d+$/.test(u.path);
const SKIP = new RegExp(`^dist/en/(${EN_ONLY.join('|')})/`); // 英語だけのページ
for (const f of files('dist/en')) {
  if (SKIP.test(f)) continue;
  const pg = f.slice(8), us = units(readFileSync(f, 'utf8')).filter((u) => u.k === 'html' && hasWords(u.key)), g = new Map();
  us.forEach((u, n) => { const s = u.path.split('/'); s.forEach((x, i) => { if (!/^(a|li|button|tr|th|div|section|span|h3|h2)\d+$/.test(x)) return; const p = [...s]; p[i] = x.replace(/\d+$/, '*'); const k = p.join('/'); (g.get(k) ?? g.set(k, []).get(k)).push(n); }); });
  const groups = [...g.values()].filter((v) => v.length > 1);
  for (const L of LANGS) {
    const tr = us.map((u) => (named(L, u, pg, TM[L.code]) ?? TM[L.code][idOf(u.key)]) !== undefined);
    for (const v of groups) if (v.some((n) => tr[n])) for (const n of v) if (!tr[n] && !OK.test(us[n].key) && !isCountry(us[n])) add(`${L.code} ${pg}: 並びの中でここだけ英語「${us[n].key.slice(0, 60)}」`);
  }
}
// ── 3) 出来上がったページ
let n = 0;
for (const L of LANGS) for (const f of files(`dist/${L.code}`)) {
  n++;
  for (const u of units(readFileSync(f, 'utf8'))) {
    if (u.k !== 'html') continue;
    const s = u.key.replace(/<\d+\/?>.*$/, '').replace(/[\u200e\u200f\u2066-\u2069]/g, '').trim();
    const want = isNav(u.path) && !['CHOPPER', 'E-BIKE', 'E-MOPED'].includes(s) ? NAV[s] : isTab(u.path) ? TABS[s] : undefined;
    if (want && TERMS[L.code][want].toLowerCase() !== s.toLowerCase()) add(`${L.code}: メニューか飛び先に英語が残っている「${s}」`);
  }
}
if (bad.size) { for (const [s, c] of [...bad].slice(0, 60)) console.error(`  ${s}${c > 1 ? `（${c} か所）` : ''}`); console.error(`言葉の混ざり: ${bad.size} 件`); process.exit(1); }
console.log(`言葉の混ざり: 0 件（${LANGS.length} 言語・${n} 枚）`);
