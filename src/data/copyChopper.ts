/**
 * d9（12/22 夜・段0）: d4copy.ts のうち CHOPPER・SPOTS・行き先（dest）の文。🔴 段1 は係1（CHOPPER の側）だけが直す。
 * 決まりは d4copy.ts の頭と同じ（数を打たない・ダッシュを使わない・「お前」を使わない・保険込みと書かない＝W69）。
 * ほかのファイルは今まで通り d4copy.ts から読める（d4copy.ts がここを読み直して出している）。
 */
import { chopperDay, chopperMulti, extras, yen, hoursLabel, daysLabel } from './prices';
import { pick, type D4Lang, type T, type FareCell } from './copyCommon';

/** 区切りの題（CHOPPER の側） */
export const headsChopper = {
  routesChopper: { title: 'Where It Takes You.', sub: { ja: '借りる時間で、行ける所が決まる。', en: 'Your hours decide how far you go.' } },
  firstRideChopper: { title: 'First Ride, Step by Step.', sub: { ja: '乗る前に、順番に読む。', en: 'Read it in order before you ride.' } },
} as const;

/** 乗り物の名前の横に置く「乗れるか」の1行 */
export const reqChopper: T = { ja: '大型二輪免許が要る。自分の国の免許で乗れるかは30秒で分かる。', en: 'You need a full motorcycle license. Check yours in 30 seconds.' };

/** 最初の画面の札 */
export const heroTagChopper = { unit: '/ 4H', lic: { ja: '大型二輪免許', en: 'MOTORCYCLE LICENSE' } } as const;

/** 行き先のページ（DestinationPage）に出す「この行き先に合う長さ」 */
export const destFit: Record<'hakone' | 'fuji' | 'nightrun', readonly string[]> = {
  hakone: ['8h', '2d'],
  fuji: ['2d', '3d'],
  nightrun: ['2d'],
};

/** 「空いているか」の1行 */
export const avail = {
  day: { ja: '空きは予約のカレンダーで見られる。', en: 'Open dates show in the booking calendar.' },
  multi: { ja: '連泊も同じカレンダーから。支払いが済めば、その場で確定する。', en: 'Multi-day rides too. Pay online and it is confirmed on the spot.' },
} as const;

/** 値段に含まれる物（CHOPPER）。🔴 W69 の「保険込み」の書き方は段1 の係1 が C3 で直す（ここは段0 で中身を変えていない） */
export const includedChopper: T = { ja: `ヘルメット・グローブ・対人対物の保険・出発前のレクチャー込み。ガソリンは満タン（タンクの9割）で返す。届いていなければ一律 ${yen(extras.chopperFuelFlat)}。`, en: `Helmet, gloves, liability insurance and a pre-ride briefing included. Return it full (about 90% of the tank), otherwise a flat ${yen(extras.chopperFuelFlat)}.` };

const chopperTo: Record<string, T> = {
  '4h': { ja: '江ノ島・逗子・葉山。134号線を流す。', en: 'Enoshima, Zushi, Hayama. Cruise Route 134.' },
  '6h': { ja: '海沿いをもっと先まで。行ける所は地図で。', en: 'Further down the coast. See how far on the map.' },
  '8h': { ja: '箱根まで日帰り。', en: 'Hakone and back in a day.' },
};
const multiTo: T = { ja: '箱根・富士・東京の夜。泊まりで走る。', en: 'Hakone, Mt. Fuji, Tokyo by night. Stay over.' };

/** CHOPPER の値段の並び（4H・6H・8H・2 DAYS） */
export const chopperFare = (lang: D4Lang): FareCell[] => [
  ...chopperDay.map((c) => ({ key: c.key, k: hoursLabel(c.hours), p: yen(c.yen), d: pick(chopperTo[c.key], lang) })),
  { key: '2d', k: daysLabel(chopperMulti[0].days), p: yen(chopperMulti[0].yen), d: pick(multiTo, lang) },
];

/** 連泊の表の列の題 */
export const multiCols = {
  days: { ja: '日数', en: 'DAYS' },
  total: { ja: '合計', en: 'TOTAL' },
  perDay: { ja: '1日あたり（約）', en: 'PER DAY (APPROX.)' },
} as const;
