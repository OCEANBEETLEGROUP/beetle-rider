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

/** そのページの、指した言語の URL（?lang= で middleware がクッキーを書く）。英語だけのページ（BEETLE RUN）の日本語はホームへ。languages に足した言語もそのまま使える */
export function langUrl(url: URL, to: Lang): string {
  const codes = Object.keys(languages).filter((c) => c !== defaultLang).join('|');
  const bare = url.pathname.replace(new RegExp(`^/(${codes})(?=/|$)`), '') || '/';
  if (to === defaultLang && /^\/beetle-run(\/|$)/.test(bare)) return `/?lang=${to}`;
  return `${to === defaultLang ? bare : `/${to}${bare}`}?lang=${to}`;
}
