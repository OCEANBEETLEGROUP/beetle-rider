/**
 * OCEANBEETLE GROUP のサイトの名前の横に出す小さい札（2026-12-04・DEV だけ）
 *   TAKE 12/03 夜「オンラインストアのところ、『ワールドワイドシッピング』って入れといて。海外の客を流したいです」。言葉は TAKE が選んだ WORLDWIDE SHIPPING。
 *   ・groupSites.ts の label（名前）で引く。札の文字はここの1か所だけ（言葉を替えるときはここだけ直す）
 *   ・日本語のページでも英語のまま出す
 *   ・出す所: ヘッダーの OCEANBEETLE GROUP の箱・スマホのメニュー（Header.astro）・フッターの列（Footer.astro）。見た目は Header.astro の .br-gbadge
 */
export const groupBadges: Record<string, string> = { 'Online Store': 'WORLDWIDE SHIPPING' };
