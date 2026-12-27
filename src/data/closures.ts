/**
 * 店の休みの正（12/28・人の目の点検 E1）。休みの日はここだけに書く（両はしの日も休み・日本の日付）。
 *   出る所: いちばん上の黒い帯（Header・休みの LEAD_DAYS 日前から終わりの日まで）／全ページの下と ACCESS の「営業時間」（ShopClosed）／FAQ／整備の終わりの次に乗れる日（fleetLive）／構造化データ。
 *   すぎた休みは、見る人が開いた日で自動で消える（組み立て直さなくてよい）。予約システムの「営業日」の休みと同じ日にする
 */
export const CLOSURES: { from: string; to: string }[] = [
  { from: '2026-12-30', to: '2027-01-05' },
  { from: '2027-01-14', to: '2027-01-14' },
];
/** 上の黒い帯に出し始めるのは、休みの何日前からか */
export const LEAD_DAYS = 7;

const DAY = 86400000;
const at = (d: string) => Date.parse(`${d}T00:00:00+09:00`);
/** まだ終わっていない休み（now＝ミリ秒） */
export const closuresFrom = (now: number) => CLOSURES.filter((c) => at(c.to) + DAY > now);
const show = (d: string, lang: string) => new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'en-US', { timeZone: 'Asia/Tokyo', month: lang === 'ja' ? 'numeric' : 'short', day: 'numeric' }).format(at(d));
/** 「12/30〜1/5・1/14」「Dec 30 to Jan 5, Jan 14」（組み立てたときの字。開いたときに ShopClosed のスクリプトが、その日とその言葉で書き直す） */
export const closedDays = (list: { from: string; to: string }[], lang: 'ja' | 'en') =>
  list.map((c) => (c.from === c.to ? show(c.from, lang) : lang === 'ja' ? `${show(c.from, lang)}〜${show(c.to, lang)}` : `${show(c.from, lang)} to ${show(c.to, lang)}`)).join(lang === 'ja' ? '・' : ', ');
