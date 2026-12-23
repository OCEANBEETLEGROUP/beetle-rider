/**
 * タンデム（二人乗り）できる車両（台帳 W24・P22 → W221・12/23 夜）。大元は予約システムの管理画面の「タンデム」の切り替え。
 * ここは控え src/data/fleet.json（node scripts/sync_fleet.mjs で写す）を読む。車両のカードは開いたときに今の設定に差し替わる（src/scripts/fleetLive.ts）。
 * 値段の +¥10,000 は prices.ts の extras.chopperTandem
 */
import fleet from './fleet.json';
const ok = fleet.filter((v) => v.tandem_ok);
export const isTandem = (slug?: string): boolean => !!slug && ok.some((v) => v.slug === slug);
export const tandemCount = ok.length;
export const tandemNames = ok.map((v) => v.name).join('・');
export const tandemNamesEn = ok.map((v) => v.name).join(', ').replace(/, ([^,]+)$/, ' and $1');
export const tandemCountEn = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][ok.length] ?? String(ok.length);
