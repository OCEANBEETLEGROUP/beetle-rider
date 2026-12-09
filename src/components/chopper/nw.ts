/**
 * nw: 日本語の文を、語の途中で折らない塊（<span class="hm-nw">）に分けた HTML にする（2026-12-09・7回目・LEAD.md E）。
 *   カタカナの続き（ーを含む 2 字以上・「・」の後では折ってよい）と、漢字の続き（2 字以上）を1つの塊にする。文は1字も変えない（囲むだけ）。
 *   「カスタ／ムチョッパー」「ガ／レージ」「免／許証」のような折れを防ぐ。ひらがなの所は word-break: auto-phrase に任せる。
 *   ・nwText: ふつうの文（& < > を逃がしてから囲む）
 *   ・nwHtml: タグを含む文（i18n の答えの文など）。タグの外の字だけ囲む（タグ・&…; はそのまま）
 *   使う所: chopper の係の部品（RideRules・RideGuideCard・LicenseCard・ChopperPage）。英語の文には使わない（そのまま返す）
 */
const RUN = /([\u30A1-\u30FA\u30FC-\u30FF\u31F0-\u31FF\uFF66-\uFF9F]{2,}|[\u3400-\u4DBF\u4E00-\u9FFF\u3005]{2,})/g;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (s: string) => s.replace(RUN, '<span class="hm-nw">$1</span>');

export function nwText(s: string, ja = true): string {
  return ja ? wrap(esc(s)) : esc(s);
}

export function nwHtml(html: string, ja = true): string {
  if (!ja) return html;
  return html.split(/(<[^>]+>|&[#a-zA-Z0-9]+;)/).map((part, i) => (i % 2 ? part : wrap(part))).join('');
}
