// 訳の点検: node scripts/i18n/check.mjs <言語> [src の名前 c01 など]  → 足りない・印がずれた・数字が変わった・長い線（ダッシュ）・日本語が混ざった・英語のまま
import { readFileSync, existsSync, readdirSync, writeFileSync } from 'node:fs';
const U = JSON.parse(readFileSync('i18n/units.json', 'utf8'));
const [, , lang, part] = process.argv; const p = `i18n/tm/${lang}.json`;
const tm = existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {};
// 係が書いた i18n/parts/<言語>/*.tsv（id<TAB>訳）を i18n/tm/<言語>.json にまとめる
const dir = `i18n/parts/${lang}`;
if (existsSync(dir)) { for (const f of readdirSync(dir).filter((x) => x.endsWith('.tsv')).sort()) for (const l of readFileSync(`${dir}/${f}`, 'utf8').split('\n')) { const i = l.indexOf('\t'); if (i > 0) { const id = l.slice(0, i).trim(); if (U[id]) tm[id] = l.slice(i + 1).trim().normalize('NFC'); else console.log(f, '知らない id', id); } } writeFileSync(p, JSON.stringify(Object.fromEntries(Object.keys(U).filter((k) => tm[k]).map((k) => [k, tm[k]])), null, 0).replace(/","/g, '",\n"')); }
const ids = part ? readFileSync(`i18n/src/${part}.tsv`, 'utf8').trim().split('\n').map((l) => l.split('\t')[0]) : Object.keys(U);
// 英語が字で書いた数（two gas stations など）は、訳では数字で書いてよい。英語の数字は全部残っていること
const digs = (x) => x.replace(/<\/?\d+\/?>|\{\w+\}/g, '').match(/\d+(?:[.,:]\d+)*/g) || [];
const wordNum = (t, e) => /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|twenty|thirty|forty|fifty)\b/i.test(e) && digs(e).every((x) => digs(t).includes(x));
const marks = (s) => (s.match(/<\/?\d+\/?>|\{\w+\}/g) || []).sort().join(' '); // 月の名前がある文は、数字の月（6 月）にしてよい
const MON = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/;
const numOk = (t, e) => { const a = nums(t).split(' '), b = nums(e).split(' '); if (a.join() === b.join()) return true; if (!MON.test(e)) return false; for (const x of b) { const i = a.indexOf(x); if (i < 0) return !x; a.splice(i, 1); } return a.every((x) => +x >= 1 && +x <= 12); };
const nums = (s) => (s.replace(/<\/?\d+\/?>|\{\w+\}/g, ' ').match(/\d+/g) || []).sort().join(' ');
let bad = 0, same = 0; const say = (id, w) => { bad++; if (bad <= 60) console.log(id, w, '|', U[id].en.slice(0, 90), '→', (tm[id] || '').slice(0, 110)); };
for (const id of ids) {
  const t = tm[id], e = U[id].en;
  if (typeof t !== 'string' || !t.trim()) { say(id, 'まだ'); continue; }
  if (marks(t) !== marks(e)) say(id, '印がずれた');
  else if (!numOk(t, e) && !(/\b(AM|PM|a\.m|p\.m)/i.test(e)) && !wordNum(t, e)) say(id, '数字');
  if (/[—–]/.test(t) && !/[—–]/.test(e)) say(id, 'ダッシュ');
  if (/[ぁ-んァ-ヶ]/.test(t) && !/[ぁ-んァ-ヶ]/.test(e)) say(id, '日本語');
  if (t === e) same++;
}
console.log(`${lang}${part ? ' ' + part : ''}: ${ids.length} 件・直す所 ${bad}・英語と同じ ${same}`);
process.exit(bad ? 1 : 0);
