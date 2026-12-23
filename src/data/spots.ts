/**
 * 行く場所（d5・2026-12-18・台帳 W15・W17・W18）。/spots/ と、トップ・/chopper/・/ebike/ の場所のカード（app/AppSpot）はここを読む。
 * 紙: ~/brdesign_work/d5/FOUNDATION.md の 4-3（E-BIKE の6つ）と 4-4（CHOPPER の7つ）。写真の出典の正:
 *   OCEANBEETLE_OS/01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/20261217_写真の出典.md（CC BY は作者名と許諾を写真の下に出す）
 *
 * 決まり
 * ・時間は今のサイトにある数だけ（E-BIKE＝前の行き先の「~5 min」など・CHOPPER＝地図 RouteMap の字）。数の無い場所は time を null にして行ごと出さない
 * ・下田の「3時間」は AI の見積もりだった＝出さない（一覧の 19）。鎌倉からの時間は JOSE に確かめる前の数（NOTES に並べた）
 * ・文は「です・ます」か体言止め・2文・60字まで。ダッシュなし。作品の名前を書かない
 */
import { chopperDay, chopperMulti, yen } from './prices';
export type SpotLang = 'ja' | 'en';
type T = { readonly ja: string; readonly en: string };

export interface Spot {
  id: string;
  ride: 'ebike' | 'chopper';
  name: T;
  /** 出発の場所と一緒に書いた時間。無い場所は null */
  time: T | null;
  text: T;
  /** 写真（無い場所は null＝写真なしの行） */
  img: string | null;
  alt?: T;
  /** /spots/ だけで替える写真（E-BIKE の江ノ島＝ENOSHIMA2） */
  imgSpots?: { src: string; alt: T };
  /** 写真の切り取りの位置 */
  pos?: string;
  /** CC BY の写真の出典（写真の下に小さく出す） */
  credit?: { name: string; src: string; license: string; licUrl: string };
  /** 札（線の札。E-BIKE はピンク・CHOPPER は赤） */
  tags: T[];
  /** 行き先のページ（箱根・富士・東京の夜） */
  page?: string;
}

// 直しの回（review_A 28）: CHOPPER の札に値段（prices.ts から）
const cd = (i: number): T => ({ ja: `${chopperDay[i].hours}時間 ${yen(chopperDay[i].yen)}`, en: `${chopperDay[i].hours} HOURS ${yen(chopperDay[i].yen)}` });
const c2: T = { ja: `2日 ${yen(chopperMulti[0].yen)}`, en: `2 DAYS ${yen(chopperMulti[0].yen)}` };
const from2: T = { ja: '2時間から', en: 'FROM 2 HOURS' };
const from4: T = { ja: '4時間から', en: 'FROM 4 HOURS' };

/** E-BIKE で行ける6つ（FOUNDATION 4-3 の 6） */
export const ebikeSpots: Spot[] = [
  {
    id: 'hachimangu', ride: 'ebike',
    name: { ja: '鶴岡八幡宮', en: 'Tsurugaoka Hachimangu' },
    time: { ja: '店から約5分', en: 'About 5 min from the shop' },
    text: { ja: '鎌倉を代表する神社です。若宮大路をまっすぐ北へ。鳥居の前の駐輪場に停めます。', en: "Kamakura's best-known shrine. Straight up Wakamiya-oji. Park by the torii gate." },
    img: '/assets/route/KAMAKURA_HACHIMANGU1.webp', pos: '50% 38%',
    alt: { ja: '鶴岡八幡宮の楼門', en: 'The gate of Tsurugaoka Hachimangu' },
    tags: [from2],
  },
  {
    id: 'daibutsu', ride: 'ebike',
    name: { ja: '鎌倉大仏（高徳院）', en: 'Great Buddha' },
    time: { ja: '店から約15分', en: 'About 15 min from the shop' },
    text: { ja: '高さ約13mの青銅の大仏です。中にも入れます。', en: 'A 13-meter bronze Buddha at Kotoku-in. You can step inside.' },
    img: '/assets/route/KAMAKURA_BIG BUDA1.webp', pos: '50% 30%',
    alt: { ja: '鎌倉大仏', en: 'The Great Buddha of Kamakura' },
    tags: [from4],
  },
  {
    id: 'hasedera', ride: 'ebike',
    name: { ja: '長谷寺', en: 'Hasedera' },
    time: null,
    text: { ja: '大仏のすぐ近くの寺です。紫陽花で知られています。', en: 'A temple close to the Great Buddha. Known for its hydrangeas.' },
    img: '/assets/spots/spot-hasedera.webp', pos: '50% 50%',
    alt: { ja: '長谷寺のお堂の屋根', en: 'Temple roofs at Hasedera' },
    tags: [from4],
  },
  {
    id: 'yuigahama', ride: 'ebike',
    name: { ja: '由比ヶ浜', en: 'Yuigahama Beach' },
    time: { ja: '店から約10分', en: 'About 10 min from the shop' },
    text: { ja: '若宮大路の先の浜です。海沿いを稲村ヶ崎へ走れます。夕方は富士山のシルエットも見えます。', en: 'The beach at the end of Wakamiya-oji. Ride the shore to Inamuragasaki. Mt. Fuji at sunset.' },
    img: '/assets/spots/spot-yuigahama.webp', pos: '50% 55%',
    alt: { ja: '夏の由比ヶ浜', en: 'Yuigahama Beach in summer' },
    credit: { name: 'Dick Thomas Johnson', src: 'https://commons.wikimedia.org/wiki/File:Yuigahama_Beach_(53149274022).jpg', license: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0' },
    tags: [from2],
  },
  {
    id: 'crossing', ride: 'ebike',
    name: { ja: '鎌倉高校前の踏切', en: 'Kamakura-Kokomae Crossing' },
    time: null,
    text: { ja: 'スラムダンクのオープニングで知られる、海の前の踏切です。江ノ島へ行く途中にあります。', en: 'The crossing from the opening of Slam Dunk, right by the sea. On the way to Enoshima.' },
    img: '/assets/spots/spot-crossing.webp', pos: '50% 50%',
    alt: { ja: '海の前の踏切を通る江ノ電', en: 'The Enoden train at the crossing by the sea' },
    tags: [from4],
  },
  {
    id: 'enoshima', ride: 'ebike',
    name: { ja: '江ノ島', en: 'Enoshima' },
    time: { ja: '店から約20分', en: 'About 20 min from the shop' },
    text: { ja: '134号線の海沿いを走って島へ。展望灯台、岩屋、しらすが楽しめます。', en: 'Ride coastal Route 134 to the island. Lighthouse, sea caves, shirasu.' },
    img: '/assets/route/KAMAKURA_BEACH1.webp', pos: '50% 50%',
    alt: { ja: '海沿いから見る江ノ島と富士山', en: 'Enoshima and Mt. Fuji from the shore' },
    imgSpots: { src: '/assets/route/ENOSHIMA2.webp', alt: { ja: '江ノ島の上から見るヨットハーバー', en: 'The yacht harbor seen from Enoshima' } },
    tags: [from4],
  },
];

/** CHOPPER で行く7つ（FOUNDATION 4-4 の 4。地図の押せる印の全部） */
export const chopperSpots: Spot[] = [
  {
    id: 'eno', ride: 'chopper',
    name: { ja: '江ノ島', en: 'Enoshima' },
    time: { ja: '鎌倉から15分', en: '15 min from Kamakura' },
    text: { ja: '134号線を西へ。海の向こうに島と、晴れた日は富士山が見えます。', en: 'West on Route 134. The island ahead and, on a clear day, Mt. Fuji.' },
    img: '/assets/spots/spot-eno-chopper.webp', pos: '50% 62%',
    alt: { ja: '江ノ島の橋の上のチョッパー', en: 'A chopper on the bridge to Enoshima' },
    tags: [cd(0)],
  },
  {
    id: 'zus', ride: 'chopper',
    name: { ja: '逗子・葉山', en: 'Zushi and Hayama' },
    time: { ja: '鎌倉から15〜20分', en: '15 to 20 min from Kamakura' },
    text: { ja: '鎌倉から東へ。静かな入り江と、御用邸のある海岸線です。', en: 'East of Kamakura. Quiet coves and the shoreline by the Imperial Villa.' },
    img: '/assets/route/ZUSHI.webp', pos: '50% 50%',
    alt: { ja: '逗子マリーナ', en: 'Zushi Marina' },
    tags: [cd(0)],
  },
  {
    id: 'suka', ride: 'chopper',
    name: { ja: '横須賀', en: 'Yokosuka' },
    time: { ja: '鎌倉から40分', en: '40 min from Kamakura' },
    text: { ja: '三浦半島の海沿いを走って着きます。', en: 'Along the coast of the Miura Peninsula.' },
    img: null,
    tags: [cd(1)],
  },
  {
    id: 'hak', ride: 'chopper',
    name: { ja: '箱根', en: 'Hakone' },
    time: { ja: '鎌倉から90分', en: '90 min from Kamakura' },
    text: { ja: 'ターンパイクを上り、芦ノ湖へ。タトゥーがあっても入れる温泉もあります。', en: 'Up the Turnpike to Lake Ashi. There is a tattoo-friendly onsen too.' },
    // 直す回3（REVIEW2_home_ebike N4）: 借り物の鳥居（route/HAKONE.webp）をやめ、ホームと同じ自社の写真（BEETLE RUN の箱根の森の道を走る列）に
    img: '/assets/after-run/d8/run-05.webp', pos: '12% 50%',
    alt: { ja: '箱根の森の道を走るチョッパーの列', en: 'Choppers riding a forest road in Hakone' },
    tags: [cd(2)],
    page: '/hakone',
  },
  {
    id: 'fuji', ride: 'chopper',
    name: { ja: '富士山', en: 'Mt. Fuji' },
    time: { ja: '鎌倉から2時間', en: '2 hours from Kamakura' },
    text: { ja: '箱根を越えて富士五湖へ。泊まりで行きます。', en: 'Past Hakone to the Fuji Five Lakes. An overnight trip.' },
    // 直す回3（N4）: 暗い湖の写真（route/MT FUJI VIEW.webp）が小さいカードで黒い板に見えた＝ホームと同じ明るい富士（自社・湘南の海と江ノ島の向こう）に
    img: '/assets/home/d8/fuji2.webp', pos: '62% 50%',
    alt: { ja: '江ノ島と海の向こうの富士山', en: 'Mt. Fuji beyond Enoshima and the sea' },
    tags: [c2],
    page: '/fuji',
  },
  {
    id: 'c1', ride: 'chopper',
    name: { ja: '東京の夜（首都高）', en: 'Tokyo Night Run' },
    time: { ja: '鎌倉から70分', en: '70 min from Kamakura' },
    text: { ja: 'ベイブリッジを渡って、夜の首都高へ。泊まりで行きます。タンデムでは C1 を走れません。', en: 'Over the Bay Bridge onto the Tokyo expressways at night. An overnight trip. No passengers on the C1 loop.' },
    // 直す回3（N4）: 借り物に見えたビルの空撮（chopper/promo/SHUTOKO_NIGHT.webp）をやめ、ホームと同じ自社の夜の走り（CHOPPER の動画のこま・576x720）に
    img: '/assets/home/d8/night-run.webp', pos: '50% 30%',
    alt: { ja: '夜の道をチョッパーで走る', en: 'Riding a chopper on the road at night' },
    tags: [c2],
    page: '/night-run',
  },
  {
    id: 'shi', ride: 'chopper',
    name: { ja: '下田', en: 'Shimoda' },
    time: null,
    text: { ja: '伊豆半島の南の港町です。', en: 'A port town in the south of the Izu Peninsula.' },
    img: null,
    tags: [],
  },
];

/** 長さごとの回り方（E-BIKE・FOUNDATION 4-3 の 6）。順路に見せない＝番号と線でつながない */
export const ebikeByLength: { k: string; ja: string; en: string }[] = [
  { k: '2 HOURS', ja: '鶴岡八幡宮・由比ヶ浜', en: 'Hachimangu, Yuigahama' },
  { k: '4 HOURS', ja: '大仏・長谷寺・由比ヶ浜・鎌倉高校前の踏切・江ノ島', en: 'Great Buddha, Hasedera, Yuigahama, the crossing, Enoshima' },
  { k: '8 HOURS', ja: '6つ全部を、寄り道しながら', en: 'All six, with time to stop' },
];

/** トップの Places to Ride.（6枚）: 鶴岡八幡宮・鎌倉大仏・由比ヶ浜・鎌倉高校前の踏切・江ノ島・箱根 */
export const homeSpots = (): Spot[] => {
  const e = (id: string) => ebikeSpots.find((s) => s.id === id)!;
  const c = (id: string) => chopperSpots.find((s) => s.id === id)!;
  return [e('hachimangu'), e('daibutsu'), e('yuigahama'), e('crossing'), e('enoshima'), c('hak')];
};

/** /chopper/ の The Road.（6枚）: 江ノ島・逗子と葉山・横須賀・箱根・富士山・東京の夜 */
// d5 直し（別の目 11・まとめ役 12/18）: 写真の無い場所（横須賀・下田）はカードに出さない（地図の印だけ）
export const chopperRoadSpots = (): Spot[] => chopperSpots.filter((s) => s.img);
/** カードに出す場所（写真のある物） */
export const withPhoto = (l: Spot[]): Spot[] => l.filter((s) => s.img);
/** 写真のある場所を先に（写真なしの行は後ろ）＝並びに穴が空かない */
export const photosFirst = (l: Spot[]): Spot[] => [...l.filter((s) => s.img), ...l.filter((s) => !s.img)];

export const st = (t: T, lang: string) => (lang === 'en' ? t.en : t.ja);
