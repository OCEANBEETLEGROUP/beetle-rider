import { EN_ONLY } from '../../scripts/i18n/langs.mjs';
export const languages = {
  ja: '日本語',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'ja';

/** Extract lang from URL path */
export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang === 'en') return 'en';
  return 'ja';
}

/** Get path with lang prefix */
export function localePath(path: string, lang: Lang): string {
  if (lang === 'ja') return path;
  return `/en${path}`;
}

/** Get the alternate lang URL */
export function alternateUrl(url: URL): string {
  const lang = getLangFromUrl(url);
  if (lang === 'en') {
    // Remove /en prefix
    return url.pathname.replace(/^\/en/, '') || '/';
  }
  // Add /en prefix
  return `/en${url.pathname}`;
}

/** そのページの、指した言語の URL（?lang= で middleware がクッキーを書く）。日本語と英語だけのページ（契約・法律・BEETLE RUN）から、ほかの言語はその言語のホームへ */
export function langUrl(url: URL, to: string): string {
  const bare = (url.pathname.replace(/^\/en(?=\/|$)/, '') || '/').replace(/\/?$/, '/');
  if (bare === '/404/') return to === 'ja' ? '/?lang=ja' : `/${to}/?lang=${to}`;   // 無いページで言語を替えたら、その言語のホームへ（/ko/404/ は無い）
  const only = EN_ONLY.includes(bare.split('/')[1]);
  if (to === 'ja') return `${/^\/beetle-run\//.test(bare) ? '/' : bare}?lang=ja`;
  return `/${to}${only && to !== 'en' ? '/' : bare}?lang=${to}`;
}
