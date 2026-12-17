/**
 * journalCover — RIDE JOURNAL の記事の表紙（frontmatter の cover）を、枠の中のどこで見せるか（2026-12-02・3回目の点検の直し・info の係）
 *   なぜ: 表紙は横長の枠（一覧の大きい記事 3:2・記事のマス 16:10・記事のページの上 2:1）で、縦長の写真は真ん中で切られる。
 *         「東京からのモーターサイクルレンタル」の表紙（IMG_9503_1・縦 2:3）は、乗っている2人の顔が写真の上から 15〜35% にあり、
 *         真ん中で切ると顔が切れて髭と顎しか写らなかった（記事のページの上の 2:1 では顔が1つも写らなかった）。
 *   決まり: 記事の文と frontmatter は変えない。写真ごとに、枠の中で見せる位置（CSS の object-position）だけをここに書く。
 *           ほかの縦長の表紙（R0006459・ZUSHI・SHUTOKO_NIGHT）は真ん中で切っても見せたい所が入る＝書かない（真ん中のまま）。
 *   使い方: <img src={cover} style={coverStyle(cover)} />（書いていない写真は style なし＝今までどおり真ん中）。
 *           使っている所: JOURNAL の一覧（JournalIndexPage）・記事のページの上と終わりの3つ（JournalPostPage）・
 *           トップの RIDE JOURNAL（src/components/home/HomeJournal.astro・2026-12-02 まとめ直しで足した）
 */
const FOCUS: Record<string, string> = {
  // 2人の顔（ヘルメットの上の端が上から約 15%・髭の下の端が約 35%）。2:1 の枠でもヘルメットから顎までが入る位置
  '/assets/chopper/promo/IMG_9503_1.webp': '50% 20%',
  '/assets/chopper/promo/IMG_9498_1.webp': '50% 40%',   // d5 直し（別の目 10）: 東京からのレンタルの記事の表紙（海沿いのチョッパーと仲間）
};

/** <img> の style に入れる文字（書いていない写真は undefined＝style を付けない＝真ん中） */
export const coverStyle = (src: string): string | undefined => {
  const p = FOCUS[src];
  return p ? `object-position: ${p}` : undefined;
};
