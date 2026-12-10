/**
 * photos — トップの写真の srcset（2026-12-02・3回目の点検の直し R3-R3-08）
 *   写しは ~/brdesign_tools/maps/home/home_photos.mjs が作る（public/assets/home/ と、このフォルダの home-photos.json）。
 *   元の写真のパスを渡すと、写しと元の写真の srcset・元の幅と高さを返す。写しが無い写真（新しい記事の cover など）は src だけ＝今までと同じ
 */
import list from './home-photos.json';

type Entry = { w: number; h: number; set: [string, number][] };
const map = list as unknown as Record<string, Entry>;

export function photo(src: string): { src: string; srcset?: string; width?: number; height?: number } {
  const e = map[src];
  if (!e || !e.set.length) return { src };
  return { src, srcset: [...e.set.map(([u, w]) => `${u} ${w}w`), `${src} ${e.w}w`].join(', '), width: e.w, height: e.h };
}
