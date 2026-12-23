/**
 * d9（12/22 夜・段0）: d4copy.ts のうちホーム・E-BIKE・ACCESS・FAQ の文。🔴 段1 は係2（ホームと E-BIKE の側）だけが直す。
 * 決まりは d4copy.ts の頭と同じ。ほかのファイルは今まで通り d4copy.ts から読める。
 */
import { ebikePlans, yen, hoursLabel } from './prices';
import { travelTimes } from './travelTimes';
import { pick, type D4Lang, type T, type FareCell } from './copyCommon';

/** 区切りの題（ホーム・E-BIKE・共通の ASK） */
export const headsHome = {
  price: { title: 'How Much.', sub: { ja: '値段は、最初に。', en: 'Every price, up front.' } },
  routesTop: { title: 'What You Can Do.', sub: { ja: '鎌倉の中から、箱根・富士・東京の夜まで。', en: 'From the streets of Kamakura to Hakone, Mt. Fuji and Tokyo by night.' } },
  routesEbike: { title: 'Ways to Play.', sub: { ja: '免許なしで、鎌倉をこう遊ぶ。', en: 'No license. Here is how to spend it.' } },
  how: { title: 'How It Works.', sub: { ja: '予約は3ステップ。', en: 'Three steps. That is it.' } },
  firstRideEbike: { title: 'First Time? Step by Step.', sub: { ja: 'はじめてでも、この順で。', en: 'Never ridden one? Follow this.' } },
  ask: { title: 'Still Not Sure? DM Us.', sub: { ja: 'ここまで読んで分からなければ、Instagram の DM で。', en: 'Read this far and still not sure? Message us on Instagram.' } },
} as const;

export const reqEbike: T = { ja: '免許は要らない。16歳から。', en: 'No license. Ages 16 and up.' };
export const heroTagEbike = { unit: '/ 2H', lic: { ja: '免許なし', en: 'NO LICENSE' } } as const;
export const includedEbike: T = { ja: 'ヘルメットは無料で貸し出し。', en: 'Helmets are free to borrow.' };

const ebikeTo: Record<string, T> = {
  quick: { ja: '鶴岡八幡宮と、海までひと走り。', en: 'Hachimangu shrine and a run to the beach.' },
  cruise: { ja: '大仏・海・江ノ島。いちばん選ばれる長さ。', en: 'Great Buddha, the beach, Enoshima. The one most riders pick.' },
  allday: { ja: '鎌倉と湘南を、まる一日。', en: 'All of Kamakura and the Shonan coast. All day.' },
};

/** E-BIKE の値段の並び（2H・4H・8H） */
export const ebikeFare = (lang: D4Lang): FareCell[] =>
  ebikePlans.map((c) => ({ key: c.key, k: c.key === 'allday' ? 'ALL DAY' : hoursLabel(c.hours), p: yen(c.yen), d: pick(ebikeTo[c.key], lang) }));

/** 予約の仕方の3ステップ */
export const howSteps = (lang: D4Lang) => {
  const walk = travelTimes.walk.min;
  return lang === 'en'
    ? [
        { t: 'Pick', d: 'Choose your ride and how long you want it.' },
        { t: 'Book', d: 'Pick an open date in the calendar and book online.' },
        { t: 'Show up', d: `${walk} minutes on foot from Kamakura Station. Chopper: 15 minutes early. E-Bike: 10.` },
      ]
    : [
        { t: '選ぶ', d: '乗り物と、借りる長さを選ぶ。' },
        { t: '予約する', d: 'カレンダーで空いている日を選んで、そのまま予約する。' },
        { t: '店に来る', d: `鎌倉駅から徒歩${walk}分。CHOPPER は15分前、E-BIKE は10分前に。` },
      ];
};

/** DM の前に見てもらう行（値段・免許・空き・行き方） */
export const askRows = {
  price: { ja: '値段', en: 'Prices' },
  license: { ja: '自分の免許で乗れるか', en: 'Can I ride with my license?' },
  licenseAll: { ja: 'チョッパーに自分の免許で乗れるか', en: 'Can I ride a chopper with my license?' },
  ebike: { ja: 'E-BIKE は免許がいるか', en: 'Does the e-bike need a license?' },
  avail: { ja: '空いている日', en: 'Open dates' },
  access: { ja: '店までの行き方', en: 'How to get here' },
  first: { ja: '先に、ここを見てください', en: 'Check these first' },
  dmChopper: { ja: 'DM: CHOPPER', en: 'DM: CHOPPER' },
  dmEbike: { ja: 'DM: E-BIKE', en: 'DM: E-BIKE' },
  chooseMachine: { ja: 'この長さで車両を選ぶ', en: 'Pick a machine for this' },
  chooseEbike: { ja: 'この長さで予約する', en: 'Book this one' },
} as const;

/** 表紙の棚の誌名と小さい字 */
export const cover = {
  mast: 'BEETLE RIDER',
  fromKamakura: { ja: '鎌倉から', en: 'FROM KAMAKURA' },
  crossing: {
    name: { ja: '鎌倉高校前の踏切', en: 'Kamakurakokomae Crossing' },
    line: ['That Crossing', 'By The Sea.'],
    sub: { ja: '海の前の、あの踏切。江ノ島へ行く途中にある。', en: 'The railway crossing by the sea. You know the one. It is on the way to Enoshima.' },
  },
} as const;
