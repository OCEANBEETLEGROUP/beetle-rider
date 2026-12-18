/**
 * 値段の正（d6・仕上げの回・2026-12-18）。ページと部品は値段を直に書かず、ここから読む。
 *
 * 出どころ（作った数は無い）
 * ・OCEANBEETLE_OS/01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/BEETLE_RIDER_価格設計.md の 0章（結論）と 5-1〜5-5。
 *   🟡 TAKE 12/17 OK（「CHOPPERとE-Bikeの値段はOKです」・免責補償「この案でOK」・ガソリン「満タン（9割）です。それ以外は3000一律了解」）
 * ・入るのは、新しい予約システムとこのサイトを公開する日（価格設計 6章）。Bokun が生きている間にこのサイトを出すと、
 *   Bokun の値（4時間 ¥22,000 ほか）とずれる＝公開は予約システムと同じ日にする。
 * ・🔴 microCMS の車両の dayRidePrice（¥22,000）・multiDayPrice（¥55,000）はサイトで読まない（古い値のまま。microCMS は触らない）。
 * ・E-BIKE は据え置き（価格設計 5-3）。E-MOPED は仮の値（5-4・まだ出していない）。延長は変えない（5-5）。
 * 🔴 ¥28,000 に「/ DAY」と付けない（4時間の値。丸1日＝8時間は ¥34,000）。単位は「4 HOURS」「/ 4H」。
 */

export type PriceLang = 'ja' | 'en';

/** ¥22,000 の形にする */
export const yen = (n: number): string => `¥${n.toLocaleString('en-US')}`;

/** CHOPPER の日帰り（DAY RIDE）。区切り: 4時間まで／4.5〜6時間／6.5〜8時間（価格設計 5-1 の A） */
export const chopperDay = [
  { key: '4h', hours: 4, yen: 28000 },
  { key: '6h', hours: 6, yen: 31000 },
  { key: '8h', hours: 8, yen: 34000 },
] as const;

/** CHOPPER の連泊（MULTI-DAY・価格設計 5-2・2〜14日をその場で予約し支払いで確定）。days＝日数・yen＝合計 */
export const chopperMulti = [
  { days: 2, yen: 64000 },
  { days: 3, yen: 90000 },
  { days: 4, yen: 116000 },
  { days: 5, yen: 140000 },
  { days: 6, yen: 162000 },
  { days: 7, yen: 184000 },
  { days: 8, yen: 206000 },
  { days: 9, yen: 228000 },
  { days: 10, yen: 248000 },
  { days: 11, yen: 268000 },
  { days: 12, yen: 287000 },
  { days: 13, yen: 305000 },
  { days: 14, yen: 322000 },
] as const;

/** 1日あたり（合計 ÷ 日数・100円の位で四捨五入）。表の「1日あたり」の列に使う */
export const perDay = (m: { days: number; yen: number }): number => Math.round(m.yen / m.days / 100) * 100;

/** E-BIKE（据え置き・価格設計 5-3。i18n の ebike.plans.quick・cruise・allday と同じ数） */
export const ebikePlans = [
  { key: 'quick', hours: 2, yen: 3500 },
  { key: 'cruise', hours: 4, yen: 5000 },
  { key: 'allday', hours: 8, yen: 7500 },
] as const;

/** E-MOPED（準備中・価格設計 5-4 の仮の値＝E-BIKE に各 +¥500）。出す所が無いうちは使わない */
export const emopedPlans = [
  { key: 'quick', hours: 2, yen: 4000 },
  { key: 'cruise', hours: 4, yen: 5500 },
  { key: 'allday', hours: 8, yen: 8000 },
] as const;

/** オプション・延長・ガソリン・免責補償（価格設計 5-5） */
export const extras = {
  chopperTandem: 10000,         // タンデム（HELL FIRE・COKE・SHOGUN・RILEY・INDIGO の5台）
  chopperLatePer15min: 1250,    // 延長 15分あたり（変えない）
  chopperWaiverPerDay: 5000,    // 免責補償 1日（付けると修理代の負担 ¥0・1回 ¥300,000 まで・連泊は7日分まで・盗難は補償の外）
  chopperWaiverCap: 300000,     // 免責補償でうちが持つ修理代の上限（1回）
  chopperWaiverMaxDays: 7,      // 連泊で免責補償を取るのは7日分まで
  chopperFuelFlat: 3000,        // ガソリンがタンクの9割に届いていないときの一律
  ebikeWaiver: 1000,            // E-BIKE・E-MOPED の免責補償 1台（修理代とパンク ¥0・盗難は負担 ¥50,000 まで）
  ebikeTheftMax: 50000,         // 免責補償を付けた人の盗難の負担の上限（鍵をかけていた・鍵を返せる・警察に届けた）
  ebikeLatePer15min: 500,       // 延長 15分あたり（変えない）
} as const;

/** 時間・日数の札の字（英字は日英とも同じ。日本語の添え字は ja だけ） */
export const hoursLabel = (h: number): string => `${h} HOURS`;
export const hoursShort = (h: number): string => `${h}H`;
export const daysLabel = (d: number): string => `${d} DAYS`;
export const daysJa = (d: number): string => `${d}日`;
