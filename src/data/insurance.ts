/**
 * E-BIKE・E-MOPED に対人・対物の保険が付いているか（この1行だけで、日本語・英語・29言語の全部の文が切り替わる）
 *   false＝「対人・対物の保険込み」を書かない（2026-12-27 TAKE「これ消していつでも戻せるようにして」・台帳 I62）
 *   true ＝前の文に戻る（訳も前の物に戻る）。保険が始まった日に true にする
 * 戻す手順: ここを true → 組み立てて出す → 予約の規約（~/beetle-rider-booking-sys-base の scripts/light_insurance.mjs on）→ npm run build:sitekb
 * CHOPPER の文はこのスイッチでは変わらない
 */
export const LIGHT_LIABILITY: boolean = false;
