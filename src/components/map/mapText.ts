/**
 * 地図の中の字（12/23 夜 TAKE「あとMAPの地名、日本語のときは日本語にして。」「あと全MAPフォント統一して」）
 *   絵（svg）の中の字は英語で1つだけ持ち、日本語のページではここの表で差し替える。地図に地名を足したら、この表にも足す
 *   （表に無い英語の地名が日本語のページに残っていないかは scripts/check_map_text.mjs が見る）。
 *   字体は全部の地図で --br-font-d（サイトの見出しと同じ）・太さ 700。大きさの倍率は global.css の --map-fz・--map-ft
 */
const JA: Record<string, string> = {
  TOKYO: '東京', SHINJUKU: '新宿', SHIBUYA: '渋谷', SHINAGAWA: '品川', YOKOHAMA: '横浜', HANEDA: '羽田', NARITA: '成田',
  KAMAKURA: '鎌倉', ENOSHIMA: '江ノ島', ZUSHI: '逗子', 'ZUSHI · HAYAMA': '逗子・葉山', MIURA: '三浦', YOKOSUKA: '横須賀', 'DAIKOKU PA': '大黒PA',
  ODAWARA: '小田原', ATAMI: '熱海', SHIMODA: '下田', HAKONE: '箱根', 'MT. FUJI': '富士山', '← HAKONE / MT. FUJI': '← 箱根・富士山',
  'ROUTE 134': '国道134号', 'BAY BRIDGE': 'ベイブリッジ', TURNPIKE: 'ターンパイク', BAYSHORE: '', 'JR YOKOSUKA LINE': 'JR横須賀線',
  'SHUTO EXPWY · 70 MIN': '首都高・70分', '90 MIN · ONSEN': '90分・温泉',
  'GREAT BUDDHA': '鎌倉大仏', HACHIMANGU: '鶴岡八幡宮', HASEDERA: '長谷寺', 'KAMAKURA-KOKOMAE': '鎌倉高校前', YUIGAHAMA: '由比ヶ浜', INAMURAGASAKI: '稲村ヶ崎',
  HOKOKUJI: '報国寺', 'KOMACHI ST.': '小町通り', EISHOJI: '英勝寺', 'ZENIARAI BENTEN': '銭洗弁財天', ENGAKUJI: '円覚寺',
};
/** 1つの字。20 MIN → 20分・15 TO 20 MIN → 15〜20分・3 HRS → 3時間 */
export const mapT = (s: string, lang: 'ja' | 'en'): string => {
  if (lang !== 'ja') return s;
  const k = s.trim();
  if (k in JA) return JA[k];
  return k.replace(/^(\d+)(?:(?: TO |-)(\d+))? (MIN|HRS)$/, (_, a, b, u) => `${a}${b ? `〜${b}` : ''}${u === 'MIN' ? '分' : '時間'}`);
};
/** svg の文字列の中の <text>・<tspan> の字を全部差し替える */
export const mapSvg = (svg: string, lang: 'ja' | 'en'): string =>
  lang !== 'ja' ? svg : svg.replace(/(<(?:text|tspan)\b[^>]*>)([^<]+)/g, (_, tag, s) => tag + mapT(s, lang));
