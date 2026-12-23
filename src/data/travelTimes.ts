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

export type StationKey = 'tokyo' | 'shinagawa' | 'shinjuku' | 'yokohama' | 'haneda' | 'narita';

export interface Station {
  /** キー（札の data-ori・地図の丸の data-o と同じ） */
  readonly key: StationKey;
  /** 鎌倉駅までの分（数だけ。「60 MIN」のような出来上がった字はここにも HTML の属性にも置かない＝地図の下の字は JS が「数＋ MIN」で作る） */
  readonly min: number;
  /** 「約／ABOUT」を付ける駅（新宿・渋谷・羽田空港・成田空港）。東京・品川・横浜は付けない（null） */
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
  /** 大きい数字の横の字（W197）: 乗り換えの回数 */
  readonly xfer: Text;
  /** 乗り換え（W197・TAKE「乗り換えも書いた方がいい…一番無難な乗り換えの仕方でいいよ」）: 乗り換える駅と、そこからの路線・一言 */
  readonly via?: { readonly stop: Text; readonly line: Text; readonly sub: Text };
  /** 読み上げの1文（3-5-5。東京駅の文は JS が無くても読めるように HTML に入れておく） */
  readonly say: Text;
  /** 地図の絵の中（3-5-4。日本語のページも英語のページも同じ英字）: cap＝上の字（data-mt="cap"）／from＝赤い線が始まる丸（data-o）。地図に丸が無い駅は from の丸から引く（12/11 からは全部の駅に丸がある） */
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
    sub: { ja: '逗子・久里浜行きで、鎌倉駅まで直通。', en: 'Trains for Zushi or Kurihama go straight to Kamakura.' },
    xfer: { ja: '乗り換えなし', en: 'No transfers' },
    say: { ja: '東京駅から鎌倉駅まで、JR横須賀線で直通60分。', en: 'Tokyo Station to Kamakura Station: 60 minutes direct on the JR Yokosuka Line.' },
    map: { cap: 'JR YOKOSUKA LINE', from: 'tokyo' },
  },
  {
    key: 'shinagawa', min: 50, approx: null,
    name: { ja: '品川駅', en: 'SHINAGAWA STA.' },
    cap: { ja: '品川駅から直通', en: 'DIRECT FROM SHINAGAWA STATION' },
    stop: { ja: '品川駅', en: 'Shinagawa Station' },
    line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' },
    sub: { ja: '逗子・久里浜行きで、鎌倉駅まで直通。', en: 'Trains for Zushi or Kurihama go straight to Kamakura.' },
    xfer: { ja: '乗り換えなし', en: 'No transfers' },
    say: { ja: '品川駅から鎌倉駅まで、JR横須賀線で直通50分。', en: 'Shinagawa Station to Kamakura Station: 50 minutes direct on the JR Yokosuka Line.' },
    map: { cap: 'JR YOKOSUKA LINE', from: 'shinagawa' },
  },
  {
    // 10回目（12/10・BRIEF11 1-8・TAKE「新宿、渋谷はセットかどっちかがなくてもいいです」）: 新宿と渋谷の2つの札を1つにまとめた（キーは地図の丸と同じ shinjuku のまま）。
    // 時間は湘南新宿ラインの逗子行き（乗り換えなし）で新宿 60分・渋谷 55分＝まとめて「約60分」
    key: 'shinjuku', min: 60, approx: { ja: '約', en: 'ABOUT' },
    name: { ja: '新宿・渋谷', en: 'SHINJUKU / SHIBUYA' },
    cap: { ja: '新宿・渋谷から電車で', en: 'BY TRAIN FROM SHINJUKU OR SHIBUYA' },
    stop: { ja: '新宿駅・渋谷駅', en: 'Shinjuku or Shibuya Station' },
    line: { ja: '湘南新宿ライン', en: 'Shonan-Shinjuku Line' },
    sub: { ja: '逗子行きなら直通。ほかの行き先に乗ったら、大船駅でJR横須賀線に乗り換え。', en: 'Trains for Zushi go straight there. On any other train, change at Ofuna to the JR Yokosuka Line.' },
    xfer: { ja: '逗子行きは直通', en: 'Direct on Zushi trains' },
    say: { ja: '新宿駅・渋谷駅から鎌倉駅まで、湘南新宿ラインの逗子行きで約60分。乗り換えなし。ほかの行き先に乗ったら、大船駅で横須賀線に乗り換え。', en: 'Shinjuku or Shibuya Station to Kamakura Station: about 60 minutes on the Shonan-Shinjuku Line bound for Zushi, no transfers. On any other train, change at Ofuna to the Yokosuka Line.' },
    map: { cap: 'SHONAN-SHINJUKU LINE', from: 'shinjuku' },
  },
  {
    key: 'yokohama', min: 25, approx: null,
    name: { ja: '横浜駅', en: 'YOKOHAMA STA.' },
    cap: { ja: '横浜駅から直通', en: 'DIRECT FROM YOKOHAMA STATION' },
    stop: { ja: '横浜駅', en: 'Yokohama Station' },
    line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' },
    sub: { ja: '逗子・久里浜行きで、鎌倉駅まで直通。', en: 'Trains for Zushi or Kurihama go straight to Kamakura.' },
    xfer: { ja: '乗り換えなし', en: 'No transfers' },
    say: { ja: '横浜駅から鎌倉駅まで、JR横須賀線で直通25分。', en: 'Yokohama Station to Kamakura Station: 25 minutes direct on the JR Yokosuka Line.' },
    map: { cap: 'JR YOKOSUKA LINE', from: 'yokohama' },
  },
  {
    key: 'haneda', min: 65, approx: { ja: '約', en: 'ABOUT' },
    name: { ja: '羽田空港', en: 'HANEDA AIRPORT' },
    cap: { ja: '羽田空港から電車で', en: 'BY TRAIN FROM HANEDA AIRPORT' },
    stop: { ja: '羽田空港', en: 'Haneda Airport' },
    line: { ja: '京急線', en: 'Keikyu Line' },
    sub: { ja: '横浜方面の電車で、横浜駅へ。', en: 'Take a train toward Yokohama and get off at Yokohama Station.' },
    xfer: { ja: '乗り換え1回', en: '1 transfer' },
    via: { stop: { ja: '横浜駅で乗り換え', en: 'Change at Yokohama Station' }, line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' }, sub: { ja: '逗子・久里浜行きで25分。', en: '25 minutes. Take a train for Zushi or Kurihama.' } },
    say: { ja: '羽田空港から鎌倉駅まで、約65分。横浜駅で乗り換え1回。', en: 'Haneda Airport to Kamakura Station: about 65 minutes. One transfer at Yokohama Station.' },
    map: { cap: 'VIA YOKOHAMA', from: 'haneda' },
  },
  {
    // 10回目（12/10・BRIEF11 1-8・TAKE「アクセスのところに成田空港も入れましょう」）。12/11（r12c・TAKE「NARITAからも道ひいて」）: 地図に成田空港の丸と輪と成田エクスプレスの線を入れた＝赤い線は成田の丸から東京を通って鎌倉へ
    // 時間: Yahoo!路線情報（2026-12-14 月曜・成田空港駅 9:00〜16:59 発）の成田エクスプレス＋乗り換え1回の 16本＝平均 122.6分（116〜130分）→ 5分きざみで約125分。
    //   新宿行きは品川で横須賀線に、大船行きは大船（または戸塚）で乗り換え。控えは ~/brdesign_work/r11/X/narita/
    key: 'narita', min: 125, approx: { ja: '約', en: 'ABOUT' },
    name: { ja: '成田空港', en: 'NARITA AIRPORT' },
    cap: { ja: '成田空港から電車で', en: 'BY TRAIN FROM NARITA AIRPORT' },
    stop: { ja: '成田空港', en: 'Narita Airport' },
    line: { ja: '成田エクスプレス', en: 'Narita Express (N’EX)' },
    sub: { ja: '東京駅へ。全席指定です。', en: 'To Tokyo Station. All seats are reserved.' },
    xfer: { ja: '乗り換え1回', en: '1 transfer' },
    via: { stop: { ja: '東京駅で乗り換え', en: 'Change at Tokyo Station' }, line: { ja: 'JR横須賀線', en: 'JR Yokosuka Line' }, sub: { ja: '同じ地下のホームから、逗子・久里浜行きで60分。', en: '60 minutes from the same underground platforms. Take a train for Zushi or Kurihama.' } },
    say: { ja: '成田空港から鎌倉駅まで、約125分。成田エクスプレスで東京駅へ行き、横須賀線に乗り換え。', en: 'Narita Airport to Kamakura Station: about 125 minutes. Narita Express to Tokyo Station, then change to the JR Yokosuka Line.' },
    map: { cap: 'NARITA EXPRESS', from: 'narita' },
  },
];

/** キーから駅を引く */
export const stationOf = (key: StationKey): Station => stations.find((s) => s.key === key) ?? stations[0];

/**
 * 駅の札に付ける data 属性（TEXT7.md 3-5-8 の名前）。字は HTML の中に置き、JS は属性を読んで替えるだけにする。
 *   <button type="button" aria-pressed={s.key === 'tokyo' ? 'true' : 'false'} {...stationAttrs(s, lang)}>{s.name[lang]}</button>
 * data-approx は「約」の付く駅だけ（「約」／「ABOUT」）。地図の下の字は「数＋ MIN」を JS が作る（日本語の「約」を地図の字に使わない）
 */
export const stationAttrs = (s: Station, lang: TravelLang): Record<string, string | undefined> => ({
  'data-ori': s.key,
  'data-min': String(s.min),
  'data-approx': s.approx ? s.approx[lang] : undefined,
  'data-xfer': s.xfer[lang],
  'data-via': s.via?.stop[lang],
  'data-via-line': s.via?.line[lang],
  'data-via-sub': s.via?.sub[lang],
  'data-stop': s.stop[lang],
  'data-line': s.line[lang],
  'data-sub': s.sub[lang],
  'data-say': s.say[lang],
});
