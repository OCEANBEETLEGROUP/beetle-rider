/**
 * 行き先のカード（12/23・W96・W114）。ホームの PLACES TO RIDE・CHOPPER の行ける場所・地図の印・行き先のページが、ここの名前・一言・時間・写真を読む。
 *   SPOTS（別の係）が読む src/data/spots.ts はそのまま。
 *   時間は「鎌倉から」。出どころは今のサイトの数と、Google マップの車の経路（鎌倉駅から・2026-12-23 昼）。
 *   写真は ~/brdesign_work/1223day/photos/README.md（首都高だけ前からある chopper/promo/SHUTOKO_NIGHT）。バイクが写らない写真だけ。
 *   12/23 夕（W140・W148・W154）: 箱根は前から使っていた写真（route/HAKONE.webp・TAKE「もともとサイトで使っていた箱根画像に」）に戻した。小田原・熱海・三浦・鎌倉を足した。
 *     大きいカード（big＝写真2枚分）は spotsChopper・homeChopper・ebikeSpots の中で決める。小田原・熱海・三浦は写真が無いので、THE ROAD と同じ線の地図の絵（dest/map_*.webp）。写真が来たら src を替えるだけ。
 *   長さ（plan）は AI の考えた目安（往復の時間から）。値段は prices.ts。
 */
import { chopperDay, chopperMulti, ebikePlans, yen } from './prices';
import { rs } from '../lib/rs';
type T = { ja: string; en: string };
export interface Place10 {
  id: string;
  /** 地図の印の id（RouteMap の data-g） */
  g?: string;
  name: T; desc: T; time: T; plan: T; alt: T;
  src: string; srcset?: string; pos?: string; href: string;
  /** 写真2枚分の大きいカード（W154） */
  big?: true; tall?: true;
  /** 写真がまだ無い（src は地図の絵）。地図のポップアップは絵を出さない。写真が来たら消す */
  noPhoto?: true;
  /** 系列の店（W18・12/27）: 時間の下に出すインスタの ID。href は店のインスタ（新しいタブで開く） */
  ig?: string;
}
const dest = (n: string) => ({ src: `/assets/dest/${n}.webp`, srcset: `/assets/dest/${n}.webp 900w, /assets/dest/${n}@1800.webp 1800w` });
const route = (n: string) => ({ src: `/assets/route/${n}.webp`, srcset: rs(`/assets/route/${n}.webp`) });
const d9 = (n: string) => ({ src: `/assets/d9/dest/${n}.webp`, srcset: `/assets/d9/dest/${n}.webp 800w, /assets/d9/dest/${n}@1600.webp 1600w` });
const from = (ja: string, en: string): T => ({ ja: `鎌倉から${ja}`, en: `${en} from Kamakura` });
/** 鎌倉の中の場所は「店から」（E38・12/28。前は鎌倉の町の中なのに「鎌倉から5分」と出ていた） */
const shop = (ja: string, en: string): T => ({ ja: `店から${ja}`, en: `${en} from the shop` });
const day = (i: number): T => ({ ja: `${chopperDay[i].hours}時間 ${yen(chopperDay[i].yen)}`, en: `${chopperDay[i].hours}H ${yen(chopperDay[i].yen)}` });
const two: T = { ja: `2日 ${yen(chopperMulti[0].yen)}`, en: `2 days ${yen(chopperMulti[0].yen)}` };
const eb = (i: number): T => ({ ja: `${ebikePlans[i].hours}時間 ${yen(ebikePlans[i].yen)}`, en: `${ebikePlans[i].hours}H ${yen(ebikePlans[i].yen)}` });

export const chopperPlaces: Place10[] = [
  { id: 'hakone', g: 'hak', href: '/hakone', ...route('HAKONE'), pos: '50% 24%', name: { ja: '箱根', en: 'Hakone' },
    desc: { ja: '芦ノ湖と温泉の山。ターンパイクの峠を上って行きます。', en: 'Lake Ashi, hot springs and the Turnpike climb.' },
    time: from('90分', '90 min'), plan: day(2), alt: { ja: '芦ノ湖に立つ箱根神社の鳥居', en: 'The torii gate of Hakone Shrine on Lake Ashi' } },
  { id: 'fuji', g: 'fuji', href: '/fuji', ...dest('fuji'), pos: '50% 45%', name: { ja: '富士山', en: 'Mt. Fuji' },
    desc: { ja: '日本一の山を、湖のほとりから。箱根を越えて泊まりで。', en: "Japan's highest peak, seen from the lakes. Stay the night." },
    time: from('2時間', '2 hours'), plan: two, alt: { ja: '富士山', en: 'Mt. Fuji' } },
  { id: 'shuto', g: 'c1', href: '/night-run', src: '/assets/chopper/promo/SHUTOKO_NIGHT.webp', pos: '50% 38%', name: { ja: '首都高', en: 'Shuto Expressway' },
    desc: { ja: '夜の東京の高速道路。泊まりで、2日のプランで行きます。', en: 'Tokyo at night on elevated roads. An overnight trip, on the 2-day plan.' },
    time: from('70分', '70 min'), plan: two, alt: { ja: '夜の首都高と東京のビル', en: 'The Shuto Expressway at night' } },
  { id: 'yokohama', g: 'yoko', href: '/yokohama', ...dest('yokohama'), pos: '50% 50%', name: { ja: '横浜', en: 'Yokohama' },
    desc: { ja: '赤レンガ倉庫とベイブリッジ。海沿いの大きな港町です。', en: 'Red brick warehouses, the harbor and the Bay Bridge.' },
    time: from('45分', '45 min'), plan: day(1), alt: { ja: '横浜の港の夜景', en: 'The Yokohama harbor skyline' } },
  { id: 'daikoku', g: 'dai', href: '/daikoku', ...dest('daikoku_night'), pos: '50% 72%', name: { ja: '大黒PA', en: 'Daikoku PA' },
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

/** 12/23（W148）で足した4つ。CHOPPER のページの9枚（chopperPlaces）には入れていない＝地図・SPOTS・行き先のページが読む */
export const morePlaces: Place10[] = [
  { id: 'kamakura', g: 'kama', href: '/kamakura', ...dest('hachimangu'), pos: '40% 60%', name: { ja: '鎌倉', en: 'Kamakura' },
    desc: { ja: '店のある町。寺と海を、E-BIKE でもチョッパーでも。', en: 'Our home town. Temples and the sea, by e-bike or chopper.' },
    time: { ja: '店を出てすぐ', en: 'Right outside the shop' }, plan: { ja: `E-BIKE ${eb(0).ja}`, en: `E-BIKE ${eb(0).en}` }, alt: { ja: '鶴岡八幡宮の本宮と石段', en: 'The main hall and stone steps of Tsurugaoka Hachimangu' } },
  { id: 'miura', g: 'miura', href: '/miura', ...dest('miura'), pos: '50% 46%', name: { ja: '三浦・三崎', en: 'Miura · Misaki' },
    desc: { ja: 'まぐろの港と城ヶ島。三浦半島のいちばん南です。', en: 'A tuna port and Jogashima island, at the tip of the peninsula.' },
    time: from('70分', '70 min'), plan: day(1), alt: { ja: '三浦の崖と海', en: 'Cliffs and the sea in Miura' } },
  { id: 'odawara', g: 'oda', href: '/odawara', ...dest('odawara'), pos: '50% 60%', name: { ja: '小田原', en: 'Odawara' },
    desc: { ja: '海の見えるお城と漁港の町。箱根の入口です。', en: 'A castle with a sea view, a fishing port, and the gate to Hakone.' },
    time: from('60分', '60 min'), plan: day(1), alt: { ja: '小田原城の天守閣と石垣', en: 'The keep and stone wall of Odawara Castle' } },
  { id: 'atami', g: 'ata', href: '/atami', ...dest('atami'), pos: '50% 65%', name: { ja: '熱海', en: 'Atami' },
    desc: { ja: '砂浜のすぐ横に温泉の宿が並ぶ、海の温泉町です。', en: 'A hot spring town right on the beach.' },
    time: from('90分', '90 min'), plan: day(2), alt: { ja: '熱海の港に並ぶ船と山の上の城', en: 'Boats in Atami harbor below the hilltop castle' } },
];
/** 地図の印とそのページ、全部で13 */
export const allPlaces: Place10[] = [...chopperPlaces, ...morePlaces];
export const place10 = (id: string): Place10 => (allPlaces.find((p) => p.id === id) ?? townSpots.find((p) => p.id === id) ?? homeEbike.find((p) => p.id === id))!;
const big = (p: Place10): Place10 => ({ ...p, big: true });
/** 縦に2マス（W170・12/23 夜 TAKE「箱根と鎌倉大仏は縦に2マス使うのどう？」） */
const tall = (p: Place10): Place10 => ({ ...p, tall: true });

/** 系列の店（W18・12/27。TAKE 12/17「茅ヶ崎店や江ノ島のカフェも入れてほしい」）。地図には印を足さない。
 *   時間は Google マップの車の経路（鎌倉駅から カフェ 23〜25分・茅ヶ崎 36〜38分）。店の名前が出たらインスタの ID も必ず書く */
export const shopCafe: Place10 = { id: 'obbc', href: 'https://www.instagram.com/oceanbeetle_breakfastclub/', ig: '@oceanbeetle_breakfastclub', ...dest('obbc_enoshima'), pos: '50% 6%', name: { ja: 'OCEANBEETLE BREAKFAST CLUB', en: 'OCEANBEETLE BREAKFAST CLUB' },
  desc: { ja: '134号線沿いの系列のカフェ。シナモンロールとコーヒーがあります。', en: 'Our sister cafe on Route 134, just past Enoshima. Cinnamon rolls and coffee.' },
  time: from('25分', '25 min'), plan: day(0), alt: { ja: 'OCEANBEETLE BREAKFAST CLUB のシナモンロール', en: 'Cinnamon rolls at OCEANBEETLE BREAKFAST CLUB' } };
export const shopChigasaki: Place10 = { id: 'chigasaki', g: 'chigasaki', href: 'https://www.instagram.com/oceanbeetle.chigasaki/', ig: '@oceanbeetle.chigasaki', src: '/assets/dest/ob_chigasaki.webp', pos: '50% 38%', name: { ja: 'OCEANBEETLE 茅ヶ崎店', en: 'OCEANBEETLE Chigasaki' },
  desc: { ja: '134号線を西へ走った先にある系列の店。ヘルメットと服、バイクが並んでいます。', en: 'Our sister shop, west along Route 134. Helmets, apparel and bikes.' },
  time: from('40分', '40 min'), plan: day(0), alt: { ja: 'OCEANBEETLE 茅ヶ崎店の棚に並ぶヘルメット', en: 'Helmets on the shelves at OCEANBEETLE Chigasaki' } };

/** SPOTS の CHOPPER の14枚（W154・W18）。箱根・大黒・茅ヶ崎店・下田が2マス＝18マス＝PC 3列×6段・768px から2列で欠けなし。この順を変えるときは段の合計を数え直す */
export const spotsChopper: Place10[] = [
  tall(place10('hakone')), place10('fuji'),
  place10('shuto'), big(place10('daikoku')),
  place10('yokohama'), place10('kamakura'), place10('enoshima'),
  place10('hayama'), place10('yokosuka'), place10('miura'),
  big(shopChigasaki), place10('odawara'),
  place10('atami'), big(place10('shimoda')),   // 茅ヶ崎店を足した分、欠けたマスを作らないように下田も2マス＝18マス＝3列×6段（W18）
];

/** CHOPPER のページの10枚（W154）。箱根と大黒が2マス＝12マス＝3列×4段。鎌倉はチョッパーの値段で出す。小さい札が8枚＝偶数なので <ul> に is-even を付ける */
export const chopperTen: Place10[] = [
  tall(place10('hakone')), place10('fuji'),
  place10('shuto'), big(place10('daikoku')),
  place10('yokohama'), place10('enoshima'), place10('hayama'),
  place10('yokosuka'), { ...place10('kamakura'), plan: day(0) }, place10('shimoda'),
];

/** ホームの CHOPPER の7枚（W154）。箱根と大黒が2マス＝9マス＝3列×3段。横浜と大黒は、大黒を大きく見せるために分けた（前は1枚にまとめていた） */
export const homeChopper: Place10[] = [
  tall(place10('hakone')), place10('fuji'),
  place10('shuto'), big(place10('daikoku')),
  place10('yokohama'), place10('enoshima'), place10('hayama'),
];

/** E-BIKE の6枚（E-BIKE のページが読む。ホームと SPOTS は下の ebikeSpots）。行き先は SPOTS の区画（id は spots.ts と同じ） */
export const homeEbike: Place10[] = [
  { id: 'daibutsu', href: '/great-buddha', ...dest('daibutsu'), pos: '26% 10%', name: { ja: '鎌倉大仏', en: 'Great Buddha' },
    desc: { ja: '空の下に座る国宝の大仏。中にも入れます。', en: 'A bronze national treasure. You can step inside.' },
    time: shop('15分', '15 min'), plan: eb(1), alt: { ja: '鎌倉大仏', en: 'The Great Buddha of Kamakura' } },
  { id: 'hachimangu', href: '/hachimangu', ...dest('hachimangu'), pos: '50% 50%', name: { ja: '鶴岡八幡宮', en: 'Hachimangu' },
    desc: { ja: '鎌倉を代表する神社。若宮大路をまっすぐ北へ。', en: "Kamakura's main shrine, straight up Wakamiya-oji." },
    time: shop('5分', '5 min'), plan: eb(0), alt: { ja: '鶴岡八幡宮', en: 'Tsurugaoka Hachimangu shrine' } },
  { id: 'hasedera', href: '/hasedera', ...dest('hasedera'), pos: '50% 60%', name: { ja: '長谷寺', en: 'Hasedera' },
    desc: { ja: '大仏のすぐ近くの寺。紫陽花で知られています。', en: 'A temple near the Great Buddha, known for hydrangeas.' },
    time: shop('15分', '15 min'), plan: eb(1), alt: { ja: '長谷寺', en: 'Hasedera temple' } },
  { id: 'crossing', href: '/kamakura-kokomae', src: '/assets/dest/kamakurakoko.webp', srcset: '/assets/dest/kamakurakoko.webp 600w, /assets/dest/kamakurakoko@1800.webp 1200w', pos: '50% 30%', name: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' },
    desc: { ja: 'スラムダンクのオープニングで知られる、海の前の踏切。', en: 'The crossing from the opening of Slam Dunk.' },
    time: shop('20分', '20 min'), plan: eb(1), alt: { ja: '鎌倉高校前の踏切と海', en: 'The Kamakura-Kokomae crossing and the sea' } },
  { id: 'yuigahama', href: '/yuigahama', ...dest('yuigahama'), pos: '50% 50%', name: { ja: '由比ヶ浜', en: 'Yuigahama Beach' },
    desc: { ja: '若宮大路の先に広がる砂浜。夕方は富士山の影も。', en: 'The beach at the end of town. Mt. Fuji at sunset.' },
    time: shop('10分', '10 min'), plan: eb(0), alt: { ja: '由比ヶ浜', en: 'Yuigahama Beach' } },
  { id: 'enoshima', href: '/enoshima', ...dest('enoshima_day'), pos: '50% 40%', name: { ja: '江ノ島', en: 'Enoshima' },
    desc: { ja: '海沿いを走って渡る島。展望灯台と岩屋、しらす。', en: 'Ride the coast to the island. Lighthouse and sea caves.' },
    time: from('25〜30分', '25 to 30 min'), plan: eb(1), alt: { ja: '昼の江ノ島', en: 'Enoshima by day' } },
];

/** 鎌倉の6か所（W188・12/23 夜 TAKE「報国寺、小町通、延長寺（竹林）、銭洗、円覚寺、稲村ヶ崎もページ作っていれて」）。
 *   「延長寺（竹林）」は 英勝寺（竹の庭がある扇ガ谷の寺）と読んだ。時間は店からの道の長さで出した AI の目安（既にある 15分＝大仏 2.8km などと同じ速さ）。
 *   小町通り・銭洗弁財天・円覚寺・稲村ヶ崎は TAKE が 12/28 に渡した写真（7枚。2枚目は destinations10 の shot）。残りは自由に使える写真（CC BY・CC BY-SA。撮った人と許諾は LegalPage の一番下 PHOTO_CREDITS に書く） */
export const townSpots: Place10[] = [
  { id: 'hokokuji', href: '/hokokuji', ...dest('hokokuji'), pos: '50% 45%', name: { ja: '報国寺', en: 'Hokokuji' },
    desc: { ja: '約2千本の竹の庭で知られる寺。', en: 'A temple known for its garden of 2,000 bamboo.' },
    time: shop('10分', '10 min'), plan: eb(0), alt: { ja: '日の光が差す報国寺の竹', en: 'Sun through the bamboo at Hokokuji' } },
  { id: 'komachi', href: '/komachi-street', ...dest('komachi-gate'), pos: '58% 0%', name: { ja: '小町通り', en: 'Komachi Street' },
    desc: { ja: '鎌倉駅から八幡宮へ続く、食べ歩きと土産の通り。', en: 'Food and souvenirs, from the station to the shrine.' },
    time: shop('5分', '5 min'), plan: eb(0), alt: { ja: '人でにぎわう小町通りと赤い看板', en: 'Crowds under the red sign on Komachi Street' } },
  { id: 'eishoji', href: '/eishoji', ...dest('eishoji-hall'), pos: '50% 60%', name: { ja: '英勝寺', en: 'Eishoji' },
    desc: { ja: '江戸時代の仏殿が残る、静かな尼寺。', en: 'A quiet convent temple with a hall from the 1600s.' },
    time: shop('10分', '10 min'), plan: eb(0), alt: { ja: '英勝寺の仏殿', en: 'The main hall at Eishoji' } },
  { id: 'zeniarai', href: '/zeniarai-benten', ...dest('zeniarai-gate'), pos: '60% 50%', name: { ja: '銭洗弁財天', en: 'Zeniarai Benten' },
    desc: { ja: '岩のトンネルの先の神社。洞窟の水でお金を洗います。', en: 'Through a rock tunnel, a shrine where you wash your money.' },
    time: shop('15分', '15 min'), plan: eb(0), alt: { ja: '銭洗弁財天の石の鳥居と提灯', en: 'The stone torii and lanterns at Zeniarai Benten' } },
  { id: 'engakuji', href: '/engakuji', ...dest('engakuji-roofs'), pos: '68% 30%', name: { ja: '円覚寺', en: 'Engakuji' },
    desc: { ja: '北鎌倉駅のすぐ前にある、大きな禅の寺。', en: 'A great Zen temple by Kita-Kamakura Station.' },
    time: shop('15分', '15 min'), plan: eb(1), alt: { ja: '円覚寺の山門', en: 'The Sanmon gate of Engakuji' } },
  { id: 'inamura', href: '/inamuragasaki', ...dest('inamura-fuji'), pos: '25% 40%', name: { ja: '稲村ヶ崎', en: 'Inamuragasaki' },
    desc: { ja: '江ノ島と富士山が並んで見える岬。夕日の名所です。', en: 'A cape facing Enoshima and Mt. Fuji. Come at sunset.' },
    time: shop('15分', '15 min'), plan: eb(1), alt: { ja: '稲村ヶ崎から見る富士山と夕日', en: 'Sunset beside Mt. Fuji, seen from Inamuragasaki' } },
  { id: 'kenchoji', href: '/kenchoji', ...dest('kenchoji'), pos: '60% 50%', name: { ja: '建長寺', en: 'Kenchoji' },
    desc: { ja: '鎌倉五山の第一位。1253年に開かれた禅の寺です。', en: 'First of the five great Zen temples, founded in 1253.' },
    time: shop('10分', '10 min'), plan: eb(0), alt: { ja: '建長寺の境内に並ぶお堂', en: 'The great wooden halls of Kenchoji' } },
  { id: 'meigetsuin', href: '/meigetsuin', ...dest('meigetsuin'), pos: '50% 50%', name: { ja: '明月院', en: 'Meigetsuin' },
    desc: { ja: '6月の青い紫陽花と、丸い窓の寺。', en: 'Blue hydrangeas in June, and a round window.' },
    time: shop('15分', '15 min'), plan: eb(1), alt: { ja: '明月院の丸い窓と奥の庭', en: 'The round window at Meigetsuin' } },
  { id: 'shichiri', href: '/shichirigahama', ...dest('shichiri'), pos: '50% 50%', name: { ja: '七里ヶ浜', en: 'Shichirigahama' },
    desc: { ja: '江ノ島に向かって走る、海沿いの道と長い砂浜。', en: 'A long beach and the coast road toward Enoshima.' },
    time: shop('15〜20分', '15 to 20 min'), plan: eb(1), alt: { ja: '七里ヶ浜の砂浜と江ノ島', en: 'The beach at Shichirigahama with Enoshima ahead' } },
];
/** E-BIKE の地図の16（W187・W231）。印の id は地図の絵（town-pc.svg・town-m.svg）と同じ */
const zushiE: Place10 = { ...chopperPlaces.find((p) => p.id === 'hayama')!, id: 'zushi', time: from('20分', '20 min'), plan: eb(1) };
export const ebikeMap: Place10[] = [...homeEbike, ...townSpots, zushiE].map((p) => ({ ...p, g: p.id }));

/** ホームと SPOTS の E-BIKE の7枚（W154）。鎌倉高校前と大仏が2マス＝9マス＝3列×3段。7枚目は報国寺 */
const ebs = (id: string): Place10 => homeEbike.find((p) => p.id === id)!;
export const ebikeSpots: Place10[] = [
  { ...big(ebs('crossing')), src: '/assets/d9/dest/kama_crossing.webp', srcset: '/assets/d9/dest/kama_crossing.webp 1000w, /assets/d9/dest/kama_crossing@1600.webp 2000w', pos: '26% 40%', alt: { ja: '夕方の鎌倉高校前の踏切と海', en: 'The Kamakura-Kokomae crossing and the sea at dusk' } }, tall(ebs('daibutsu')),
  ebs('hachimangu'), ebs('yuigahama'),
  ebs('hasedera'), ebs('enoshima'),
  townSpots[0], // 報国寺（12/23 夜・TAKE「オール・オブ・鎌倉はいらない」＝/kamakura のカードを外した。ページは残す）
];

/** PlaceCard に渡す形にする */
export const card10 = (p: Place10, lang: 'ja' | 'en', lp: (path: string, l: 'ja' | 'en') => string) => {
  const [path, hash] = p.href.split('#');
  const out = p.href.startsWith('https:');
  return {
    ...(out && { target: '_blank', rel: 'noopener' }),
    href: out ? p.href : lp(path, lang).replace(/\/$/, '') + '/' + (hash ? '#' + hash : ''),
    src: p.src, srcset: p.srcset, pos: p.pos, alt: p.alt[lang], name: p.name[lang], jp: lang === 'ja',
    desc: p.desc[lang], time: p.time[lang], ig: p.ig, /* W177（TAKE「おすすめのプラン書かなくていいや。所要時間だけで」）: 値段とプランは写真の上に出さない */ big: p.big, tall: p.tall,
    sizes: p.tall ? '(min-width: 1024px) 860px, (min-width: 768px) 110vw, 190vw' : p.big ? '(min-width: 1248px) 776px, (min-width: 1024px) 66vw, 100vw' : '(min-width: 1248px) 368px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw',
  };
};

/** SPOTS の E-BIKE の15枚（W231 で建長寺・七里ヶ浜・明月院を足した＝18マス＝3列×6段。W188・12/23 夜 TAKE「報国寺を2段に」）。報国寺を縦2マス＝15マス＝3列×5段。竹の写真の2枚（報国寺・英勝寺）は離す */
const tw = (id: string): Place10 => townSpots.find((p) => p.id === id)!;
export const spotsEbike: Place10[] = [...ebikeSpots.slice(0, 4), tall(tw('hokokuji')), ebs('hasedera'), ebs('enoshima'), tw('komachi'), tw('zeniarai'), tw('engakuji'), tw('inamura'), tw('kenchoji'), tw('shichiri'), tw('meigetsuin'), tw('eishoji')];
