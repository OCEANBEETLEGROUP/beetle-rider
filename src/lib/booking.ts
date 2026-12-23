/**
 * 予約の行き先（2026-12-17・design-dir4-book）。サイトの予約のボタンは全部ここを通る。
 *
 * 🔴 公開の日に変えるのは BOOKING_BASE_URL の1行だけ。
 *   ・自社の予約システムの URL（末尾の / なし）→ ボタンは <a href="{URL}/book?…"> になり、その予約の画面へ行く
 *   ・'bokun' → 前の Bokun のウィジェットに戻る（ボタンは <button data-src="widgets.bokun.io/…">・ローダーも読み込む）
 * 既定は新しい予約システムのステージング（DEV 用）。本番の URL は決まったらここに入れる。
 *
 * 予約の画面（beetle-rider-booking の guest-ui/guest.js boot()）が読む引数（2026-12-17 sys-base c6926e7 で確かめた）:
 *   ?class=<クラスの id>  chopper / ebike_tokutei / moped1 → そのクラスを選んだ状態で開く
 *   ?bike=<車両の slug>    one / hellfire / coke / vision / shogun / miles / riley / indigo → その車両を選んだ状態で開く
 * 2026-12-17 sys-attrib（beetle-rider-booking sys-attrib 40de612）から予約の画面が読む引数:
 *   ?plan=<プランの slug>  chopper-day / chopper-multiday / ebike-hourly → 連泊は最初の押しで2日、時間はその日で決める
 *   ?hours=<時間>          E-BIKE の 2 / 4 / 8・CHOPPER（chopper-day）の 4 / 6 / 8 → その長さを選んだ状態（直す回15・REVIEW8 高1。CHOPPER は 12/22 ステージングで ?hours=6 → 6時間 ¥31,000 を確かめた）
 *   ?lang=ja|en            その言語で開く（日本語のページから来たら日本語）
 * 広告の印（utm_*・gclid・gbraid・wbraid・fbclid・fbc・fbp・first_landing）は public/utm-tracker.js がボタンの URL に足す
 */
// d8（12/21 夜・土台2の係）: DEV はステージングの独自ドメイン book-next.beetlerider.com に（中身は beetle-rider-booking-next.kamakura-06a.workers.dev と同じ Worker・同じ画面を確かめた）。
// このファイルは main には無い（デザインのブランチだけ）。本番に出す日は、ここを本番の予約システムの URL に替える
export const BOOKING_BASE_URL: string = 'https://book-next.beetlerider.com';

/** true のあいだは Bokun のウィジェット（前のやり方）で予約させる */
export const BOOKING_USES_BOKUN = BOOKING_BASE_URL === 'bokun';

export const BOKUN_WIDGET_BASE = 'https://widgets.bokun.io/online-sales/44a9a7f7-bf0a-4945-ab64-57a5d5ebbaf3/experience/';
export const BOKUN_LOADER_SRC = 'https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=44a9a7f7-bf0a-4945-ab64-57a5d5ebbaf3';

export type BookingTarget = {
  /** 予約システムのクラスの id */
  cls: 'chopper' | 'ebike_tokutei' | 'moped1';
  /** 予約システムのプランの slug */
  plan: string;
  /** 車両1台のボタンのとき、その車両の slug（サイトの車両の slug と同じ） */
  bike?: string;
  /** 長さ（時間）。E-BIKE の 2/4/8・CHOPPER の日帰り 4/6/8 */
  hours?: number;
  lang: 'ja' | 'en' | string;
  /** Bokun に戻したときの体験の id（Bokun の道のためだけに持つ） */
  bokunId?: string;
};

/** 新しい予約システムの予約の画面の URL */
export function bookingUrl(t: BookingTarget): string {
  const q = new URLSearchParams();
  if (t.bike) q.set('bike', t.bike);
  else q.set('class', t.cls);
  q.set('plan', t.plan);
  if (t.hours) q.set('hours', String(t.hours));
  q.set('lang', t.lang === 'ja' ? 'ja' : 'en');
  return `${BOOKING_BASE_URL.replace(/\/+$/, '')}/book?${q.toString()}`;
}

/** クラスを決めない入口（ヘッダーの「予約する」・トップのタブの右）。d5（2026-12-18）
 *  新しい予約システム＝{BASE}/book?lang=ja|en（クラスを選ぶ画面から）。Bokun に戻したときはトップの #price へ */
export function bookingHomeUrl(lang: string): string {
  if (BOOKING_USES_BOKUN) return (lang === 'en' ? '/en/' : '/') + '#price';
  return `${BOOKING_BASE_URL.replace(/\/+$/, '')}/book?lang=${lang === 'ja' ? 'ja' : 'en'}`;
}

/** 「予約を見る」（番号かメールで見る・変える・取り消す・B67）。Bokun のときは無い */
export function bookingManageUrl(lang: string): string | undefined {
  return BOOKING_USES_BOKUN ? undefined : `${BOOKING_BASE_URL.replace(/\/+$/, '')}/manage?lang=${lang === 'ja' ? 'ja' : 'en'}`;
}

/** Bokun のウィジェットの URL（BOOKING_USES_BOKUN のときだけ使う） */
export function bokunWidgetUrl(t: BookingTarget): string | undefined {
  return t.bokunId ? `${BOKUN_WIDGET_BASE}${t.bokunId}?partialView=1&lang=${t.lang}` : undefined;
}

/** このボタンが押せるか（Bokun のときは Bokun の id が要る。新しい予約システムはいつでも押せる） */
export function bookingAvailable(t: BookingTarget): boolean {
  return BOOKING_USES_BOKUN ? Boolean(t.bokunId) : true;
}
