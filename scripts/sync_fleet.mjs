#!/usr/bin/env node
// 車両の写真とスペックの控えを予約システムから写す（W221・12/23 夜）。大元は管理画面の「プランと車両 → 車両 → 写真・スペック」。
// 組み立てのときはサイトが直接読む（src/lib/fleet.ts）。ここで写す src/data/fleet.json は、読めなかったときの控えと、FAQ などのタンデムの車両の名前に使う。
//   使い方: node scripts/sync_fleet.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const base = process.env.BOOKING_API ?? readFileSync(here('../src/lib/booking.ts'), 'utf8').match(/export const BOOKING_BASE_URL: string = '([^']+)'/)?.[1];
if (!base || base === 'bokun') { console.error('予約システムの URL が分からない'); process.exit(2); }
const res = await fetch(`${base.replace(/\/+$/, '')}/api/v2/fleet`);
const d = res.ok ? await res.json() : null;
if (!d?.ok || !d.vehicles?.length) { console.error(`読めなかった: ${res.status}`); process.exit(1); }
writeFileSync(here('../src/data/fleet.json'), JSON.stringify(d.vehicles, null, 1) + '\n');
console.log(`src/data/fleet.json に ${d.vehicles.length}台を書いた（タンデム: ${d.vehicles.filter((v) => v.tandem_ok).map((v) => v.name).join('・')}）`);
