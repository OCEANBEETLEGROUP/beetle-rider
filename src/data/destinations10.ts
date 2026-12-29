/**
 * 行き先のページ13の中身（12/23・W114・W148）。DestinationPage がここだけを読む。
 *   箱根・富士・東京の夜の文は前の DATA のまま（言い方をそろえた所だけ直した）。横浜・大黒・江ノ島・逗子葉山・横須賀・下田は 12/23 に新しく書いた。
 *   名前・時間・カードの写真は places10.ts、値段は prices.ts。
 *   事実の出どころ（距離・時間・立ち寄り先）は ~/brdesign_work/1223day/NOTES_1.md の表。確かめられない物は書かない（二輪の駐輪場・ETC の割引など）。
 *   12/23 夕（W148）: 小田原・熱海・三浦・鎌倉を足した。事実の出どころは ~/brdesign_work/1223eve/NOTES_places.md。
 *     小田原・熱海・三浦はその場所の写真がまだ無い＝hero を書かず map を書く（トップが THE ROAD と同じ線の地図になる）。写真が来たら hero を書けば写真のトップに替わる。
 *     鎌倉は ebike を書く（値段が E-BIKE と CHOPPER の2段・車両の棚と予約の流れの代わりに乗り物の2枚のカード）。
 *   長さ（plans）の割り当ては AI の目安（往復の時間から）。店は 10:00〜18:00 なので、夜の行き先は2日から。
 */
import { rs } from '../lib/rs';
type T = { ja: string; en: string };
export type DestId = 'hakone' | 'fuji' | 'nightrun' | 'yokohama' | 'daikoku' | 'enoshima' | 'zushihayama' | 'yokosuka' | 'shimoda' | 'odawara' | 'atami' | 'miura' | 'kamakura' | 'hokokuji' | 'komachi' | 'eishoji' | 'zeniarai' | 'engakuji' | 'inamura' | 'hachimangu' | 'daibutsu' | 'hasedera' | 'yuigahama' | 'crossing' | 'kenchoji' | 'meigetsuin' | 'shichiri';
interface Photo { src: string; srcset?: string; sizes?: string; pos: string; alt: T; cap?: T }
export interface Dest10 {
  /** places10.ts の id（名前・時間・値段のカード） */
  place: string;
  title: string;
  meta: { title: T; desc: T };
  og: string;
  tag: T;
  intro: T;
  /** トップの写真。無いときは map（DestMap の場所）を書く */
  hero?: Photo;
  map?: 'odawara' | 'atami' | 'miura';
  /** 鎌倉の町の地図（TownMap・W188）。印の id は E-BIKE の地図と同じ。値段は E-BIKE だけ出す */
  town?: string;
  /** E-BIKE でも行ける場所（鎌倉）。長さ3つ */
  /** E-BIKE の値段も出すが、チョッパーの車両の棚・免許・予約の流れも残す（江ノ島） */
  keep?: true;
  ebike?: { h: 2 | 4 | 8; rec?: true; t: T }[];
  /** 要点の行（ピクトの名前と文） */
  facts: { i: string; t: T }[];
  /** 鎌倉からの道のり（左から順） */
  way: { t: T; s: T }[];
  ride: Photo;
  /** 左の大きい写真に入れる場所。写真で確かめられる物が無い行き先は書かない */
  shot?: Photo & { name: T; desc: T };
  spots: { name: T; desc: T; href?: string }[];
  /** 長さ3つ（短い順）。おすすめは rec（無ければ1つ目）。h＝時間・d＝日数 */
  plans: { h?: 4 | 6 | 8; d?: number; rec?: true; t: T }[];
  road: { i: string; t: T; d: T; w?: T; more?: T; to: 'toll' | 'fuel' | 'top' | 'start' }[];
  pick: T;
  near: string[];
}
const dst = (n: string) => ({ src: `/assets/dest/${n}.webp`, srcset: `/assets/dest/${n}.webp 900w, /assets/dest/${n}@1800.webp 1800w` });
const destp = (n: string) => ({ src: `/assets/dest/${n}.webp`, srcset: `/assets/dest/${n}.webp 900w, /assets/dest/${n}@1800.webp 1800w` });
const route = (n: string) => ({ src: `/assets/route/${n}.webp`, srcset: rs(`/assets/route/${n}.webp`) });
const d9 = (n: string) => ({ src: `/assets/d9/dest/${n}.webp`, srcset: `/assets/d9/dest/${n}.webp 800w, /assets/d9/dest/${n}@1600.webp 1600w` });
const run = (n: string) => ({ src: `/assets/after-run/d8/${n}.webp`, srcset: `/assets/after-run/d8/${n}-800.webp 800w, /assets/after-run/d8/${n}.webp 1600w` });
const promo = (n: string) => ({ src: `/assets/chopper/promo/${n}.webp`, srcset: rs(`/assets/chopper/promo/${n}.webp`, undefined, 1.5) });

const start: { t: T; s: T } = { t: { ja: '鎌倉', en: 'Kamakura' }, s: { ja: '店を出発', en: 'Leave the shop' } };
const FUEL = { i: 'fuel', t: { ja: 'ガソリン', en: 'Fuel' }, d: { ja: 'タンクは小さい（6〜8.5L）。こまめに入れます。', en: 'Small tank (6 to 8.5 L). Fill up often.' }, w: { ja: 'ハイオクだけ（ノズルの文字を見る）。', en: 'High-octane only: look for the word ハイオク.' }, to: 'fuel' as const };
const TOLL = { i: 'toll', t: { ja: '料金所', en: 'Toll gates' }, d: { ja: 'ETC はありません。緑の「一般」で、現金かカード。', en: 'No ETC on the bike. GREEN 一般 lane, cash or card.' }, w: { ja: '紫の ETC には入らない。', en: 'Never the PURPLE ETC lane.' }, to: 'toll' as const };
/** E11（12/28）: 首都高の入口は ETC 専用が増えている。首都高を通る3つのページ（首都高・大黒・横浜）はこちら。🔴 具体の入口の名前は書かない（変わるので、店で聞いてもらう） */
const TOLL_SHUTO = { ...TOLL, more: { ja: '首都高の入口は、ETC 専用が増えています。使えるのは、緑の「一般」がある入口だけです。乗る前に、通れる入口を店で聞いてください。', en: 'More and more Shuto Expressway entrances are ETC-only. You can only use an entrance with a GREEN 一般 lane. Ask us at the shop which entrances you can use before you ride.' } };
const NOTOLL = { i: 'toll', t: { ja: '料金所は無い', en: 'No toll gates' }, d: { ja: '一般道だけで着きます。高速の料金はかかりません。', en: 'Ordinary roads all the way. No tolls to pay.' }, to: 'toll' as const };
const CASH = (ja: string, en: string) => ({ i: 'tag', t: { ja: '現金を持つ', en: 'Carry cash' }, d: { ja, en }, to: 'toll' as const });

const sea: Photo = { ...promo('674A3883'), pos: '50% 60%', alt: { ja: '海沿いの道を並んで走る2台のチョッパー', en: 'Two choppers side by side on a coast road' } };

export const dest10: Record<DestId, Dest10> = {
  hakone: {
    place: 'hakone', title: 'HAKONE', og: '/assets/route/HAKONE.webp',
    meta: {
      title: { ja: '箱根ツーリング｜ターンパイクと温泉｜BEETLE RIDER 鎌倉', en: 'Hakone by Chopper: Turnpike & Onsen｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで箱根へ。ターンパイクのワインディング、大観山の絶景、タトゥーOKの天山湯治郷。日帰りでも1泊でも。', en: 'Ride from Kamakura to Hakone: the Turnpike climb, Taikanzan lookout, tattoo-friendly Tenzan onsen. Day trip or overnight.' },
    },
    tag: { ja: '温泉・日帰りできます', en: 'Onsen. Works as a day trip.' },
    intro: {
      ja: '134号線を西へ約40km。海を離れて峠に入り、ターンパイクを上ると、芦ノ湖と相模湾が見えます。日帰りで温泉に入って帰ることも、湖のそばに1泊することもできます。',
      en: 'Forty kilometers west on Route 134, then the road leaves the sea and climbs. Up the Turnpike, Lake Ashi and Sagami Bay spread out below. Soak in an onsen and ride home, or stay the night by the lake.',
    },
    hero: { ...route('HAKONE'), pos: '50% 38%', alt: { ja: '芦ノ湖に立つ箱根神社の鳥居', en: 'The torii gate of Hakone Shrine on Lake Ashi' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から芦ノ湖まで片道 約60km・90分', en: 'About 60km, 90 min one way from Kamakura to Lake Ashi' } },
      { i: 'tag', t: { ja: 'ターンパイクなどの料金所は、現金も持っていってください', en: 'Carry cash: some toll gates are cash-only' } },
      { i: 'clock', t: { ja: '日帰りは8時間。泊まるなら2日のプランです', en: 'Day trip: 8 hours. Stay the night: 2-day plan.' } },
    ],
    way: [
      start,
      { t: { ja: '国道134号', en: 'Route 134' }, s: { ja: '海沿いを西へ', en: 'West along the sea' } },
      { t: { ja: '小田原', en: 'Odawara' }, s: { ja: '鎌倉から60分', en: '60 min from Kamakura' } },
      { t: { ja: 'ターンパイク', en: 'Turnpike' }, s: { ja: '山を上る14km', en: '14km up the mountain' } },
      { t: { ja: '箱根', en: 'Hakone' }, s: { ja: '鎌倉から90分', en: '90 min from Kamakura' } },
    ],
    ride: { ...run('run-05'), pos: '50% 50%', alt: { ja: '箱根の山の道を列になって走るチョッパー', en: 'A line of choppers on a mountain road in Hakone' }, cap: { ja: '箱根の山の道。BEETLE RUN（2026年12月8日）', en: 'A mountain road in Hakone. BEETLE RUN, Dec 8, 2026.' } },
    shot: { ...d9('hak_mtn'), pos: '50% 50%', alt: { ja: '湯気の上がる大涌谷', en: 'Steam rising over Owakudani' }, name: { ja: '大涌谷', en: 'Owakudani' }, desc: { ja: '山の斜面から白い湯気が上がる火山の谷です。', en: 'A volcanic valley with white steam rising from the slopes.' } },
    spots: [
      { name: { ja: '箱根ターンパイク', en: 'Hakone Turnpike' }, desc: { ja: '全長約14km、標高1,000mまで上る有料の道です。向こうからも車が来ます。左の車線を守ってください。', en: 'A 14km toll road that climbs to 1,000m. Traffic comes the other way too, so keep to the left lane.' } },
      { name: { ja: '大観山展望台', en: 'Taikanzan Lookout' }, desc: { ja: 'ターンパイクの頂上で、富士山と芦ノ湖が見えます。週末の朝はバイクが並びます。', en: 'The top of the Turnpike, with Mt. Fuji over Lake Ashi. Riders gather here on weekend mornings.' } },
      { name: { ja: '天山湯治郷', en: 'Tenzan Tojikyo' }, desc: { ja: '山あいの日帰り温泉。タトゥーがあっても入れます。', en: 'A day-use hot spring in the hills. Guests with tattoos are welcome.' } },
      { name: { ja: '芦ノ湖', en: 'Lake Ashi' }, desc: { ja: '泊まるなら湖のそばへ。朝は静かな湖と富士が見えます。', en: 'Staying overnight? Sleep by the lake. Calm water and Mt. Fuji at dawn.' } },
    ],
    plans: [
      { h: 8, t: { ja: '日帰りで温泉まで', en: 'A day trip with an onsen' } },
      { d: 2, t: { ja: '湖のそばに1泊', en: 'One night by the lake' } },
      { d: 3, t: { ja: '箱根から富士へ2泊', en: 'Two nights, on to Mt. Fuji' } },
    ],
    road: [TOLL, FUEL, CASH('箱根方面は、カードが使えない料金所や店があります。', 'Some toll gates and shops near Hakone are cash-only.')],
    pick: { ja: '日帰りは8時間、泊まるなら2日のプランで予約します。', en: 'Day trip: 8 hours. Staying overnight: the 2-day plan.' },
    near: ['odawara', 'fuji', 'atami'],
  },

  fuji: {
    place: 'fuji', title: 'MT. FUJI', og: '/assets/route/MT FUJI VIEW.webp',
    meta: {
      title: { ja: '富士ツーリング 1泊2日｜BEETLE RIDER 鎌倉', en: 'Mt. Fuji Overnight Tour by Chopper｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで富士五湖へ。河口湖・大石公園、山中湖パノラマ台、本栖湖。', en: 'Ride from Kamakura to the Fuji Five Lakes: Oishi Park, Lake Yamanaka Panorama-dai, Lake Motosu.' },
    },
    tag: { ja: '1泊2日から', en: 'Overnight. From 2 days.' },
    intro: {
      ja: '箱根を越えた先に富士山があります。夕方に湖に着き、観光バスが来る前の早朝に湖のまわりを走ります。',
      en: 'Mt. Fuji is just past Hakone. Reach the lake by evening and ride the shore at dawn, before the tour buses arrive.',
    },
    hero: { ...dst('fuji'), pos: '50% 45%', alt: { ja: '朝の光が当たる富士山', en: 'Mt. Fuji in the morning light' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約100km・2時間から（箱根経由）', en: 'About 100km, 2 hours or more from Kamakura via Hakone' } },
      { i: 'tag', t: { ja: '料金所と山のあたりは、現金も持っていってください', en: 'Carry cash for tolls and mountain areas' } },
      { i: 'clock', t: { ja: '2日のプランから（1泊2日・2泊3日）', en: 'The 2-day plan or longer' } },
    ],
    way: [
      start,
      { t: { ja: '小田原', en: 'Odawara' }, s: { ja: '鎌倉から60分', en: '60 min from Kamakura' } },
      { t: { ja: '箱根', en: 'Hakone' }, s: { ja: '鎌倉から90分', en: '90 min from Kamakura' } },
      { t: { ja: '富士の湖', en: 'The Fuji lakes' }, s: { ja: '鎌倉から2時間から', en: '2 hours or more from Kamakura' } },
    ],
    ride: { ...promo('2512080008'), pos: '50% 40%', alt: { ja: '江ノ島と富士山を背に並んだチョッパー', en: 'Choppers lined up with Enoshima and Mt. Fuji behind' }, cap: { ja: '出発は鎌倉の海沿いから。江ノ島の向こうに、これから向かう富士。', en: 'You start on the Kamakura coast, with Mt. Fuji ahead past Enoshima.' } },
    shot: { ...d9('fuji_a'), pos: '70% 50%', alt: { ja: '新倉山の五重塔と富士山', en: 'The Chureito Pagoda and Mt. Fuji' }, name: { ja: '新倉山の五重塔', en: 'Chureito Pagoda' }, desc: { ja: '赤い五重塔の向こうに、富士山と町が見えます。', en: 'A red five-story pagoda with Mt. Fuji and the town behind it.' } },
    spots: [
      { name: { ja: '河口湖・大石公園', en: 'Lake Kawaguchi · Oishi Park' }, desc: { ja: '湖の向こうに富士が見える定番の場所です。早朝は逆さ富士が見られることがあります。', en: 'The classic view of Mt. Fuji over the lake. Early mornings can bring a mirror reflection.' } },
      { name: { ja: '山中湖パノラマ台', en: 'Yamanaka Panorama-dai' }, desc: { ja: '湖と富士を見下ろす高台です。夕方がおすすめです。', en: 'A hilltop over Lake Yamanaka and Mt. Fuji. Best at dusk.' } },
      { name: { ja: '本栖湖', en: 'Lake Motosu' }, desc: { ja: '前の千円札の裏の富士は、ここから見た形です。五湖でいちばん静かな湖です。', en: 'The Fuji on the old ¥1,000 bill is drawn from here. The quietest of the five lakes.' } },
      { name: { ja: '忍野八海', en: 'Oshino Hakkai' }, desc: { ja: '富士の湧き水が池になった集落です。冷たい水と蕎麦でひと休みできます。', en: "Ponds fed by Mt. Fuji's spring water. Stop for cold water and soba." } },
    ],
    plans: [
      { d: 2, t: { ja: '1泊2日で湖まで', en: 'One night by the lakes' } },
      { d: 3, t: { ja: '2泊3日で五湖をまわる', en: 'Two nights around the five lakes' } },
      { d: 4, t: { ja: '3泊4日で箱根にも泊まる', en: 'Three nights, with one in Hakone' } },
    ],
    road: [TOLL, FUEL, CASH('箱根・富士方面は、カードが使えない料金所や店があります。', 'Some toll gates and shops near Hakone and Fuji are cash-only.')],
    pick: { ja: '富士は2日のプラン（1泊2日から）で予約します。', en: 'Fuji: the 2-day plan or longer.' },
    near: ['hakone', 'shimoda', 'shuto'],
  },

  nightrun: {
    place: 'shuto', title: 'TOKYO NIGHT RUN', og: '/assets/chopper/promo/SHUTOKO_NIGHT.webp',
    meta: {
      title: { ja: 'TOKYO NIGHT RUN｜夜の首都高を走る｜BEETLE RIDER 鎌倉', en: 'TOKYO NIGHT RUN: Shuto Expressway After Dark｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで夜の首都高へ。横浜みなとみらい、ベイブリッジ、湾岸線、C1環状線、銀座の光、大黒PA。1泊2日のナイトラン。', en: 'Ride the Shuto Expressway at night: Yokohama lights, the Bay Bridge, the Bayshore Route, the C1 loop, Ginza canyons and Daikoku PA. An overnight night run.' },
    },
    tag: { ja: '夜の首都高・1泊2日から', en: 'The Shuto Expressway after dark. From 2 days.' },
    intro: {
      ja: '日が落ちてからが本番です。みなとみらいの光を背にベイブリッジを渡り、ビルの谷間を縫う C1、汐留の高架へ。夜の東京を、自分のペースで走ります。',
      en: 'It starts when the sun goes down. Cross the Bay Bridge with the lights of Minato Mirai behind you, then follow the C1 loop between the towers and the elevated curves of Shiodome. Tokyo at night, at your own pace.',
    },
    hero: { ...promo('SHUTOKO_NIGHT'), sizes: '(max-width: 767px) and (min-resolution: 2.5dppx) 68vw, 100vw', pos: '50% 38%', alt: { ja: '夜の首都高と東京のビル', en: 'The Shuto Expressway at night' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から横浜を通って C1 まで約60km', en: 'Kamakura to Yokohama to the C1: about 60km' } },
      { i: 'toll', t: { ja: '車両に ETC はありません。料金所は緑の「一般」のレーンで、現金かカードで払います。', en: 'The bikes have no ETC. Use the GREEN 一般 (General) lane and pay by cash or card.' } },
      { i: 'clock', t: { ja: '帰りは深夜になります。1泊2日で借りてください。', en: 'You return late at night. Rent for 2 days.' } },
      { i: 'ng', t: { ja: 'タンデムでは C1（都心環状線）を走れません（二人乗り禁止の区間）。', en: 'No two-up riding on the C1 loop (passengers are not allowed on that section).' } },
    ],
    way: [
      start,
      { t: { ja: '横浜', en: 'Yokohama' }, s: { ja: '鎌倉から45分', en: '45 min from Kamakura' } },
      { t: { ja: 'ベイブリッジ', en: 'Bay Bridge' }, s: { ja: '湾岸線で港を渡る', en: 'Over the harbor on the Bayshore' } },
      { t: { ja: 'C1 環状線', en: 'The C1 loop' }, s: { ja: '鎌倉から70分', en: '70 min from Kamakura' } },
    ],
    ride: { ...run('run-p09'), pos: '50% 60%', alt: { ja: '日が暮れた道を、ライトをつけて走るチョッパー', en: 'Choppers riding with their lights on at dusk' }, cap: { ja: '日が暮れた帰り道。BEETLE RUN（2026年12月8日）', en: 'The road home at dusk. BEETLE RUN, Dec 8, 2026.' } },
    shot: { ...dst('yokohama_bridge'), pos: '62% 50%', alt: { ja: '夜の横浜ベイブリッジ', en: 'The Yokohama Bay Bridge at night' }, name: { ja: 'ベイブリッジ', en: 'The Bay Bridge' }, desc: { ja: '横浜港の上を渡る橋です。後ろにみなとみらいの光が見えます。', en: "The crossing over Yokohama harbor, with Minato Mirai's lights behind you." } },
    spots: [
      { name: { ja: 'C1 環状線', en: 'The C1 Loop' }, desc: { ja: '東京の中心を回る全長14.8kmの環状線です。ビルの谷間とトンネルが続きます。', en: 'A 14.8km loop around central Tokyo. Building canyons and tunnels all the way.' } },
      { name: { ja: '銀座・汐留の谷間', en: 'Ginza & Shiodome Canyons' }, desc: { ja: '高いビルの間を通る高架の区間です。頭の上をネオンが流れます。', en: 'Elevated sections between the towers, with neon overhead.' } },
      { name: { ja: '大黒PA', en: 'Daikoku PA' }, href: '/daikoku', desc: { ja: '湾岸線の有名な集合スポット。夜は日本中のカスタムカーとバイクが集まります。', en: 'The famous meeting spot on the Bayshore Route. At night, custom cars and bikes from all over Japan gather here.' } },
      { name: { ja: '横浜', en: 'Yokohama' }, href: '/yokohama', desc: { ja: '赤レンガ倉庫とみなとみらい。首都高に乗る前の夕食によい町です。', en: 'Red brick warehouses and Minato Mirai. A good stop for dinner before the expressway.' } },
    ],
    plans: [
      { d: 2, t: { ja: '夜に走って、次の日に返す', en: 'Ride at night, return the next day' } },
      { d: 3, t: { ja: '東京に2泊', en: 'Two nights in Tokyo' } },
      { d: 4, t: { ja: '東京の夜と箱根を両方', en: 'Tokyo at night, then Hakone' } },
    ],
    road: [TOLL_SHUTO, FUEL, { i: 'ng', t: { ja: 'タンデム', en: 'Two-up' }, d: { ja: '二人乗りは C1（都心環状線）を走れません。', en: 'No passengers on the C1 loop.' }, to: 'top' }],
    pick: { ja: '夜に出て深夜に戻るので、2日のプランで予約します。', en: 'You go out at dusk and return after midnight, so book the 2-day plan.' },
    near: ['daikoku', 'yokohama', 'fuji'],
  },

  yokohama: {
    place: 'yokohama', title: 'YOKOHAMA', og: '/assets/dest/yokohama@1800.webp',
    meta: {
      title: { ja: '横浜ツーリング｜赤レンガ倉庫とベイブリッジ｜BEETLE RIDER 鎌倉', en: 'Yokohama by Chopper: Red Brick & Bay Bridge｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで横浜へ45分。赤レンガ倉庫、山下公園、ベイブリッジ。日帰りは6時間、夜景を見るなら2日のプラン。', en: 'Ride 45 minutes from Kamakura to Yokohama: the Red Brick Warehouse, Yamashita Park and the Bay Bridge. 6 hours by day, 2 days for the night view.' },
    },
    tag: { ja: '港の町・日帰りできます', en: 'The harbor city. Works as a day trip.' },
    intro: {
      ja: '鎌倉から北へ約30km、45分で港に着きます。昼は赤レンガ倉庫と海沿いの公園を歩き、ビルの間を走って帰ります。みなとみらいの夜景を見たい人は、店が18時に閉まるので2日で借りてください。',
      en: 'Thirty kilometers north of Kamakura, 45 minutes to the harbor. Walk the red brick warehouses and the seaside park by day, then ride home between the towers. Our shop closes at 18:00, so to see the lights at night, rent for 2 days.',
    },
    hero: { ...dst('yokohama'), pos: '50% 50%', alt: { ja: 'みなとみらいの夜景', en: 'The Minato Mirai skyline at night' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約30km・45分（横浜横須賀道路を使う）', en: 'About 30km, 45 min one way by the Yokohama-Yokosuka Road' } },
      { i: 'toll', t: { ja: '途中に有料の道があります。緑の「一般」のレーンで払います', en: 'Part of the way is a toll road. Pay in the GREEN 一般 (General) lane.' } },
      { i: 'clock', t: { ja: '日帰りは6時間から。夜景を見るなら2日のプランです', en: 'By day: 6 hours or more. For the night view: the 2-day plan.' } },
    ],
    way: [
      start,
      { t: { ja: '横浜横須賀道路', en: 'Yoko-Yoko Road' }, s: { ja: '有料の道を北へ', en: 'North on the toll road' } },
      { t: { ja: '国道16号', en: 'Route 16' }, s: { ja: '町の中を港へ', en: 'Through town to the harbor' } },
      { t: { ja: '赤レンガ倉庫', en: 'Red Brick Warehouse' }, s: { ja: '鎌倉から45分', en: '45 min from Kamakura' } },
    ],
    ride: { src: '/assets/after-run/d8/run-03.webp', srcset: '/assets/after-run/d8/run-03-800.webp 800w, /assets/after-run/d8/run-03.webp 1600w', pos: '70% 50%', alt: { ja: '高速を並んで走る2台のチョッパー', en: 'Two choppers side by side on the expressway' }, cap: { ja: '高速を並んで走る。BEETLE RUN（2026年12月8日）', en: 'Side by side on the expressway. BEETLE RUN, Dec 8, 2026.' } },
    shot: { ...dst('yokohama_bridge'), pos: '62% 50%', alt: { ja: '夜の横浜ベイブリッジ', en: 'The Yokohama Bay Bridge at night' }, name: { ja: 'ベイブリッジ', en: 'The Bay Bridge' }, desc: { ja: '港の上を渡る長さ860mの橋。1989年に開通しました。大黒PAへ行くときに渡ります。', en: 'An 860m bridge over the harbor, opened in 1989. You cross it on the way to Daikoku PA.' } },
    spots: [
      { name: { ja: '赤レンガ倉庫', en: 'Red Brick Warehouse' }, desc: { ja: '1911年と1913年に建った港の倉庫です。今は店とレストランが入っています。', en: 'Harbor warehouses from 1911 and 1913, now full of shops and restaurants.' } },
      { name: { ja: '山下公園', en: 'Yamashita Park' }, desc: { ja: '1930年にできた海沿いの公園です。昔の客船の氷川丸が泊まっています。', en: 'A seaside park from 1930, with the old ocean liner Hikawa Maru moored in front.' } },
      { name: { ja: 'みなとみらい', en: 'Minato Mirai' }, desc: { ja: '高いビルと観覧車が並ぶ海沿いの町です。光が海に映る夜がきれいです。', en: 'Towers and a Ferris wheel by the water. Best at night, with the lights on the sea.' } },
      { name: { ja: '大黒PA', en: 'Daikoku PA' }, href: '/daikoku', desc: { ja: 'ベイブリッジを渡った先にある、車好きの集まるパーキングです。', en: 'The famous car meet spot, just over the Bay Bridge.' } },
    ],
    plans: [
      { h: 6, t: { ja: '赤レンガと山下公園', en: 'Red Brick and Yamashita Park' } },
      { h: 8, t: { ja: '横浜と大黒PA', en: 'Yokohama and Daikoku PA' } },
      { d: 2, t: { ja: '港の夜景まで', en: 'Stay for the night view' } },
    ],
    road: [TOLL_SHUTO, FUEL, { i: 'clock', t: { ja: '帰りの時間', en: 'Getting back' }, d: { ja: '町の中は信号と車が多い道です。帰りは1時間みておきます。', en: 'City streets have many lights and cars. Allow an hour to get back.' }, to: 'top' }],
    pick: { ja: '日帰りは6時間から。夜景を見るなら2日のプランで予約します。', en: 'By day: 6 hours or more. For the night view: the 2-day plan.' },
    near: ['daikoku', 'shuto', 'yokosuka'],
  },

  daikoku: {
    place: 'daikoku', title: 'DAIKOKU PA', og: '/assets/dest/daikoku_night@1800.webp',
    meta: {
      title: { ja: '大黒PAへチョッパーで｜ベイブリッジを渡って40分｜BEETLE RIDER 鎌倉', en: 'Daikoku PA by Chopper: 40 Min from Kamakura｜BEETLE RIDER' },
      desc: { ja: '鎌倉からチョッパーで大黒パーキングエリアへ40分。首都高湾岸線とベイブリッジを通る道、料金所の払い方、夜に行くときの注意。', en: 'Ride 40 minutes from Kamakura to Daikoku Parking Area over the Bay Bridge. The route, how to pay the tolls, and what to know about going at night.' },
    },
    tag: { ja: '車好きの集まるパーキング', en: 'The car meet spot' },
    intro: {
      ja: '首都高の高架の下にある、世界中の車好きが知っているパーキングです。鎌倉からは湾岸線に乗り、ベイブリッジを渡って40分。自分のチョッパーを停めて、並んだ車を見て歩けます。車が集まるのは夜なので、夜に行くなら2日で借りてください。',
      en: 'A parking area under the expressway loops, known to car fans all over the world. From Kamakura, take the Bayshore Route over the Bay Bridge: 40 minutes. Park your chopper and walk the rows. The cars come out at night, so to go at night, rent for 2 days.',
    },
    hero: { ...dst('daikoku_night'), pos: '50% 60%', alt: { ja: '大黒パーキングエリアに並ぶ車', en: 'Cars at Daikoku Parking Area' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約32km・40分（首都高 湾岸線）', en: 'About 32km, 40 min one way on the Bayshore Route' } },
      { i: 'toll', t: { ja: '首都高の料金がかかります。車両に ETC はありません', en: 'Expressway tolls apply. The bikes have no ETC.' } },
      { i: 'clock', t: { ja: '昼は6時間のプラン。夜に行くなら2日のプランです', en: 'By day: the 6-hour plan. At night: the 2-day plan.' } },
    ],
    way: [
      start,
      { t: { ja: '首都高 湾岸線', en: 'Bayshore Route' }, s: { ja: '料金所を通って北へ', en: 'Through the toll gate, north' } },
      { t: { ja: 'ベイブリッジ', en: 'Bay Bridge' }, s: { ja: '港の上を渡る860m', en: '860m over the harbor' } },
      { t: { ja: '大黒PA', en: 'Daikoku PA' }, s: { ja: '鎌倉から40分', en: '40 min from Kamakura' } },
    ],
    ride: { ...dst('yokohama_bridge'), pos: '50% 80%', alt: { ja: '夜の横浜ベイブリッジ', en: 'The Yokohama Bay Bridge at night' }, cap: { ja: '大黒PAの手前で渡る横浜ベイブリッジ。', en: 'The Yokohama Bay Bridge, just before Daikoku PA.' } },
    shot: { src: '/assets/dest/daikoku_night_tall.webp', srcset: '/assets/dest/daikoku_night_tall.webp 600w, /assets/dest/daikoku_night_tall@1800.webp 1200w', pos: '50% 30%', alt: { ja: '大黒パーキングエリアの車', en: 'Cars at Daikoku Parking Area' }, name: { ja: '並ぶ車を見て歩く', en: 'Walk the rows' }, desc: { ja: '昔のスポーツカーからカスタムカーまで。何が来るかは、その日しだいです。', en: 'Old sports cars, custom builds and more. What shows up changes every day.' } },
    spots: [
      { name: { ja: '高架の下のパーキング', en: 'Under the loops' }, desc: { ja: '上りと下りの両方から入れる、約400台の大きなパーキングです。', en: 'A big parking area for about 400 vehicles, open to both directions of traffic.' } },
      { name: { ja: '24時間のコンビニ', en: '24-hour convenience store' }, desc: { ja: '飲み物と軽い食べ物が買えます。ひと休みに使えます。', en: 'Grab a drink and a snack, and take a break.' } },
      { name: { ja: '閉まる日がある', en: 'It can close' }, desc: { ja: '工事などで、夜に閉まる日があります。行く前に首都高のお知らせを見てください。', en: 'Some nights it closes for road work or other reasons. Check the Shutoko news before you go.' } },
      { name: { ja: '横浜へ寄る', en: 'Add Yokohama' }, href: '/yokohama', desc: { ja: '赤レンガ倉庫と山下公園は、橋の反対側です。同じ日にまわれます。', en: 'The Red Brick Warehouse and Yamashita Park are across the bridge. Do both in one day.' } },
    ],
    plans: [
      { h: 6, t: { ja: '昼の大黒PAへ', en: 'Daikoku by day' } },
      { h: 8, t: { ja: '横浜にも寄る', en: 'With a stop in Yokohama' } },
      { d: 2, t: { ja: '車が集まる夜に行く', en: 'Go at night for the meet' } },
    ],
    road: [TOLL_SHUTO, FUEL, { i: 'ng', t: { ja: 'マナー', en: 'Manners' }, d: { ja: '空ぶかしと大きな音はしません。人の車にさわりません。', en: 'No revving, no loud music. Do not touch other cars.' }, to: 'top' }],
    pick: { ja: '昼は6時間、夜に行くなら2日のプランで予約します。', en: 'By day: 6 hours. At night: the 2-day plan.' },
    near: ['yokohama', 'shuto', 'enoshima'],
  },

  enoshima: {
    place: 'enoshima', title: 'ENOSHIMA', og: '/assets/dest/enoshima_day@1800.webp',
    meta: {
      title: { ja: '江ノ島へ チョッパーと E-BIKE で｜海沿いの134号線｜BEETLE RIDER', en: 'Enoshima by Chopper or E-Bike: Coastal Route 134｜BEETLE RIDER' },
      desc: { ja: '鎌倉からチョッパーで江ノ島へ。海沿いの国道134号を走って20分。江島神社、シーキャンドル、岩屋。4時間のプランで行けます。', en: 'Ride coastal Route 134 from Kamakura to Enoshima in 20 minutes. The shrine, the Sea Candle lighthouse and the sea caves. Fits the 4-hour plan.' },
    },
    tag: { ja: '海沿いの134号線・4時間で行けます', en: 'Coastal Route 134. Fits in 4 hours.' },
    intro: {
      ja: 'はじめてチョッパーに乗る日におすすめの道です。店を出て海に出たら、あとは134号線を西へ。左に海、右に江ノ電を見ながら走ると、正面に島が見えてきます。高速も料金所も通りません。免許のいらない E-BIKE でも25〜30分で行けます。',
      en: 'The best road for your first day on a chopper. Leave the shop, reach the sea, and follow Route 134 west. The ocean is on your left, the Enoden train on your right, and the island comes up ahead. No expressway, no tolls. No license? An e-bike gets you there in 25 to 30 minutes.',
    },
    hero: { ...dst('enoshima'), pos: '50% 50%', alt: { ja: '夕方の江ノ島と海', en: 'Enoshima and the sea at dusk' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約8km・20分', en: 'About 8km, 20 min one way from Kamakura' } },
      { i: 'toll', t: { ja: '料金所は通りません', en: 'No toll gates' } },
      { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } },
      { i: 'clock', t: { ja: '4時間のプランで、行って島を歩いて帰れます', en: 'The 4-hour plan covers the ride and a walk on the island' } },
    ],
    way: [
      start,
      { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '国道134号に出る', en: 'Join Route 134' } },
      { t: { ja: '七里ヶ浜', en: 'Shichirigahama' }, s: { ja: '海と富士山を見て走る', en: 'Sea and Mt. Fuji ahead' } },
      { t: { ja: '江ノ島', en: 'Enoshima' }, s: { ja: '鎌倉から20分', en: '20 min from Kamakura' } },
    ],
    ride: { src: '/assets/spots/spot-eno-chopper.webp', srcset: rs('/assets/spots/spot-eno-chopper.webp'), pos: '50% 62%', alt: { ja: '江ノ島の海の横を走るチョッパー', en: 'A chopper beside the sea at Enoshima' }, cap: { ja: '海のすぐ横を走って、江ノ島へ。', en: 'Ride right along the sea to Enoshima.' } },
    shot: { ...dst('enoshima_day'), pos: '44% 50%', alt: { ja: '浜から見た昼の江ノ島', en: 'Enoshima by day from the beach' }, name: { ja: '江ノ島', en: 'The island' }, desc: { ja: '橋でつながった島です。坂道に店が並び、上まで歩いて登れます。', en: 'An island joined to the mainland by a bridge. Shops line the slope up to the top.' } },
    spots: [
      { name: { ja: '国道134号', en: 'Route 134' }, desc: { ja: '由比ヶ浜から江ノ島まで、海のすぐ横を走る道です。', en: 'The road right beside the sea, from Yuigahama to Enoshima.' } },
      { name: { ja: '江島神社', en: 'Enoshima Shrine' }, desc: { ja: '島の坂を上った所にある神社です。3つのお宮に分かれています。', en: 'The shrine up the slope of the island, in three separate parts.' } },
      { name: { ja: '江の島シーキャンドル', en: 'Enoshima Sea Candle' }, desc: { ja: '島の上に立つ展望灯台です。富士山と相模湾が見えます。', en: 'The lighthouse and lookout on top of the island. See Mt. Fuji and Sagami Bay.' } },
      { name: { ja: '江の島岩屋', en: 'Iwaya Sea Caves' }, desc: { ja: '波がけずった2つの洞窟です。島のいちばん奥にあります。', en: 'Two caves cut by the waves, at the far end of the island.' } },
    ],
    keep: true,
    ebike: [
      { h: 2, t: { ja: '江ノ島の手前まで', en: 'As far as the coast before Enoshima' } },
      { h: 4, rec: true, t: { ja: '江ノ島まで行って帰る', en: 'Enoshima and back' } },
      { h: 8, t: { ja: '大仏と長谷寺、江ノ島で1日', en: 'A full day: Great Buddha, Hasedera, Enoshima' } },
    ],
    plans: [
      { h: 4, t: { ja: '江ノ島まで行って帰る', en: 'Enoshima and back' } },
      { h: 6, t: { ja: '島をゆっくり歩く', en: 'Take your time on the island' } },
      { h: 8, t: { ja: '江ノ島と逗子・葉山', en: 'Enoshima, then Zushi and Hayama' } },
    ],
    road: [NOTOLL, FUEL, { i: 'clock', t: { ja: '混む時間', en: 'Traffic' }, d: { ja: '週末と夏の134号線は混みます。朝のうちが走りやすい道です。', en: 'Route 134 gets busy on weekends and in summer. Mornings are easier.' }, to: 'top' }],
    pick: { ja: '4時間のプランで行けます。', en: 'The 4-hour plan is enough.' },
    near: ['kamakura', 'hayama', 'odawara'],
  },

  zushihayama: {
    place: 'hayama', title: 'ZUSHI · HAYAMA', og: '/assets/dest/hayama@1800.webp',
    meta: {
      title: { ja: '逗子・葉山ツーリング｜静かな海と富士山｜BEETLE RIDER 鎌倉', en: 'Zushi & Hayama by Chopper: Quiet Coast｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで逗子・葉山へ15〜20分。森戸海岸、一色海岸、しおさい公園、長者ヶ崎。海の向こうに富士山が見える静かな道。', en: 'Ride 15 to 20 minutes from Kamakura to Zushi and Hayama: Morito, Isshiki Beach, Shiosai Park and Chojagasaki, with Mt. Fuji across the bay.' },
    },
    tag: { ja: '静かな入り江と砂浜・4時間で行けます', en: 'Quiet coves and beaches. Fits in 4 hours.' },
    intro: {
      ja: '江ノ島と反対の、東へ向かう海沿いの道です。店を出て15〜20分で逗子、その先が葉山。道は細く、車もゆっくり走ります。小さな港と砂浜を1つずつ止まりながら、海の向こうの富士山を見て帰ります。',
      en: 'The other way along the coast, east from Kamakura. Zushi is 15 to 20 minutes from the shop, and Hayama comes next. The road is narrow and slow. Stop at small harbors and beaches one by one, with Mt. Fuji across the bay.',
    },
    hero: { ...dst('hayama'), pos: '50% 60%', alt: { ja: '葉山の海の岩場に立つ赤い鳥居', en: 'A red torii gate on the rocks off Hayama' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から逗子・葉山の入口まで15〜20分。一色海岸のあたりまで約9km', en: '15 to 20 min from Kamakura to Zushi. About 9km to Isshiki Beach.' } },
      { i: 'toll', t: { ja: '料金所は通りません', en: 'No toll gates' } },
      { i: 'clock', t: { ja: '4時間のプランで、海岸を2つか3つまわれます', en: 'The 4-hour plan covers two or three beaches' } },
    ],
    way: [
      start,
      { t: { ja: '逗子', en: 'Zushi' }, s: { ja: '海に出て東へ', en: 'East along the sea' } },
      { t: { ja: '森戸海岸', en: 'Morito Beach' }, s: { ja: '鎌倉から約6km', en: 'About 6km from Kamakura' } },
      { t: { ja: '一色海岸', en: 'Isshiki Beach' }, s: { ja: '鎌倉から約9km', en: 'About 9km from Kamakura' } },
    ],
    ride: { ...sea, pos: '50% 60%', cap: { ja: '海のすぐ横を、並んで走ります。', en: 'Side by side, right next to the sea.' } },
    shot: { ...dst('hayama_sunset'), pos: '78% 50%', alt: { ja: '夕焼けの葉山の海', en: 'Sunset over the sea at Hayama' }, name: { ja: '葉山の夕日', en: 'Sunset at Hayama' }, desc: { ja: '日が海の側に沈みます。冬は、店に帰る18時より前に夕日が見られます。', en: 'The sun sets on the sea side. In winter you can see it before the 18:00 return.' } },
    spots: [
      { name: { ja: '森戸海岸・森戸神社', en: 'Morito Beach & Shrine' }, desc: { ja: '源頼朝が建てたと伝わる神社と、その横の砂浜です。江ノ島の向こうに富士山が見えます。', en: 'A shrine said to be founded by the first shogun, next to a beach. Mt. Fuji shows behind Enoshima.' } },
      { name: { ja: '一色海岸', en: 'Isshiki Beach' }, desc: { ja: '長さ約500mの砂浜です。葉山御用邸の近くにあります。', en: 'A 500m beach close to the Imperial Villa.' } },
      { name: { ja: '葉山しおさい公園', en: 'Shiosai Park' }, desc: { ja: '御用邸の付属邸の跡にできた公園です。黒松の林と日本庭園があります。月曜は休みです。', en: 'A park on former Imperial Villa grounds, with black pines and a Japanese garden. Closed on Mondays.' } },
      { name: { ja: '長者ヶ崎', en: 'Chojagasaki' }, desc: { ja: '葉山のいちばん南の岬です。海の向こうに富士山と夕日が見えます。', en: 'The cape at the south end of Hayama. Mt. Fuji and the sunset over the sea.' } },
    ],
    plans: [
      { h: 4, t: { ja: '海岸をまわって帰る', en: 'Around the beaches and back' } },
      { h: 6, t: { ja: '昼ごはんもゆっくり', en: 'With time for a long lunch' } },
      { h: 8, t: { ja: '葉山から横須賀まで', en: 'Hayama, then Yokosuka' } },
    ],
    road: [NOTOLL, FUEL, { i: 'pin', t: { ja: '細い道', en: 'Narrow roads' }, d: { ja: '葉山の海沿いは道が細く、バスも通ります。速度を落として走ります。', en: 'The Hayama coast road is narrow and buses use it. Keep your speed down.' }, to: 'top' }],
    pick: { ja: '4時間のプランで行けます。', en: 'The 4-hour plan is enough.' },
    near: ['miura', 'yokosuka', 'kamakura'],
  },

  yokosuka: {
    place: 'yokosuka', title: 'YOKOSUKA', og: '/assets/dest/yokosuka@1800.webp',
    meta: {
      title: { ja: '横須賀ツーリング｜どぶ板通りと軍港｜BEETLE RIDER 鎌倉', en: 'Yokosuka by Chopper: Dobuita Street & Navy Port｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで横須賀へ40分。スカジャンの生まれたどぶ板通り、記念艦三笠、ヴェルニー公園。日帰りは6時間のプラン。', en: 'Ride 40 minutes from Kamakura to Yokosuka: Dobuita Street, home of the sukajan, the battleship Mikasa and Verny Park. A 6-hour day.' },
    },
    tag: { ja: 'スカジャンの生まれた町・日帰りできます', en: 'Home of the sukajan. Works as a day trip.' },
    intro: {
      ja: '日本とアメリカの海軍がいる港の町です。どぶ板通りにはスカジャンの店とハンバーガーの店が並び、公園からは港の船が見えます。鎌倉からは三浦半島を横切って40分。チョッパーで乗りつけるのが似合う町です。',
      en: 'A harbor town shared by the Japanese and US navies. Dobuita Street is lined with sukajan shops and burger joints, and the park looks out over the ships. It is 40 minutes across the peninsula from Kamakura, and a chopper fits right in.',
    },
    hero: { ...dst('yokosuka'), pos: '50% 60%', alt: { ja: '横須賀の港に泊まる船', en: 'Ships in Yokosuka harbor' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約14km・40分（国道16号）', en: 'About 14km, 40 min one way by Route 16' } },
      { i: 'toll', t: { ja: '一般道で行けます。横浜横須賀道路（有料）なら約19km・36分', en: 'Ordinary roads all the way. By the Yokohama-Yokosuka toll road: 19km, 36 min.' } },
      { i: 'clock', t: { ja: '日帰りは6時間のプランがちょうどよい長さです', en: 'The 6-hour plan is about right for the day' } },
    ],
    way: [
      start,
      { t: { ja: '国道16号', en: 'Route 16' }, s: { ja: '半島を東へ横切る', en: 'East across the peninsula' } },
      { t: { ja: 'ヴェルニー公園', en: 'Verny Park' }, s: { ja: '港の船が見える', en: 'Ships in the harbor' } },
      { t: { ja: '三笠公園', en: 'Mikasa Park' }, s: { ja: '鎌倉から40分', en: '40 min from Kamakura' } },
    ],
    ride: { ...promo('IMG_9513_1'), pos: '50% 60%', alt: { ja: '道に並んで出発を待つチョッパー', en: 'Choppers lined up on the road' }, cap: { ja: '仲間と並んで、港の町へ。', en: 'Line up with your crew and head for the port.' } },
    spots: [
      { name: { ja: 'どぶ板通り', en: 'Dobuita Street' }, desc: { ja: 'スカジャンの生まれた通りです。刺しゅうの店、バー、ハンバーガーの店が並びます。', en: 'Where the sukajan jacket was born. Embroidery shops, bars and burger joints.' } },
      { name: { ja: '記念艦 三笠', en: 'Battleship Mikasa' }, desc: { ja: '1902年にイギリスで造られた戦艦です。中に入って見学できます。', en: 'A battleship built in Britain in 1902. You can go aboard.' } },
      { name: { ja: 'ヴェルニー公園', en: 'Verny Park' }, desc: { ja: '港に沿った公園です。日本とアメリカの船が目の前に見えます。', en: 'A park along the harbor, with Japanese and US ships right in front of you.' } },
      { name: { ja: '葉山に寄って帰る', en: 'Home by Hayama' }, href: '/zushi-hayama', desc: { ja: '帰りは半島の反対側へ。葉山の海沿いを通って鎌倉に戻れます。', en: 'Go home on the other side of the peninsula, along the Hayama coast.' } },
    ],
    plans: [
      { h: 4, t: { ja: 'どぶ板通りだけ', en: 'Dobuita Street only' } },
      { h: 6, rec: true, t: { ja: 'どぶ板通りと三笠', en: 'Dobuita Street and Mikasa' } },
      { h: 8, t: { ja: '葉山の海にも寄る', en: 'With the Hayama coast' } },
    ],
    road: [
      { i: 'toll', t: { ja: '料金所', en: 'Toll gates' }, d: { ja: '国道16号なら料金所はありません。有料の道は緑の「一般」で払います。', en: 'None on Route 16. On the toll road, pay in the GREEN 一般 lane.' }, w: { ja: '紫の ETC には入らない。', en: 'Never the PURPLE ETC lane.' }, to: 'toll' },
      FUEL,
      { i: 'camera', t: { ja: '基地のまわり', en: 'Near the bases' }, d: { ja: '基地の中には入れません。船は公園から見てください。', en: 'The bases are closed to visitors. See the ships from the park.' }, to: 'top' },
    ],
    pick: { ja: '日帰りは6時間のプランで予約します。', en: 'For the day: the 6-hour plan.' },
    near: ['miura', 'hayama', 'yokohama'],
  },

  shimoda: {
    place: 'shimoda', title: 'IZU · SHIMODA', og: '/assets/dest/shimoda@1800.webp',
    meta: {
      title: { ja: '伊豆・下田ツーリング 1泊2日｜白浜とペリーロード｜BEETLE RIDER 鎌倉', en: 'Izu & Shimoda by Chopper: White Beaches｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで伊豆半島の南、下田へ約3時間。白浜の砂浜、ペリーロード、寝姿山、龍宮窟。1泊2日から。', en: 'Ride about 3 hours from Kamakura to Shimoda at the south of the Izu Peninsula: Shirahama Beach, Perry Road, Mt. Nesugata and Ryugu Cave. From 2 days.' },
    },
    tag: { ja: '伊豆の南の港町・1泊2日から', en: 'A harbor town in southern Izu. From 2 days.' },
    intro: {
      ja: '伊豆半島の南の端に近い、古い港の町です。小田原を過ぎると、熱海、伊東と海沿いの道が続き、最後に白い砂浜が見えてきます。片道だけで半日かかるので、泊まりで行きます。海で泳ぎ、魚を食べて、次の日にゆっくり帰ります。',
      en: 'An old harbor town near the south end of the Izu Peninsula. After Odawara the road follows the sea past Atami and Ito, and white sand beaches wait at the end. One way takes half a day, so stay the night. Swim, eat fresh fish, and ride home the next day.',
    },
    hero: { ...dst('shimoda'), pos: '0% 50%', alt: { ja: '下田の海辺の岩に立つ赤い鳥居', en: 'A red torii gate on the rocks at Shimoda' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約135km・約3時間（国道414号で山を越える道）', en: 'About 135km, 3 hours one way over the hills by Route 414' } },
      { i: 'pin', t: { ja: '海沿いの国道135号も同じくらいの距離です。時間は長めにみてください', en: 'Coastal Route 135 is about the same distance. Allow more time.' } },
      { i: 'clock', t: { ja: '2日のプランから（1泊2日・2泊3日）', en: 'The 2-day plan or longer' } },
    ],
    way: [
      start,
      { t: { ja: '小田原', en: 'Odawara' }, s: { ja: '鎌倉から60分', en: '60 min from Kamakura' } },
      { t: { ja: '熱海・伊東', en: 'Atami & Ito' }, s: { ja: '国道135号・海沿い', en: 'Route 135 by the sea' } },
      { t: { ja: '白浜', en: 'Shirahama' }, s: { ja: '下田の手前の砂浜', en: 'The beach before Shimoda' } },
      { t: { ja: '下田', en: 'Shimoda' }, s: { ja: '鎌倉から約3時間', en: 'About 3 hours from Kamakura' } },
    ],
    ride: { ...run('run-04'), pos: '50% 60%', alt: { ja: '海沿いの道を走るチョッパー', en: 'Choppers on a road beside the sea' }, cap: { ja: '海のすぐ横を走る道。BEETLE RUN（2026年12月8日）', en: 'A road right beside the sea. BEETLE RUN, Dec 8, 2026.' } },
    spots: [
      { name: { ja: '白浜大浜海岸', en: 'Shirahama Beach' }, desc: { ja: '800mを超える白い砂浜です。下田の町から約4kmの所にあります。', en: 'Over 800m of white sand, about 4km from the center of Shimoda.' } },
      { name: { ja: 'ペリーロード', en: 'Perry Road' }, desc: { ja: '黒船のペリーが歩いた道です。川に沿って、石造りの古い建物の店が並びます。', en: 'The street Commodore Perry walked. Old stone buildings along a canal, now cafes and shops.' } },
      { name: { ja: '寝姿山', en: 'Mt. Nesugata' }, desc: { ja: '駅の前からロープウェイで上ります。港と伊豆の島が見えます。', en: 'Take the ropeway up from the station. See the harbor and the Izu islands.' } },
      { name: { ja: '龍宮窟', en: 'Ryugu Cave' }, desc: { ja: '天井に穴のあいた海の洞窟です。下田の駅から約15分です。', en: 'A sea cave with an open roof, about 15 minutes from Shimoda Station.' } },
    ],
    plans: [
      { d: 2, t: { ja: '下田に1泊', en: 'One night in Shimoda' } },
      { d: 3, t: { ja: '伊豆に2泊', en: 'Two nights around Izu' } },
      { d: 4, t: { ja: '伊豆と箱根を3泊で', en: 'Three nights: Izu and Hakone' } },
    ],
    road: [TOLL, { ...FUEL, d: { ja: '山と海の道は店が少なくなります。半分になる前に入れます。', en: 'Stations are fewer along the coast and hills. Fill up before half empty.' } }, { i: 'clock', t: { ja: '日があるうちに', en: 'Ride in daylight' }, d: { ja: '山の道は夜は暗くなります。朝に出て、夕方までに着く予定にします。', en: 'Mountain roads get dark. Leave in the morning and arrive by evening.' }, to: 'top' }],
    pick: { ja: '下田は2日のプラン（1泊2日から）で予約します。', en: 'Shimoda: the 2-day plan or longer.' },
    near: ['atami', 'hakone', 'fuji'],
  },

  odawara: {
    place: 'odawara', title: 'ODAWARA', og: '/assets/dest/odawara@1800.webp', map: 'odawara',
    meta: {
      title: { ja: '小田原ツーリング｜お城と漁港、西湘の海｜BEETLE RIDER 鎌倉', en: 'Odawara by Chopper: Castle & Fishing Port｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで小田原へ約60分。相模湾が見える小田原城、漁港の駅 TOTOCO小田原、石垣山一夜城。日帰りは6時間のプラン。', en: 'Ride about 60 minutes from Kamakura to Odawara: the castle with a view of Sagami Bay, the TOTOCO fishing port and Ishigakiyama. A 6-hour day.' },
    },
    tag: { ja: 'お城と漁港の町・日帰りできます', en: 'A castle and a fishing port. Works as a day trip.' },
    intro: {
      ja: '134号線を西へ、海を左に見ながら走りつづけると、お城の町に着きます。天守閣の上からは相模湾が見え、漁港では魚の昼ごはんが食べられます。箱根や熱海へ行く道の分かれ目でもあるので、行きか帰りに寄るのもおすすめです。',
      en: 'Keep going west on Route 134 with the sea on your left, and you reach a castle town. From the top of the keep you can see Sagami Bay, and the fishing port is the place for a seafood lunch. The roads to Hakone and Atami split here, so it also makes a good stop on the way.',
    },
    hero: { ...destp('odawara'), pos: '50% 32%', alt: { ja: '小田原城の天守閣と石垣', en: 'The keep and stone wall of Odawara Castle' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約40km・60分（西湘バイパスを使う道）', en: 'About 40km, 60 min one way by the Seisho Bypass' } },
      { i: 'toll', t: { ja: '西湘バイパスは有料の区間があります。一般道だけなら約1時間半', en: 'Part of the Seisho Bypass is tolled. Ordinary roads only: about 90 min.' } },
      { i: 'clock', t: { ja: '日帰りは6時間のプランがちょうどよい長さです', en: 'The 6-hour plan is about right for the day' } },
    ],
    way: [
      start,
      { t: { ja: '国道134号', en: 'Route 134' }, s: { ja: '江ノ島を過ぎて西へ', en: 'West, past Enoshima' } },
      { t: { ja: '西湘バイパス', en: 'Seisho Bypass' }, s: { ja: '海のすぐ横の道', en: 'Right beside the sea' } },
      { t: { ja: '小田原', en: 'Odawara' }, s: { ja: '鎌倉から60分', en: '60 min from Kamakura' } },
    ],
    ride: { ...run('run-p02'), pos: '50% 60%', alt: { ja: '海沿いの道に並んで止まるチョッパー', en: 'Choppers lined up on a road by the sea' }, cap: { ja: '海沿いの道でひと休み。BEETLE RUN（2026年12月8日）', en: 'A stop on the coast road. BEETLE RUN, Dec 8, 2026.' } },
    spots: [
      { name: { ja: '小田原城', en: 'Odawara Castle' }, desc: { ja: '天守閣のいちばん上から相模湾が見えます。開いているのは9:00〜17:00です。', en: 'See Sagami Bay from the top of the keep. Open 9:00 to 17:00.' } },
      { name: { ja: '漁港の駅 TOTOCO小田原', en: 'TOTOCO Odawara' }, desc: { ja: '小田原漁港の、魚の市場と食堂です。昼ごはんにおすすめです。', en: 'A fish market and restaurants at Odawara fishing port. Good for lunch.' } },
      { name: { ja: '石垣山一夜城', en: 'Ishigakiyama Castle Ruins' }, desc: { ja: '1590年に豊臣秀吉が小田原を攻めるために築いた城の跡です。海と町を見下ろせます。', en: 'Ruins of the hilltop castle Hideyoshi built in 1590 to take Odawara. Look down on the town and the sea.' } },
      { name: { ja: '箱根へ上る', en: 'Up to Hakone' }, href: '/hakone', desc: { ja: 'ターンパイクの入口は小田原です。30分ほど上ると箱根に着きます。', en: 'The Turnpike starts in Odawara. Hakone is about 30 minutes up the hill.' } },
    ],
    plans: [
      { h: 4, t: { ja: 'お城を見て帰る', en: 'The castle and back' } },
      { h: 6, rec: true, t: { ja: 'お城と、漁港で昼ごはん', en: 'The castle and lunch at the port' } },
      { h: 8, t: { ja: '小田原と箱根', en: 'Odawara and Hakone' } },
    ],
    road: [TOLL, FUEL, { i: 'clock', t: { ja: '混む時間', en: 'Traffic' }, d: { ja: '週末と夏の134号線は混みます。帰りは30分長めにみてください。', en: 'Route 134 is busy on weekends and in summer. Allow 30 extra minutes for the ride home.' }, to: 'top' }],
    pick: { ja: '日帰りは6時間のプランで予約します。', en: 'For the day: the 6-hour plan.' },
    near: ['hakone', 'atami', 'enoshima'],
  },

  atami: {
    place: 'atami', title: 'ATAMI', og: '/assets/dest/atami@1800.webp', map: 'atami',
    meta: {
      title: { ja: '熱海ツーリング｜海沿いの道と温泉の町｜BEETLE RIDER 鎌倉', en: 'Atami by Chopper: Coast Road & Hot Springs｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで熱海へ約90分。サンビーチ、來宮神社の大楠、起雲閣、錦ヶ浦。日帰りは8時間、温泉に泊まるなら2日のプラン。', en: 'Ride about 90 minutes from Kamakura to Atami: Sun Beach, the giant camphor tree at Kinomiya Shrine, Kiunkaku and Nishikigaura. 8 hours, or stay the night.' },
    },
    tag: { ja: '海の温泉町・日帰りも1泊も', en: 'A seaside onsen town. A day or a night.' },
    intro: {
      ja: '小田原を過ぎると、道は山と海の間に入ります。右に崖、左に相模湾を見ながら南へ下ると、砂浜のすぐ後ろに宿が並ぶ町が見えてきます。昼に着いて浜と神社をまわり、帰る前に温泉へ。泊まれば、夜に明かりのつく浜も歩けます。',
      en: 'After Odawara the road squeezes between the mountains and the sea. Cliffs on your right, Sagami Bay on your left, then a town of hotels rising right behind the beach. Arrive by noon, see the beach and the shrine, and take a hot spring bath before you ride home. Stay the night and you can walk the beach when it lights up.',
    },
    hero: { ...destp('atami'), pos: '50% 58%', alt: { ja: '熱海の港に並ぶ船と山の上の城', en: 'Boats in Atami harbor below the hilltop castle' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約61km・90分（西湘バイパスを使う道）', en: 'About 61km, 90 min one way by the Seisho Bypass' } },
      { i: 'toll', t: { ja: '西湘バイパスは有料の区間があります。一般道だけなら約2時間', en: 'Part of the Seisho Bypass is tolled. Ordinary roads only: about 2 hours.' } },
      { i: 'clock', t: { ja: '日帰りは8時間。泊まるなら2日のプランです', en: 'Day trip: 8 hours. Stay the night: 2-day plan.' } },
    ],
    way: [
      start,
      { t: { ja: '国道134号', en: 'Route 134' }, s: { ja: '海沿いを西へ', en: 'West along the sea' } },
      { t: { ja: '小田原', en: 'Odawara' }, s: { ja: '鎌倉から60分', en: '60 min from Kamakura' } },
      { t: { ja: '国道135号', en: 'Route 135' }, s: { ja: '山と海の間を南へ', en: 'South, between hills and sea' } },
      { t: { ja: '熱海', en: 'Atami' }, s: { ja: '鎌倉から90分', en: '90 min from Kamakura' } },
    ],
    ride: { ...run('run-p03'), pos: '50% 62%', alt: { ja: '海沿いの坂を走るチョッパーと、後ろに続く仲間', en: 'A chopper on a coast road with the pack behind' }, cap: { ja: '海沿いの坂道を走る。BEETLE RUN（2026年12月8日）', en: 'Riding a coast road. BEETLE RUN, Dec 8, 2026.' } },
    spots: [
      { name: { ja: '熱海サンビーチ', en: 'Atami Sun Beach' }, desc: { ja: 'ヤシの木が並ぶ砂浜です。日が沈むと22時まで明かりがつきます。', en: 'A sandy beach lined with palm trees, lit up from sunset to 22:00.' } },
      { name: { ja: '來宮神社', en: 'Kinomiya Shrine' }, desc: { ja: '樹齢2,100年を超える大楠があります。幹のまわりは約24m、国の天然記念物です。', en: 'Home to a camphor tree over 2,100 years old and about 24m around the trunk.' } },
      { name: { ja: '起雲閣', en: 'Kiunkaku' }, desc: { ja: '1919年に建てられた別荘で、旅館だったころは太宰治も泊まりました。水曜は休みです。', en: 'A 1919 villa, later an inn where the writer Osamu Dazai stayed. Closed on Wednesdays.' } },
      { name: { ja: '錦ヶ浦', en: 'Nishikigaura' }, desc: { ja: '高さ約80mの崖が約2km続く海岸です。駐車場が無いので、走りながら見ます。', en: 'About 2km of cliffs, 80m high. There is no parking, so take it in as you ride past.' } },
    ],
    plans: [
      { h: 8, rec: true, t: { ja: '浜と神社、日帰りの温泉', en: 'The beach, the shrine and a bath' } },
      { d: 2, t: { ja: '熱海の温泉に1泊', en: 'One night in an Atami onsen' } },
      { d: 3, t: { ja: '熱海から伊豆の南まで', en: 'Atami, then down to southern Izu' } },
    ],
    road: [TOLL, { ...FUEL, d: { ja: 'タンクは小さい（6〜8.5L）。小田原で一度入れておくと安心です。', en: 'Small tank (6 to 8.5 L). Fill up once in Odawara to be safe.' } }, { i: 'clock', t: { ja: '帰りの時間', en: 'Time to leave' }, d: { ja: '日帰りは18時までに店へ。週末と夏の134号線は混むので、15時半には熱海を出ます。', en: 'Day trips return by 18:00. Route 134 is busy on weekends and in summer, so leave Atami by 15:30.' }, to: 'top' }],
    pick: { ja: '日帰りは8時間、温泉に泊まるなら2日のプランで予約します。', en: 'Day trip: the 8-hour plan. Onsen overnight: the 2-day plan.' },
    near: ['odawara', 'shimoda', 'hakone'],
  },

  miura: {
    place: 'miura', title: 'MIURA · MISAKI', og: '/assets/dest/miura@1800.webp', map: 'miura',
    meta: {
      title: { ja: '三浦・三崎ツーリング｜まぐろの港と城ヶ島｜BEETLE RIDER 鎌倉', en: 'Miura & Misaki by Chopper: Tuna Port & Jogashima｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで三浦半島の南の端へ約70分。三崎港のまぐろ、城ヶ島の灯台と磯、宮川公園の風車、三浦海岸。料金所なし。', en: 'Ride about 70 minutes from Kamakura to the tip of the Miura Peninsula: tuna at Misaki Port, Jogashima island, the Miyagawa windmills and Miura Beach. No tolls.' },
    },
    tag: { ja: 'まぐろの港と島・日帰りできます', en: 'A tuna port and an island. Works as a day trip.' },
    intro: {
      ja: '葉山の先へ、134号線をそのまま南へ走ります。家が減って畑が増え、半島の終わりにまぐろの港が出てきます。昼は三崎でまぐろを食べ、橋を渡って城ヶ島へ。東京に近いのに、遠くまで来た気分になれる道です。',
      en: 'Past Hayama, stay on Route 134 and keep going south. Houses give way to fields, and at the end of the peninsula there is a tuna port. Eat tuna in Misaki, then cross the bridge to Jogashima. It is close to Tokyo, but it feels far away.',
    },
    hero: { ...destp('miura'), pos: '50% 48%', alt: { ja: '三浦の崖と海', en: 'Cliffs and the sea in Miura' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から三崎港まで片道 約29km・70分（国道134号）', en: 'About 29km, 70 min one way to Misaki Port by Route 134' } },
      { i: 'toll', t: { ja: '料金所は通りません。城ヶ島の橋も無料です', en: 'No toll gates. The bridge to Jogashima is free too.' } },
      { i: 'clock', t: { ja: '日帰りは6時間のプランがちょうどよい長さです', en: 'The 6-hour plan is about right for the day' } },
    ],
    way: [
      start,
      { t: { ja: '逗子・葉山', en: 'Zushi & Hayama' }, s: { ja: '鎌倉から15〜20分', en: '15 to 20 min from Kamakura' } },
      { t: { ja: '国道134号', en: 'Route 134' }, s: { ja: '半島の西側を南へ', en: 'South down the west side' } },
      { t: { ja: '三崎港', en: 'Misaki Port' }, s: { ja: '鎌倉から70分', en: '70 min from Kamakura' } },
      { t: { ja: '城ヶ島', en: 'Jogashima' }, s: { ja: '橋を渡ってすぐ', en: 'Just over the bridge' } },
    ],
    ride: { ...run('run-p06'), pos: '50% 30%', alt: { ja: '海沿いの道で笑う2人乗りのチョッパー', en: 'Two riders laughing on one chopper by the sea' }, cap: { ja: '2人乗りで海沿いへ。BEETLE RUN（2026年12月8日）', en: 'Two-up by the sea. BEETLE RUN, Dec 8, 2026.' } },
    spots: [
      { name: { ja: '三崎港・うらりマルシェ', en: 'Misaki Port & Urari Marche' }, desc: { ja: '1階でまぐろ、2階で三浦の野菜が買えます。港のまわりにはまぐろの店が並びます。', en: 'Tuna downstairs, Miura vegetables upstairs. Tuna restaurants line the streets around the port.' } },
      { name: { ja: '城ヶ島', en: 'Jogashima' }, desc: { ja: '灯台が2つと、波がけずった岩の門があります。晴れた日は海の向こうに富士山が見えます。', en: 'Two lighthouses and a rock arch cut by the waves. Mt. Fuji across the sea on a clear day.' } },
      { name: { ja: '宮川公園', en: 'Miyagawa Park' }, desc: { ja: '大きな風車が2つ立つ丘です。展望台から海が見えます。', en: 'A hill with two big wind turbines and a lookout over the sea.' } },
      { name: { ja: '三浦海岸', en: 'Miura Beach' }, desc: { ja: '半島の東側の広い砂浜です。2月から3月は、近くで約1,000本の河津桜が咲きます。', en: 'A wide beach on the east side. About 1,000 early cherry trees bloom nearby from February to March.' } },
    ],
    plans: [
      { h: 4, t: { ja: '三崎でまぐろを食べて帰る', en: 'Tuna in Misaki and back' } },
      { h: 6, rec: true, t: { ja: '三崎と城ヶ島', en: 'Misaki and Jogashima' } },
      { h: 8, t: { ja: '三浦海岸も入れて半島を1周', en: 'All the way around the peninsula' } },
    ],
    road: [NOTOLL, { ...FUEL, d: { ja: 'タンクは小さい（6〜8.5L）。半島の南に入る前に入れます。', en: 'Small tank (6 to 8.5 L). Fill up before the south end of the peninsula.' } }, { i: 'clock', t: { ja: '混む時間', en: 'Traffic' }, d: { ja: '週末と夏の134号線は混みます。朝に出るのがおすすめです。', en: 'Route 134 is busy on weekends and in summer. Leave in the morning.' }, to: 'top' }],
    pick: { ja: '日帰りは6時間のプランで予約します。', en: 'For the day: the 6-hour plan.' },
    near: ['hayama', 'yokosuka', 'kamakura'],
  },

  kamakura: {
    place: 'kamakura', title: 'KAMAKURA', og: '/assets/dest/hachimangu@1800.webp',
    meta: {
      title: { ja: '鎌倉を E-BIKE とチョッパーで｜大仏・八幡宮・海｜BEETLE RIDER', en: 'Kamakura by E-Bike or Chopper: Great Buddha & the Sea｜BEETLE RIDER' },
      desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から、鶴岡八幡宮、鎌倉大仏、長谷寺、由比ヶ浜、鎌倉高校前の踏切へ。免許のいらない E-BIKE は2時間から。', en: 'From BEETLE RIDER, 5 minutes on foot from Kamakura Station: Hachimangu, the Great Buddha, Hasedera, Yuigahama and the Kamakura-Kokomae crossing. E-bikes need no license, from 2 hours.' },
    },
    tag: { ja: '寺と海の町・E-BIKE なら免許なしで', en: 'Temples and the sea. No license needed by e-bike.' },
    intro: {
      ja: '店を出たら、もう鎌倉の真ん中です。北へ行けば鶴岡八幡宮、西へ行けば大仏と長谷寺、南へ行けば海。寺から寺までは歩くと遠いけれど、E-BIKE なら坂も楽です。4時間あれば大仏と海をまわれます。チョッパーなら、そのまま海沿いの134号線へ出られます。',
      en: 'Step out of the shop and you are in the middle of Kamakura. Hachimangu is to the north, the Great Buddha and Hasedera to the west, the sea to the south. The temples are a long walk apart. An e-bike makes the hills easy, and 4 hours covers the Great Buddha and the coast. On a chopper, head straight out to Route 134.',
    },
    hero: { ...destp('hachimangu'), pos: '40% 62%', alt: { ja: '鶴岡八幡宮の本宮と石段', en: 'The main hall and stone steps of Tsurugaoka Hachimangu' } },
    facts: [
      { i: 'walk', t: { ja: '店は鎌倉駅の東口から徒歩5分', en: 'The shop is 5 minutes on foot from the East Exit of Kamakura Station' } },
      { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } },
      { i: 'license', t: { ja: 'CHOPPER は大型二輪の免許が要ります', en: 'CHOPPER: full motorcycle license needed' } },
    ],
    way: [
      { t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } },
      { t: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, s: { ja: '店から5分', en: '5 min from the shop' } },
      { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '店から10分', en: '10 min from the shop' } },
      { t: { ja: '鎌倉大仏', en: 'Great Buddha' }, s: { ja: '店から15分', en: '15 min from the shop' } },
      { t: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' }, s: { ja: '店から20分', en: '20 min from the shop' } },
    ],
    ride: { src: '/assets/ebike/ebike0010.webp', srcset: rs('/assets/ebike/ebike0010.webp'), pos: '50% 60%', alt: { ja: '鎌倉の緑の坂道を E-BIKE で走る4人', en: 'Four riders on e-bikes on a leafy lane in Kamakura' }, cap: { ja: '緑の坂道も、E-BIKE なら楽に走れます。', en: 'Leafy hills are easy on an e-bike.' } },
    shot: { src: '/assets/dest/kamakurakoko.webp', srcset: '/assets/dest/kamakurakoko.webp 600w, /assets/dest/kamakurakoko@1800.webp 1200w', pos: '50% 40%', alt: { ja: '鎌倉高校前の踏切と海', en: 'The Kamakura-Kokomae crossing and the sea' }, name: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' }, desc: { ja: 'スラムダンクのオープニングで知られる、海の前の踏切です。写真は道路に出ず、歩道から撮ります。', en: 'The crossing from the opening of Slam Dunk, right by the sea. Take photos from the sidewalk, not the road.' } },
    spots: [
      { name: { ja: '鶴岡八幡宮', en: 'Tsurugaoka Hachimangu' }, href: '/hachimangu', desc: { ja: '鎌倉を代表する神社です。店から若宮大路をまっすぐ北へ5分。', en: "Kamakura's main shrine, 5 minutes straight up Wakamiya-oji." } },
      { name: { ja: '鎌倉大仏（高徳院）', en: 'The Great Buddha' }, href: '/great-buddha', desc: { ja: '高さ約13mの青銅の大仏です。朝8時に開きます。中に入ることもできます。', en: 'A 13-meter bronze Buddha at Kotoku-in. Opens at 8:00. You can step inside.' } },
      { name: { ja: '長谷寺', en: 'Hasedera' }, href: '/hasedera', desc: { ja: '大仏のすぐ近くの寺です。境内の高台から由比ヶ浜が見えます。6月は紫陽花が咲きます。', en: 'A temple near the Great Buddha with a view over Yuigahama. Hydrangeas bloom in June.' } },
      { name: { ja: '江ノ島まで足をのばす', en: 'On to Enoshima' }, href: '/enoshima', desc: { ja: '海沿いをそのまま西へ。店から E-BIKE で25〜30分です。', en: 'Keep going west along the sea. 25 to 30 minutes from the shop by e-bike.' } },
    ],
    ebike: [
      { h: 2, t: { ja: '八幡宮と由比ヶ浜', en: 'Hachimangu and Yuigahama' } },
      { h: 4, rec: true, t: { ja: '大仏と長谷寺、鎌倉高校前', en: 'Great Buddha, Hasedera, the crossing' } },
      { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } },
    ],
    plans: [
      { h: 4, t: { ja: '鎌倉から江ノ島まで', en: 'Kamakura to Enoshima' } },
      { h: 6, t: { ja: '逗子・葉山もまわる', en: 'With Zushi and Hayama' } },
      { h: 8, t: { ja: '小田原や箱根まで', en: 'Out to Odawara or Hakone' } },
    ],
    road: [
      { i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' },
      { i: 'clock', t: { ja: '混む時間', en: 'Traffic' }, d: { ja: '週末と夏の134号線は混みます。朝のうちが走りやすいです。', en: 'Route 134 is busy on weekends and in summer. Mornings are easier.' }, to: 'top' },
      { i: 'walk', t: { ja: '人の多い所', en: 'Busy places' }, d: { ja: '小町通りのような人の多い道では、降りて押します。寺や神社へは、停めてから歩いて入ります。', en: 'Get off and push on crowded streets like Komachi Street. Park first, then walk into temples and shrines.' }, to: 'top' },
    ],
    pick: { ja: '', en: '' },
    near: ['enoshima', 'hayama', 'miura'],
  },

  // ---- 鎌倉の6か所（W188・12/23 夜）。事実の出どころは各寺・神社・鎌倉市の公式の案内（2026-12-23）。店からの時間は AI の目安 ----
  hokokuji: {
    place: 'hokokuji', title: 'HOKOKUJI', og: '/assets/dest/hokokuji@1800.webp', town: 'hokokuji',
    hero: { ...destp('hokokuji'), pos: '50% 45%', alt: { ja: '日の光が差す報国寺の竹', en: 'Sun through the bamboo at Hokokuji' } },
    meta: { title: { ja: '報国寺へ E-BIKE で｜鎌倉の竹の庭｜BEETLE RIDER', en: 'Hokokuji by E-Bike: Kamakura’s Bamboo Temple｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から報国寺まで、E-BIKE で約10分。約2千本の竹の庭と抹茶、拝観時間と料金、まわり方。免許はいりません。', en: 'About 10 minutes by e-bike from BEETLE RIDER near Kamakura Station. The bamboo garden, matcha, hours, fees and what to see nearby. No license needed.' } },
    tag: { ja: '約2千本の竹の庭と、抹茶の寺', en: 'A garden of 2,000 bamboo, and a bowl of matcha.' },
    intro: { ja: '八幡宮の前から東へ、金沢街道を走った先にある禅の寺です。本堂の裏に、約2千本の孟宗竹の庭があります。竹を見ながら抹茶を飲む席もあります。駅からは歩くと30分ほどかかる所なので、E-BIKE が向いています。朝の開門のころは人が少なく、竹の音が聞こえます。', en: 'Ride east from Hachimangu along Kanazawa Kaido to this Zen temple. Behind the main hall is a garden of about 2,000 bamboo, with a place to sit and drink matcha. It is around 30 minutes on foot from the station, so an e-bike makes sense. Come at opening time, when it is quiet enough to hear the leaves.' },
    facts: [{ i: 'clock', t: { ja: '9:00〜16:00・12/29〜1/3は休み', en: '9:00 to 16:00. Closed Dec 29 to Jan 3' } }, { i: 'tag', t: { ja: '大人 400円・小中学生 200円、抹茶 600円', en: 'Adults ¥400, children ¥200. Matcha ¥600' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, s: { ja: '店から5分', en: '5 min from the shop' } }, { t: { ja: '報国寺', en: 'Hokokuji' }, s: { ja: '店から10分', en: '10 min from the shop' } }],
    ride: { src: '/assets/ebike/d8/ride-2.webp', srcset: '/assets/ebike/d8/ride-2-800.webp 800w, /assets/ebike/d8/ride-2.webp 1600w', pos: '56% 60%', alt: { ja: '木立の石畳を E-BIKE で走る人', en: 'A rider on an e-bike on a stone lane under the trees' }, cap: { ja: '緑の坂道も、E-BIKE なら楽に走れます。', en: 'Leafy hills are easy on an e-bike.' } },
    spots: [{ name: { ja: '竹の庭', en: 'The bamboo garden' }, desc: { ja: '石の道が竹の中を通ります。三脚と一脚は使えません。', en: 'Stone paths run through the bamboo. No tripods or monopods.' } }, { name: { ja: '抹茶の席', en: 'The matcha seats' }, desc: { ja: '竹に向かって座ります。受付は15時30分まで。工事で休むことがあるので、行く前に確かめてください。', en: 'Sit facing the bamboo. Last order 15:30. It may close for works, so check before you go.' } }, { name: { ja: '枯山水の庭', en: 'The raked garden' }, desc: { ja: '本堂の裏にある、石と砂の小さな庭です。', en: 'A small garden of stone and sand behind the main hall.' } }, { name: { ja: '帰りに鶴岡八幡宮', en: 'Hachimangu on the way back' }, desc: { ja: '同じ道を戻る途中にあります。', en: 'It is on the same road back.' } }],
    ebike: [{ h: 2, rec: true, t: { ja: '報国寺と八幡宮', en: 'Hokokuji and Hachimangu' } }, { h: 4, t: { ja: '大仏と海もまわる', en: 'Add the Great Buddha and the sea' } }, { h: 8, t: { ja: '円覚寺や江ノ島まで1日', en: 'A full day, to Engakuji or Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '金沢街道', en: 'Kanazawa Kaido' }, d: { ja: '道が細く、車とバスが多い所です。左の端を1列で走ります。', en: 'A narrow road with cars and buses. Keep left, in single file.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['engakuji', 'eishoji', 'kamakura'],
  },
  komachi: {
    place: 'komachi', title: 'KOMACHI STREET', og: '/assets/dest/komachi-gate@1800.webp', town: 'komachi',
    hero: { ...destp('komachi-gate'), pos: '58% 0%', alt: { ja: '人でにぎわう小町通りと赤い看板', en: 'Crowds under the red sign on Komachi Street' } },
    meta: { title: { ja: '小町通りと E-BIKE｜鎌倉の食べ歩きと土産｜BEETLE RIDER', en: 'Komachi Street and an E-Bike Ride｜Kamakura｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から鶴岡八幡宮へ続く小町通り。BEETLE RIDER の店からすぐ。人の多い通りなので、停めて歩くか、降りて押します。', en: 'Komachi Street runs from Kamakura Station to Hachimangu, right by BEETLE RIDER. It is a walking street: park, or get off and push.' } },
    tag: { ja: '食べ歩きと土産の、にぎやかな通り', en: 'Street food, sweets and souvenirs.' },
    intro: { ja: '鎌倉駅の東口から鶴岡八幡宮の近くまで、まっすぐ続く通りです。せんべい、抹茶、だんご、着物、雑貨の店が並びます。BEETLE RIDER の店からも歩いてすぐです。昼は人でいっぱいになるので、E-BIKE では走らず、返したあとや出発の前に歩くのがおすすめです。', en: 'A straight street from the East Exit of Kamakura Station almost to Hachimangu, lined with rice crackers, matcha, dango, kimono and craft shops. It is a short walk from our shop. It gets packed by midday, so do not ride here. Walk it before you pick up the bike, or after you bring it back.' },
    facts: [{ i: 'walk', t: { ja: 'BEETLE RIDER の店から歩いてすぐ', en: 'A short walk from our shop' } }, { i: 'rules', t: { ja: '人の多い時間は、降りて押す', en: 'When it is busy, get off and push' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '小町通り', en: 'Komachi Street' }, s: { ja: '店から5分', en: '5 min from the shop' } }, { t: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, s: { ja: '通りの北の先', en: 'At the north end' } }],
    ride: { src: '/assets/ebike/ebike0039.webp', srcset: rs('/assets/ebike/ebike0039.webp'), pos: '50% 50%', alt: { ja: 'カフェの前で休む2人と E-BIKE', en: 'Two riders at a cafe with their e-bikes' }, cap: { ja: '停めて、ひと休み。', en: 'Park up and take a break.' } },
    shot: { src: '/assets/dest/komachi-crowd.webp', srcset: '/assets/dest/komachi-crowd.webp 900w, /assets/dest/komachi-crowd@1800.webp 1470w', pos: '40% 15%', alt: { ja: '人でいっぱいの小町通り', en: 'Komachi Street packed with people' }, name: { ja: '昼の小町通り', en: 'Komachi Street at midday' }, desc: { ja: '昼は人でいっぱいです。E-BIKE は降りて押します。', en: 'Packed by noon. Get off and push your e-bike.' } },
    spots: [{ name: { ja: '食べ歩き', en: 'Street food' }, desc: { ja: '買った店の前か、決められた場所で食べます。歩きながら食べるのは、鎌倉市が控えるように呼びかけています。', en: 'Eat in front of the shop or in the marked spots. The city asks visitors not to eat while walking.' } }, { name: { ja: '赤い鳥居', en: 'The red torii' }, desc: { ja: '駅の側の入口に立っています。待ち合わせの目印になります。', en: 'It stands at the station end. A good place to meet.' } }, { name: { ja: '朝の通り', en: 'Early in the day' }, desc: { ja: '10時を過ぎると店が開き始め、昼に混みます。写真は朝が撮りやすいです。', en: 'Shops open from around 10:00 and it fills up by noon. Mornings are better for photos.' } }, { name: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, desc: { ja: '通りを北へ抜けると、神社の入口です。', en: 'Keep north and you reach the shrine gate.' } }],
    ebike: [{ h: 2, rec: true, t: { ja: '小町通りのあとに由比ヶ浜', en: 'Komachi, then Yuigahama Beach' } }, { h: 4, t: { ja: '大仏と長谷寺もまわる', en: 'Add the Great Buddha and Hasedera' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'walk', t: { ja: '人の多い所', en: 'Crowds' }, d: { ja: '歩く人が優先です。降りて押すか、若宮大路を走ります。', en: 'People on foot come first. Get off and push, or ride on Wakamiya-oji instead.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['eishoji', 'zeniarai', 'kamakura'],
  },
  eishoji: {
    place: 'eishoji', title: 'EISHOJI', og: '/assets/dest/eishoji-hall@1800.webp', town: 'eishoji',
    hero: { ...destp('eishoji-hall'), pos: '50% 60%', alt: { ja: '英勝寺の仏殿', en: 'The main hall at Eishoji' } },
    meta: { title: { ja: '英勝寺へ E-BIKE で｜鎌倉でただ一つの尼寺｜BEETLE RIDER', en: 'Eishoji by E-Bike: Kamakura’s Only Convent Temple｜BEETLE RIDER' }, desc: { ja: '鎌倉でただ一つの尼寺、英勝寺。BEETLE RIDER から E-BIKE で約10分。仏殿と小さな竹林、拝観時間と料金、近くの銭洗弁財天へのまわり方。', en: 'Eishoji, the only convent temple left in Kamakura, is about 10 minutes by e-bike from BEETLE RIDER. The main hall, a small bamboo grove, hours, fees and the way on to Zeniarai Benten.' } },
    tag: { ja: '江戸時代の仏殿が残る、鎌倉でただ一つの尼寺', en: 'Kamakura’s only convent temple, with a hall from the 1600s.' },
    intro: { ja: '線路の西側、扇ガ谷の静かな道にある寺です。1636年に英勝院が開いた、鎌倉で今も続くただ一つの尼寺です。奥に小さな竹林があり、報国寺より人が少なく、ゆっくり歩けます。すぐ先に銭洗弁財天があるので、一緒にまわれます。', en: 'This temple sits on a quiet lane in Ogigayatsu, west of the tracks. Founded in 1636 by the nun Eishoin, it is the only convent temple still active in Kamakura. At the back is a small bamboo grove, with far fewer people than Hokokuji. Zeniarai Benten is just up the road, so see both.' },
    facts: [{ i: 'clock', t: { ja: '9:00〜16:00・木曜と12/30〜1/2は休み', en: '9:00 to 16:00. Closed Thursdays and Dec 30 to Jan 2' } }, { i: 'tag', t: { ja: '大人 300円・高校生 200円・中学生以下 100円', en: 'Adults ¥300, high school ¥200, younger ¥100' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '英勝寺', en: 'Eishoji' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '銭洗弁財天', en: 'Zeniarai Benten' }, s: { ja: '店から15分', en: '15 min from the shop' } }],
    ride: { src: '/assets/ebike/ebike0023.webp', srcset: rs('/assets/ebike/ebike0023.webp'), pos: '50% 40%', alt: { ja: '石段の前で E-BIKE に乗る人', en: 'A rider on an e-bike at the foot of stone steps' }, cap: { ja: '寺の多い静かな道を行きます。', en: 'Quiet lanes between the temples.' } },
    spots: [{ name: { ja: '竹林', en: 'The bamboo grove' }, desc: { ja: '境内の奥にあります。三脚は使えません。', en: 'At the back of the grounds. No tripods.' } }, { name: { ja: '江戸時代の建物', en: 'Buildings from the 1600s' }, desc: { ja: '仏殿や山門など、開いたころの建物が残っています。', en: 'The main hall and gate date from the early days of the temple.' } }, { name: { ja: '四季の花', en: 'Flowers all year' }, desc: { ja: '境内の花が、季節ごとに替わります。', en: 'Something different is in bloom each season.' } }, { name: { ja: '銭洗弁財天へ', en: 'On to Zeniarai Benten' }, desc: { ja: 'そのまま西へ。最後は急な坂です。', en: 'Keep going west. The last part is a steep hill.' }, href: '/zeniarai-benten' }],
    ebike: [{ h: 2, rec: true, t: { ja: '英勝寺と銭洗弁財天', en: 'Eishoji and Zeniarai Benten' } }, { h: 4, t: { ja: '大仏と長谷寺もまわる', en: 'Add the Great Buddha and Hasedera' } }, { h: 8, t: { ja: '円覚寺や江ノ島まで1日', en: 'A full day, to Engakuji or Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '線路の近くの道', en: 'Lanes by the tracks' }, d: { ja: '家の前の細い道です。ゆっくり、静かに走ります。', en: 'Narrow lanes past people’s homes. Ride slowly and quietly.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['zeniarai', 'hokokuji', 'engakuji'],
  },
  zeniarai: {
    place: 'zeniarai', title: 'ZENIARAI BENTEN', og: '/assets/dest/zeniarai-gate@1800.webp', town: 'zeniarai',
    hero: { ...destp('zeniarai-gate'), pos: '60% 70%', alt: { ja: '銭洗弁財天の石の鳥居と提灯', en: 'The stone torii and lanterns at Zeniarai Benten' } },
    meta: { title: { ja: '銭洗弁財天へ E-BIKE で｜お金を洗う神社｜BEETLE RIDER', en: 'Zeniarai Benten by E-Bike: the Money-Washing Shrine｜BEETLE RIDER' }, desc: { ja: '岩のトンネルを抜けた先、洞窟の水でお金を洗う銭洗弁財天。BEETLE RIDER から E-BIKE で約15分。急な坂も電動なら楽です。', en: 'Through a tunnel in the rock, wash your money in a cave spring. About 15 minutes by e-bike from BEETLE RIDER, and the steep hill is easy with a motor.' } },
    tag: { ja: '岩のトンネルの先で、お金を洗う神社', en: 'Through the rock tunnel, wash your money.' },
    intro: { ja: '山に囲まれた、岩のトンネルから入る神社です。奥の洞窟にわく水でお金を洗うと、増えて返ってくると言われています。駅からは歩くと25分ほどで、最後の坂がかなり急です。E-BIKE なら、いちばんつらい坂をモーターが助けてくれます。', en: 'You enter this shrine in the hills through a tunnel in the rock. Wash your money in the spring inside the cave and, they say, it comes back multiplied. It is about 25 minutes on foot from the station and the last hill is really steep. On an e-bike, the motor does the hard part.' },
    facts: [{ i: 'tag', t: { ja: '入るのは無料。ろうそくと線香は100円', en: 'Free to enter. Candle and incense ¥100' } }, { i: 'clock', t: { ja: '社務所は8:00〜16:30', en: 'Shrine office 8:00 to 16:30' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '英勝寺', en: 'Eishoji' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '銭洗弁財天', en: 'Zeniarai Benten' }, s: { ja: '店から15分', en: '15 min from the shop' } }],
    ride: { src: '/assets/ebike/ebike0010.webp', srcset: rs('/assets/ebike/ebike0010.webp'), pos: '50% 60%', alt: { ja: '鎌倉の緑の坂道を E-BIKE で走る4人', en: 'Four riders on e-bikes on a leafy lane in Kamakura' }, cap: { ja: '最後の急な坂も、モーターが助けます。', en: 'The motor helps on the last steep hill.' } },
    shot: { ...destp('zeniarai-wash'), pos: '50% 50%', alt: { ja: '銭洗弁財天で、ざるに入れたお札を洗う手', en: 'Washing banknotes in a bamboo basket at Zeniarai Benten' }, name: { ja: 'お金を洗う', en: 'Washing money' }, desc: { ja: '社務所でろうそくと線香を買い、ざるを借りて、洞窟の水で洗います。お札は端を少しだけ。', en: 'Buy a candle and incense at the office, take a basket and wash your money in the cave. For notes, just wet a corner.' } },
    spots: [{ name: { ja: '岩のトンネル', en: 'The rock tunnel' }, desc: { ja: '入口です。抜けると、崖に囲まれた境内に出ます。', en: 'The way in. It opens into a yard walled by cliffs.' } }, { name: { ja: '洗ったお金の使い道', en: 'What to do with it' }, desc: { ja: 'しまっておかずに、使うのがよいと言われています。', en: 'Do not save it. They say you should spend it.' } }, { name: { ja: '英勝寺の竹林', en: 'The bamboo at Eishoji' }, desc: { ja: '坂を下りた先にあります。', en: 'At the bottom of the hill.' }, href: '/eishoji' }],
    ebike: [{ h: 2, rec: true, t: { ja: '銭洗弁財天と英勝寺', en: 'Zeniarai Benten and Eishoji' } }, { h: 4, t: { ja: '大仏と海もまわる', en: 'Add the Great Buddha and the sea' } }, { h: 8, t: { ja: '円覚寺や江ノ島まで1日', en: 'A full day, to Engakuji or Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '急な坂', en: 'The steep hill' }, d: { ja: '上りはモーターが助けます。下りは早めに、前と後ろのブレーキを両方かけます。', en: 'The motor helps on the way up. Coming down, brake early with both brakes.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['eishoji', 'komachi', 'engakuji'],
  },
  engakuji: {
    place: 'engakuji', title: 'ENGAKUJI', og: '/assets/dest/engakuji-roofs@1800.webp', town: 'engakuji',
    hero: { ...destp('engakuji-roofs'), pos: '68% 25%', alt: { ja: '円覚寺の山門', en: 'The Sanmon gate of Engakuji' } },
    meta: { title: { ja: '円覚寺へ E-BIKE で｜北鎌倉の禅の寺｜BEETLE RIDER', en: 'Engakuji by E-Bike: the Great Zen Temple of Kita-Kamakura｜BEETLE RIDER' }, desc: { ja: '北鎌倉の円覚寺まで、BEETLE RIDER から E-BIKE で約15分。1282年に開かれた禅の大寺の見どころと、拝観時間、料金。', en: 'About 15 minutes by e-bike from BEETLE RIDER to Engakuji in Kita-Kamakura. What to see at this great Zen temple founded in 1282, with hours and fees.' } },
    tag: { ja: '北鎌倉の山に続く、大きな禅の寺', en: 'A great Zen temple climbing into the hills.' },
    intro: { ja: '北鎌倉駅のすぐ前にある、1282年に開かれた禅の寺です。大きな山門をくぐると、建物が山の奥へ続きます。春は桜、秋は紅葉。鎌倉の中心からは巨福呂坂の坂を越えて行くので、E-BIKE がちょうどよい距離です。', en: 'Founded in 1282, this Zen temple stands right by Kita-Kamakura Station. Pass the huge gate and the halls run on up the valley. Cherry blossom in spring, maples in autumn. From central Kamakura the road climbs over the Kobukurozaka hill, a good distance for an e-bike.' },
    facts: [{ i: 'clock', t: { ja: '3〜11月 8:30〜16:30、12〜2月は16:00まで', en: 'Mar to Nov 8:30 to 16:30. Dec to Feb until 16:00' } }, { i: 'tag', t: { ja: '大人 500円・小中学生 200円', en: 'Adults ¥500, children ¥200' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, s: { ja: '店から5分', en: '5 min from the shop' } }, { t: { ja: '円覚寺', en: 'Engakuji' }, s: { ja: '店から15分', en: '15 min from the shop' } }],
    ride: { src: '/assets/ebike/ebike0010.webp', srcset: rs('/assets/ebike/ebike0010.webp'), pos: '50% 60%', alt: { ja: '鎌倉の緑の坂道を E-BIKE で走る4人', en: 'Four riders on e-bikes on a leafy lane in Kamakura' }, cap: { ja: '円覚寺へは、建長寺の前の坂を越えて行きます。', en: 'The road to Engakuji goes over the hill past Kenchoji.' } },
    shot: { ...destp('engakuji-autumn'), pos: '45% 60%', alt: { ja: '円覚寺の紅葉の下を歩く人', en: 'People walking under red maples at Engakuji' }, name: { ja: '紅葉', en: 'Red maples' }, desc: { ja: '在家の人が坐禅をする道場、居士林の前です。', en: 'In front of Kojirin, a hall where lay people practice zazen.' } },
    spots: [{ name: { ja: '山門', en: 'The main gate' }, desc: { ja: '1780年代に建て直された、2階建ての大きな門です。', en: 'A huge two-story gate, rebuilt in the 1780s.' } }, { name: { ja: '国宝の鐘', en: 'The great bell' }, desc: { ja: '洪鐘（おおがね）は、石段を上った高い所にあります。', en: 'A National Treasure, up a flight of stone steps.' } }, { name: { ja: '舎利殿', en: 'The Shariden' }, desc: { ja: '国宝の建物です。ふだんは中に入れず、外の門の前から見ます。', en: 'A National Treasure hall. Normally closed, so you look from outside its gate.' } }, { name: { ja: '帰りに鶴岡八幡宮', en: 'Hachimangu on the way back' }, desc: { ja: '坂を下りると、八幡宮の横に出ます。', en: 'Roll down the hill and you come out beside the shrine.' } }],
    ebike: [{ h: 2, t: { ja: '円覚寺まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '円覚寺と竹の寺', en: 'Engakuji and a bamboo temple' } }, { h: 8, t: { ja: '大仏と海も1日で', en: 'A full day with the Buddha and the sea' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '巨福呂坂', en: 'Kobukurozaka' }, d: { ja: '鎌倉街道は車とバスが多い坂道です。左の端を1列で走ります。', en: 'A busy hill with cars and buses. Keep left, in single file.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['hokokuji', 'eishoji', 'kamakura'],
  },
  inamura: {
    place: 'inamura', title: 'INAMURAGASAKI', og: '/assets/dest/inamura-fuji@1800.webp', town: 'inamura',
    hero: { ...destp('inamura-fuji'), pos: '25% 35%', alt: { ja: '稲村ヶ崎から見る富士山と夕日', en: 'Sunset beside Mt. Fuji, seen from Inamuragasaki' } },
    meta: { title: { ja: '稲村ヶ崎へ E-BIKE で｜江ノ島と富士山の夕日｜BEETLE RIDER', en: 'Inamuragasaki by E-Bike: Sunset over Enoshima and Mt. Fuji｜BEETLE RIDER' }, desc: { ja: '江ノ島と富士山が並んで見える岬、稲村ヶ崎。BEETLE RIDER から海沿いを E-BIKE で約15分。夕日の時間と返す時間の合わせ方。', en: 'A cape with Enoshima and Mt. Fuji side by side. About 15 minutes along the sea by e-bike from BEETLE RIDER, with tips on sunset and return times.' } },
    tag: { ja: '江ノ島と富士山が、並んで見える岬', en: 'Enoshima and Mt. Fuji, side by side.' },
    intro: { ja: '由比ヶ浜から134号線を西へ走った先の岬です。公園になっていて、江ノ島と、晴れた日は富士山が並んで見えます。1333年に新田義貞がここから鎌倉に入ったと伝わる、国の史跡でもあります。夕日で知られる場所なので、冬は店に戻る時間に合わせやすく、4時間のプランが向いています。', en: 'Follow Route 134 west from Yuigahama to this cape. It is a free seaside park with Enoshima and, on clear days, Mt. Fuji side by side. In 1333 Nitta Yoshisada is said to have entered Kamakura from here, and it is a national historic site. It is known for sunsets. In winter the sun goes down before we close, so the 4 hour plan fits well.' },
    facts: [{ i: 'pin', t: { ja: '海沿いの公園。入るのは無料', en: 'A free park by the sea' } }, { i: 'clock', t: { ja: '店は18時まで。夏は日が沈む前に戻ります', en: 'We close at 18:00. In summer, head back before sunset' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '稲村ヶ崎', en: 'Inamuragasaki' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' }, s: { ja: '店から20分', en: '20 min from the shop' } }],
    ride: { src: '/assets/route/KAMAKURA_BEACH1.webp', srcset: rs('/assets/route/KAMAKURA_BEACH1.webp'), pos: '40% 50%', alt: { ja: '砂浜と岬、その向こうの富士山', en: 'The beach and the headland with Mt. Fuji behind' }, cap: { ja: '晴れた日は、岬の向こうに富士山が見えます。', en: 'On clear days Mt. Fuji rises behind the headland.' } },
    shot: { ...destp('inamura-cape'), pos: '88% 60%', alt: { ja: '夕日を背にした岬の松', en: 'Pine trees on the cape at sunset' }, name: { ja: '岬の公園', en: 'The park on the cape' }, desc: { ja: '階段を上ると、海が広く見えます。', en: 'Climb the steps for the wide view of the sea.' } },
    spots: [{ name: { ja: '夕日', en: 'Sunset' }, desc: { ja: '晴れた冬の夕方は、富士山の形がはっきり見えます。', en: 'On clear winter evenings the shape of Mt. Fuji is sharp.' } }, { name: { ja: '海の見える温泉', en: 'A hot spring with a view' }, desc: { ja: '公園の向かいに稲村ヶ崎温泉があります。9:00〜21:00、13歳未満は入れません。', en: 'Inamuragasaki Onsen is across the road. 9:00 to 21:00, ages 13 and up.' } }, { name: { ja: '鎌倉高校前の踏切', en: 'The Kokomae crossing' }, desc: { ja: 'さらに西へ5分。スラムダンクで知られる踏切です。', en: '5 minutes further west. The one from Slam Dunk.' }, href: '/kamakura-kokomae' }],
    ebike: [{ h: 2, t: { ja: '稲村ヶ崎まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '大仏と長谷寺、稲村ヶ崎', en: 'Great Buddha, Hasedera, the cape' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '134号線', en: 'Route 134' }, d: { ja: '車の多い道です。左の端を1列で走り、砂の浮いた所では急に曲がりません。', en: 'A busy road. Keep left in single file, and do not turn sharply on sand.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['enoshima', 'kamakura', 'zeniarai'],
  },
  // ---- 鎌倉の8か所（W231・12/23 夜 TAKE「まだ追加してないスポットも含めて、各スポット全部ページを作ってください」）。時間・料金は各寺と鎌倉市観光協会の公式の案内（2026-12-23）。店からの時間は AI の目安 ----
  hachimangu: {
    place: 'hachimangu', title: 'HACHIMANGU', og: '/assets/dest/hachimangu@1800.webp', town: 'hachimangu',
    hero: { src: '/assets/route/KAMAKURA_HACHIMANGU1.webp', srcset: rs('/assets/route/KAMAKURA_HACHIMANGU1.webp'), pos: '50% 30%', alt: { ja: '緑の中に立つ鶴岡八幡宮の本宮', en: 'The main hall of Tsurugaoka Hachimangu above the green' } },
    meta: { title: { ja: '鶴岡八幡宮へ E-BIKE で｜鎌倉の中心の神社｜BEETLE RIDER', en: 'Hachimangu by E-Bike: Kamakura’s Main Shrine｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から鶴岡八幡宮まで、E-BIKE で約5分。開門の時間、見どころ、報国寺や建長寺へのまわり方。免許はいりません。', en: 'About 5 minutes by e-bike from BEETLE RIDER near Kamakura Station. Gate hours, what to see, and how to go on to Hokokuji and Kenchoji. No license needed.' } },
    tag: { ja: '源頼朝がここに移した、鎌倉の中心の神社', en: 'The shrine the city was built around.' },
    intro: { ja: '店の前の若宮大路をまっすぐ北へ進むと着く神社です。1063年に源頼義が由比の浜の近くに祀り、1180年に源頼朝が今の場所へ移しました。海から神社まで続く若宮大路は、その参道です。大きな石段の上に本宮があり、上から町と海の方が見えます。鎌倉をはじめてまわる日は、ここから始めると道が分かりやすいです。', en: 'Go straight up Wakamiya-oji from our shop and you reach the shrine. It was first set up near the beach in 1063, and Minamoto no Yoritomo moved it here in 1180. The avenue from the sea is its approach. The main hall stands at the top of wide stone steps, looking back over the town toward the sea. On a first visit to Kamakura, start here and the rest of the town is easy to find.' },
    facts: [{ i: 'clock', t: { ja: '6:00〜20:00・年中', en: '6:00 to 20:00, all year' } }, { i: 'tag', t: { ja: '境内に入るのは無料', en: 'Free to enter the grounds' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, s: { ja: '店から5分', en: '5 min from the shop' } }, { t: { ja: '建長寺', en: 'Kenchoji' }, s: { ja: '店から10分', en: '10 min from the shop' } }],
    ride: { src: '/assets/ebike/d8/ride-1.webp', srcset: '/assets/ebike/d8/ride-1-800.webp 800w, /assets/ebike/d8/ride-1.webp 1600w', pos: '62% 60%', alt: { ja: '赤い欄干の前で E-BIKE に乗る人', en: 'A rider on an e-bike beside a red bridge rail' }, cap: { ja: '八幡宮の先は、緑の多い道です。', en: 'Past the shrine the lanes turn green.' } },
    spots: [{ name: { ja: '本宮と石段', en: 'The main hall and steps' }, desc: { ja: '今の本宮は1828年に建てられました。国の重要文化財です。', en: 'The present hall dates from 1828 and is an Important Cultural Property.' } }, { name: { ja: '源平池', en: 'The Genpei ponds' }, desc: { ja: '入ってすぐの左右の池です。夏は蓮が咲きます。', en: 'Two ponds just inside the entrance. Lotus blooms in summer.' } }, { name: { ja: '段葛', en: 'Dankazura' }, desc: { ja: '若宮大路の真ん中の、一段高い歩く人の道です。春は桜が咲きます。', en: 'The raised path in the middle of the avenue. Cherry trees line it in spring.' } }, { name: { ja: '小町通り', en: 'Komachi Street' }, desc: { ja: '帰りは歩いて、食べ歩きの通りへ。', en: 'Walk back along the street food lane.' }, href: '/komachi-street' }],
    ebike: [{ h: 2, rec: true, t: { ja: '八幡宮と由比ヶ浜', en: 'Hachimangu and Yuigahama' } }, { h: 4, t: { ja: '大仏と長谷寺もまわる', en: 'Add the Great Buddha and Hasedera' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '若宮大路', en: 'Wakamiya-oji' }, d: { ja: 'バスとタクシーの多い大きな道です。左の端を1列で走ります。真ん中の段葛は歩く人だけの道です。', en: 'A wide avenue with buses and taxis. Keep left in single file. The raised path in the middle is for walkers only.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['komachi', 'kenchoji', 'hokokuji'],
  },
  daibutsu: {
    place: 'daibutsu', title: 'GREAT BUDDHA', og: '/assets/dest/daibutsu@1800.webp', town: 'daibutsu',
    hero: { ...destp('daibutsu'), pos: '26% 12%', alt: { ja: '青空の下の鎌倉大仏', en: 'The Great Buddha of Kamakura under a blue sky' } },
    meta: { title: { ja: '鎌倉大仏へ E-BIKE で｜高徳院の国宝の大仏｜BEETLE RIDER', en: 'The Great Buddha of Kamakura by E-Bike｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から鎌倉大仏（高徳院）まで、E-BIKE で約15分。拝観時間と料金、大仏の中に入る方法、長谷寺と海へのまわり方。', en: 'About 15 minutes by e-bike from BEETLE RIDER near Kamakura Station. Hours, fees, how to step inside the statue, and the way on to Hasedera and the sea.' } },
    tag: { ja: '空の下に座る、国宝の大仏', en: 'A national treasure, out under the open sky.' },
    intro: { ja: '高徳院にある青銅の大仏です。1252年に造り始めたと伝わる国宝で、大仏の高さは約11.3m、台座を入れると約13mあります。昔は大きなお堂の中にありましたが、嵐と地震でお堂が無くなり、今は空の下に座っています。駅から歩くと30分ほどかかる所なので、E-BIKE だと楽です。長谷寺と由比ヶ浜がすぐ近くにあります。', en: 'The bronze Buddha of Kotoku-in is a national treasure, begun in 1252 according to old records. The figure is about 11.3 meters tall, about 13 with its base. It once sat inside a great hall. Storms and an earthquake took the hall away, and the Buddha has sat in the open ever since. It is around 30 minutes on foot from the station, so an e-bike makes it easy. Hasedera and Yuigahama Beach are right nearby.' },
    facts: [{ i: 'clock', t: { ja: '8:00〜17:30（10〜3月は17:00まで）。受付は15分前まで', en: '8:00 to 17:30, until 17:00 from October to March. Last entry 15 min before' } }, { i: 'tag', t: { ja: '大人 300円・小学生 150円。大仏の中は別に50円', en: 'Adults ¥300, ages 6 to 12 ¥150. Inside the statue ¥50 more' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '鎌倉大仏', en: 'Great Buddha' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '長谷寺', en: 'Hasedera' }, s: { ja: '大仏のすぐ近く', en: 'Just down the road' } }],
    ride: { src: '/assets/ebike/d8/ride-1.webp', srcset: '/assets/ebike/d8/ride-1-800.webp 800w, /assets/ebike/d8/ride-1.webp 1600w', pos: '62% 60%', alt: { ja: '赤い欄干の前で E-BIKE に乗る人', en: 'A rider on an e-bike beside a red bridge rail' }, cap: { ja: '寺から寺まで、E-BIKE なら楽です。', en: 'Temple to temple is easy by e-bike.' } },
    spots: [{ name: { ja: '大仏の中', en: 'Inside the Buddha' }, desc: { ja: '横の入口から中に入れます。16時30分まで。', en: 'You can step inside the statue until 16:30.' } }, { name: { ja: '礎石', en: 'The old foundation stones' }, desc: { ja: 'まわりに残る大きな石は、昔のお堂の柱の土台です。', en: 'The big stones around it once held up the pillars of the hall.' } }, { name: { ja: '写真', en: 'Photos' }, desc: { ja: '正面は広く、全体が入ります。大仏の中では自撮り棒は使えません。', en: 'There is room in front to fit it all in. No selfie sticks inside the statue.' } }, { name: { ja: '長谷寺', en: 'Hasedera' }, desc: { ja: '坂を下ってすぐの、海の見える寺です。', en: 'A temple with a sea view, just down the hill.' }, href: '/hasedera' }],
    ebike: [{ h: 2, t: { ja: '大仏まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '大仏と長谷寺、鎌倉高校前', en: 'Great Buddha, Hasedera, the crossing' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '長谷の通り', en: 'The Hase road' }, d: { ja: '道が細く、車と歩く人が多い所です。混んでいたら降りて押します。', en: 'A narrow road full of cars and walkers. When it is busy, get off and push.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['hasedera', 'yuigahama', 'crossing'],
  },
  hasedera: {
    place: 'hasedera', title: 'HASEDERA', og: '/assets/dest/hasedera@1800.webp', town: 'hasedera',
    hero: { ...destp('hasedera'), pos: '50% 60%', alt: { ja: '長谷寺の山門と松', en: 'The gate and pine tree at Hasedera' } },
    meta: { title: { ja: '長谷寺へ E-BIKE で｜海の見える花の寺｜BEETLE RIDER 鎌倉', en: 'Hasedera by E-Bike: Flowers and a Sea View｜BEETLE RIDER Kamakura' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から長谷寺まで、E-BIKE で約15分。高さ9.18mの十一面観音、紫陽花の道、海の見える高台。拝観時間と料金。', en: 'About 15 minutes by e-bike from BEETLE RIDER near Kamakura Station. The 9.18-meter Kannon, the hydrangea path and the terrace over the sea, with hours and fees.' } },
    tag: { ja: '海の見える高台と、花の寺', en: 'A terrace over the sea, and flowers all year.' },
    intro: { ja: '大仏から坂を下ってすぐの寺です。736年に始まったと伝わります。本尊の十一面観音は高さ9.18m、木で造った仏像では日本で最も大きいものの1つです。石段を上ると、由比ヶ浜が広く見える高台に出ます。6月は約40種類・2,500株の紫陽花が、山の道に咲きます。大仏と続けてまわるのがおすすめです。', en: 'Just down the hill from the Great Buddha, this temple is said to have begun in 736. Its eleven-headed Kannon is 9.18 meters tall, one of the largest wooden Buddhist statues in Japan. Climb the steps and you come out on a terrace over Yuigahama Beach. In June about 2,500 hydrangeas of 40 kinds bloom along the hillside path. See it together with the Great Buddha.' },
    facts: [{ i: 'clock', t: { ja: '8:00〜16:30（4〜6月は17:00まで）に入ります', en: 'Enter 8:00 to 16:30, until 17:00 from April to June' } }, { i: 'tag', t: { ja: '大人 400円・小学生 200円', en: 'Adults ¥400, ages 6 to 12 ¥200' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '鎌倉大仏', en: 'Great Buddha' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '長谷寺', en: 'Hasedera' }, s: { ja: '大仏のすぐ近く', en: 'Just down the road' } }, { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '帰りに寄れます', en: 'On the way back' } }],
    ride: { src: '/assets/ebike/ebike0023.webp', srcset: rs('/assets/ebike/ebike0023.webp'), pos: '50% 40%', alt: { ja: '石段の前で E-BIKE に乗る人', en: 'A rider on an e-bike at the foot of stone steps' }, cap: { ja: '石段の寺が続く町です。', en: 'A town of temples and stone steps.' } },
    spots: [{ name: { ja: '十一面観音', en: 'The eleven-headed Kannon' }, desc: { ja: '本堂の中にあります。高さ9.18mの木の仏像です。', en: 'In the main hall. A wooden figure 9.18 meters tall.' } }, { name: { ja: '見晴台', en: 'The lookout' }, desc: { ja: '由比ヶ浜と三浦の方まで見えます。', en: 'See Yuigahama and across toward Miura.' } }, { name: { ja: '紫陽花の道', en: 'The hydrangea path' }, desc: { ja: '見ごろは6月です。土日は混むので、朝いちばんに。', en: 'At its best in June. Weekends are packed, so come first thing.' } }, { name: { ja: '鎌倉大仏', en: 'The Great Buddha' }, desc: { ja: '坂を上ってすぐです。', en: 'Just up the road.' }, href: '/great-buddha' }],
    ebike: [{ h: 2, t: { ja: '長谷寺まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '大仏と長谷寺、鎌倉高校前', en: 'Great Buddha, Hasedera, the crossing' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '長谷の通り', en: 'The Hase road' }, d: { ja: '道が細く、車と歩く人が多い所です。混んでいたら降りて押します。', en: 'A narrow road full of cars and walkers. When it is busy, get off and push.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['daibutsu', 'yuigahama', 'inamura'],
  },
  yuigahama: {
    place: 'yuigahama', title: 'YUIGAHAMA', og: '/assets/dest/yuigahama@1800.webp', town: 'yuigahama',
    hero: { ...destp('yuigahama'), pos: '50% 50%', alt: { ja: '由比ヶ浜の砂浜と海', en: 'The sand and sea at Yuigahama' } },
    meta: { title: { ja: '由比ヶ浜へ E-BIKE で｜鎌倉の町の海｜BEETLE RIDER', en: 'Yuigahama Beach by E-Bike｜Kamakura｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から由比ヶ浜まで、E-BIKE で約10分。夏の海水浴、夕日、江ノ島へ続く海沿いの134号線。免許はいりません。', en: 'About 10 minutes by e-bike from BEETLE RIDER near Kamakura Station. Summer swimming, sunsets, and coastal Route 134 on to Enoshima. No license needed.' } },
    tag: { ja: '若宮大路の先に広がる、町の海', en: 'The beach at the end of the avenue.' },
    intro: { ja: '店を出て南へ10分走ると、海に出ます。鶴岡八幡宮から続く若宮大路の、いちばん先にある砂浜です。夏は海の家が並ぶ海水浴場、ほかの季節は散歩と夕日の浜です。ここから134号線を西へ走ると、稲村ヶ崎、鎌倉高校前、江ノ島と続きます。はじめての日の海は、ここからがおすすめです。', en: 'Ride 10 minutes south and you hit the sea. Yuigahama lies at the far end of the avenue that starts at Hachimangu. In summer it is a swimming beach lined with beach houses. The rest of the year it is for walks and sunsets. Turn west here on Route 134 and you pass Inamuragasaki, the Kamakura-Kokomae crossing and Enoshima.' },
    facts: [{ i: 'pin', t: { ja: '砂浜に入るのは無料', en: 'The beach is free' } }, { i: 'clock', t: { ja: '海水浴は7月と8月（2026年は 9:00〜17:00）', en: 'Swimming in July and August (9:00 to 17:00 in 2026)' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '稲村ヶ崎', en: 'Inamuragasaki' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' }, s: { ja: '店から20分', en: '20 min from the shop' } }],
    ride: { src: '/assets/ebike/ebike0046.webp', srcset: rs('/assets/ebike/ebike0046.webp'), pos: '50% 50%', alt: { ja: '夕方の海の近くで E-BIKE に乗る4人', en: 'Four riders on e-bikes near the sea in the evening' }, cap: { ja: '夕方の海沿い。', en: 'By the sea in the evening.' } },
    spots: [{ name: { ja: '夕日', en: 'Sunset' }, desc: { ja: '冬は店を閉める前に日が沈みます。砂に残った水に空の色が映ります。', en: 'In winter the sun sets before we close. The wet sand mirrors the sky.' } }, { name: { ja: '夏の海の家', en: 'Beach houses' }, desc: { ja: '7月と8月だけ並びます。無料のシャワーもあります。', en: 'Open in July and August only. There are free public showers.' } }, { name: { ja: '浜の決まり', en: 'Beach rules' }, desc: { ja: '夏の砂浜では、お酒・大きな音・火は使えません。E-BIKE で砂の上は走りません。', en: 'In summer: no alcohol, loud music or fires on the sand. Do not ride on the sand.' } }, { name: { ja: '稲村ヶ崎', en: 'Inamuragasaki' }, desc: { ja: '海沿いを西へ5分の岬です。', en: 'A cape 5 minutes west along the coast.' }, href: '/inamuragasaki' }],
    ebike: [{ h: 2, rec: true, t: { ja: '八幡宮と由比ヶ浜', en: 'Hachimangu and Yuigahama' } }, { h: 4, t: { ja: '大仏と長谷寺もまわる', en: 'Add the Great Buddha and Hasedera' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '134号線', en: 'Route 134' }, d: { ja: '車の多い道です。左の端を1列で走り、砂の浮いた所では急に曲がりません。', en: 'A busy road. Keep left in single file, and do not turn sharply on sand.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['inamura', 'hasedera', 'crossing'],
  },
  crossing: {
    place: 'crossing', title: 'KAMAKURA-KOKOMAE', og: '/assets/d9/dest/kama_crossing@1600.webp', town: 'crossing',
    hero: { src: '/assets/d9/dest/kama_crossing.webp', srcset: '/assets/d9/dest/kama_crossing.webp 1000w, /assets/d9/dest/kama_crossing@1600.webp 2000w', pos: '26% 40%', alt: { ja: '夕方の鎌倉高校前の踏切と海', en: 'The Kamakura-Kokomae crossing and the sea at dusk' } },
    meta: { title: { ja: '鎌倉高校前の踏切へ E-BIKE で｜スラムダンクの踏切｜BEETLE RIDER', en: 'The Slam Dunk Crossing by E-Bike: Kamakura-Kokomae｜BEETLE RIDER' }, desc: { ja: 'アニメ「スラムダンク」のオープニングで知られる鎌倉高校前の踏切へ、BEETLE RIDER から E-BIKE で約20分。写真を撮る場所と決まり、江ノ島へのまわり方。', en: 'The railway crossing from the opening of the anime Slam Dunk, about 20 minutes by e-bike from BEETLE RIDER in Kamakura. Where to take photos, the rules, and the way on to Enoshima.' } },
    tag: { ja: 'スラムダンクのオープニングで知られる、海の前の踏切', en: 'The crossing from the opening of Slam Dunk.' },
    intro: { ja: 'アニメ「スラムダンク」のオープニングに出てくる踏切として、世界中から人が来る場所です。坂の下で江ノ電が踏切を渡り、そのすぐ向こうに海が広がります。店から海沿いの134号線を西へ約20分、江ノ島へ行く途中にあります。電車は混むので、E-BIKE で海を見ながら行くのがおすすめです。', en: 'Fans come from all over the world for this crossing, known from the opening of the anime Slam Dunk. At the foot of the hill the green Enoden train rolls past, with the sea right behind it. It is about 20 minutes west of our shop on coastal Route 134, on the way to Enoshima. The train gets packed, so ride there with the ocean beside you.' },
    facts: [{ i: 'pin', t: { ja: '道から見る場所。無料', en: 'Free. You see it from the street' } }, { i: 'rules', t: { ja: '写真は道路と線路に出ないで撮る', en: 'Take photos off the road and the tracks' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '稲村ヶ崎', en: 'Inamuragasaki' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' }, s: { ja: '店から20分', en: '20 min from the shop' } }, { t: { ja: '江ノ島', en: 'Enoshima' }, s: { ja: '店から25〜30分', en: '25 to 30 min from the shop' } }],
    ride: { src: '/assets/d9/dest/kama_enoden.webp', srcset: '/assets/d9/dest/kama_enoden.webp 800w, /assets/d9/dest/kama_enoden@1600.webp 1600w', pos: '40% 50%', alt: { ja: '海のすぐ横の駅に着く江ノ電', en: 'The Enoden train at a station right by the sea' }, cap: { ja: '海のすぐ横を走る江ノ電。', en: 'The Enoden runs right beside the sea.' } },
    spots: [{ name: { ja: '写真を撮る場所', en: 'Where to stand' }, desc: { ja: '踏切の前の公園か歩道から撮ります。係の人がいる日は、案内のとおりに。', en: 'Use the small park by the crossing or the sidewalk. When staff are there, follow their directions.' } }, { name: { ja: '電車の来る時間', en: 'When the train comes' }, desc: { ja: '江ノ電は1時間に何本も通ります。待てば必ず撮れます。', en: 'The Enoden passes several times an hour. Wait a little and you will get it.' } }, { name: { ja: 'すいている時間', en: 'When it is quiet' }, desc: { ja: '昼と夕方は混みます。朝のうちが撮りやすいです。', en: 'It is busiest from midday to evening. Mornings are easier.' } }, { name: { ja: '江ノ島', en: 'Enoshima' }, desc: { ja: 'そのまま西へ5〜10分です。', en: '5 to 10 minutes further west.' }, href: '/enoshima' }],
    ebike: [{ h: 2, t: { ja: '踏切まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '大仏と長谷寺、鎌倉高校前', en: 'Great Buddha, Hasedera, the crossing' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '134号線', en: 'Route 134' }, d: { ja: '車の多い道です。左の端を1列で走り、砂の浮いた所では急に曲がりません。', en: 'A busy road. Keep left in single file, and do not turn sharply on sand.' }, to: 'top' }, { i: 'walk', t: { ja: '近くに住む人のために', en: 'Neighbors' }, d: { ja: '家と学校の前です。道に広がらず、静かに。E-BIKE は歩道や家の前に停めません。', en: 'There are homes and a school here. Do not block the road, and keep it quiet. Do not park on the sidewalk or in front of homes.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['enoshima', 'shichiri', 'inamura'],
  },
  kenchoji: {
    place: 'kenchoji', title: 'KENCHOJI', og: '/assets/dest/kenchoji@1800.webp', town: 'kenchoji',
    hero: { ...destp('kenchoji'), pos: '60% 50%', alt: { ja: '建長寺の境内に並ぶお堂', en: 'The great wooden halls of Kenchoji' } },
    meta: { title: { ja: '建長寺へ E-BIKE で｜鎌倉でいちばんの禅の寺｜BEETLE RIDER', en: 'Kenchoji by E-Bike: Kamakura’s First Zen Temple｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から建長寺まで、E-BIKE で約10分。1253年に開かれた鎌倉五山の第一位。三門、国宝の鐘、拝観時間と料金。', en: 'About 10 minutes by e-bike from BEETLE RIDER near Kamakura Station. Founded in 1253, first of the Five Great Zen Temples of Kamakura. The Sanmon gate, the national treasure bell, hours and fees.' } },
    tag: { ja: '1253年に開かれた、鎌倉五山の第一位', en: 'Founded in 1253. First of Kamakura’s five great Zen temples.' },
    intro: { ja: '八幡宮の横の坂を北へ上った先にある、大きな禅の寺です。1253年に開かれ、鎌倉の5つの大きな禅寺（鎌倉五山）の第一位に数えられます。門、仏殿、法堂がまっすぐ並び、奥の山まで歩けます。八幡宮からの坂は、歩くとつらい道ですが、E-BIKE なら軽く上れます。', en: 'Head up the hill past Hachimangu to this great Zen temple. It was founded in 1253 and ranks first of the five great Zen temples of Kamakura. The gates and halls stand in one straight line, and the grounds run back into the hills. The climb from Hachimangu is hard on foot. On an e-bike you hardly notice it.' },
    facts: [{ i: 'clock', t: { ja: '8:30〜16:30', en: '8:30 to 16:30' } }, { i: 'tag', t: { ja: '大人（高校生から）500円・小中学生 200円。現金だけ', en: 'Ages 15 and up ¥500, younger ¥200. Cash only' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '鶴岡八幡宮', en: 'Hachimangu' }, s: { ja: '店から5分', en: '5 min from the shop' } }, { t: { ja: '建長寺', en: 'Kenchoji' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '円覚寺', en: 'Engakuji' }, s: { ja: '店から15分', en: '15 min from the shop' } }],
    ride: { src: '/assets/ebike/d8/ride-2.webp', srcset: '/assets/ebike/d8/ride-2-800.webp 800w, /assets/ebike/d8/ride-2.webp 1600w', pos: '56% 60%', alt: { ja: '木立の石畳を E-BIKE で走る人', en: 'A rider on an e-bike on a stone lane under the trees' }, cap: { ja: '坂の道も、E-BIKE なら楽に走れます。', en: 'Hills are easy on an e-bike.' } },
    spots: [{ name: { ja: '三門', en: 'The Sanmon gate' }, desc: { ja: '寺の真ん中に立つ大きな門です。下をくぐって入ります。', en: 'The great gate in the middle of the grounds. You walk in right under it.' } }, { name: { ja: '梵鐘', en: 'The bell' }, desc: { ja: '1255年に造られた鐘で、国宝です。', en: 'Cast in 1255, and a national treasure.' } }, { name: { ja: '半僧坊', en: 'Hansobo' }, desc: { ja: 'いちばん奥の山の上の社です。石段を上ると、寺と海の方が見えます。', en: 'A shrine up in the hills at the very back. Climb the steps for the view.' } }, { name: { ja: '明月院', en: 'Meigetsuin' }, desc: { ja: '北へ5分の、紫陽花の寺です。', en: 'The hydrangea temple, 5 minutes north.' }, href: '/meigetsuin' }],
    ebike: [{ h: 2, rec: true, t: { ja: '建長寺と八幡宮', en: 'Kenchoji and Hachimangu' } }, { h: 4, t: { ja: '円覚寺と明月院もまわる', en: 'Add Engakuji and Meigetsuin' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '坂のある道', en: 'The hill road' }, d: { ja: '八幡宮から北は、坂とカーブのある細い道です。下りはゆっくり走ります。', en: 'North of Hachimangu the road is narrow, with a hill and bends. Take it slowly on the way down.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['meigetsuin', 'engakuji', 'hachimangu'],
  },
  meigetsuin: {
    place: 'meigetsuin', title: 'MEIGETSUIN', og: '/assets/dest/meigetsuin@1800.webp', town: 'meigetsuin',
    hero: { ...destp('meigetsuin'), pos: '50% 50%', alt: { ja: '明月院の丸い窓と奥の庭', en: 'The round window and back garden at Meigetsuin' } },
    meta: { title: { ja: '明月院へ E-BIKE で｜鎌倉の紫陽花の寺｜BEETLE RIDER', en: 'Meigetsuin by E-Bike: Kamakura’s Hydrangea Temple｜BEETLE RIDER' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から明月院まで、E-BIKE で約15分。6月の青い紫陽花、丸い窓、拝観時間と料金、建長寺と円覚寺へのまわり方。', en: 'About 15 minutes by e-bike from BEETLE RIDER near Kamakura Station. Blue hydrangeas in June, the round window, hours, fees and the way on to Kenchoji and Engakuji.' } },
    tag: { ja: '6月は青い紫陽花、一年中静かな寺', en: 'Blue hydrangeas in June. Quiet all year.' },
    intro: { ja: '北鎌倉の、小川の横の道の奥にある寺です。「あじさい寺」と呼ばれ、6月は石段の両側に数千本の紫陽花が咲きます。本堂の丸い窓からは、奥の庭が絵のように見えます。1159年に建てられた小さな庵が始まりです。6月のほかの季節は人が少なく、ゆっくり見られます。', en: 'This temple sits at the end of a lane beside a stream in Kita-Kamakura. People call it the Hydrangea Temple. In June thousands of them line the stone steps. Inside, a round window frames the back garden like a painting. It began as a small hermitage in 1159. Outside June it is quiet, and you can take your time.' },
    facts: [{ i: 'clock', t: { ja: '9:00〜16:00。6月は変わることがあります', en: '9:00 to 16:00. Hours may change in June' } }, { i: 'tag', t: { ja: '高校生から 500円・小中学生 300円。奥の庭は別に500円', en: 'Ages 15 and up ¥500, younger ¥300. The back garden is ¥500 more' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '建長寺', en: 'Kenchoji' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '明月院', en: 'Meigetsuin' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '円覚寺', en: 'Engakuji' }, s: { ja: '明月院のすぐ近く', en: 'Just nearby' } }],
    ride: { src: '/assets/ebike/ebike0023.webp', srcset: rs('/assets/ebike/ebike0023.webp'), pos: '50% 40%', alt: { ja: '石段の前で E-BIKE に乗る人', en: 'A rider on an e-bike at the foot of stone steps' }, cap: { ja: '北鎌倉の静かな道。', en: 'Quiet lanes in Kita-Kamakura.' } },
    spots: [{ name: { ja: '石段の紫陽花', en: 'Hydrangeas on the steps' }, desc: { ja: '見ごろは6月です。朝の開門のころがいちばん静かです。', en: 'At their best in June. It is quietest at opening time.' } }, { name: { ja: '丸い窓', en: 'The round window' }, desc: { ja: '本堂の部屋の窓です。並んで順番に写真を撮ります。', en: 'In the main hall. People line up for a photo, so wait your turn.' } }, { name: { ja: '明月院やぐら', en: 'The yagura cave' }, desc: { ja: '岩をほって造ったお墓です。鎌倉で最も大きいと言われます。', en: 'A tomb cut into the rock, said to be the largest of its kind in Kamakura.' } }, { name: { ja: '円覚寺', en: 'Engakuji' }, desc: { ja: '線路の向こうの、大きな禅の寺です。', en: 'The great Zen temple across the tracks.' }, href: '/engakuji' }],
    ebike: [{ h: 2, t: { ja: '明月院まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '建長寺・明月院・円覚寺', en: 'Kenchoji, Meigetsuin and Engakuji' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '坂のある道', en: 'The hill road' }, d: { ja: '八幡宮から北は、坂とカーブのある細い道です。下りはゆっくり走ります。', en: 'North of Hachimangu the road is narrow, with a hill and bends. Take it slowly on the way down.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['engakuji', 'kenchoji', 'hachimangu'],
  },
  shichiri: {
    place: 'shichiri', title: 'SHICHIRIGAHAMA', og: '/assets/dest/shichiri@1800.webp', town: 'shichiri',
    hero: { ...destp('shichiri'), pos: '50% 50%', alt: { ja: '七里ヶ浜の砂浜と江ノ島', en: 'The beach at Shichirigahama with Enoshima ahead' } },
    meta: { title: { ja: '七里ヶ浜へ E-BIKE で｜海沿いの134号線｜BEETLE RIDER 鎌倉', en: 'Shichirigahama by E-Bike: Coastal Route 134｜BEETLE RIDER Kamakura' }, desc: { ja: '鎌倉駅から徒歩5分の BEETLE RIDER から七里ヶ浜まで、E-BIKE で15〜20分。江ノ島と富士山を正面に見ながら走る海沿いの道です。免許はいりません。', en: '15 to 20 minutes by e-bike from BEETLE RIDER near Kamakura Station. Ride the coast road with Enoshima and Mt. Fuji straight ahead. No license needed.' } },
    tag: { ja: '江ノ島に向かって走る、海沿いの道', en: 'The coast road, with Enoshima straight ahead.' },
    intro: { ja: '稲村ヶ崎を過ぎると、道の左がずっと海になります。小動岬の手前まで続く、長い砂浜です。正面に江ノ島、晴れた日はその奥に富士山が見えます。波を待つサーファーの多い海で、海水浴場ではありません。道の横に江ノ電が走り、海の見える店も並びます。鎌倉でいちばん気持ちよく走れる道です。', en: 'Once you pass Inamuragasaki, the sea opens up all along your left. The long beach runs almost to Koyurugi cape, with Enoshima ahead and, on clear days, Mt. Fuji behind it. This is a surfers’ beach, not a swimming beach. The Enoden train runs beside the road, and there are places to eat with a view of the water. It is our favorite stretch to ride in Kamakura.' },
    facts: [{ i: 'pin', t: { ja: '砂浜に入るのは無料。海水浴場ではありません', en: 'The beach is free. It is not a swimming beach' } }, { i: 'road', t: { ja: '海沿いの134号線をまっすぐ', en: 'Straight along coastal Route 134' } }, { i: 'nolicense', t: { ja: 'E-BIKE は免許不要・16歳から', en: 'E-BIKE: no license needed, ages 16 and up' } }],
    way: [{ t: { ja: '店', en: 'The shop' }, s: { ja: 'E-BIKE で出発', en: 'Leave by e-bike' } }, { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '店から10分', en: '10 min from the shop' } }, { t: { ja: '稲村ヶ崎', en: 'Inamuragasaki' }, s: { ja: '店から15分', en: '15 min from the shop' } }, { t: { ja: '七里ヶ浜', en: 'Shichirigahama' }, s: { ja: '店から15〜20分', en: '15 to 20 min from the shop' } }, { t: { ja: '鎌倉高校前', en: 'Kamakura-Kokomae' }, s: { ja: '店から20分', en: '20 min from the shop' } }],
    ride: { src: '/assets/d9/dest/coast_sunset.webp', srcset: '/assets/d9/dest/coast_sunset.webp 800w, /assets/d9/dest/coast_sunset@1600.webp 1600w', pos: '50% 50%', alt: { ja: '海沿いの道と江ノ電の線路の夕日', en: 'Sunset over the coast road and the Enoden line' }, cap: { ja: '道と線路のすぐ向こうが海です。', en: 'The sea is just past the road and the tracks.' } },
    spots: [{ name: { ja: '富士山と江ノ島', en: 'Mt. Fuji and Enoshima' }, desc: { ja: '空気の澄んだ冬の朝がいちばんよく見えます。', en: 'Clear winter mornings give the best view.' } }, { name: { ja: 'サーファーの海', en: 'Surfers' }, desc: { ja: '一年中、波に乗る人がいます。浜から見ているだけでも楽しい所です。', en: 'They are out all year. It is fun just to watch from the sand.' } }, { name: { ja: '海の見える店', en: 'Places to eat' }, desc: { ja: '134号線沿いに、海の見えるカフェとレストランがあります。', en: 'Cafes and restaurants along Route 134 look out over the water.' } }, { name: { ja: '鎌倉高校前の踏切', en: 'The Slam Dunk crossing' }, desc: { ja: 'そのまま西へ5分。スラムダンクで知られる踏切です。', en: '5 minutes further west. The one from Slam Dunk.' }, href: '/kamakura-kokomae' }],
    ebike: [{ h: 2, t: { ja: '七里ヶ浜まで行って戻る', en: 'There and back' } }, { h: 4, rec: true, t: { ja: '大仏と長谷寺、七里ヶ浜', en: 'Great Buddha, Hasedera, the coast' } }, { h: 8, t: { ja: '江ノ島まで行って1日', en: 'A full day, out to Enoshima' } }],
    plans: [],
    road: [{ i: 'rules', t: { ja: '交通ルール', en: 'Road rules' }, d: { ja: '日本は左側通行です。E-BIKE のルールは、乗る前に図で見られます。', en: 'Ride on the left in Japan. See the e-bike rules in pictures before you ride.' }, to: 'top' }, { i: 'road', t: { ja: '134号線', en: 'Route 134' }, d: { ja: '車の多い道です。左の端を1列で走り、砂の浮いた所では急に曲がりません。', en: 'A busy road. Keep left in single file, and do not turn sharply on sand.' }, to: 'top' }, { i: 'park', t: { ja: '停める所', en: 'Parking' }, d: { ja: '門の前や歩道に停めず、自転車を停められる所を使います。場所は店で出発の前に聞いてください。', en: 'Do not leave the bike at the gate or on the sidewalk. Ask us where to park before you leave.' }, to: 'top' }],
    pick: { ja: '', en: '' },
    near: ['crossing', 'inamura', 'enoshima'],
  },
};
