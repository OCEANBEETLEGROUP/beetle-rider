// 言語の一覧（U9・2026-12-24）。日本に観光に来る人たちの国の言語。ja と en は Astro が作る。ほかは /en/ の出来上がりを訳して作る（scripts/i18n/build.mjs）
// code＝URL と ?lang= の値（小文字）・tag＝html lang と hreflang・book＝予約の画面の lang・jl＝日本語のページと同じ組み方（斜体の英字の字体にその言語の字が無い）・og＝og:locale
export const LANGS = [
  { code: 'zh-tw', tag: 'zh-Hant-TW', book: 'zh-TW', name: '繁體中文', en: 'Chinese (Traditional)', s: 'TW', jl: 1, og: 'zh_TW' },
  { code: 'zh-cn', tag: 'zh-Hans-CN', book: 'zh-CN', name: '简体中文', en: 'Chinese (Simplified)', s: 'CN', jl: 1, og: 'zh_CN' },
  { code: 'ko', tag: 'ko', book: 'ko', name: '한국어', en: 'Korean', s: 'KR', jl: 1, og: 'ko_KR' },
  { code: 'th', tag: 'th', book: 'th', name: 'ไทย', en: 'Thai', s: 'TH', jl: 1, og: 'th_TH' },
  { code: 'vi', tag: 'vi', book: 'vi', name: 'Tiếng Việt', en: 'Vietnamese', s: 'VN', og: 'vi_VN' },
  { code: 'id', tag: 'id', book: 'id', name: 'Bahasa Indonesia', en: 'Indonesian', s: 'ID', og: 'id_ID' },
  { code: 'ms', tag: 'ms', book: 'ms', name: 'Bahasa Melayu', en: 'Malay', s: 'MY', og: 'ms_MY' },
  { code: 'fil', tag: 'fil', book: 'fil', name: 'Filipino', en: 'Filipino', s: 'PH', og: 'tl_PH' },
  { code: 'hi', tag: 'hi', book: 'hi', name: 'हिन्दी', en: 'Hindi', s: 'HI', jl: 1, og: 'hi_IN' },
  { code: 'de', tag: 'de', book: 'de', name: 'Deutsch', en: 'German', s: 'DE', og: 'de_DE' },
  { code: 'fr', tag: 'fr', book: 'fr', name: 'Français', en: 'French', s: 'FR', og: 'fr_FR' },
  { code: 'es', tag: 'es', book: 'es', name: 'Español', en: 'Spanish', s: 'ES', og: 'es_ES' },
  { code: 'it', tag: 'it', book: 'it', name: 'Italiano', en: 'Italian', s: 'IT', og: 'it_IT' },
  { code: 'pt-br', tag: 'pt-BR', book: 'pt-BR', name: 'Português', en: 'Portuguese', s: 'PT', og: 'pt_BR' },
  { code: 'nl', tag: 'nl', book: 'nl', name: 'Nederlands', en: 'Dutch', s: 'NL', og: 'nl_NL' },
  { code: 'ru', tag: 'ru', book: 'ru', name: 'Русский', en: 'Russian', s: 'RU', jl: 1, og: 'ru_RU' },
  { code: 'uk', tag: 'uk', book: 'uk', name: 'Українська', en: 'Ukrainian', s: 'UA', jl: 1, og: 'uk_UA' },
  { code: 'pl', tag: 'pl', book: 'pl', name: 'Polski', en: 'Polish', s: 'PL', og: 'pl_PL' },
  { code: 'cs', tag: 'cs', book: 'cs', name: 'Čeština', en: 'Czech', s: 'CZ', og: 'cs_CZ' },
  { code: 'hu', tag: 'hu', book: 'hu', name: 'Magyar', en: 'Hungarian', s: 'HU', og: 'hu_HU' },
  { code: 'ro', tag: 'ro', book: 'ro', name: 'Română', en: 'Romanian', s: 'RO', og: 'ro_RO' },
  { code: 'el', tag: 'el', book: 'el', name: 'Ελληνικά', en: 'Greek', s: 'GR', jl: 1, og: 'el_GR' },
  { code: 'tr', tag: 'tr', book: 'tr', name: 'Türkçe', en: 'Turkish', s: 'TR', og: 'tr_TR' },
  { code: 'sv', tag: 'sv', book: 'sv', name: 'Svenska', en: 'Swedish', s: 'SE', og: 'sv_SE' },
  { code: 'da', tag: 'da', book: 'da', name: 'Dansk', en: 'Danish', s: 'DK', og: 'da_DK' },
  { code: 'nb', tag: 'nb', book: 'nb', name: 'Norsk', en: 'Norwegian', s: 'NO', og: 'nb_NO' },
  { code: 'fi', tag: 'fi', book: 'fi', name: 'Suomi', en: 'Finnish', s: 'FI', og: 'fi_FI' },
  { code: 'he', tag: 'he', book: 'he', name: 'עברית', en: 'Hebrew', s: 'IL', jl: 1, rtl: 1, og: 'he_IL' },
  { code: 'ar', tag: 'ar', book: 'ar', name: 'العربية', en: 'Arabic', s: 'AR', jl: 1, rtl: 1, og: 'ar_AR' },
];
/** 訳さないページ（英語のまま /en/ へ送る）: 部品の見本だけ。規約3ページと BEETLE RUN も訳す（W256・12/24 TAKE「規約なども同様に」。正式な文は日本語とページに書く） */
// 12/26 W283: 三浦 ガイドツアー（ride-with-us）は日本語と英語だけ。29言語の訳を入れたら外す（scripts/tandem_public.mjs の 4）
export const EN_ONLY = ['d8-kit', 'd9-kit', 'd4-kit', 'map-test', 'ride-with-us'];
