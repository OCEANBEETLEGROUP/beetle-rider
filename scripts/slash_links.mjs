/**
 * 書き出しのあと、サイトの中のリンクの末尾に / を付ける（12/25 夜・サイトの点検）。
 *   ページの正しい URL は /faq/ の形（canonical・hreflang・サイトマップ）。/faq だと Cloudflare が /faq/ へ 1 回転送する＝押すたびに 1 往復遅い・同じページの中の #… でも読み直しになる。
 *   dist にそのページがある物だけ（予約の画面・画像・外のリンクは触らない）。29言語のページは、このあと build.mjs が英語のページから作る。
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
export default () => ({
  name: 'slash-links',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const root = fileURLToPath(dir), memo = new Map(); let n = 0;
      const page = (p) => { if (!memo.has(p)) memo.set(p, existsSync(join(root, p, 'index.html'))); return memo.get(p); };
      const walk = (d) => { for (const f of readdirSync(d)) {
        const p = join(d, f);
        if (statSync(p).isDirectory()) { if (p !== join(root, 'assets')) walk(p); continue; }
        if (!f.endsWith('.html')) continue;
        const s = readFileSync(p, 'utf8');
        const o = s.replace(/(<(?:a|area)\b[^>]*? href=")(\/[^"?#]*[^"?#/])(?=["?#])/g, (m, a, u) => (page(u) ? (n++, `${a}${u}/`) : m));
        if (o !== s) writeFileSync(p, o);
      } };
      walk(root); logger.info(`${n} か所の末尾に /`);
    },
  },
});
