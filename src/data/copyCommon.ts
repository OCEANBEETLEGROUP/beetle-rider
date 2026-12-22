/**
 * d9（12/22 夜・段0）: d4copy.ts を2つに分けたときの共通の型だけ（copyChopper.ts・copyHome.ts・d4copy.ts が読む）。
 */
export type D4Lang = 'ja' | 'en';
export type T = { readonly ja: string; readonly en: string };
export const pick = (t: T, lang: D4Lang) => t[lang];
export interface FareCell { key: string; k: string; p: string; d: string; }
