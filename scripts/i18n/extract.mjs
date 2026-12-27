// 訳す言葉の一覧を作る: dist の英語のページから単位を取り出し、同じ所の日本語を横に付ける → i18n/units.json と 係に渡す i18n/src/*.tsv
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { units, hasWords, idOf, jsonStrings, cut } from './core.mjs';
import { EN_ONLY, LANGS } from './langs.mjs';
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : f === 'index.html' ? [p] : []; });
const jaSet = new Set(), jaBy = {};
for (const f of [...files('dist'), ...(existsSync('dist/404.html') ? ['dist/404.html'] : [])]) if (!f.startsWith('dist/en/') && !LANGS.some((l) => f.startsWith(`dist/${l.code}/`))) { const m = {}; for (const u of units(readFileSync(f, 'utf8'))) { if (u.key) { jaSet.add(u.key); m[u.path] = u.key; } else if (u.k === 'json') jsonStrings(JSON.parse(u.raw), (s) => { jaSet.add(s); return s; }); } jaBy[f.replace(/^dist\//, '')] = m; }
const all = new Map();
// 日本語のページでも同じ英語の所（PRICE. など）は、どの言語でも英語のまま
const add = (key, page, ja) => { if (!key || !hasWords(key) || (jaSet.has(key) && (!ja || ja === key))) return; const id = idOf(key); const o = all.get(id); if (o) { if (o.en !== key) throw new Error('id がぶつかった ' + id); if (!o.p.includes(page)) o.p.push(page); if (!o.ja && ja) o.ja = ja; } else all.set(id, { en: key, ja: ja && ja !== key ? ja : undefined, p: [page] }); };
const order = ['', 'ebike', 'chopper', 'access', 'faq', 'spots', 'ebike-rules', 'chopper/ride-guide'];
const en = files('dist/en').map((f) => f.slice(8, -11).replace(/\/$/, '')).filter((p) => !EN_ONLY.includes(p)).sort((a, b) => { const r = (x) => { const i = order.indexOf(x); return i >= 0 ? i : x.startsWith('journal') ? 99 : x.startsWith('chopper/') ? 20 : 50; }; return r(a) - r(b) || a.localeCompare(b); });
for (const p of en) {
  const f = `dist/en/${p ? p + '/' : ''}index.html`; const ja = jaBy[`${p ? p + '/' : ''}index.html`] || {};
  for (const u of units(readFileSync(f, 'utf8'))) {
    if (u.k === 'json') jsonStrings(JSON.parse(u.raw), (s, k) => { if (/ /.test(s) && !/^\/|https?:|\.(webp|jpg|png)/.test(s)) add(s, p, undefined); return s; });
    else if (u.key) { add(u.key, p, ja[u.path]); for (const t of u.tags || []) for (const a of t.at || []) add(a.key, p); }
  }
}
// W341: 構造化データ（検索に出る説明）だけにある文。ページの中の文（段落・その続き）で引ける物は足さない
const bald = (t) => t.replace(/<\/?\d+\/?>/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, '');
const known = new Set([...all.values()].map((o) => bald(o.en)));
const found = (v) => known.has(bald(cut(v)[0])) || [...v.matchAll(/[.!?] (?=[A-Z])/g)].some((m) => known.has(bald(cut(v.slice(0, m.index + 1))[0])) && found(v.slice(m.index + 2)));
const ldOf = (f) => (existsSync(f) ? units(readFileSync(f, 'utf8')).filter((u) => u.k === 'ld') : []).map((u) => { const a = []; jsonStrings(JSON.parse(u.raw), (v) => (a.push(v), v)); return a; });
for (const p of en) { const q = `${p ? p + '/' : ''}index.html`, J = ldOf(`dist/${q}`); ldOf(`dist/en/${q}`).forEach((a, i) => a.forEach((v, k) => { if (J[i]?.length === a.length && J[i][k] !== v && /[a-z]{2,} [a-z]{2,} [a-z]{2,}/.test(v) && !found(v)) add(cut(v)[0], p, cut(J[i][k])[0]); })); }
const g = {}; for (const [id, o] of all) g[id] = { en: o.en, ...(o.ja ? { ja: o.ja } : {}), p: o.p.slice(0, 3), ...(o.p.every((x) => x.startsWith('journal')) ? { j: 1 } : {}) };
// W340・W341（12/28）: npm run build の最後に --check で走る。いまのページに出る文で、29言語のどれかに訳が無い物が1つでもあれば止まる（前は英語のまま黙って出ていた）
if (process.argv.includes('--check')) {
  const TM = LANGS.map((l) => [l.code, existsSync(`i18n/tm/${l.code}.json`) ? JSON.parse(readFileSync(`i18n/tm/${l.code}.json`, 'utf8')) : {}]);
  const bad = [];
  for (const [id, o] of Object.entries(g)) { const no = TM.filter(([, t]) => !t[id]?.trim()).map(([c]) => c); if (no.length) bad.push(`${id}「${o.en.slice(0, 70)}」（/${o.p[0]}/）: ${no.length === LANGS.length ? '29言語ぜんぶ' : no.join(' ')}`); }
  // ページそのものが欠けていないか
  for (const p of en) for (const [c] of TM) if (!existsSync(`dist/${c}/${p ? p + '/' : ''}index.html`)) bad.push(`/${c}/${p}/ のページが無い`);
  // 構造化データ（検索に出る質問と答えなど）: 日本語のページで日本語の文が、英語のまま残っていないか
  for (const p of en) { const q = `${p ? p + '/' : ''}index.html`, E = ldOf(`dist/en/${q}`), J = ldOf(`dist/${q}`); for (const [c] of TM) ldOf(`dist/${c}/${q}`).forEach((a, i) => a.forEach((v, k) => { if (v === E[i]?.[k] && J[i]?.length === E[i].length && J[i][k] !== v && /[a-z]{2,} [a-z]{2,} [a-z]{2,}/.test(v)) bad.push(`${c} /${p}/ の構造化データが英語のまま「${v.slice(0, 70)}」`); })); }
  if (bad.length) { for (const b of bad.slice(0, +(process.env.LANG_MAX ?? 60))) console.error('  ' + b); console.error(`31言語にそろっていない所: ${bad.length} 件。node scripts/i18n/extract.mjs --delta <名前> で一覧を出し、29言語の訳を入れてから組み直す`); process.exit(1); }
  console.log(`31言語にそろっていない所: 0 件（文 ${Object.keys(g).length}・英語のページ ${en.length} 枚・${LANGS.length} 言語）`); process.exit(0);
}
mkdirSync('i18n/src', { recursive: true });
const di = process.argv.indexOf('--delta');
writeFileSync('i18n/live.json', JSON.stringify(Object.keys(g)));   // いまの画面に出ている文の id
const old = di > 0 && existsSync('i18n/units.json') ? JSON.parse(readFileSync('i18n/units.json', 'utf8')) : {};   // 訳している途中の係が前の id で点検できるように残す
writeFileSync('i18n/units.json', JSON.stringify({ ...old, ...g }, null, 0).replace(/\},"/g, '},\n"'));
const rows = (j) => Object.entries(g).filter(([, o]) => !!o.j === j).map(([id, o]) => `${id}\t${o.en}\t${o.ja || ''}`);
const wc = (r) => r.reduce((n, x) => n + x.split('\t')[1].split(' ').length, 0);
const put = (pre, r, size) => { let c = [], n = 0, i = 1; const flush = () => { if (c.length) writeFileSync(`i18n/src/${pre}${String(i++).padStart(2, '0')}.tsv`, c.join('\n') + '\n'); c = []; n = 0; }; for (const x of r) { c.push(x); n += x.split('\t')[1].split(' ').length; if (n > size) flush(); } flush(); return i - 1; };
// --delta: はじめの訳のあとに英語が変わった・増えた分だけを i18n/src/<名前>.tsv に出す（まだどの src にも無い id）。例 node scripts/i18n/extract.mjs --delta d01
if (di > 0) {
  const name = process.argv[di + 1] || 'd01', have = new Set(readdirSync('i18n/src').filter((f) => f !== `${name}.tsv`).flatMap((f) => readFileSync('i18n/src/' + f, 'utf8').split('\n').map((l) => l.split('\t')[0])));
  const r = Object.entries(g).filter(([id]) => !have.has(id)).map(([id, o]) => `${id}\t${o.en}\t${o.ja || ''}`);
  writeFileSync(`i18n/src/${name}.tsv`, r.join('\n') + '\n'); console.log(`足りない訳 ${r.length} → i18n/src/${name}.tsv`); process.exit(0);
}
for (const f of readdirSync('i18n/src')) if (/^[cj]\d+\.tsv$/.test(f)) rmSync('i18n/src/' + f);
const A = rows(false), B = rows(true);
console.log('本体', A.length, '語', wc(A), 'ファイル', put('c', A, 1600), '／ 読みもの', B.length, '語', wc(B), 'ファイル', put('j', B, 1600), '／ 日本語つき', Object.values(g).filter((o) => o.ja).length);
