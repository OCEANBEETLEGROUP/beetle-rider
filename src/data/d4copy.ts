/**
 * 段 4（方向を決める回・2026-12-15 夜）で決めた文（日英）。3つの係はここから読む（同じ文を自分で打ち直さない）。
 * 紙: ~/brdesign_work/d4/DIRECTION.md の「決めた文」。TAKE は寝ている夜の回＝ここの文は全部「AI が決めた・違えば直す」。
 *
 * 決まり
 * ・数（値段・分）はここに打たない。値段は src/data/prices.ts、店までの時間は src/data/travelTimes.ts、行き先までの時間は地図（RouteMap）と E-BIKE の行き先の今の値。
 * ・ダッシュ（—・–）を使わない。「お前」を使わない。車での行き方を書かない。新しい約束（返金・代車・迎え・ふつうの日の無料の日の変更）を書かない。
 *   例外（2026-12-17 site-copy）: 荒天の日の「当日でも無料で日を変えるか全額返金」は台帳 3 章の 18 で TAKE が OK（12/16）・予約システムが動く＝書いてよい。
 * ・行き先と時間・日数の組み合わせ（reach）は AI の案（リサーチ R2 の 3 章の「合うプラン」）。走る時間は今の地図の字と同じ物だけ。JOSE に確かめる前の物。
 */
import { chopperDay, chopperMulti, ebikePlans, extras, yen, hoursLabel, daysLabel } from './prices';
import { travelTimes } from './travelTimes';

export type D4Lang = 'ja' | 'en';
type T = { readonly ja: string; readonly en: string };
const pick = (t: T, lang: D4Lang) => t[lang];

/** Instagram の DM（W10: 問い合わせは全部ここ。電話・メール・WhatsApp・LINE のボタンは作らない） */
export const dm = {
  chopper: { handle: '@beetlerider_japan', url: 'https://ig.me/m/beetlerider_japan' },
  ebike: { handle: '@beetlerider_ebike', url: 'https://ig.me/m/beetlerider_ebike' },
} as const;

/** ページの中の決まった行き先（W7: インスタのプロフィール・固定の投稿・DM の答えから、ここへ直に飛ばせる）。id は変えない */
export const anchors = {
  price: 'price',          // 値段（トップ・/chopper/・/ebike/ とも同じ id）
  how: 'how',              // 予約の仕方の3ステップ
  ask: 'ask',              // DM
  license: 'licenseCheck', // 免許のチェック（/chopper/ の今の id）
  firstRide: 'firstRide',  // 乗る前のステップ（/chopper/・/ebike/）
  routes: 'routes',        // 行き先・遊び方
} as const;

/** 区切りの題（英字は日英とも同じ）と、題の下の一言 */
export const heads = {
  price: { title: 'How Much.', sub: { ja: '値段は、最初に。', en: 'Every price, up front.' } },
  routesTop: { title: 'What You Can Do.', sub: { ja: '鎌倉の中から、箱根・富士・東京の夜まで。', en: 'From the streets of Kamakura to Hakone, Mt. Fuji and Tokyo by night.' } },
  routesChopper: { title: 'Where It Takes You.', sub: { ja: '借りる時間で、行ける所が決まる。', en: 'Your hours decide how far you go.' } },
  routesEbike: { title: 'Ways to Play.', sub: { ja: '免許なしで、鎌倉をこう遊ぶ。', en: 'No license. Here is how to spend it.' } },
  how: { title: 'How It Works.', sub: { ja: '予約は3ステップ。', en: 'Three steps. That is it.' } },
  firstRideChopper: { title: 'First Ride, Step by Step.', sub: { ja: '乗る前に、順番に読む。', en: 'Read it in order before you ride.' } },
  firstRideEbike: { title: 'First Time? Step by Step.', sub: { ja: 'はじめてでも、この順で。', en: 'Never ridden one? Follow this.' } },
  ask: { title: 'Still Not Sure? DM Us.', sub: { ja: 'ここまで読んで分からなければ、Instagram の DM で。', en: 'Read this far and still not sure? Message us on Instagram.' } },
} as const;

/** 乗り物の名前の横に置く「乗れるか」の1行（細かい決まりは今の FAQ と免許のチェックのまま） */
export const req = {
  chopper: { ja: '大型二輪免許が要る。自分の国の免許で乗れるかは30秒で分かる。', en: 'A full motorcycle license. Check yours in 30 seconds.' },
  ebike: { ja: '免許は要らない。16歳から。', en: 'No license. Ages 16 and up.' },
} as const;

/** 最初の画面（トップの扉・/chopper/・/ebike/ の頭）に置く札の字。値段は prices.ts から組む（例: `${yen(22000)}〜 / 4H`） */
export const heroTags = {
  chopper: { unit: '/ 4H', lic: { ja: '大型二輪免許', en: 'MOTORCYCLE LICENSE' } },
  ebike: { unit: '/ 2H', lic: { ja: '免許なし', en: 'NO LICENSE' } },
} as const;

/** 行き先のページ（DestinationPage）に出す「この行き先に合う長さ」。key は chopperFare の key（4h・6h・8h・2d）と '3d'（3日）。
 *  箱根＝日帰りと1泊2日・富士と東京の夜＝1泊2日は、今の /chopper/ の行き先のカードの字と同じ。富士の3日は AI の案 */
export const destFit: Record<'hakone' | 'fuji' | 'nightrun', readonly string[]> = {
  hakone: ['8h', '2d'],
  fuji: ['2d', '3d'],
  nightrun: ['2d'],
};

/** 「空いているか」の1行（新しい予約システムの予約の画面のカレンダーで見る。台数や「残りわずか」は出さない）。
 *  連泊は 2〜14日をその場で予約・支払いで確定（予約システム chopper-multiday は承認制ではない・15日以上は値段の表に行が無く問い合わせ）。
 *  2026-12-17 site-copy: 前の「リクエストを送ると、店が確かめて確定する」（Bokun のリクエスト制）を直した */
export const avail = {
  day: { ja: '空きは予約のカレンダーで見られる。', en: 'Open dates show in the booking calendar.' },
  multi: { ja: '連泊も同じカレンダーから。支払いが済めば、その場で確定する。', en: 'Multi-day rides too. Pay online and it is confirmed on the spot.' },
} as const;

/** 値段に含まれる物（今の FAQ「装備」・車両のページの DAY RIDE の内容と同じ事実） */
export const included = {
  chopper: { ja: `ヘルメット・グローブ・対人対物の保険・出発前のレクチャー込み。ガソリンは満タン（タンクの9割）で返す。届いていなければ一律 ${yen(extras.chopperFuelFlat)}。`, en: `Helmet, gloves, liability insurance and a pre-ride briefing included. Return it full (about 90% of the tank), otherwise a flat ${yen(extras.chopperFuelFlat)}.` },
  ebike: { ja: 'ヘルメットは無料で貸し出し。', en: 'Helmets are free to borrow.' },
} as const;

/**
 * 時間・日数ごとの「何ができるか」（W2・W3・W4）。値段は prices.ts から。
 * to＝行ける所の短い言い切り。CHOPPER の走る時間は地図の字（江ノ島 15分・逗子と葉山 15〜20分・横須賀 40分・箱根 90分・富士 2時間・東京 70分）と同じ物だけ。
 */
const chopperTo: Record<string, T> = {
  '4h': { ja: '江ノ島・逗子・葉山。134号線を流す。', en: 'Enoshima, Zushi, Hayama. Cruise Route 134.' },
  '6h': { ja: '海沿いをもっと先まで。行ける所は地図で。', en: 'Further down the coast. See how far on the map.' },   // 直しの回: 横須賀は中身が無いので行き先の名前を外した（地図の印は残す）
  '8h': { ja: '箱根まで日帰り。', en: 'Hakone and back in a day.' },
};
const ebikeTo: Record<string, T> = {
  quick: { ja: '鶴岡八幡宮と、海までひと走り。', en: 'Hachimangu shrine and a run to the beach.' },
  cruise: { ja: '大仏・海・江ノ島。いちばん選ばれる長さ。', en: 'Great Buddha, the beach, Enoshima. The one most riders pick.' },
  allday: { ja: '鎌倉と湘南を、まる一日。', en: 'All of Kamakura and the Shonan coast. All day.' },
};
const multiTo: T = { ja: '箱根・富士・東京の夜。泊まりで走る。', en: 'Hakone, Mt. Fuji, Tokyo by night. Stay over.' };

export interface FareCell { key: string; k: string; p: string; d: string; }

/** CHOPPER の値段の並び（4H・6H・8H・2 DAYS）。AppFare の items にそのまま渡せる */
export const chopperFare = (lang: D4Lang): FareCell[] => [
  ...chopperDay.map((c) => ({ key: c.key, k: hoursLabel(c.hours), p: yen(c.yen), d: pick(chopperTo[c.key], lang) })),
  { key: '2d', k: daysLabel(chopperMulti[0].days), p: yen(chopperMulti[0].yen), d: pick(multiTo, lang) },
];

/** E-BIKE の値段の並び（2H・4H・8H） */
export const ebikeFare = (lang: D4Lang): FareCell[] =>
  ebikePlans.map((c) => ({ key: c.key, k: hoursLabel(c.hours), p: yen(c.yen), d: pick(ebikeTo[c.key], lang) }));

/** 連泊の表の列の題 */
export const multiCols = {
  days: { ja: '日数', en: 'DAYS' },
  total: { ja: '合計', en: 'TOTAL' },
  perDay: { ja: '1日あたり（約）', en: 'PER DAY (APPROX.)' },
} as const;

/** 予約の仕方の3ステップ（W5・DM でよく聞かれる「予約の仕方」）。AppSteps の items にそのまま渡せる */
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

/** DM の前に見てもらう行（値段・免許・空き・行き方）。href は使う側が自分のページに合わせて渡す */
export const askRows = {
  price: { ja: '値段', en: 'Prices' },
  license: { ja: '自分の免許で乗れるか', en: 'Can I ride with my license?' },
  avail: { ja: '空いてる日を見る', en: 'CHECK OPEN DATES' },   // 直す回18（入口の言葉）: 予約の画面へ行く行＝予約のボタンと同じ字（前は 空いている日／Open dates）
  access: { ja: '店までの行き方', en: 'How to get here' },
  first: { ja: '先に、ここを見てください', en: 'Check these first' },
  dmChopper: { ja: 'DM: CHOPPER', en: 'DM: CHOPPER' },   // 直す回2（REVIEW1_home M7）: 英語は1行の短い字。直す回3（REVIEW2_home_ebike N3）: 日本語も同じ（「CHOPPER を DM で…」と切れていた）
  dmEbike: { ja: 'DM: E-BIKE', en: 'DM: E-BIKE' },
  /** 選ぶ帯の答えの右の列のボタン（押すと車両の棚・料金のカードへ） */
  chooseMachine: { ja: 'この長さで車両を選ぶ', en: 'Pick a machine for this' },
  chooseEbike: { ja: 'この長さで予約する', en: 'Book this one' },
} as const;

/** 表紙の棚の誌名と小さい字 */
export const cover = {
  mast: 'BEETLE RIDER',
  fromKamakura: { ja: '鎌倉から', en: 'FROM KAMAKURA' },
  /** W9: 鎌倉高校前の踏切。作品の名前は書かない */
  crossing: {
    name: { ja: '鎌倉高校前の踏切', en: 'Kamakurakokomae Crossing' },
    line: ['That Crossing', 'By The Sea.'],
    sub: { ja: '海の前の、あの踏切。江ノ島へ行く途中にある。', en: 'The railway crossing by the sea. You know the one. It is on the way to Enoshima.' },
  },
} as const;

export const tx = pick;
