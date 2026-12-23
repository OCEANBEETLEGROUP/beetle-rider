// 地図の字の点検（12/23 夜 TAKE「地図の漢字はやめて、やっぱり英語だけにしていいです」「ビートルライダーベースではなく、ビートルライダー」「全MAPフォント統一して」）
//   1) dist の地図（日英どちらも）に、日本語の字と BASE が残っていないか  2) 地図の部品の字体が --br-font-d だけか
//   使い方: node scripts/check_map_text.mjs   （build の後）
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const bad = []; let n = 0, pages = 0;
const MAP = /(r4-map|app-mapsvg--band|tm10|dm10|ac9-svg)/;
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) page(p); } };
const page = (p) => {
  const h = readFileSync(p, 'utf8'); pages++;
  for (const [svg, head] of h.matchAll(/<svg([^>]*)>[\s\S]*?<\/svg>/g)) {
    if (!MAP.test(head)) continue;
    for (const [, t] of svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) { n++; const s = t.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').trim(); if (/[\u3040-\u30ff\u4e00-\u9fff]|RIDER BASE/.test(s)) bad.push(`${p}: ${s}`); }
  }
};
walk('dist');
for (const f of ['chopper/RouteMap.astro', 'chopper/DestMap.astro', 'chopper/TownMap.astro', 'info/AccessMap.astro', 'map/mapband.css'])
  for (const m of readFileSync('src/components/' + f, 'utf8').matchAll(/ text[^{\n]*\{[^}]*font-family:\s*([^;]+);/g)) if (m[1].trim() !== 'var(--br-font-d)') bad.push(`${f}: 字体 ${m[1]}`);
if (!n) bad.push('地図の字が1つも見つからない');
console.log(bad.length ? 'NG\n' + bad.join('\n') : `OK ${pages} ページ・地図の字 ${n} 個`); process.exit(bad.length ? 1 : 0);
