#!/usr/bin/env node
// 使ってはいけない写真（scripts/banned_photos.txt）が src/ で使われていたら、組み立てを止める。12/22 TAKE の2回目の指摘で作った（台帳 W71）
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const banned = readFileSync(new URL('./banned_photos.txt', import.meta.url), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
const hits = [];
const walk = d => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (/\.(astro|ts|tsx|js|mjs|css|md|json)$/.test(n) && n !== 'rs-map.json') { const t = readFileSync(p, 'utf8'); for (const b of banned) if (t.includes(b)) hits.push(`${p}: ${b}`); } } };
walk('src');
if (hits.length) { console.error('使ってはいけない写真が入っています（scripts/banned_photos.txt）。写真が要るなら TAKE に聞く:\n' + hits.join('\n')); process.exit(1); }
console.log(`banned photos: ok (${banned.length})`);
