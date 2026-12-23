/**
 * 書き出しのあと、HTML・CSS・JS の中の /assets/….(webp|jpg|png|svg|mp4|avif) に ?v=<中身の印8字> を付ける（12/23 夜）。
 *   _headers の /assets/* は1年 immutable＝同じ名前で中身を替えると、前に見た人（TAKE も）には古い写真が出たままになる
 *   （大黒の写真で起きた: TAKE「さっき送った画像にしてって言ったけど、それ反映されてなくない？」）。中身が同じなら印も同じ＝読み直しは増えない。
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const RE = /\/assets\/[A-Za-z0-9_@.\-\/%]+?\.(?:webp|jpe?g|png|svg|mp4|avif)(?![A-Za-z0-9_?.])/g;
export default () => ({
  name: 'asset-hash',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const root = fileURLToPath(dir), memo = new Map(); let n = 0, files = 0;
      const mark = (u) => {
        if (!memo.has(u)) { const p = join(root, decodeURIComponent(u)); memo.set(u, existsSync(p) ? createHash('sha1').update(readFileSync(p)).digest('hex').slice(0, 8) : ''); }
        return memo.get(u);
      };
      const walk = (d) => { for (const f of readdirSync(d)) {
        const p = join(d, f);
        if (statSync(p).isDirectory()) { if (p !== join(root, 'assets')) walk(p); continue; }
        if (!/\.(html|css|js)$/.test(f)) continue;
        const s = readFileSync(p, 'utf8'); const o = s.replace(RE, (u) => { const v = mark(u); if (!v) return u; n++; return `${u}?v=${v}`; });
        if (o !== s) { writeFileSync(p, o); files++; }
      } };
      walk(root); logger.info(`${files} ファイル・${n} か所に印`);
    },
  },
});
