/**
 * E-BIKE の交通ルールの文（日本語・英語）。交通ルールのページ（EbikeRulesPage）と、E-BIKE のページの交通ルールへの入口（RulesCta）で同じ文を使う。
 * 2026-12-02: EbikeRulesPage の中にあった文を、そのままここへ移した（1文字も変えていない）。入口の言葉もここから取る＝ページの文を直せば入口も追う。
 * 店舗の使用説明書（Notion「E-BIKE-交通ルール/Traffic Rules」）準拠。
 */
import type { Lang } from '../../i18n/config';
import { DASH_SPLIT } from '../text/noDash';

export const rulesCopy = (lang: Lang) => lang === 'en' ? {
  metaTitle: 'E-Bike & E-Moped Riding Rules in Japan｜BEETLE RIDER Kamakura',
  metaDesc: 'How to ride our e-bikes and e-mopeds: power, brakes, assist and parking. E-bike and e-moped rules in Japan, in pictures: follow the CAR traffic lights, keep to the far-left edge, and how to turn right. E-bike always in two steps (a hook turn), e-moped depends on the road.',
  label: 'RIDE RULES',
  heading: 'Ride Right.',
  sub: 'Four big rules, four small ones. Three minutes — then the coast is yours.',
  bigIdea: 'THE BIG IDEA',
  bigIdeaTitle: 'Your E-BIKE is a VEHICLE.',
  bigIdeaBody: 'By Japanese law, this e-bike is a small motor vehicle — not a toy, and not a pedestrian. There is really only one thing to remember:',
  bigIdeaQuote: 'Ride like a small motorbike: on the road, at the far-left edge, obeying the CAR traffic lights.',
  r1t: 'RULE 1 — Obey the CAR traffic light',
  r1do: ['Car light green: go. Car light red: stop.'],
  r1dont: ['Never move or stop based on the PEDESTRIAN light.', 'Pedestrian green + car red = you do NOT go.'],
  r1note: 'On a sidewalk or at a pedestrian signal, get off and PUSH (you count as a pedestrian).',
  r2t: 'RULE 2 & 3 — Keep left, ride the far-left edge',
  r2do: ['Ride the SAME direction as cars, on the left half of the road.', 'Stay as far to the left edge as you safely can.'],
  r2dont: ['Riding on the right side (facing traffic) is the most dangerous violation.', 'No riding on sidewalks — they belong to pedestrians.'],
  r4t: 'RULE 4 — Right turns: ALWAYS a two-step (hook) turn',
  r4steps: ['Go STRAIGHT across the intersection to the far corner.', 'Stop, turn your bike to the right, and go when the light ahead is green.'],
  r4dont: 'Never swing diagonally across from the middle of the lane.',
  smallTitle: 'And the four small rules',
  small: [
    ['MAX 20 KM/H', 'Speed is capped automatically. Don\'t fight it.'],
    ['ONE RIDER ONLY', 'No passengers, no children on board.'],
    ['NO ALCOHOL · PHONE · EARPHONES', 'All three are against the law while riding.'],
    ['PARK IN DESIGNATED SPOTS', 'Bicycle lots or motorcycle bays. Fat tire won\'t fit the rack rail? Use the motorcycle bay.'],
  ],
  safetyTitle: 'For your safety',
  safety: 'E-BIKE: a helmet is optional. E-MOPED: required. Both free to borrow. Lights on, day and night.',
  oneLine: 'Ride on the road, at the left edge, obey the car lights, ride solo. Two-step every right turn. Stay off the sidewalk.',
  cta: 'RULES CLEAR? BOOK YOUR E-BIKE',
  faqLink: 'More questions? Read the FAQ',
  imgAltSignal: 'Follow the car traffic light, not the pedestrian light',
} : {
  metaTitle: 'E-BIKE・E-MOPEDの乗り方と交通ルール｜BEETLE RIDER 鎌倉',
  metaDesc: 'E-BIKE（特定小型）とE-MOPED（原付一種）の乗り方と交通ルールを写真と図で。電源の入れ方、ブレーキ（左が後ろ・右が前）、アシスト、停め方。クルマの信号に従う・車道の左端を走る・右折のしかた（E-BIKEはいつも二段階、E-MOPEDは道で変わる）。',
  label: 'RIDE RULES',
  heading: 'Ride Right.',
  sub: '大きなルール4つ、小さなルール4つ。3分で読めば、海はあなたのものです。',
  bigIdea: 'THE BIG IDEA',
  bigIdeaTitle: 'このE-BIKEは「クルマ」です。',
  bigIdeaBody: '法律上、このE-BIKEは「特定小型原動機付自転車」＝小さなバイクです。おもちゃでも歩行者でもありません。覚えることは、たった1つ：',
  bigIdeaQuote: '小さなバイクのように、車道を、左端を、クルマの信号に従って走る。',
  r1t: 'ルール1 — 信号は「クルマの信号」に従う',
  r1do: ['クルマ用の信号が青 → 進む／赤 → 止まる。'],
  r1dont: ['歩行者用の信号を見て進む・止まるのはNG。', '歩行者用が青でも、クルマ用が赤なら進まない。'],
  r1note: '歩道や歩行者用信号では、E-BIKEを降りて押して歩く（歩行者の扱い）。',
  r2t: 'ルール2・3 — 左側通行、車道の一番左端を走る',
  r2do: ['クルマと同じ方向に、道路の左半分を走る。', 'その中でも、できるだけ左の端に寄る。'],
  r2dont: ['右側を走る「逆走」は最も危険な違反です。', '歩道は走らない——歩道は歩行者のものです。'],
  r4t: 'ルール4 — 右折は必ず「二段階右折」',
  r4steps: ['交差点の向こう側の角まで、まず直進する。', 'そこで止まって右に向きを変え、正面の信号が青になったら直進する。'],
  r4dont: '車線の真ん中から斜めに右折するのはNG。「二段階右折禁止」の標識は原付用で、このE-BIKEには適用されません。',
  smallTitle: '小さなルール4つ',
  small: [
    ['最高20KM/H', '速度は自動制限されています。無理に出そうとしないこと。'],
    ['1台に1人', '二人乗り・お子様の同乗はできません。'],
    ['飲酒・スマホ・イヤホン禁止', '3つとも走行中は法律違反です。'],
    ['駐輪は決められた場所に', '駐輪場かバイク（原付）用スペースへ。タイヤが太くてラックに入らない時はバイク枠へ。'],
  ],
  safetyTitle: '安全のために',
  safety: 'ヘルメットは、E-BIKE は任意、E-MOPED は必ず（どちらも無料でお貸しします）。ライトは昼もつけてください。',
  oneLine: '車道の左端を、クルマの信号に従って、一人で走る。右折は必ず二段階。歩道は走らない。',
  cta: 'ルールOK？ E-BIKEを予約する',
  faqLink: 'ほかの疑問はFAQへ',
  imgAltSignal: '歩行者用ではなくクルマ用の信号に従う',
};

// 見た目のためだけの切り分け（言葉は1文字も変えない）。TAKE の決まり「ダッシュ（— –）は使わない」に合わせて:
//   ・「ルール1 — 題」は、番号（四角い札）と題に分ける
//   ・文の中の長い線（— ——）は、線を出さずにそこで改行する
//   線の見分けは共通の部品 ../text/noDash と同じ（— – ― の3つ・2026-12-02 のまとめで1か所に）
export const DASH = DASH_SPLIT;
export const splitRule = (s: string) => {
  const [no, ...rest] = s.split(DASH);
  return rest.length ? { no, title: rest.join(' ') } : { no: '', title: s };
};
export const lines = (s: string) => s.split(DASH).filter(Boolean);
