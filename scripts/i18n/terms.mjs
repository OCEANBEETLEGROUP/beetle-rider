// 言語ごとの「英字か母国語か」の決まり（W327・12/27 TAKE「韓国語だとチョッパー韓国語E-BIKE英語みたいにバラバラ…アルファベットと母国語の使い方徹底して」）
//   日本語のページで英語のままの言葉（Tour・Spots・E-Bike・PRICE など）は訳の一覧（units.json）に入らないので、同じ列の中で英語と母国語が混ざっていた。
//   メニュー・ページの中の見出しへの飛び先・絞り込みのボタン・仕様の表は、ここで i18n/terms.tsv（1言語1行）の言葉に替える。飾りの大きい英語の見出し（PRICE. など）はさわらない
import { readFileSync } from 'node:fs';
import { idOf } from './core.mjs';
const [head, ...rows] = readFileSync('i18n/terms.tsv', 'utf8').trim().split('\n').map((l) => l.split('\t'));
export const TERMS = Object.fromEntries(rows.map((r) => [r[0], Object.fromEntries(head.map((h, i) => [h, r[i]]))]));
export const upper = (L, s) => s.toLocaleUpperCase(L.tag);
export const NAV = { Chopper: 'chopper', 'E-Bike': 'ebike', Tour: 'tour', Guide: 'guide', Spots: 'spots', Journal: 'journal', 'Ride Journal': 'journal', 'Past Rides': 'past', 'Chopper Rules': 'crules', 'E-Bike Rules': 'erules', Access: 'access', 'ONLINE STORE': 'store' };
export const TABS = { 'THE RIDE': 'ride', SPOTS: 'spots', PRICE: 'price', MACHINES: 'machines', SPECS: 'specs', 'THE ROAD': 'road', MAP: 'map', 'THE BIKE': 'bike', RULES: 'rules', 'CHOPPER RULES': 'crules', TOUR: 'tour' };
export const SPEC = { MODEL: 'model', ENGINE: 'engine', TRANSMISSION: 'trans', 'FUEL TANK': 'tank', TIRES: 'tires', BUILD: 'build', PAINT: 'paint' };
export const isTab = (p) => /\/main1(\/div1)?\/nav1\/div1\/div1\/a\d+$/.test(p);
export const isNav = (p) => /\/body1\/(header1|div3\/nav1|footer1)\//.test(p);
/** この場所の言葉がこの表の持ち場なら、その言語の言葉を返す（持ち場でなければ undefined） */
export function named(L, u, page, tm) {
  const T = TERMS[L.code]; if (!T || u.k !== 'html') return;
  const k = u.key, p = u.path, m = /^(.*?)((?:<\d+>↗<\/\d+>|<\d+\/>)?)$/.exec(k);
  if (isNav(p)) {
    if (NAV[m[1]]) return T[NAV[m[1]]] + m[2];
    if (k === 'Instagram: Chopper') return `Instagram: ${T.chopper}`;
    if (k === 'Instagram: E-Bike') return `Instagram: ${T.ebike}`;
  }
  if (isTab(p) && TABS[k]) return upper(L, T[TABS[k]]);
  if (/\/dl1\/div\d+\/dt1$/.test(p) && SPEC[k]) return upper(L, T[SPEC[k]]);
  if (k === 'MAINTENANCE') return upper(L, T.maint);
  if (k === 'OUR CHOPPER') return T.ourchopper;
  const sp = /^(\d)-Speed$/.exec(k); if (sp) return T.speed.replace('{n}', sp[1]);
  if (page.startsWith('journal/index') && /\/button\d+$/.test(p)) return k === 'CHOPPER' ? T.chopper : k === 'E-BIKE' ? T.ebike : undefined;
  if (page.startsWith('important') && /\/dt1$/.test(p) && k === 'E-BIKE') return T.ebike;
  if (k === 'Israel') return 'Israel';   // 国の名前の流れる帯は、どの言語も英語でそろえる
  // 読みものの分類（ROUTE GUIDE・RIDER TIPS・CULTURE）: 日付つき・頭に CHOPPER がつく・単独の3つの形を同じ訳に
  const c = /^(CHOPPER · |E-BIKE · )?(ROUTE GUIDE|RIDER TIPS|CULTURE)(<1> · <\/1>[\d.]+)?$/.exec(k);
  if (c) { const base = tm[idOf({ 'ROUTE GUIDE': 'ROUTE GUIDE<1> · </1>2026.07.07', 'RIDER TIPS': 'RIDER TIPS<1> · </1>2026.08.10', CULTURE: 'CULTURE<1> · </1>2026.07.25' }[c[2]])]?.split('<1>')[0].trim(); if (base) return (c[1] || '') + base + (c[3] || ''); }
}
