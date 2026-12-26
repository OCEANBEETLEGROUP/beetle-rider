// 「三浦 ガイドツアー」（/ride-with-us/・台帳 W283・P27）を表に出す印。🔴 公開の日に変えるのは、この1行だけ。
//   false（今）: ページは作るが検索に出さない（noindex）・サイトマップに入れない・hreflang を出さない・どこからもリンクしない
//   true       : スマホのメニュー・ホーム・CHOPPER のページ・FAQ の入口が出る・サイトマップと hreflang に入る・noindex が外れる
// true にする前に: 1) 予約システムのプラン miura-guided-tour を公開にする（管理画面）  2) node scripts/sync_prices.mjs（値段を予約システムから読む）
//   3) src/components/pages/TandemTourPage.astro の「公開の前に」の注（ガイドの資格の名前・立ち寄る場所・参加の条件）を埋める
//   4) 29言語の訳を入れたら scripts/i18n/langs.mjs の EN_ONLY から 'ride-with-us' を外す（それまで ほかの言語からは英語のページへ行く）
//   12/26 夜（TAKE「ヘッダーに『ツアー』っていうメニューを作って」）: 確認用の DEV だけは BR_TOUR=1 npm run build で入口を出して見る。本番は下の false を true にする
export const TANDEM_PUBLIC = false || (typeof process !== 'undefined' && process.env?.BR_TOUR === '1');
export const TANDEM_PATH = '/ride-with-us';
