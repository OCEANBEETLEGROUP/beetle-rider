/**
 * rs: 写真の srcset を小さい写しで足す（速さの係・12/21 夜）
 *   写しは ~/brdesign_work/1221night/perf/tools/make_rs.py が作る（public/assets/<dir>/_r/<name>-<幅>.webp と、このフォルダの rs-map.json）。
 *   元の写真と今の srcset はそのまま残し、表に写しがある物だけ小さい候補を足す。表に無い写真は今の srcset のまま（何も変わらない）。
 *   fit（箱の幅÷高さのいちばん細い値）を渡すと、横長の写真を細い箱に object-fit: cover で切って置くときに要る画素を数えて候補の w を書く
 *   （切ったあと箱の高さに足りる写しを選ばせる＝写真がぼけない）。
 *   使い方: const r = rs(src, srcset, 1); <img src={src} srcset={r} sizes="…" />
 */
import map from './rs-map.json';

type Entry = { w: number; h: number; set: [string, number, number][] };
const M = map as unknown as Record<string, Entry>;

const enc = (u: string) => u.replace(/ /g, '%20');
const dec = (u: string) => u.replace(/%20/g, ' ');
const look = (u: string): Entry | undefined => M[u] ?? M[enc(u)] ?? M[dec(u)];

export function rs(src: string | undefined, srcset?: string, fit?: number): string | undefined {
  if (!src) return srcset;
  // 今の候補（url と w）
  const cand: { u: string; w: number; h?: number }[] = [];
  for (const part of (srcset ?? '').split(/,\s+/)) {
    const m = part.trim().match(/^(\S+)\s+(\d+)w$/);
    if (m) cand.push({ u: m[1], w: +m[2], h: look(m[1]) ? Math.round((+m[2] * look(m[1])!.h) / look(m[1])!.w) : undefined });
  }
  const e0 = look(src);
  if (!cand.length) {
    if (!e0) return srcset;
    cand.push({ u: enc(src), w: e0.w, h: e0.h });
  }
  // 表にある写しを足す
  for (const c of [...cand, { u: src, w: 0 }]) {
    const e = look(c.u);
    if (!e) continue;
    for (const [u, w, h] of e.set) cand.push({ u, w, h });
  }
  if (cand.length <= 1 && !e0) return srcset;
  // w の書き方: fit があれば cover で切ったときの実の幅（min(幅, 高さ×fit)）
  const rows = new Map<string, number>();
  for (const c of cand) {
    const d = fit && c.h ? Math.min(c.w, Math.round(c.h * fit)) : c.w;
    if (!rows.has(c.u)) rows.set(c.u, d);
  }
  // 同じ w が2つあるときは、前からあるファイル（_r ではない方）を残す
  const byW = new Map<number, string>();
  [...rows.entries()].sort((a, b) => a[1] - b[1]).forEach(([u, d]) => { const o = byW.get(d); if (!o || (/\/_r\//.test(o) && !/\/_r\//.test(u))) byW.set(d, u); });
  return [...byW.entries()].sort((a, b) => a[0] - b[0]).map(([d, u]) => `${enc(u)} ${d}w`).join(', ');
}
