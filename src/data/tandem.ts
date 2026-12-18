/**
 * タンデム（二人乗り）できる車両（d5・2026-12-18・台帳 W24・P22）。予約システムの設定と同じ5台。
 * サイトの印（車両のカード・車両のページ・トップ・/chopper/）は全部ここを読む。値段の +¥10,000 は prices.ts の extras.chopperTandem（今の FAQ の字）
 */
export const tandemSlugs = ['hellfire', 'coke', 'shogun', 'riley', 'indigo'] as const;
export const isTandem = (slug?: string): boolean => !!slug && (tandemSlugs as readonly string[]).includes(slug);
export const tandemNames = 'HELL FIRE・COKE・SHOGUN・RILEY・INDIGO';
export const tandemNamesEn = 'HELL FIRE, COKE, SHOGUN, RILEY and INDIGO';
