import { getVehicles } from './microcms';

export type MenuVehicle = { slug: string; name: string };

// ヘッダーのメニューに出す車両（車両ページがある＝公開中で hidden 以外）。ビルド中は1回だけ取りに行く。
let cache: Promise<MenuVehicle[]> | null = null;

export function getMenuVehicles(): Promise<MenuVehicle[]> {
  cache ??= getVehicles()
    .then((r) =>
      r.contents
        .filter((v) => !v.closedAt && (v.status?.[0] || 'active') !== 'hidden')
        .map((v) => ({ slug: v.slug, name: v.name })),
    )
    .catch(() => []);
  return cache;
}
