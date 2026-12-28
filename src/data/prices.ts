/**
 * 値段の正（sys-prices・2026-12-18 に作り直した）。ページと部品は値段を直に書かず、ここから読む。
 *
 * 🔴 値段の元は予約システム（beetle-rider-booking）の D1 だけ。ここは src/data/booking_prices.json（予約システムの
 *    GET /api/v2/prices を scripts/sync_prices.mjs で写した物）から組み立てる。数字をこのファイルやページに書かない。
 *    予約の値段とサイトの値段がずれないようにするため（台帳 M・価格設計 0 章）。値段を変えるのは予約システムの管理画面か seed。
 * 🔴 公開の日: src/lib/booking.ts の BOOKING_BASE_URL を本番にしたら `node scripts/sync_prices.mjs` → 組み立て。
 *    `node scripts/check_prices.mjs` がページに残った ¥ の数字のうち、予約システムに無い額を見つける。
 * 🔴 4 時間の値に「/ DAY」と付けない（丸1日＝8時間は別の値）。単位は「4 HOURS」「/ 4H」。
 * 今の値（2026-12-17 TAKE OK・公開の日から。E-BIKE と E-MOPED の 8 時間は 12/23 TAKE で ¥1,000 下げた＝台帳 M55）: チョッパー 4h ¥28,000・6h ¥31,000・8h ¥34,000／連泊 2日 ¥64,000〜14日 ¥322,000／
 *   タンデム ¥10,000／免責補償 チョッパー 1日 ¥5,000（連泊は日数分・上限なし 12/21 TAKE）・E-BIKE と E-MOPED 1台 ¥1,000／ガソリン 9 割に届かなければ ¥3,000／
 *   E-BIKE ¥3,500・¥5,000・¥6,500／E-MOPED ¥4,000・¥5,500・¥7,000／延長 チョッパー 15分 ¥1,250・E-BIKE 15分 ¥500
 */
import BP from './booking_prices.json';

export type PriceLang = 'ja' | 'en';

/** ¥22,000 の形にする */
export const yen = (n: number): string => `¥${n.toLocaleString('en-US')}`;

type Row = { qty: number; amount: number };
const plan = (id: string): Row[] => {
  const p = (BP.plans as Record<string, { rows: Row[] } | undefined>)[id];
  if (!p || !p.rows.length) throw new Error(`booking_prices.json にプラン ${id} が無い（node scripts/sync_prices.mjs）`);
  return p.rows;
};
const opt = (id: string): number => {
  const o = (BP.options as Record<string, { amount: number } | undefined>)[id];
  if (!o) throw new Error(`booking_prices.json にオプション ${id} が無い（node scripts/sync_prices.mjs）`);
  return o.amount;
};
const amountAt = (rows: Row[], qty: number): number => {
  const r = rows.find((x) => x.qty === qty);
  if (!r) throw new Error(`値段の行 ${qty} が無い`);
  return r.amount;
};

/** CHOPPER の日帰り（DAY RIDE）。区切り: 4時間まで／4.5〜6時間／6.5〜8時間 */
export const chopperDay = (['4h', '6h', '8h'] as const).map((key) => {
  const hours = Number(key.replace('h', ''));
  return { key, hours, yen: amountAt(plan('chopper-day'), hours) };
});

/** CHOPPER の連泊（MULTI-DAY・2〜14日をその場で予約し支払いで確定）。days＝日数・yen＝合計 */
export const chopperMulti = plan('chopper-multiday').map((r) => ({ days: r.qty, yen: r.amount }));

/**
 * 15日以上の連泊（台帳 M52・2026-12-22 TAKE「15日目から 1日 +¥17,000・90日まで」）。
 * 予約システムの値（plans['chopper-multiday'].extra_day_amount・max_days）が booking_prices.json に来ていればそれを使い、
 * 来ていない間は決まりの額（17000・90）。check_prices.mjs の ALLOW にも同じ額を足してある。
 */
const multiRaw = (BP.plans as Record<string, { extra_day_amount?: number; max_days?: number } | undefined>)['chopper-multiday'] ?? {};
export const chopperLongStay = {
  /** この日から（14日の表の次の日） */
  fromDay: Math.max(...chopperMulti.map((m) => m.days)) + 1,
  /** 15日目から1日ごとに足す額 */
  perDay: multiRaw.extra_day_amount ?? 17000,
  /** 借りられる日数の上限 */
  maxDays: multiRaw.max_days ?? 90,
};

/** 1日あたり（合計 ÷ 日数・100円の位で四捨五入）。表の「1日あたり」の列に使う */
export const perDay = (m: { days: number; yen: number }): number => Math.round(m.yen / m.days / 100) * 100;

/** E-BIKE（予約システムの ebike-hourly） */
export const ebikePlans = (['quick', 'cruise', 'allday'] as const).map((key, i) => {
  const hours = [2, 4, 8][i];
  return { key, hours, yen: amountAt(plan('ebike-hourly'), hours) };
});

/** E-MOPED（予約システムの moped1-hourly・E-BIKE の各プラン +¥500） */
export const mopedPlans = (['quick', 'cruise', 'allday'] as const).map((key, i) => {
  const hours = [2, 4, 8][i];
  return { key, hours, yen: amountAt(plan('moped1-hourly'), hours) };
});

/** オプションと延長（予約システムのオプション） */
export const extras = {
  metaGlasses: opt('opt-meta-glasses'),                 // メタグラス（P15・1個・1回の予約につき）
  chopperTandem: opt('opt-chopper-tandem'),             // タンデム（5台）
  chopperWaiverPerDay: opt('opt-chopper-waiver'),       // チョッパーの免責補償 1日あたり
  chopperWaiverMaxDays: (BP.options as Record<string, { max_days: number | null }>)['opt-chopper-waiver']?.max_days ?? 7, // 連泊は何日分まで
  chopperFuelFlat: opt('opt-chopper-fuel'),             // ガソリンが 9 割に届いていないとき（一律）
  chopperLatePer15min: opt('opt-chopper-extension'),    // 延長 15分あたり
  ebikeInsurance: opt('opt-ebike-vehicle-cover'),       // E-BIKE の免責補償 1台（前の名前「車両保険」のキーのまま）
  mopedWaiver: opt('opt-moped1-vehicle-cover'),         // E-MOPED の免責補償 1台
  ebikeLatePer15min: opt('opt-ebike-extension'),        // 延長 15分あたり
  // d6 の部品が読む名前（merge 12/18）: E-BIKE の免責補償は ebikeInsurance と同じ額
  ebikeWaiver: opt('opt-ebike-vehicle-cover'),
  // 予約システムの値段の表に無い「決まりの額」（料金ではない＝check_prices.mjs の ALLOW と同じ）。価格設計 5-5
  chopperWaiverCap: 300000,     // 免責補償でうちが持つ修理代の上限（1回）
  ebikeTheftMax: 50000,         // E-BIKE・E-MOPED の免責補償を付けた人の盗難の負担の上限（鍵・鍵を返せる・警察）
};

/** 貸出品が戻らない・壊れて使えないときの弁償代（1つ・税込）。重要事項説明（legal/docs.ts）とかんたん版（RentalTermsPage）が読む */
export const gearLoss = { helmet: 25000, gloves: 10000, phoneHolder: 10000, sissyStrap: 3000, metaGlasses: 80000 };

/** d6 の部品が読む名前（E-MOPED）＝mopedPlans と同じ */
export const emopedPlans = mopedPlans;

/** いちばん安い値段（札の「〜から」に使う） */
export const fromYen = {
  chopper: Math.min(...chopperDay.map((x) => x.yen)),
  chopperMulti: Math.min(...chopperMulti.map((x) => x.yen)),
  ebike: Math.min(...ebikePlans.map((x) => x.yen)),
  moped: Math.min(...mopedPlans.map((x) => x.yen)),
};

/** 時間・日数の札の字（英字は日英とも同じ。日本語の添え字は ja だけ） */
export const hoursLabel = (h: number): string => `${h} HOURS`;
export const hoursShort = (h: number): string => `${h}H`;
export const daysLabel = (d: number): string => `${d} DAYS`;
export const daysJa = (d: number): string => `${d}日`;
