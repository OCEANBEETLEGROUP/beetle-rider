import { getVehicles } from './microcms';

export type MenuVehicle = { slug: string; name: string; img: string; imgW?: number; imgH?: number };

// ヘッダーのメニューに出す車両（車両ページがある＝公開中で hidden 以外）。ビルド中は1回だけ取りに行く。
// 写真は車両の一覧（ChopperPage）と同じ取り方（?w=800&q=80・幅 800）＝作り直しのときに取り直さない
let cache: Promise<MenuVehicle[]> | null = null;

export function getMenuVehicles(): Promise<MenuVehicle[]> {
  cache ??= getVehicles()
    .then((r) =>
      r.contents
        .filter((v) => !v.closedAt && (v.status?.[0] || 'active') !== 'hidden')
        .map((v) => ({ slug: v.slug, name: v.name, img: v.thumbnail.url + '?w=800&q=80', imgW: v.thumbnail.width, imgH: v.thumbnail.height })),
    )
    .catch(() => []);
  return cache;
}
