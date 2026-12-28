// ページの HTML から「訳す単位」を取り出し、訳を入れて戻す（U9）。元の HTML の字の位置を使うので、訳す所のほかは1字も変わらない
import { parse } from 'parse5';
import { createHash } from 'node:crypto';
const SKIP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'video', 'audio', 'iframe']);
const INLINE = new Set(['a', 'b', 'i', 'em', 'strong', 'small', 'span', 'br', 'wbr', 'sup', 'sub', 'abbr', 'code', 'time', 'u', 's', 'mark', 'svg', 'img', 'picture', 'bdi', 'kbd', 'q', 'cite', 'button']);
const ATOM = new Set(['br', 'wbr', 'svg', 'img', 'picture', 'video']);
const ATTRS = { has: (n) => ['alt', 'aria-label', 'title', 'placeholder', 'data-label', 'data-say', 'data-sub', 'data-via-sub', 'data-via', 'data-line', 'data-via-line', 'data-stop', 'data-xfer'].includes(n) || n.startsWith('data-t-') };
const META = new Set(['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description', 'og:image:alt']);
export const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;');
export const escAttr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/\u00a0/g, '&nbsp;');
const sq = (t) => t.replace(/[ \t\r\n\f]+/g, ' ');
/** 値段の数字は訳の中に入れない（値段が変わっても訳がそのまま使える）。¥28,000 → ¥{1} */
export const cut = (t) => { const v = []; return [t.replace(/¥(\d[\d,]*)/g, (_, n) => `¥{${v.push(n)}}`), v]; };
/** 英語の「¥25,000, gloves」は後ろのコンマも数字に入る。訳の側に読点・コンマがあるときは、数字の後ろのコンマを外す（「¥25,000,,」にしない・12/28） */
export const fill = (t, v) => t.replace(/\{(\d+)\}(\s?[,،、，;；.。・:：)）])?/g, (m, i, x = '') => (v[i - 1] == null ? m : (x ? v[i - 1].replace(/,$/, '') : v[i - 1]) + x));
const attr = (n, k) => n.attrs?.find((a) => a.name === k)?.value;
/** 休みの日付（ShopClosed の data-closed-d）は、開いたときに Header のスクリプトがそのページの言葉で書く。日がすぎると組み立ての字も変わるので、訳す単位に入れない（入れると、休みが終わった日から組み立てが止まる） */
const live = (n) => attr(n, 'data-closed-d') !== undefined;
export const hasWords = (t) => /[A-Za-z]{2}/.test(t.replace(/<\/?\d+\/?>/g, ''));
export const idOf = (en) => createHash('sha1').update(en).digest('base64url').replace(/[-_]/g, '').slice(0, 7);

/** 単位の一覧。{ k:'html'|'attr'|'json', key, start, end, path, tags } */
export function units(html) {
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const out = [];
  const inner = (n) => { const l = n.sourceCodeLocation; if (!l?.startTag) return null; return [l.startTag.endOffset, l.endTag ? l.endTag.startOffset : l.endOffset]; };
  const onlyInline = (n) => (n.childNodes || []).every((c) => c.nodeName === '#text' || c.nodeName === '#comment' || (INLINE.has(c.nodeName) && (ATOM.has(c.nodeName) || onlyInline(c))));
  const attrs = (n, path) => {
    for (const a of n.attrs || []) {
      let ok = ATTRS.has(a.name);
      if (n.nodeName === 'meta' && a.name === 'content') ok = META.has(attr(n, 'name') || attr(n, 'property') || '');
      if (!ok || !a.value.trim()) continue;
      const l = n.sourceCodeLocation?.attrs?.[a.name] ?? n.sourceCodeLocation?.startTag?.attrs?.[a.name];
      if (l) { const [key, y] = cut(sq(a.value).trim()); out.push({ k: 'attr', name: a.name, key, y, start: l.startOffset, end: l.endOffset, path: `${path}@${a.name}` }); }
    }
  };
  /** 段落の中のタグ（リンク・画像）の属性。タグの字と一緒に差し替えるので、位置はタグの頭から数える */
  const nested = (n, base, deep) => { const keep = out.length; attrs(n, ''); if (deep) (function g(m) { for (const x of m.childNodes || []) { if (x.attrs) attrs(x, ''); g(x); } })(n); return out.splice(keep).map((u) => ({ ...u, start: u.start - base, end: u.end - base })); };
  const mark = (n, tags) => {
    let s = '';
    for (const c of n.childNodes || []) {
      if (c.nodeName === '#text') { s += c.value.replace(/</g, '‹').replace(/>/g, '›'); continue; }
      if (c.nodeName === '#comment') continue;
      const l = c.sourceCodeLocation; const i = tags.length + 1;
      if (ATOM.has(c.nodeName) || live(c) || !l?.startTag) { tags.push({ a: html.slice(l.startOffset, l.endOffset), at: nested(c, l.startOffset, true) }); s += `<${i}/>`; }
      else { tags.push(null); const t = { o: html.slice(l.startTag.startOffset, l.startTag.endOffset), c: l.endTag ? html.slice(l.endTag.startOffset, l.endTag.endOffset) : '', at: nested(c, l.startTag.startOffset, false) }; tags[i - 1] = t; s += `<${i}>${mark(c, tags)}</${i}>`; }
    }
    return s;
  };
  const walk = (n, path) => {
    const kids = n.childNodes || [];
    const cnt = {};
    for (const c of kids) {
      if (c.nodeName === '#text' || c.nodeName === '#comment' || c.nodeName === '#documentType') continue;
      cnt[c.nodeName] = (cnt[c.nodeName] || 0) + 1;
      const p = `${path}/${c.nodeName}${cnt[c.nodeName]}`;
      attrs(c, p);
      if (c.nodeName === 'script' && attr(c, 'type') === 'application/json') { const r = inner(c); if (r) out.push({ k: 'json', key: null, start: r[0], end: r[1], path: p, raw: html.slice(...r) }); continue; }
      if (c.nodeName === 'script' && attr(c, 'type') === 'application/ld+json') { const r = inner(c); if (r) out.push({ k: 'ld', key: null, start: r[0], end: r[1], path: p, raw: html.slice(...r) }); continue; }
      if (c.nodeName === 'svg' && attr(c, 'translate') !== 'no') { svgText(c, p); continue; }
      if (SKIP.has(c.nodeName) || attr(c, 'translate') === 'no' || live(c)) continue;
      const text = (c.childNodes || []).some((x) => x.nodeName === '#text' && x.value.trim());
      if (text && onlyInline(c)) {
        const r = inner(c); if (!r) continue;
        const tags = []; const [key, y] = cut(sq(mark(c, tags)).trim());
        const raw = html.slice(...r);
        out.push({ k: 'html', key, y, start: r[0], end: r[1], path: p, tags, lead: /^\s/.test(raw) ? ' ' : '', tail: /\s$/.test(raw) ? ' ' : '' });
      } else {
        if (text) kids2(c, p);
        walk(c, p);
      }
    }
  };
  /** 図の中の字（<svg><text>）。日本語のページで英字の地名などは、いつもの決まりで英語のまま出る（W341: Beetle Run の道の図の「昼!」が29言語で英語だった） */
  const svgText = (n, path) => { const cnt = {}; for (const c of n.childNodes || []) { if (!c.sourceCodeLocation?.startTag) continue; const p = `${path}/${c.nodeName}${cnt[c.nodeName] = (cnt[c.nodeName] || 0) + 1}`; if (c.nodeName === 'text') { if ((c.childNodes || []).every((x) => x.nodeName === '#text') && inner(c)) { const [key, y] = cut(sq(c.childNodes.map((x) => x.value).join('')).trim()); if (key) { const r = inner(c); out.push({ k: 'html', key, y, start: r[0], end: r[1], path: p, tags: [], lead: '', tail: '' }); } } } else svgText(c, p); } };
  const kids2 = (c, p) => { let i = 0; for (const x of c.childNodes) if (x.nodeName === '#text' && x.value.trim()) { const l = x.sourceCodeLocation; const raw = html.slice(l.startOffset, l.endOffset); const [key, y] = cut(sq(x.value).trim().replace(/</g, '‹').replace(/>/g, '›')); out.push({ k: 'html', key, y, start: l.startOffset, end: l.endOffset, path: `${p}#${i++}`, tags: [], lead: /^\s/.test(raw) ? ' ' : '', tail: /\s$/.test(raw) ? ' ' : '' }); } };
  walk(doc, '');
  return out;
}
/** json の中の画面の言葉 */
export function jsonStrings(v, f, k = '') {
  if (typeof v === 'string') return f(v, k);
  if (Array.isArray(v)) return v.map((x) => jsonStrings(x, f, k));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([a, x]) => [a, jsonStrings(x, f, a)]));
  return v;
}
/** 訳（<1>…</1> の印つき）を HTML に戻す。印が合わなければ null */
export function render(u, tr, look = () => undefined) {
  if (u.k === 'attr') return `${u.name}="${escAttr(fill(tr, u.y))}"`;
  const tagStr = (t, raw) => { let r = raw; for (const a of [...(t.at || [])].sort((x, y) => y.start - x.start)) { const v = look(a.key); if (v) r = r.slice(0, a.start) + render(a, v) + r.slice(a.end); } return r; };
  const seen = new Set(); let bad = false;
  const s = tr.split(/(<\/?\d+\/?>)/).map((x) => {
    const m = /^<(\/?)(\d+)(\/?)>$/.exec(x);
    if (!m) return esc(fill(x, u.y).replace(/‹/g, '<').replace(/›/g, '>'));
    const t = u.tags[m[2] - 1]; if (!t) { bad = true; return ''; }
    if (m[3]) { seen.add(m[2]); if (!t.a) bad = true; return t.a === undefined ? '' : tagStr(t, t.a); }
    if (t.a !== undefined) { bad = true; return ''; }
    if (!m[1]) { seen.add(m[2]); return tagStr(t, t.o); } return t.c;
  }).join('');
  if (bad) return null;
  for (let i = 0; i < u.tags.length; i++) if (!seen.has(String(i + 1)) && !(u.tags[i].a && /^<(wbr|br)/.test(u.tags[i].a))) return null;
  return u.lead + s + u.tail;
}
