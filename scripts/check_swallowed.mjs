// 1行の中で「// 日本語の注」の後ろに処理が続いている所を探す（注が処理を飲み込む間違いが 12/23 に2回あった。換算の金額が空になった）
import { execSync } from 'node:child_process'; import { readFileSync } from 'node:fs';
const files = execSync("git ls-files -co --exclude-standard src scripts functions | grep -E '\\.(astro|ts|mjs|js)$'").toString().trim().split('\n');
const re = /(?<![:'"`\\])\/\/[^'"`]*[ぁ-んァ-ヶ一-龥][^'"`]*\s(?:if \(|const |let |return[ ;]|for \(|await |[A-Za-z_$][\w$.]*\s?=\s|[A-Za-z_$][\w$.]*\([^ぁ-ん]*\);\s*$)/;
const bad = files.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => (!/^\s*(\/\/|\*|\/\*)/.test(l) && re.test(l) ? `${f}:${i + 1} ${l.trim().slice(-140)}` : '')).filter(Boolean));
if (bad.length) { console.error('注が処理を飲み込んでいる所:\n' + bad.join('\n')); process.exit(1); }
console.log('注の飲み込み: 0');
