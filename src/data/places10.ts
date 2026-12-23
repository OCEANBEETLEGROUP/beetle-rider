/**
 * 行き先のカード（12/23・W96・W114）。ホームの PLACES TO RIDE・CHOPPER の行ける場所・地図の印・行き先のページが、ここの名前・一言・時間・写真を読む。
 *   SPOTS（別の係）が読む src/data/spots.ts はそのまま。
 *   時間は「鎌倉から」。出どころは今のサイトの数と、Google マップの車の経路（鎌倉駅から・2026-12-23 昼）。
 *   写真は ~/brdesign_work/1223day/photos/README.md（首都高だけ前からある chopper/promo/SHUTOKO_NIGHT）。バイクが写らない写真だけ。
 *   長さ（plan）は AI の考えた目安（往復の時間から）。値段は prices.ts。
 */
import { chopperDay, chopperMulti, ebikePlans, yen } from './prices';
type T = { ja: string; en: string };
export interface Place10 {
  id: string;
  /** 地図の印の id（RouteMap の data-g） */
  g?: string;
  name: T; desc: T; time: T; plan: T; alt: T;
  src: string; srcset?: string; pos?: string; href: string;
}
const dest = (n: string) => ({ src: `/assets/dest/${n}.webp`, srcset: `/assets/dest/${n}.webp 900w, /assets/dest/${n}@1800.webp 1800w` });
const from = (ja: string, en: string): T => ({ ja: `鎌倉から${ja}`, en: `${en} from Kamakura` });
const day = (i: number): T => ({ ja: `${chopperDay[i].hours}時間 ${yen(chopperDay[i].yen)}`, en: `${chopperDay[i].hours}H ${yen(chopperDay[i].yen)}` });
const two: T = { ja: `2日 ${yen(chopperMulti[0].yen)}`, en: `2 days ${yen(chopperMulti[0].yen)}` };
const eb = (i: number): T => ({ ja: `${ebikePlans[i].hours}時間 ${yen(ebikePlans[i].yen)}`, en: `${ebikePlans[i].hours}H ${yen(ebikePlans[i].yen)}` });

export const chopperPlaces: Place10[] = [
  { id: 'hakone', g: 'hak', href: '/hakone', ...dest('hakone'), pos: '50% 40%', name: { ja: '箱根', en: 'Hakone' },
    desc: { ja: '芦ノ湖と温泉の山。ターンパイクの峠を上って行きます。', en: 'Lake Ashi, hot springs and the Turnpike climb.' },
    time: from('90分', '90 min'), plan: day(2), alt: { ja: '芦ノ湖に立つ箱根神社の鳥居', en: 'The torii gate of Hakone Shrine on Lake Ashi' } },
  { id: 'fuji', g: 'fuji', href: '/fuji', ...dest('fuji'), pos: '50% 45%', name: { ja: '富士山', en: 'Mt. Fuji' },
    desc: { ja: '日本一の山を、湖のほとりから。箱根を越えて泊まりで。', en: "Japan's highest peak, seen from the lakes. Stay the night." },
    time: from('2時間', '2 hours'), plan: two, alt: { ja: '富士山', en: 'Mt. Fuji' } },
  { id: 'shuto', g: 'c1', href: '/night-run', src: '/assets/chopper/promo/SHUTOKO_NIGHT.webp', pos: '50% 38%', name: { ja: '首都高', en: 'Shuto Expressway' },
    desc: { ja: 'ビルの間を抜ける東京の高速道路。夜景の中を走ります。', en: 'Elevated roads between the towers of Tokyo. Best at night.' },
    time: from('70分', '70 min'), plan: two, alt: { ja: '夜の首都高と東京のビル', en: 'The Shuto Expressway at night' } },
  { id: 'yokohama', g: 'yoko', href: '/yokohama', ...dest('yokohama'), pos: '50% 50%', name: { ja: '横浜', en: 'Yokohama' },
    desc: { ja: '赤レンガ倉庫とベイブリッジ。海沿いの大きな港町です。', en: 'Red brick warehouses, the harbor and the Bay Bridge.' },
    time: from('45分', '45 min'), plan: day(1), alt: { ja: '横浜の港の夜景', en: 'The Yokohama harbor skyline' } },
  { id: 'daikoku', g: 'dai', href: '/daikoku', ...dest('daikoku'), pos: '50% 50%', name: { ja: '大黒PA', en: 'Daikoku PA' },
    desc: { ja: '車好きが集まる首都高のパーキング。世界中で有名です。', en: 'The expressway car park known to car fans worldwide.' },
    time: from('40分', '40 min'), plan: day(1), alt: { ja: '大黒パーキングエリアに並ぶ車', en: 'Cars at Daikoku Parking Area' } },
  { id: 'enoshima', g: 'eno', href: '/enoshima', ...dest('enoshima'), pos: '50% 50%', name: { ja: '江ノ島', en: 'Enoshima' },
    desc: { ja: '海沿いの134号線の先にある島。神社と灯台があります。', en: 'A shrine island at the end of coastal Route 134.' },
    time: from('20分', '20 min'), plan: day(0), alt: { ja: '夕方の江ノ島と海', en: 'Enoshima and the sea at dusk' } },
  { id: 'hayama', g: 'zus', href: '/zushi-hayama', ...dest('hayama'), pos: '50% 60%', name: { ja: '逗子・葉山', en: 'Zushi · Hayama' },
    desc: { ja: '静かな入り江と砂浜。海の向こうに富士山が見えます。', en: 'Quiet coves and beaches, with Mt. Fuji across the bay.' },
    time: from('15〜20分', '15 to 20 min'), plan: day(0), alt: { ja: '葉山の海', en: 'The sea at Hayama' } },
  { id: 'yokosuka', g: 'suka', href: '/yokosuka', ...dest('yokosuka'), pos: '50% 60%', name: { ja: '横須賀', en: 'Yokosuka' },
    desc: { ja: '軍港の町。スカジャンの生まれたどぶ板通りがあります。', en: 'A navy port, and the home of the sukajan jacket.' },
    time: from('40分', '40 min'), plan: day(1), alt: { ja: '横須賀の港', en: 'Yokosuka harbor' } },
  { id: 'shimoda', g: 'shi', href: '/shimoda', ...dest('shimoda'), pos: '0% 50%', name: { ja: '伊豆・下田', en: 'Izu · Shimoda' },
    desc: { ja: '伊豆半島の南の港町。海沿いの道と白い砂浜があります。', en: 'White beaches and an old port at the end of the Izu coast.' },
    time: from('約3時間', '3 hours'), plan: two, alt: { ja: '下田の海', en: 'The coast of Shimoda' } },
];
export const place10 = (id: string): Place10 => chopperPlaces.find((p) => p.id === id)!;

/** ホームの CHOPPER の6枚。横浜と大黒は1枚にまとめる（W96） */
export const homeChopper: Place10[] = [
  place10('hakone'), place10('fuji'), place10('shuto'),
  { ...place10('yokohama'), ...dest('yokohama_bridge'), pos: '50% 80%', name: { ja: '横浜・大黒', en: 'Yokohama · Daikoku' },
    desc: { ja: '港の夜景と、車好きが集まる大黒PA。橋でつながっています。', en: 'Harbor lights and the famous Daikoku car park, one bridge apart.' },
    alt: { ja: '横浜ベイブリッジ', en: 'The Yokohama Bay Bridge' } },
  place10('enoshima'), place10('hayama'),
];

/** ホームの E-BIKE の6枚。行き先は SPOTS の区画（id は spots.ts と同じ） */
export const homeEbike: Place10[] = [
  { id: 'daibutsu', href: '/spots#daibutsu', ...dest('daibutsu'), pos: '50% 10%', name: { ja: '鎌倉大仏', en: 'Great Buddha' },
    desc: { ja: '高さ約13mの青銅の大仏。中にも入れます。', en: 'A 13-meter bronze Buddha. You can step inside.' },
    time: from('15分', '15 min'), plan: eb(1), alt: { ja: '鎌倉大仏', en: 'The Great Buddha of Kamakura' } },
  { id: 'hachimangu', href: '/spots#hachimangu', ...dest('hachimangu'), pos: '50% 50%', name: { ja: '鶴岡八幡宮', en: 'Hachimangu' },
    desc: { ja: '鎌倉を代表する神社。若宮大路をまっすぐ北へ。', en: "Kamakura's main shrine, straight up Wakamiya-oji." },
    time: from('5分', '5 min'), plan: eb(0), alt: { ja: '鶴岡八幡宮', en: 'Tsurugaoka Hachimangu shrine' } },
  { id: 'hasedera', href: '/spots#hasedera', ...dest('hasedera'), pos: '50% 60%', name: { ja: '長谷寺', en: 'Hasedera' },
    desc: { ja: '大仏のすぐ近くの寺。紫陽花で知られています。', en: 'A temple near the Great Buddha, known for hydrangeas.' },
    time: from('15分', '15 min'), plan: eb(1), alt: { ja: '長谷寺', en: 'Hasedera temple' } },
  { id: 'crossing', href: '/spots#crossing', src: '/assets/dest/kamakurakoko.webp', srcset: '/assets/dest/kamakurakoko.webp 600w, /assets/dest/kamakurakoko@1800.webp 1200w', pos: '50% 30%', name: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' },
    desc: { ja: '海の前を江ノ電が横切る踏切。江ノ島へ行く途中です。', en: 'The Enoden crosses right in front of the sea.' },
    time: from('20分', '20 min'), plan: eb(1), alt: { ja: '鎌倉高校前の踏切と海', en: 'The Kamakura-Kokomae crossing and the sea' } },
  { id: 'yuigahama', href: '/spots#yuigahama', ...dest('yuigahama'), pos: '50% 50%', name: { ja: '由比ヶ浜', en: 'Yuigahama Beach' },
    desc: { ja: '若宮大路の先に広がる砂浜。夕方は富士山の影も。', en: 'The beach at the end of town. Mt. Fuji at sunset.' },
    time: from('10分', '10 min'), plan: eb(0), alt: { ja: '由比ヶ浜', en: 'Yuigahama Beach' } },
  { id: 'enoshima', href: '/spots#enoshima', ...dest('enoshima_day'), pos: '50% 40%', name: { ja: '江ノ島', en: 'Enoshima' },
    desc: { ja: '海沿いを走って渡る島。展望灯台と岩屋、しらす。', en: 'Ride the coast to the island. Lighthouse and sea caves.' },
    time: from('25〜30分', '25 to 30 min'), plan: eb(1), alt: { ja: '昼の江ノ島', en: 'Enoshima by day' } },
];

/** PlaceCard に渡す形にする */
export const card10 = (p: Place10, lang: 'ja' | 'en', lp: (path: string, l: 'ja' | 'en') => string) => {
  const [path, hash] = p.href.split('#');
  return {
    href: lp(path, lang).replace(/\/$/, '') + '/' + (hash ? '#' + hash : ''),
    src: p.src, srcset: p.srcset, pos: p.pos, alt: p.alt[lang], name: p.name[lang], jp: lang === 'ja',
    desc: p.desc[lang], time: p.time[lang], plan: p.plan[lang], sizes: '(min-width: 1248px) 368px, (min-width: 768px) 33vw, 100vw',
  };
};
