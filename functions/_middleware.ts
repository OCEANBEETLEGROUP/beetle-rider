/**
 * Cloudflare Pages Middleware — GeoIP language redirect
 *
 * Only applies to HTML page requests (not assets).
 * Sets a cookie to remember the user's language preference.
 * U9（2026-12-24）: 31言語。前の「/en で始まれば英語」は /enoshima・/engakuji も英語と見てしまい、海外の人に日本語が出ていた（直した）
 */

import { LANGS, EN_ONLY } from '../scripts/i18n/langs.mjs';
interface Env {}
const CODES: string[] = ['en', ...LANGS.map((l: { code: string }) => l.code)];
const ALIAS: Record<string, string> = { zh: 'zh-cn', 'zh-hk': 'zh-tw', 'zh-mo': 'zh-tw', 'zh-hant': 'zh-tw', 'zh-hans': 'zh-cn', 'zh-sg': 'zh-cn', pt: 'pt-br', no: 'nb', nn: 'nb', tl: 'fil', iw: 'he', in: 'id', be: 'ru', kk: 'ru', ca: 'es', gl: 'es', sk: 'cs' };
const BY_COUNTRY: Record<string, string> = { TW: 'zh-tw', HK: 'zh-tw', MO: 'zh-tw', CN: 'zh-cn', KR: 'ko', TH: 'th', VN: 'vi', ID: 'id', DE: 'de', AT: 'de', FR: 'fr', ES: 'es', MX: 'es', AR: 'es', CL: 'es', CO: 'es', PE: 'es', IT: 'it', BR: 'pt-br', PT: 'pt-br', NL: 'nl', RU: 'ru', UA: 'uk', PL: 'pl', CZ: 'cs', HU: 'hu', RO: 'ro', GR: 'el', TR: 'tr', SE: 'sv', DK: 'da', NO: 'nb', FI: 'fi', IL: 'he', SA: 'ar', AE: 'ar', QA: 'ar', KW: 'ar', EG: 'ar' };
export function firstLang(accept: string, country: string): string {
  const list = accept.split(',').map((x) => { const [t, q] = x.trim().toLowerCase().split(';q='); return { t, q: q ? Number(q) : 1 }; }).filter((x) => x.t && x.t !== '*').sort((a, b) => b.q - a.q);
  if (country === 'JP' && (!list.length || list.some((x) => x.t.startsWith('ja')))) return 'ja';
  for (const { t } of list) {
    const p = t.split('-'), c = [t, p.slice(0, 2).join('-'), p[0]];
    if (p[0] === 'ja') return 'ja';
    for (const k of c) { if (ALIAS[k]) return ALIAS[k]; if (CODES.includes(k)) return k; }
  }
  return list.length ? 'en' : country === 'JP' ? 'ja' : BY_COUNTRY[country] ?? 'en';
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  // Skip static assets, sitemaps, favicons, manifest — only process HTML page requests
  if (
    path.match(/\.(js|css|svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot|mp4|mov|m4v|json|xml|txt|map|webmanifest)$/) ||
    path.startsWith('/assets/') ||
    path.startsWith('/_astro/') ||
    path.startsWith('/sitemap') ||
    path === '/robots.txt' ||
    path === '/favicon.svg' ||
    path === '/favicon.ico' ||
    path === '/site.webmanifest' ||
    path.startsWith('/favicon-') ||
    path === '/apple-touch-icon.png'
  ) {
    return context.next();
  }

  // 今のページの言語（/ko/… など。無ければ日本語）と、言語を外した道
  const seg = path.split('/')[1];
  const here = CODES.includes(seg) ? seg : 'ja';
  const bare = here === 'ja' ? path : path.slice(seg.length + 1) || '/';
  const enOnly = EN_ONLY.includes(bare.split('/')[1]);
  const cookie = (l: string) => `lang=${l}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  const go = (l: string, target: string) => new Response(null, { status: 302, headers: { Location: target + url.search, 'Set-Cookie': cookie(l) } });
  const cookies = request.headers.get('Cookie') || '', country = request.headers.get('CF-IPCountry') || 'JP';
  // 値段の目安（FxPick）がどの国のお金を最初に出すか。国の2文字だけを覚える
  const pass = async () => {
    if (/(?:^|;\s*)br_c=/.test(cookies) || !/^[A-Z]{2}$/.test(country)) return context.next();
    const res = await context.next(), r = new Response(res.body, res);
    r.headers.append('Set-Cookie', `br_c=${country}; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax`);
    return r;
  };

  // ?lang=<言語>（言語のボタン）: クッキーに覚えて、その言語の同じページへ。?utm_… や gclid は落とさない
  const want = url.searchParams.get('lang');
  if (want && (want === 'ja' || CODES.includes(want))) {
    url.searchParams.delete('lang');
    if (want === 'ja') return go('ja', bare);
    return go(want, enOnly && want !== 'en' ? `/${want}/` : `/${want}${bare}`);
  }
  // 契約・法律のページは日本語と英語だけ
  if (here !== 'ja' && here !== 'en' && enOnly) return Response.redirect(`${url.origin}/en${bare}${url.search}`, 302);
  if (here !== 'ja') return pass();

  // 日本語の道: 前に選んだ言語があるときは、開いた物をそのまま見せる
  if (/(?:^|;\s*)lang=/.test(cookies)) return context.next();

  // はじめての人: ①ブラウザの言語 ②国（ブラウザの言語が分からないとき）。日本にいる旅行者（韓国語のスマホなど）もその言語で開く
  const l = firstLang(request.headers.get('Accept-Language') || '', country);
  if (l !== 'ja') return go(l, enOnly ? `/en${bare}` : `/${l}${bare}`);
  const response = await context.next();
  const r = new Response(response.body, response);
  r.headers.set('Set-Cookie', cookie('ja'));
  return r;
};
