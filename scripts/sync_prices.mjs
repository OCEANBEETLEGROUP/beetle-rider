#!/usr/bin/env node
// 値段を予約システムから写す（sys-prices・2026-12-18）。サイトの値段の正は予約システム（beetle-rider-booking）の D1 だけ。
// GET {予約システム}/api/v2/prices を読み、src/data/booking_prices.json に書く。ページと部品は src/data/prices.ts から読む。
//   使い方: node scripts/sync_prices.mjs            … src/lib/booking.ts の BOOKING_BASE_URL から読む
//           BOOKING_API=https://… node scripts/sync_prices.mjs
//           node scripts/sync_prices.mjs --check    … 写した値と今の予約システムが同じかだけ見る（違えば 1 で終わる）
// 公開の日: BOOKING_BASE_URL を本番の予約システムにしたら、これを流してから組み立てる（値が変わったらコミット）
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const OUT = here('../src/data/booking_prices.json');
let base = process.env.BOOKING_API;
if (!base) {
  const m = readFileSync(here('../src/lib/booking.ts'), 'utf8').match(/export const BOOKING_BASE_URL: string = '([^']+)'/);
  base = m?.[1];
}
if (!base || base === 'bokun') {
  console.error('予約システムの URL が分からない（BOOKING_BASE_URL が bokun か無い）。BOOKING_API=… を付けて流してください');
  process.exit(2);
}
const res = await fetch(`${base.replace(/\/+$/, '')}/api/v2/prices`, { headers: { accept: 'application/json' } });
if (!res.ok) { console.error(`読めなかった: ${res.status}`); process.exit(1); }
const body = await res.json();
if (!body?.ok || !Array.isArray(body.plans)) { console.error('形が違う'); process.exit(1); }
const keep = {
  source: `${base.replace(/\/+$/, '')}/api/v2/prices`,
  version: body.version,
  plans: Object.fromEntries(body.plans.map((p) => [p.id, { unit: p.unit, rows: p.rows.map((r) => ({ qty: r.qty, amount: r.amount })) }])),
  options: Object.fromEntries(body.options.map((o) => [o.id, { price_type: o.price_type, amount: o.amount, max_days: o.max_days ?? null }])),
  rules: body.rules ?? [],
};
let before = null;
try { before = JSON.parse(readFileSync(OUT, 'utf8')); } catch { /* 初めて */ }
const same = before && JSON.stringify({ ...before, source: '' }) === JSON.stringify({ ...keep, source: '' });
if (process.argv.includes('--check')) {
  console.log(same ? `同じ（${keep.version}）` : `違う: 写した ${before?.version ?? 'なし'} ／ 予約システム ${keep.version}。node scripts/sync_prices.mjs で写す`);
  process.exit(same ? 0 : 1);
}
writeFileSync(OUT, JSON.stringify(keep, null, 2) + '\n');
console.log(same ? `変わらず（${keep.version}）` : `写した（${before?.version ?? 'なし'} → ${keep.version}）: ${OUT}`);
