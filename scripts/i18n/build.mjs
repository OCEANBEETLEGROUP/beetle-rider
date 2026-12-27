// 29言語のページを作る（U9）: dist/en/** を読み、i18n/tm/<言語>.json の訳を入れて dist/<言語>/** に書く。訳が無い所は英語のまま（ページは欠けない）
//   npm run build の最後に動く。訳の一覧は scripts/i18n/extract.mjs、訳の点検は scripts/i18n/check.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { units, idOf, render, jsonStrings, cut, fill } from './core.mjs';
import { LANGS, EN_ONLY } from './langs.mjs';
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : f === 'index.html' ? [p] : []; });
const pages = files('dist/en').map((f) => f.slice(8)).filter((f) => !EN_ONLY.includes(f.split('/')[0]));
// W332（12/27 TAKE「日本語ページでも英語の部分はどの言語でも英語にして。これが新ルール」）: 日本語のページの同じ場所が英語と同じ字なら、訳があっても英語のまま出す（メニューの大きい字・タイトル・飛び先・仕様の表など）
const jaFile = (f) => (f === '404/index.html' ? 'dist/404.html' : 'dist/' + f);   // 無いページの画面（W341）: 日本語は dist/404.html
const jaAt = (f) => new Map(existsSync(jaFile(f)) ? units(readFileSync(jaFile(f), 'utf8')).filter((u) => u.k === 'html').map((u) => [u.path, u.key]) : []);
const src = pages.map((f) => { const html = readFileSync('dist/en/' + f, 'utf8'), ja = jaAt(f); return { f, html, us: units(html).sort((a, b) => a.start - b.start).map((u) => Object.assign(u, { asis: u.k === 'html' && (u.key === 'Israel' || ja.get(u.path) === u.key) })) }; });   // Israel＝国の名前の流れる帯は、どの言語も英語でそろえる
// 構造化データ（FAQ の答えなど）は印の無い字だけなので、太字や改行のある文は字だけで引けるようにする（引けないと英語のまま残っていた・12/25 夜）
const bald = (t) => t.replace(/<\/?\d+\/?>/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, '');
const byText = new Map(); for (const pg of src) for (const u of pg.us) if (u.k === 'html' && u.tags?.length) byText.set(bald(u.key), u.key);
const only = process.argv[2]?.split(',');
const enOnly = new RegExp(`^(${EN_ONLY.join('|')})(/|$)`);
const smap = [];
for (const L of LANGS) {
  if (only && !only.includes(L.code)) continue;
  const f = `i18n/tm/${L.code}.json`; const tm = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
  const look = (key, u) => { let t = u?.asis && u.key === key ? undefined : tm[idOf(key)]; const h = /^(<1>\d+<\/1> HOURS)<2>/.exec(key), tag = h && t && /<2>.*<\/2>/.exec(t); if (tag) t = h[1] + tag[0];   // 時間のカードの「8 HOURS」は、どの言語でも同じ形（札だけ訳す）
    return t && L.rtl ? t.replace(/→/g, '←').replace(/↗/g, '↖').replace(/[+＋]?\s?¥\s?[\d,]+(?:\+)?/g, '\u2066$&\u2069') : t; };   // 「¥3,500」が「3,500¥」に並び替わらないように囲む
  // 右から左の言語の中の英語（PRICE. など訳さない言葉）: 終わりの「.」が頭に飛ばないように、左から右のひとまとまりにする
  const ltr = (u) => (u.k === 'html' && /[A-Za-z]/.test(u.key) ? (u.tags.length ? (u.tags.some((t) => t.a) ? null : `<bdi dir="ltr">${render(u, u.key, look)}</bdi>`) : `\u200e${render(u, u.key).trim()}\u200e`) : null);
  const path = (p) => (enOnly.test(p) ? null : `/${L.code}/${p}`);   // p＝/en/ の後ろ
  const str = (v) => { if (/^\/en\//.test(v)) return path(v.slice(4)) ?? v; const [k, y] = cut(v); const t = look(k); return t ? fill(t, y) : v; };
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  // 構造化データの答え: ページでは段落ごとに分かれている文が1つにつながっているので、そのまま無ければ文の切れ目で分けて引く
  const seg = (v) => { const one = seg1(v); if (one) return one;
    for (const m of [...v.matchAll(/[.!?] (?=[A-Z])/g)].reverse()) { const a = seg1(v.slice(0, m.index + 1)); if (a) { const b = seg(v.slice(m.index + 2)); if (b) return `${a} ${b}`; } } return null; };
  const seg1 = (v) => { const [k, y] = cut(v); const t = look(k) ?? look(byText.get(bald(k)) ?? ''); return t ? strip(fill(t.replace(/<\d+\/>/g, ' '), y)) : null; };
  let miss = 0;
  for (const pg of src) {
    let out = '', at = 0;
    for (const u of pg.us) {
      if (u.start < at) continue;
      let r = null;
      if (u.k === 'json') r = JSON.stringify(jsonStrings(JSON.parse(u.raw), (v) => str(v))).replace(/</g, '\\u003c');
      else if (u.k === 'ld') r = JSON.stringify(jsonStrings(JSON.parse(u.raw), (v) => { if (v.startsWith('https://beetlerider.com/en/')) return 'https://beetlerider.com' + (path(v.slice(27)) ?? v.slice(23)); return seg(v) ?? v; })).replace(/</g, '\\u003c');
      else { const t = look(u.key, u); r = t ? render(u, t, look) : u.tags?.some((x) => x.at?.length) ? render(u, u.key, look) : null; if (t && r === null) miss++; if (L.rtl && !t) r = ltr(u) ?? r; }
      if (r === null) continue;
      out += pg.html.slice(at, u.start) + r; at = u.end;
    }
    out += pg.html.slice(at);
    // 右から左の言語: 金額（¥3,500・+¥10,000・¥64,000+）を左から右の字として囲む（訳の後から数字が入る所も含めて、最後にまとめて）
    if (L.rtl) out = out.split(/(<(?:script|style)\b[\s\S]*?<\/(?:script|style)>)/).map((x, i) => (i % 2 ? x : x.replace(/>([^<]*¥[^<]*)</g, (m, t) => '>' + t.replace(/[\u2066\u2069]/g, '').replace(/[+＋]?¥\s?[\d,]+\+?/g, '\u2066$&\u2069') + '<'))).join('');
    if (L.rtl) out = out.replace(/>\s*→\s*</g, '>←<').replace(/>\s*↗\s*</g, '>↖<');
    if (L.rtl) out = out.replace(/<bdi dir="ltr">(?:(?!<\/bdi>).)*<\/bdi>/gs, (m) => m.replace(/←/g, '→').replace(/↖/g, '↗'));   // 英字だけの名前は左から右に組むので、矢印も英語と同じ向き
    out = out.replace(/<html lang="en"/, `<html lang="${L.tag}" data-tr${L.jl ? ' data-jl' : ''}${L.rtl ? ' dir="rtl"' : ''}`)
      .replace(/<(a|area|form|button)\b[^>]*>/g, (tag) => tag.replace(/ (href|action|data-src)="(https:\/\/beetlerider\.com)?\/en\/([^"?#]*)([^"]*)"/g, (m, k, o, p, q) => (/[?&;]lang=/.test(q) || path(p) === null ? m : ` ${k}="${o || ''}${path(p)}${q}"`))
        .replace(/(\/(?:book|manage)(?:\/|\?)[^"]*?lang=)en\b/g, `$1${L.book}`).replace(/ lang="en"(?=[^>]*(?:bokunButton|d9-bar__pick))/, ''))
      .replace(/(<link rel="canonical" href="https:\/\/beetlerider\.com)\/en\//, `$1/${L.code}/`)
      .replace(/(<meta property="og:url" content="https:\/\/beetlerider\.com)\/en\//, `$1/${L.code}/`)
      .replace(/(<meta property="og:locale" content=")en_US/, `$1${L.og}`)
      .replace(/<details[^>]*data-loc[\s\S]*?<\/details>/g, (d) => d.replace(/aria-label="Language: [^"]*"/, `aria-label="Language: ${L.name}"`).replace(/(<span class="d9-loc__s"[^>]*>)EN(<)/, `$1${L.s}$2`).replace(/ aria-current="true"/, '').replace(`data-c="${L.code}"`, `data-c="${L.code}" aria-current="true"`));
    const o = `dist/${L.code}/${pg.f}`; mkdirSync(dirname(o), { recursive: true }); out = out.replace(/(<(script|style)\b[\s\S]*?<\/\2>)|>([^<]*\+¥[^<]*)(?=<)/g, (m, sc, t, x) => (sc ? m : '>' + x.replace(/\+¥/g, '+\u2060¥')));   // 「+」と「¥10,000」が2行に割れない印（12/27）
    // 中国語は字の間ならどこでも折れるので、「60 分｜鐘」「但需｜要」と言葉の途中で折れる。よく出る単位と言葉の中だけ、折れない印（U+2060）を入れる（本文だけ・題や説明の属性には入れない）
    if (L.code.startsWith('zh')) { const b = out.indexOf('<body'); out = out.slice(0, b) + out.slice(b).replace(/(<(script|style|textarea|option)\b[\s\S]*?<\/\2>)|>([^<]+)(?=<)/g, (m, sc, t, x) => (sc ? m : '>' + x.replace(/(?<=\d ?)(分鐘|分钟|小時|小时)|但需要|不需要|鐮倉站|镰仓站/g, (w) => [...w].join('\u2060')))); }
    writeFileSync(o, out);
    if (!/name="robots" content="noindex/.test(out)) smap.push(`https://beetlerider.com/${L.code}/${pg.f.replace(/index\.html$/, '')}`);
  }
  if (miss) console.log(`  ${L.code}: 印が合わない訳 ${miss}（英語のまま出した）`);
}
// W341: 無いページの画面を言語ごとに（Cloudflare Pages は、いちばん近い上の 404.html を返す）
for (const c of ['en', ...LANGS.map((l) => l.code)]) { const f = `dist/${c}/404/index.html`; if (existsSync(f)) copyFileSync(f, `dist/${c}/404.html`); else throw new Error(`${f} が無い`); }
if (!only) {
  const d = new Date().toISOString();
  writeFileSync('dist/sitemap-langs.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${smap.map((u) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('')}</urlset>`);
  const i = readFileSync('dist/sitemap-index.xml', 'utf8'); if (!i.includes('sitemap-langs')) writeFileSync('dist/sitemap-index.xml', i.replace('</sitemapindex>', `<sitemap><loc>https://beetlerider.com/sitemap-langs.xml</loc><lastmod>${d}</lastmod></sitemap></sitemapindex>`));
}
console.log(`29言語のページ: ${smap.length} 枚`);
