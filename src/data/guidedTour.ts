/**
 * 三浦 ガイドツアー（/ride-with-us/・台帳 P27・W283）の決まっている値。予約システムのプラン miura-guided-tour（migrations/next/0096）と同じ。
 *   3時間・13:00 開始・1人の料金は1つ（乗り方で変わらない）・ガイドは TSUGUMI か JOSE・鎌倉の店 → 三浦 → 鎌倉・撮影込み。
 * 値段: プランが公開になると予約システムの GET /api/v2/prices に出る＝node scripts/sync_prices.mjs のあとは booking_prices.json から読む。
 *   それまで（非公開の間）は下の控えの額。控えは M68（12/26 昼 TAKE「¥34,000」）。予約システムの price_rows も同じ額にそろえる。
 */
import BP from './booking_prices.json';
import fleet from './fleet.json';
import { TANDEM_PUBLIC, TANDEM_PATH } from '../../scripts/tandem_public.mjs';
import type { BookingTarget } from '../lib/booking';

export { TANDEM_PUBLIC, TANDEM_PATH };
export const TOUR_PLAN = 'miura-guided-tour';
export const TOUR_HOURS = 3;
export const TOUR_MEET = '12:45';   // 店に集まる時刻（15分前・乗り方の練習はこの間に。E3・12/28）
export const TOUR_START = '13:00';
export const TOUR_END = '16:00';
const KEPT_AMOUNT = 34000;   // M68（12/26 昼 TAKE）: ¥32,000 → ¥34,000
const live = (BP.plans as Record<string, { rows: { qty: number; amount: number }[] } | undefined>)[TOUR_PLAN]?.rows.find((r) => r.qty === TOUR_HOURS)?.amount;
export const tourYen: number = live ?? KEPT_AMOUNT;
/** ツアーで後ろに乗る車両。12/26 夜 TAKE「タンデム車両は以前に戻して。でもガイドプランはそのままで」＝レンタルの二人乗りは6台（fleet.json）でも、ツアーは4台のまま（予約システムの移行 0195 と同じ） */
export const TOUR_BIKES: string[] = ['shogun', 'riley', 'coke', 'hellfire'].filter((x) => fleet.some((v) => v.slug === x));
/** 予約の行き先: {予約システム}/book?class=chopper&plan=miura-guided-tour&hours=3&lang=… */
export const tourTarget = (lang: string): BookingTarget => ({ cls: 'chopper', plan: TOUR_PLAN, hours: TOUR_HOURS, lang });
