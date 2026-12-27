/**
 * 車両の写真とスペック（W221・12/23 夜・TAKE「管理画面の車両リソースページで、チョッパーの画像を入れられるように。CMS化するってこと。チョッパーのスペックと画像を」）。
 * 大元は予約システムの管理画面（プランと車両 → 車両 → 写真・スペック）。組み立てのときに GET {予約システム}/api/v2/fleet を1回だけ読む。
 * 読めなければ控え src/data/fleet.json（node scripts/sync_fleet.mjs で写す）。開いたときの差し替えは src/scripts/fleetLive.ts
 */
import snapshot from '../data/fleet.json';
import { BOOKING_BASE_URL } from './booking';

export type FleetPhoto = { id: string; width: number; height: number; src: { w: number; url: string }[] };
export type FleetVehicle = {
  slug: string; name: string; tandem_ok: boolean; status: 'active' | 'maintenance'; rev: string;
  /** W330: いまの整備の終わり（unix 秒）。止まるのはここまでで、先の日は予約できる */
  broken_until?: number | null;
  base: string | null; engine: string | null; transmission: string | null; fuel_tank: string | null; tires: string | null;
  frame: 'rigid' | 'suspension'; builder: string | null; painter: string | null;
  tall: FleetPhoto | null; photos: FleetPhoto[];
};
const g = globalThis as { __brFleet?: Promise<FleetVehicle[]> };
export function getFleet(): Promise<FleetVehicle[]> {
  return (g.__brFleet ??= (async () => {
    try {
      if (BOOKING_BASE_URL !== 'bokun') {
        const r = await fetch(`${BOOKING_BASE_URL}/api/v2/fleet`, { signal: AbortSignal.timeout(8000) });
        const d = (await r.json()) as { ok: boolean; vehicles: FleetVehicle[] };
        if (r.ok && d.ok && d.vehicles.length) return d.vehicles;
      }
    } catch (e) { console.warn(`[fleet] 予約システムから読めないので控え（src/data/fleet.json）を使う: ${String((e as Error)?.message ?? e)}`); }
    return snapshot as FleetVehicle[];
  })());
}
/** 写真の srcset（webp のサイトのファイルも、管理画面から上げた写真も同じ形） */
export const fleetSet = (p: FleetPhoto): string => p.src.map((s) => `${s.url} ${s.w}w`).join(', ');
export const fleetLarge = (p: FleetPhoto): string => p.src[p.src.length - 1].url;
