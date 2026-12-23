/**
 * 車両の足回りの言い方（12/23・W113・TAKE「ライリーはサスペンション」「それ以外の車種はリジッド」）。
 * microCMS の style が Stock の車両（RILEY）＝サスペンション付き。ほかは全部リジッド（ハードテール）。
 * 「Stock」「ストック」の字は画面に出さない。車両のカード・車両のページ・行き先のページはここを読む。
 */
export const isStock = (style?: string | null): boolean => style === 'Stock';
export const frameLabel = (style: string | null | undefined, lang: 'ja' | 'en'): string =>
  isStock(style) ? (lang === 'en' ? 'Suspension' : 'サスペンション') : (lang === 'en' ? 'Rigid (hardtail)' : 'リジッド（ハードテール）');
