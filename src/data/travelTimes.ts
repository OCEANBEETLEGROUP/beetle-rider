/**
 * 店までの時間（6回目・2026-12-08 夜）。数と字の正はここ。ページと部品は数を直に書かず、ここから読む。
 *
 * 出どころ: ~/brdesign_work/r7/facts/TIMES.md（2 章＝電車の時刻を数えた記録。東京駅 → 鎌倉駅は日中 12 本の平均 56.9分・幅 54〜61）。
 *           東京駅は 60分: TAKE 12/10 が 60 で統一と決めた（実測の平均は 56.9 分）。徒歩は 5分（TAKE 12/10）
 * 字の正:   ~/brdesign_work/r7/TEXT7.md の 3-1（train・walk）と 3-5（出発の駅を選ぶ部品 stations）。表に無い字を足さない
 *
 * 決まり（TAKE 12/03・12/08）
 * ・行き方は電車と徒歩だけ。車と朝比奈 IC のデータは作らない（駐車場の一文と、ACCESS の地図の車の道の絵は別の話＝そのまま残す）
 * ・時間は出発の場所と一緒に書く（「60分」だけを置かない）。徒歩は 5分（12/10 に 4分から替えた）
 * ・題「60 MIN FROM TOKYO.」と副題の 60 は i18n のまま（12/10 に東京駅も 60 にそろえた）
 * ・使う側: トップの行き方（road）・ACCESS の駅を選ぶ部品（info＝札）と地図（road）・フッターなどの「徒歩5分」
 */

export type TravelLang = 'ja' | 'en';
type Text = { readonly ja: string; readonly en: string };

/** 3-1. 東京駅から電車・鎌倉駅から徒歩（数と、数を入れた1行） */
export const travelTimes = {
  /** 東京駅 → 鎌倉駅（JR横須賀線・乗り換えなし） */
  train: { min: 60, ja: '東京駅から電車で 60分', en: '60 MIN BY TRAIN FROM TOKYO STATION' },
  /** 鎌倉駅 東口 → 店 */
  walk: { min: 5, ja: '鎌倉駅から徒歩 5分', en: '5 MIN FROM KAMAKURA STA.' },
} as const;

export type StationKey = 'tokyo' | 'shinagawa' | 'shinjuku' | 'shibuya' | 'yokohama' | 'haneda';

export interface Station {
  /** キー（札の data-ori・地図の丸の data-o と同じ） */
  readonly key: StationKey;
  /** 鎌倉駅までの分（数だけ。「60 MIN」のような出来上がった字はここにも HTML の属性にも置かない＝地図の下の字は JS が「数＋ MIN」で作る） */
  readonly min: number;
  /** 羽田空港だけ「約／ABOUT」を付ける。ほかの5つは付けない（null） */
  readonly approx: Text | null;
  /** 札の字（3-5-2） */
  readonly name: Text;
  /** 大きい数字の横の字（3-5-2） */
  readonly cap: Text;
  /** 道のりの1つ目の点（3-5-3） */
  readonly stop: Text;
  /** 道のりの路線の字（3-5-3） */
  readonly line: Text;
  /** 道のりの一言（3-5-3） */
  readonly sub: Text;
  /** 読み上げの1文（3-5-5。東京駅の文は JS が無くても読めるように HTML に入れておく） */
  readonly say: Text;
  /** 地図の絵の中（3-5-4。日本語のページも英語のページも同じ英字）: cap＝上の字（data-mt="cap"）／from＝赤い線が始まる丸（data-o） */
  readonly map: { readonly cap: string; readonly from: StationKey };
}

/** 3-5. ACCESS の出発の駅（この順に札を並べる。最初に選ばれているのは東京駅） */
export const stations: readonly Station[] = [
  {
    key: 'tokyo', min: 60, approx: null,
    name: { ja: '東京駅', en: 'TOKYO STA.' },
    cap: { ja: '東京駅から直通', en: 'DIRECT FROM TOKYO STATION' },
    stop: { ja: '東京駅', en: 'Tokyo Station' },
    line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' },
    sub: { ja: '鎌倉駅まで直通。', en: 'Straight to Kamakura Station.' },
    say: { ja: '東京駅から鎌倉駅まで、JR横須賀線で直通60分。', en: 'Tokyo Station to Kamakura Station: 60 minutes direct on the JR Yokosuka Line.' },
    map: { cap: 'JR YOKOSUKA LINE', from: 'tokyo' },
  },
  {
    key: 'shinagawa', min: 50, approx: null,
    name: { ja: '品川駅', en: 'SHINAGAWA STA.' },
    cap: { ja: '品川駅から直通', en: 'DIRECT FROM SHINAGAWA STATION' },
    stop: { ja: '品川駅', en: 'Shinagawa Station' },
    line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' },
    sub: { ja: '鎌倉駅まで直通。', en: 'Straight to Kamakura Station.' },
    say: { ja: '品川駅から鎌倉駅まで、JR横須賀線で直通50分。', en: 'Shinagawa Station to Kamakura Station: 50 minutes direct on the JR Yokosuka Line.' },
    map: { cap: 'JR YOKOSUKA LINE', from: 'shinagawa' },
  },
  {
    key: 'shinjuku', min: 60, approx: null,
    name: { ja: '新宿駅', en: 'SHINJUKU STA.' },
    cap: { ja: '新宿駅から電車で', en: 'BY TRAIN FROM SHINJUKU STATION' },
    stop: { ja: '新宿駅', en: 'Shinjuku Station' },
    line: { ja: '湘南新宿ラインの逗子行き', en: 'Shonan-Shinjuku Line, bound for Zushi' },
    sub: { ja: '乗り換えなしで着きます。', en: 'No transfers.' },
    say: { ja: '新宿駅から鎌倉駅まで、湘南新宿ラインの逗子行きで60分。乗り換えなし。', en: 'Shinjuku Station to Kamakura Station: 60 minutes on the Shonan-Shinjuku Line bound for Zushi. No transfers.' },
    map: { cap: 'SHONAN-SHINJUKU LINE', from: 'shinjuku' },
  },
  {
    key: 'shibuya', min: 55, approx: null,
    name: { ja: '渋谷駅', en: 'SHIBUYA STA.' },
    cap: { ja: '渋谷駅から電車で', en: 'BY TRAIN FROM SHIBUYA STATION' },
    stop: { ja: '渋谷駅', en: 'Shibuya Station' },
    line: { ja: '湘南新宿ラインの逗子行き', en: 'Shonan-Shinjuku Line, bound for Zushi' },
    sub: { ja: '乗り換えなしで着きます。', en: 'No transfers.' },
    say: { ja: '渋谷駅から鎌倉駅まで、湘南新宿ラインの逗子行きで55分。乗り換えなし。', en: 'Shibuya Station to Kamakura Station: 55 minutes on the Shonan-Shinjuku Line bound for Zushi. No transfers.' },
    map: { cap: 'SHONAN-SHINJUKU LINE', from: 'shibuya' },
  },
  {
    key: 'yokohama', min: 25, approx: null,
    name: { ja: '横浜駅', en: 'YOKOHAMA STA.' },
    cap: { ja: '横浜駅から直通', en: 'DIRECT FROM YOKOHAMA STATION' },
    stop: { ja: '横浜駅', en: 'Yokohama Station' },
    line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' },
    sub: { ja: '鎌倉駅まで直通。', en: 'Straight to Kamakura Station.' },
    say: { ja: '横浜駅から鎌倉駅まで、JR横須賀線で直通25分。', en: 'Yokohama Station to Kamakura Station: 25 minutes direct on the JR Yokosuka Line.' },
    map: { cap: 'JR YOKOSUKA LINE', from: 'yokohama' },
  },
  {
    key: 'haneda', min: 65, approx: { ja: '約', en: 'ABOUT' },
    name: { ja: '羽田空港', en: 'HANEDA AIRPORT' },
    cap: { ja: '羽田空港から電車で', en: 'BY TRAIN FROM HANEDA AIRPORT' },
    stop: { ja: '羽田空港', en: 'Haneda Airport' },
    line: { ja: '京急線で横浜駅へ', en: 'Keikyu Line to Yokohama Station' },
    sub: { ja: '横浜駅で乗り換え1回。横浜駅からはJR横須賀線で25分。', en: 'One transfer at Yokohama Station. From there, 25 minutes on the JR Yokosuka Line.' },
    say: { ja: '羽田空港から鎌倉駅まで、約65分。横浜駅で乗り換え1回。', en: 'Haneda Airport to Kamakura Station: about 65 minutes. One transfer at Yokohama Station.' },
    map: { cap: 'VIA YOKOHAMA', from: 'haneda' },
  },
];

/** キーから駅を引く */
export const stationOf = (key: StationKey): Station => stations.find((s) => s.key === key) ?? stations[0];

/**
 * 駅の札に付ける data 属性（TEXT7.md 3-5-8 の名前）。字は HTML の中に置き、JS は属性を読んで替えるだけにする。
 *   <button type="button" aria-pressed={s.key === 'tokyo' ? 'true' : 'false'} {...stationAttrs(s, lang)}>{s.name[lang]}</button>
 * data-approx は羽田空港だけ付く（「約」／「ABOUT」）。地図の下の字は「数＋ MIN」を JS が作る（日本語の「約」を地図の字に使わない）
 */
export const stationAttrs = (s: Station, lang: TravelLang): Record<string, string | undefined> => ({
  'data-ori': s.key,
  'data-min': String(s.min),
  'data-approx': s.approx ? s.approx[lang] : undefined,
  'data-cap': s.cap[lang],
  'data-stop': s.stop[lang],
  'data-line': s.line[lang],
  'data-sub': s.sub[lang],
  'data-mapcap': s.map.cap,
  'data-say': s.say[lang],
});
