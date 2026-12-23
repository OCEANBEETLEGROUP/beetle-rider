/**
 * 行き先のページ9つの中身（12/23・W114）。DestinationPage がここだけを読む。
 *   箱根・富士・東京の夜の文は前の DATA のまま（言い方をそろえた所だけ直した）。横浜・大黒・江ノ島・逗子葉山・横須賀・下田は 12/23 に新しく書いた。
 *   名前・時間・カードの写真は places10.ts、値段は prices.ts。
 *   事実の出どころ（距離・時間・立ち寄り先）は ~/brdesign_work/1223day/NOTES_1.md の表。確かめられない物は書かない（二輪の駐輪場・ETC の割引など）。
 *   長さ（plans）の割り当ては AI の目安（往復の時間から）。店は 10:00〜18:00 なので、夜の行き先は2日から。
 */
type T = { ja: string; en: string };
export type DestId = 'hakone' | 'fuji' | 'nightrun' | 'yokohama' | 'daikoku' | 'enoshima' | 'zushihayama' | 'yokosuka' | 'shimoda';
interface Photo { src: string; srcset?: string; pos: string; alt: T; cap?: T }
export interface Dest10 {
  /** places10.ts の id（名前・時間・値段のカード） */
  place: string;
  title: string;
  meta: { title: T; desc: T };
  og: string;
  tag: T;
  intro: T;
  hero: Photo;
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
  road: { i: string; t: T; d: T; w?: T; to: 'toll' | 'fuel' | 'top' | 'start' }[];
  pick: T;
  near: string[];
}
const dst = (n: string) => ({ src: `/assets/dest/${n}.webp`, srcset: `/assets/dest/${n}.webp 900w, /assets/dest/${n}@1800.webp 1800w` });
const d9 = (n: string) => ({ src: `/assets/d9/dest/${n}.webp`, srcset: `/assets/d9/dest/${n}.webp 800w, /assets/d9/dest/${n}@1600.webp 1600w` });
const run = (n: string) => ({ src: `/assets/after-run/d8/${n}.webp`, srcset: `/assets/after-run/d8/${n}-800.webp 800w, /assets/after-run/d8/${n}.webp 1600w` });
const promo = (n: string) => ({ src: `/assets/chopper/promo/${n}.webp` });

const start: { t: T; s: T } = { t: { ja: '鎌倉', en: 'Kamakura' }, s: { ja: '店を出発', en: 'Leave the shop' } };
const FUEL = { i: 'fuel', t: { ja: 'ガソリン', en: 'Fuel' }, d: { ja: 'タンクは小さい（6〜8.5L）。こまめに入れます。', en: 'Small tank (6 to 8.5 L). Fill up often.' }, w: { ja: 'ハイオクだけ（黄色のノズル）。', en: 'High-octane only: the YELLOW nozzle.' }, to: 'fuel' as const };
const TOLL = { i: 'toll', t: { ja: '料金所', en: 'Toll gates' }, d: { ja: 'ETC はありません。緑の「一般」で、現金かカード。', en: 'No ETC on the bike. GREEN 一般 lane, cash or card.' }, w: { ja: '紫の ETC には入らない。', en: 'Never the PURPLE ETC lane.' }, to: 'toll' as const };
const NOTOLL = { i: 'toll', t: { ja: '料金所は無い', en: 'No toll gates' }, d: { ja: '一般道だけで着きます。高速の料金はかかりません。', en: 'Regular roads all the way. No tolls to pay.' }, to: 'toll' as const };
const CASH = (ja: string, en: string) => ({ i: 'tag', t: { ja: '現金を持つ', en: 'Carry cash' }, d: { ja, en }, to: 'toll' as const });

const sea: Photo = { ...promo('674A3883'), pos: '50% 60%', alt: { ja: '海沿いの道を並んで走る2台のチョッパー', en: 'Two choppers side by side on a coast road' } };

export const dest10: Record<DestId, Dest10> = {
  hakone: {
    place: 'hakone', title: 'HAKONE', og: '/assets/route/HAKONE.webp',
    meta: {
      title: { ja: '箱根ツーリング｜ターンパイクと温泉｜BEETLE RIDER 鎌倉', en: 'Hakone by Chopper: Turnpike & Onsen｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで箱根へ。ターンパイクのワインディング、大観山の絶景、タトゥーOKの天山湯治郷。日帰りでも1泊でも。', en: 'Ride from Kamakura to Hakone: the Turnpike climb, Taikanzan lookout, tattoo-friendly Tenzan onsen. Day trip or overnight.' },
    },
    tag: { ja: '温泉・日帰りできます', en: 'Onsen. A day trip is OK.' },
    intro: {
      ja: '134号線を西へ約45km。海を離れて峠に入り、ターンパイクを上ると、芦ノ湖と相模湾が見えます。日帰りで温泉に入って帰ることも、湖のそばに1泊することもできます。',
      en: 'Forty-five kilometers west on Route 134, then the road leaves the sea and climbs. Up the Turnpike, Lake Ashi and Sagami Bay spread out below. Soak in an onsen and ride home, or stay the night by the lake.',
    },
    hero: { ...dst('hakone'), pos: '50% 40%', alt: { ja: '芦ノ湖に立つ箱根神社の鳥居', en: 'The torii gate of Hakone Shrine on Lake Ashi' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約45km・90分', en: 'About 45km, 90 min one way from Kamakura' } },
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
      { name: { ja: '箱根ターンパイク', en: 'Hakone Turnpike' }, desc: { ja: '全長約14km、標高1,000mまで上る有料の道です。朝がおすすめです。', en: 'A 14km toll road that climbs to 1,000m. Best in the morning.' } },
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
    near: ['fuji', 'shimoda', 'enoshima'],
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
    hero: { ...promo('SHUTOKO_NIGHT'), pos: '50% 38%', alt: { ja: '夜の首都高と東京のビル', en: 'The Shuto Expressway at night' } },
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
    road: [TOLL, FUEL, { i: 'ng', t: { ja: 'タンデム', en: 'Two-up' }, d: { ja: '二人乗りは C1（都心環状線）を走れません。', en: 'No passengers on the C1 loop.' }, to: 'top' }],
    pick: { ja: '夜に出て深夜に戻るので、2日のプランで予約します。', en: 'You go out at dusk and return after midnight, so book the 2-day plan.' },
    near: ['daikoku', 'yokohama', 'fuji'],
  },

  yokohama: {
    place: 'yokohama', title: 'YOKOHAMA', og: '/assets/dest/yokohama@1800.webp',
    meta: {
      title: { ja: '横浜ツーリング｜赤レンガ倉庫とベイブリッジ｜BEETLE RIDER 鎌倉', en: 'Yokohama by Chopper: Red Brick & Bay Bridge｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで横浜へ45分。赤レンガ倉庫、山下公園、ベイブリッジ。日帰りは6時間、夜景を見るなら2日のプラン。', en: 'Ride 45 minutes from Kamakura to Yokohama: the Red Brick Warehouse, Yamashita Park and the Bay Bridge. 6 hours by day, 2 days for the night view.' },
    },
    tag: { ja: '港の町・日帰りできます', en: 'The harbor city. A day trip is OK.' },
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
    ride: { ...sea, pos: '50% 60%', cap: { ja: '海沿いを走ってから港の町へ。', en: 'Sea roads first, then the harbor city.' } },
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
    road: [TOLL, FUEL, { i: 'clock', t: { ja: '帰りの時間', en: 'Getting back' }, d: { ja: '町の中は信号と車が多い道です。帰りは1時間みておきます。', en: 'City streets have many lights and cars. Allow an hour to get back.' }, to: 'top' }],
    pick: { ja: '日帰りは6時間から。夜景を見るなら2日のプランで予約します。', en: 'By day: 6 hours or more. For the night view: the 2-day plan.' },
    near: ['daikoku', 'shuto', 'yokosuka'],
  },

  daikoku: {
    place: 'daikoku', title: 'DAIKOKU PA', og: '/assets/dest/daikoku@1800.webp',
    meta: {
      title: { ja: '大黒PAへチョッパーで｜ベイブリッジを渡って40分｜BEETLE RIDER 鎌倉', en: 'Daikoku PA by Chopper: 40 Min from Kamakura｜BEETLE RIDER' },
      desc: { ja: '鎌倉からチョッパーで大黒パーキングエリアへ40分。首都高湾岸線とベイブリッジを通る道、料金所の払い方、夜に行くときの注意。', en: 'Ride 40 minutes from Kamakura to Daikoku Parking Area over the Bay Bridge. The route, how to pay the tolls, and what to know about going at night.' },
    },
    tag: { ja: '車好きの集まるパーキング', en: 'The car meet spot' },
    intro: {
      ja: '首都高の高架の下にある、世界中の車好きが知っているパーキングです。鎌倉からは湾岸線に乗り、ベイブリッジを渡って40分。自分のチョッパーを停めて、並んだ車を見て歩けます。車が集まるのは夜なので、夜に行くなら2日で借りてください。',
      en: 'A parking area under the expressway loops, known to car fans all over the world. From Kamakura, take the Bayshore Route over the Bay Bridge: 40 minutes. Park your chopper and walk the rows. The cars come out at night, so to go at night, rent for 2 days.',
    },
    hero: { ...dst('daikoku'), pos: '50% 60%', alt: { ja: '大黒パーキングエリアに並ぶ車', en: 'Cars at Daikoku Parking Area' } },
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
    shot: { src: '/assets/dest/daikoku_tall.webp', srcset: '/assets/dest/daikoku_tall.webp 600w, /assets/dest/daikoku_tall@1800.webp 1200w', pos: '50% 30%', alt: { ja: '大黒パーキングエリアの車', en: 'Cars at Daikoku Parking Area' }, name: { ja: '並ぶ車を見て歩く', en: 'Walk the rows' }, desc: { ja: '昔のスポーツカーからカスタムカーまで。何が来るかは、その日しだいです。', en: 'Old sports cars, custom builds and more. What shows up changes every day.' } },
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
    road: [TOLL, FUEL, { i: 'ng', t: { ja: 'マナー', en: 'Manners' }, d: { ja: '空ぶかしと大きな音はしません。人の車にさわりません。', en: 'No revving, no loud music. Do not touch other cars.' }, to: 'top' }],
    pick: { ja: '昼は6時間、夜に行くなら2日のプランで予約します。', en: 'By day: 6 hours. At night: the 2-day plan.' },
    near: ['yokohama', 'shuto', 'enoshima'],
  },

  enoshima: {
    place: 'enoshima', title: 'ENOSHIMA', og: '/assets/dest/enoshima_day@1800.webp',
    meta: {
      title: { ja: '江ノ島ツーリング｜134号線を海沿いに15分｜BEETLE RIDER 鎌倉', en: 'Enoshima by Chopper: Coastal Route 134｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで江ノ島へ。海沿いの国道134号を走って15分。江島神社、シーキャンドル、岩屋。4時間のプランで行けます。', en: 'Ride coastal Route 134 from Kamakura to Enoshima in 15 minutes. The shrine, the Sea Candle lighthouse and the sea caves. Fits the 4-hour plan.' },
    },
    tag: { ja: '海沿いの134号線・4時間で行けます', en: 'Coastal Route 134. Fits in 4 hours.' },
    intro: {
      ja: 'はじめてチョッパーに乗る日におすすめの道です。店を出て海に出たら、あとは134号線を西へ。左に海、右に江ノ電を見ながら走ると、正面に島が見えてきます。高速も料金所も通りません。',
      en: 'The best road for your first day on a chopper. Leave the shop, reach the sea, and follow Route 134 west. The ocean is on your left, the Enoden train on your right, and the island comes up ahead. No expressway, no tolls.',
    },
    hero: { ...dst('enoshima'), pos: '50% 50%', alt: { ja: '夕方の江ノ島と海', en: 'Enoshima and the sea at dusk' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約8km・15分', en: 'About 8km, 15 min one way from Kamakura' } },
      { i: 'toll', t: { ja: '料金所は通りません', en: 'No toll gates' } },
      { i: 'clock', t: { ja: '4時間のプランで、行って島を歩いて帰れます', en: 'The 4-hour plan covers the ride and a walk on the island' } },
    ],
    way: [
      start,
      { t: { ja: '由比ヶ浜', en: 'Yuigahama' }, s: { ja: '国道134号に出る', en: 'Join Route 134' } },
      { t: { ja: '七里ヶ浜', en: 'Shichirigahama' }, s: { ja: '海と富士山を見て走る', en: 'Sea and Mt. Fuji ahead' } },
      { t: { ja: '江ノ島', en: 'Enoshima' }, s: { ja: '鎌倉から15分', en: '15 min from Kamakura' } },
    ],
    ride: { ...promo('2512080008'), pos: '50% 40%', alt: { ja: '江ノ島と富士山を背に並んだチョッパー', en: 'Choppers lined up with Enoshima and Mt. Fuji behind' }, cap: { ja: '134号線の海沿いから見た江ノ島と富士山。', en: 'Enoshima and Mt. Fuji from the coast on Route 134.' } },
    shot: { ...dst('enoshima_day'), pos: '44% 50%', alt: { ja: '浜から見た昼の江ノ島', en: 'Enoshima by day from the beach' }, name: { ja: '江ノ島', en: 'The island' }, desc: { ja: '橋でつながった島です。坂道に店が並び、上まで歩いて登れます。', en: 'An island joined to the mainland by a bridge. Shops line the slope up to the top.' } },
    spots: [
      { name: { ja: '国道134号', en: 'Route 134' }, desc: { ja: '由比ヶ浜から江ノ島まで、海のすぐ横を走る道です。', en: 'The road right beside the sea, from Yuigahama to Enoshima.' } },
      { name: { ja: '江島神社', en: 'Enoshima Shrine' }, desc: { ja: '島の坂を上った所にある神社です。3つのお宮に分かれています。', en: 'The shrine up the slope of the island, in three separate parts.' } },
      { name: { ja: '江の島シーキャンドル', en: 'Enoshima Sea Candle' }, desc: { ja: '島の上に立つ展望灯台です。富士山と相模湾が見えます。', en: 'The lighthouse and lookout on top of the island. See Mt. Fuji and Sagami Bay.' } },
      { name: { ja: '江の島岩屋', en: 'Iwaya Sea Caves' }, desc: { ja: '波がけずった2つの洞窟です。島のいちばん奥にあります。', en: 'Two caves cut by the waves, at the far end of the island.' } },
    ],
    plans: [
      { h: 4, t: { ja: '江ノ島まで行って帰る', en: 'Enoshima and back' } },
      { h: 6, t: { ja: '島をゆっくり歩く', en: 'Take your time on the island' } },
      { h: 8, t: { ja: '江ノ島と逗子・葉山', en: 'Enoshima, then Zushi and Hayama' } },
    ],
    road: [NOTOLL, FUEL, { i: 'clock', t: { ja: '混む時間', en: 'Traffic' }, d: { ja: '週末と夏の134号線は混みます。朝のうちが走りやすい道です。', en: 'Route 134 gets busy on weekends and in summer. Mornings are easier.' }, to: 'top' }],
    pick: { ja: '4時間のプランで行けます。', en: 'The 4-hour plan is enough.' },
    near: ['hayama', 'hakone', 'yokohama'],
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
    near: ['yokosuka', 'enoshima', 'yokohama'],
  },

  yokosuka: {
    place: 'yokosuka', title: 'YOKOSUKA', og: '/assets/dest/yokosuka@1800.webp',
    meta: {
      title: { ja: '横須賀ツーリング｜どぶ板通りと軍港｜BEETLE RIDER 鎌倉', en: 'Yokosuka by Chopper: Dobuita Street & Navy Port｜BEETLE RIDER Kamakura' },
      desc: { ja: '鎌倉からチョッパーで横須賀へ40分。スカジャンの生まれたどぶ板通り、記念艦三笠、ヴェルニー公園。日帰りは6時間のプラン。', en: 'Ride 40 minutes from Kamakura to Yokosuka: Dobuita Street, home of the sukajan, the battleship Mikasa and Verny Park. A 6-hour day.' },
    },
    tag: { ja: 'スカジャンの生まれた町・日帰りできます', en: 'Home of the sukajan. A day trip is OK.' },
    intro: {
      ja: '日本とアメリカの海軍がいる港の町です。どぶ板通りにはスカジャンの店とハンバーガーの店が並び、公園からは港の船が見えます。鎌倉からは三浦半島を横切って40分。チョッパーで乗りつけるのが似合う町です。',
      en: 'A harbor town shared by the Japanese and US navies. Dobuita Street is lined with sukajan shops and burger joints, and the park looks out over the ships. It is 40 minutes across the peninsula from Kamakura, and a chopper fits right in.',
    },
    hero: { ...dst('yokosuka'), pos: '50% 60%', alt: { ja: '横須賀の港に泊まる船', en: 'Ships in Yokosuka harbor' } },
    facts: [
      { i: 'road', t: { ja: '鎌倉から片道 約14km・40分（国道16号）', en: 'About 14km, 40 min one way by Route 16' } },
      { i: 'toll', t: { ja: '一般道で行けます。横浜横須賀道路（有料）なら約19km・36分', en: 'Regular roads all the way. By the Yokohama-Yokosuka toll road: 19km, 36 min.' } },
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
    near: ['hayama', 'yokohama', 'daikoku'],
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
    near: ['hakone', 'fuji', 'enoshima'],
  },
};
