/**
 * 値段の正（段 4・方向を決める回・2026-12-15 夜・土台）。ページと部品は値段を直に書かず、ここから読む。
 *
 * 出どころ（作った数は無い）
 * ・CHOPPER の日帰り 4時間 ¥22,000 ＝ microCMS の車両の dayRidePrice（8台とも同じ）。ページは microCMS の値を先に使い、ここの値は表の並びのために持つ
 * ・CHOPPER の日帰り 6時間・8時間と、連泊 2〜14日 ＝ 今の Bokun の値（2026-12-11 に読んだ。
 *   OCEANBEETLE_OS/01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/20261211_リサーチ_サイトの中身と教育の流れ.md の 1-3 と、
 *   資料/20261212_仮の値段_予約システム.md の「今の Bokun」の列）。連泊 2日 ¥55,000 は microCMS の multiDayPrice とも同じ
 * ・E-BIKE ＝ i18n の ebike.plans.*.price と同じ数（予約のボタンの data-cv-value とも同じ）
 * ・オプション・延長 ＝ 今の FAQ の文（chopper.faq.tandem・chopper.faq.extension・ebike.faq.insurance・ebike.faq.extension）
 *
 * 🔴 入れない物: 新しい予約システムの仮の値段（6時間 ¥30,000・2日 ¥60,000・3月からの値上げ・タンデム ¥10,000・保証金）。TAKE がまだ決めていない。
 * 🔴 本番に出す前に、まとめ役が Bokun の今の値と1行ずつ照らす（Bokun の値が変わっていたらここを直す）。
 * 🔴 ¥22,000 に「/ DAY」と付けない（4時間の値。丸1日＝8時間は ¥32,000）。単位は「4 HOURS」「/ 4H」。
 */

export type PriceLang = 'ja' | 'en';

/** ¥22,000 の形にする */
export const yen = (n: number): string => `¥${n.toLocaleString('en-US')}`;

/** CHOPPER の日帰り（DAY RIDE）。Bokun の区切り: 4時間まで／4.5〜6時間／6.5〜8時間 */
export const chopperDay = [
  { key: '4h', hours: 4, yen: 22000 },
  { key: '6h', hours: 6, yen: 27000 },
  { key: '8h', hours: 8, yen: 32000 },
] as const;

/** CHOPPER の連泊（MULTI-DAY・新しい予約システムでは 2〜14日をその場で予約し支払いで確定。2026-12-17 まではリクエスト制と書いていた）。days＝日数・yen＝合計 */
export const chopperMulti = [
  { days: 2, yen: 55000 },
  { days: 3, yen: 81000 },
  { days: 4, yen: 106000 },
  { days: 5, yen: 131000 },
  { days: 6, yen: 154000 },
  { days: 7, yen: 176000 },
  { days: 8, yen: 198000 },
  { days: 9, yen: 219000 },
  { days: 10, yen: 238000 },
  { days: 11, yen: 257000 },
  { days: 12, yen: 275000 },
  { days: 13, yen: 292000 },
  { days: 14, yen: 308000 },
] as const;

/** 1日あたり（合計 ÷ 日数・100円の位で四捨五入）。表の「1日あたり」の列に使う */
export const perDay = (m: { days: number; yen: number }): number => Math.round(m.yen / m.days / 100) * 100;

/** E-BIKE（i18n の ebike.plans.quick・cruise・allday と同じ数） */
export const ebikePlans = [
  { key: 'quick', hours: 2, yen: 3500 },
  { key: 'cruise', hours: 4, yen: 5000 },
  { key: 'allday', hours: 8, yen: 7500 },
] as const;

/** オプションと延長（今の FAQ の数） */
export const extras = {
  chopperTandem: 5000,          // タンデム（一部の車両）
  chopperLatePer15min: 1250,    // 延長 15分あたり
  ebikeInsurance: 1000,         // 車両保険のオプション
  ebikeLatePer15min: 500,       // 延長 15分あたり
} as const;

/** 時間・日数の札の字（英字は日英とも同じ。日本語の添え字は ja だけ） */
export const hoursLabel = (h: number): string => `${h} HOURS`;
export const hoursShort = (h: number): string => `${h}H`;
export const daysLabel = (d: number): string => `${d} DAYS`;
export const daysJa = (d: number): string => `${d}日`;
