/**
 * お客さんの国と地域（12/21 夜・d8 の土台で CountriesBar.astro の中から出した。数と旗の並びは前のまま）。
 *   使う所: CountriesBar.astro（国の帯・variant="line" は止めた1行）・Reviews.astro（レビューの区画の「41 の国と地域から」）。
 *   数を変えるときはここだけ（貸渡簿とインスタの投稿から数える。点検は 09_SYSTEM/_Scripts/br_country_check.py）。
 *   ホーム＝42（E-BIKE＋チョッパー）／E-BIKE＝38／チョッパー＝26（2026-12-26 更新・イスラエルを足した）。並びは人数順・日本は最後。
 *   W313（12/26 TAKE「来てる国数はリアルタイムに更新していってほしい」）: ここは組み立てたときの控え。開いたときに予約システムの /api/v2/site-facts を読み、増えていれば数と旗を差し替える（src/scripts/siteFacts.ts）。
 */
export const COUNTRY_NAMES: Record<string, string> = {
  us: 'USA', au: 'Australia', de: 'Germany', gu: 'Guam', gb: 'UK', fr: 'France',
  ca: 'Canada', nz: 'New Zealand', ch: 'Switzerland', be: 'Belgium', no: 'Norway',
  pl: 'Poland', cz: 'Czechia', ru: 'Russia', cl: 'Chile', ar: 'Argentina',
  tw: 'Taiwan', kr: 'South Korea', th: 'Thailand', sg: 'Singapore', my: 'Malaysia',
  ph: 'Philippines', kh: 'Cambodia', in: 'India', tr: 'Türkiye', ma: 'Morocco',
  jp: 'Japan', id: 'Indonesia', mt: 'Malta', nl: 'Netherlands', hk: 'Hong Kong',
  it: 'Italy', at: 'Austria', cn: 'China', br: 'Brazil', eg: 'Egypt', rs: 'Serbia',
  gr: 'Greece', ae: 'UAE', fi: 'Finland', ro: 'Romania', kz: 'Kazakhstan', cu: 'Cuba',
  hu: 'Hungary', sc: 'Seychelles', se: 'Sweden', pk: 'Pakistan', mm: 'Myanmar',
  ir: 'Iran', mx: 'Mexico', bg: 'Bulgaria', il: 'Israel',
};

export const COUNTRY_NAMES_JA: Record<string, string> = {
  us: 'アメリカ', au: 'オーストラリア', de: 'ドイツ', gu: 'グアム', gb: 'イギリス', fr: 'フランス',
  ca: 'カナダ', nz: 'ニュージーランド', ch: 'スイス', be: 'ベルギー', no: 'ノルウェー',
  pl: 'ポーランド', cz: 'チェコ', ru: 'ロシア', cl: 'チリ', ar: 'アルゼンチン',
  tw: '台湾', kr: '韓国', th: 'タイ', sg: 'シンガポール', my: 'マレーシア',
  ph: 'フィリピン', kh: 'カンボジア', in: 'インド', tr: 'トルコ', ma: 'モロッコ',
  jp: '日本', id: 'インドネシア', mt: 'マルタ', nl: 'オランダ', hk: '香港',
  it: 'イタリア', at: 'オーストリア', cn: '中国', br: 'ブラジル', eg: 'エジプト', rs: 'セルビア',
  gr: 'ギリシャ', ae: 'アラブ首長国連邦', fi: 'フィンランド', ro: 'ルーマニア', kz: 'カザフスタン', cu: 'キューバ',
  hu: 'ハンガリー', sc: 'セーシェル', se: 'スウェーデン', pk: 'パキスタン', mm: 'ミャンマー',
  ir: 'イラン', mx: 'メキシコ', bg: 'ブルガリア', il: 'イスラエル',
};

export type RideKey = 'all' | 'chopper' | 'ebike';

/** 何の国の数か（all＝両方の合計） */
export const COUNTRY_COUNT: Record<RideKey, number> = { all: 42, chopper: 26, ebike: 38 };

/** 旗の並び（人数順・日本は最後）。前に ChopperPage・EbikePage・CountriesBar に書いてあった物と同じ */
export const COUNTRY_CODES: Record<RideKey, string[]> = {
  all: [
    'us', 'au', 'de', 'ca', 'kr', 'nl', 'gb', 'ru', 'sg', 'in', 'hk', 'fr', 'it', 'pl', 'tw', 'gu', 'my',
    'ph', 'cn', 'be', 'ar', 'ch', 'br', 'rs', 'cz', 'gr', 'ae', 'fi', 'mt', 'tr', 'kz', 'ma', 'kh', 'mx',
    'cl', 'nz', 'bg', 'no', 'id', 'th', 'il', 'jp',
  ],
  chopper: [
    'us', 'au', 'ca', 'de', 'gb', 'it', 'sg', 'tw', 'hk', 'fr', 'gr', 'kr', 'ae',
    'ch', 'fi', 'br', 'mt', 'nl', 'tr', 'in', 'my', 'cz', 'ph', 'ru', 'nz', 'jp',
  ],
  ebike: [
    'us', 'kr', 'de', 'nl', 'au', 'ru', 'in', 'ca', 'pl', 'sg', 'gb', 'hk', 'gu', 'my', 'fr', 'ph',
    'cn', 'be', 'ar', 'rs', 'cz', 'kz', 'ma', 'ch', 'tw', 'kh', 'it', 'br', 'mx', 'cl', 'nz', 'bg',
    'no', 'id', 'th', 'tr', 'il', 'jp',
  ],
};

export const countryName = (code: string, lang: string): string =>
  lang === 'en' ? (COUNTRY_NAMES[code] ?? code.toUpperCase()) : (COUNTRY_NAMES_JA[code] ?? COUNTRY_NAMES[code] ?? code);
