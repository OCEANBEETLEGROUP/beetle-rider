/**
 * 通貨の目安（U9・W255 12/24）。言葉と通貨のボタン（LangButton.astro）の選ぶ欄と、値段の下の目安（d9/FxPick.astro）・免許の国の初めの選び（d9/LicenseCheck.astro）が同じここを使う。
 *   選んだ通貨は localStorage br-cur。変わると document に br:cur が飛ぶ。相場は予約システムの /api/v2/fx（1回の訪問で1度だけ取る）
 *   最初のお金: 前に選んだ物 → 日本語のページは円 → 国（middleware のクッキー br_c）→ 言葉・ブラウザの国
 */
const BY: Record<string, string> = { US: 'USD', GU: 'USD', PR: 'USD', EC: 'USD', KH: 'USD', GB: 'GBP', AU: 'AUD', CA: 'CAD', NZ: 'NZD', KR: 'KRW', CN: 'CNY', TW: 'TWD', HK: 'HKD', MO: 'MOP', SG: 'SGD', MY: 'MYR', TH: 'THB', ID: 'IDR', VN: 'VND', PH: 'PHP', IN: 'INR', CH: 'CHF', LI: 'CHF', SE: 'SEK', DK: 'DKK', NO: 'NOK', IS: 'ISK', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', TR: 'TRY', IL: 'ILS', AE: 'AED', SA: 'SAR', QA: 'QAR', KW: 'KWD', EG: 'EGP', MA: 'MAD', ZA: 'ZAR', BR: 'BRL', MX: 'MXN', CL: 'CLP', AR: 'ARS', CO: 'COP', PE: 'PEN', RU: 'RUB', UA: 'UAH', KZ: 'KZT', MN: 'MNT', LK: 'LKR', NP: 'NPR', BD: 'BDT', PK: 'PKR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', BE: 'EUR', AT: 'EUR', IE: 'EUR', PT: 'EUR', FI: 'EUR', GR: 'EUR', LU: 'EUR', MT: 'EUR', EE: 'EUR', LV: 'EUR', LT: 'EUR', SK: 'EUR', SI: 'EUR', HR: 'EUR', BG: 'EUR', CY: 'EUR', MC: 'EUR' };
const LG: Record<string, string> = { ko: 'KRW', th: 'THB', vi: 'VND', id: 'IDR', ms: 'MYR', fil: 'PHP', hi: 'INR', de: 'EUR', fr: 'EUR', es: 'EUR', it: 'EUR', pt: 'BRL', nl: 'EUR', ru: 'RUB', uk: 'UAH', pl: 'PLN', cs: 'CZK', hu: 'HUF', ro: 'RON', el: 'EUR', tr: 'TRY', sv: 'SEK', da: 'DKK', nb: 'NOK', fi: 'EUR', he: 'ILS', ar: 'SAR' };
/** 言葉 → その言葉の人がいちばん多い国 */
const HOME: Record<string, string> = { 'zh-Hant-TW': 'TW', 'zh-Hans-CN': 'CN', ko: 'KR', th: 'TH', vi: 'VN', id: 'ID', ms: 'MY', fil: 'PH', hi: 'IN', de: 'DE', fr: 'FR', es: 'ES', it: 'IT', 'pt-BR': 'BR', nl: 'NL', ru: 'RU', uk: 'UA', pl: 'PL', cs: 'CZ', hu: 'HU', ro: 'RO', el: 'GR', tr: 'TR', sv: 'SE', da: 'DK', nb: 'NO', fi: 'FI', he: 'IL', ja: 'JP' };
const page = document.documentElement.lang;
const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const cookie = document.cookie.match(/(?:^|; )br_c=([A-Z]{2})/)?.[1];
const region = (cookie && cookie !== 'JP' ? cookie : '') || (navigator.languages || []).map((l) => l.split('-').at(-1) || '').find((r) => /^[A-Z]{2}$/.test(r) && r !== 'JP') || '';
export const rates: Record<string, number> = {};
let cur = 'JPY';
export const currency = () => cur;
/** お客さんが自分で選んだ通貨（選んでいなければ空） */
export const chosen = () => get('br-cur') || '';
export function setCurrency(c: string, keep = true) {
  cur = c;
  if (keep) try { localStorage.setItem('br-cur', c); } catch {}
  document.dispatchEvent(new CustomEvent('br:cur', { detail: c }));
}
/** 免許を取った国の初めの選び（W252）。選んだ通貨の国 → 言葉の国 → ブラウザの国。1つに決まらないときは空 */
export function guessCountry(): string {
  const c = chosen(), near = [cookie && cookie !== 'JP' ? cookie : '', region, HOME[page]].filter(Boolean) as string[];
  if (c && c !== 'JPY') { const by = Object.keys(BY).filter((k) => BY[k] === c); return near.find((x) => by.includes(x)) ?? (by.length === 1 ? by[0] : c === 'USD' ? 'US' : ''); }
  return HOME[page] ?? near[0] ?? '';
}
/** お客さんが自分で押した免許の国（当てた国は入れない）。予約の画面へ行くときに渡す（見2）。タブを閉じたら忘れる */
export const licPick = (c?: string) => { try { c ? sessionStorage.setItem('br-lic', c) : sessionStorage.removeItem('br-lic'); } catch {} };
export const licPicked = () => { try { return sessionStorage.getItem('br-lic') || ''; } catch { return ''; } };
let once: Promise<boolean> | null = null;
export function loadFx(base: string): Promise<boolean> {
  once ??= (async () => {
    let d: any = null;
    try { d = JSON.parse(sessionStorage.getItem('br-fx') || 'null'); } catch {}
    if (!d) { try { d = await (await fetch(`${base}/api/v2/fx`)).json(); if (d?.ok) sessionStorage.setItem('br-fx', JSON.stringify(d)); } catch { return false; } }
    for (const r of d?.rates || []) if (r.jpy_per_unit > 0) rates[r.currency] = r.jpy_per_unit;
    if (!Object.keys(rates).length) return false;
    const want = [chosen(), page === 'ja' ? 'JPY' : '', cookie && BY[cookie], page === 'en' ? BY[region] : page === 'zh-Hant-TW' ? 'TWD' : page === 'zh-Hans-CN' ? 'CNY' : LG[page.split('-')[0]] || BY[region], 'USD'];
    setCurrency(want.find((c) => c && (c === 'JPY' || rates[c])) || 'JPY', false);
    return true;
  })();
  return once;
}
