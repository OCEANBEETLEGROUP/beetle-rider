#!/usr/bin/env node
// サイトに直に書いた ¥ の数字のうち、予約システムの値段（src/data/booking_prices.json）に無い額を見つける（sys-prices・2026-12-18）。
//   node scripts/check_prices.mjs        … 見つけたら 1 で終わる。コメント（/* */ と // と <!-- -->）は見ない
// 値段ではない額（イベントの参加費・修理代の上限など）は ALLOW に理由と書く。
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const bp = JSON.parse(readFileSync(join(root, 'src/data/booking_prices.json'), 'utf8'));
const ok = new Set();
for (const p of Object.values(bp.plans)) for (const r of p.rows) ok.add(r.amount);
for (const o of Object.values(bp.options)) ok.add(o.amount);
const ALLOW = new Map([
  [300000, '免責補償で修理費用を持つ上限（1回）'],
  [50000, 'E-BIKE・E-MOPED の盗難の負担の上限'],
  [17000, '15日目からの連泊の1日の額（台帳 M52・予約システムの extra_day_amount が来るまで prices.ts の決まりの額）'],
  [25000, '貸出装備品（ヘルメット）の紛失・破損の額（台帳 M53）'],
  [3000, '貸出装備品（シーシーバーバンド）の紛失・破損の額（台帳 M53）'],
]);
// ファイルごとに見ない額（イベントの参加費はレンタルの表とは別）
const ALLOW_FILE = { 'src/components/pages/AfterRunPage.astro': [32000, 5000], 'src/components/AfterRunBanner.astro': [32000] };
const files = [];
const walk = (d) => { for (const n of readdirSync(d)) { const f = join(d, n); if (statSync(f).isDirectory()) walk(f); else if (/\.(astro|ts|md|mdx|tsx|js)$/.test(n)) files.push(f); } };
walk(join(root, 'src'));
let bad = 0;
for (const f of files) {
  if (f.endsWith('booking_prices.json')) continue;
  const src = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
  src.split('\n').forEach((line, i) => {
    const code = line.replace(/(^|[^:])\/\/.*$/, '$1');
    for (const m of code.matchAll(/¥\s?(\d{1,3}(?:,\d{3})+|\d{4,})/g)) {
      const n = Number(m[1].replace(/,/g, ''));
      if (ok.has(n) || ALLOW.has(n) || (ALLOW_FILE[relative(root, f)] ?? []).includes(n)) continue;
      bad++; console.log(`${relative(root, f)}:${i + 1}  ${m[0]}  予約システムの値段に無い`);
    }
  });
}
console.log(bad ? `\n${bad} か所。値段なら src/data/prices.ts から読む形に。値段でなければ ALLOW に理由を書く` : `OK（予約システムの版 ${bp.version}）`);
process.exit(bad ? 1 : 0);
