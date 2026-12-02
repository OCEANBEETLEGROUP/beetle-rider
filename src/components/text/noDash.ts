/**
 * noDash — 見える字からダッシュ（— – ―）を外す共通の部品（2026-12-02・DEV 3回目のまとめ）
 *   TAKE の決まり「ダッシュは使わない」（AI が書いた文に見える・全言語・全媒体）。
 *   文の元（src/i18n/*.ts・microCMS・src/data）は変えない決まりなので、ページに出すときにここを通す。
 *   前はトップ・FAQ・行き先・ABOUT・JOURNAL がそれぞれ別のやり方で外していた＝ここ1か所にまとめた。
 *
 * 置き換えの決まり（上から順に当てる）:
 *   1. 数の範囲（5–3・10:00 – 18:00）                → 英語「5 to 3」・日本語「5〜3」
 *   2. 前後を挟む飾り（「— 国を選択 —」）             → 外す（「国を選択」）。頭だけの線も外す
 *   3. 文の終わりの線（「…isn’t over —」の後ろにボタン） → 英語「:」・日本語「：」（英語で次の行が and・but などで続くときは「,」）
 *   4. 1つの文の中の2本（When—not if—something）       → 英語は両方「, 」・日本語は両方「、」
 *   5. 文の中の1本                                       → 英語は既定「: 」。次が and・but・or などのつなぎ言葉、前が No・Yes の一言、
 *                                                           または同じ文の前にもう「:」があるなら「, 」（太字の見出しの後ろの「:」は数えない）
 *                                                           日本語は既定「：」（同じ文の前にもう「：」があるなら「、」）。opt で英語「, 」・日本語「、」に替えられる
 *   ・続けた線（——）は1本と同じ。線の前後の空白は詰める（英語は記号の後ろに空白1つ・日本語は空白なし）
 *   ・HTML の文字列（set:html に渡す文）にもそのまま使える: タグ（<strong> <br> など）の中は触らない。<br> と改行は文の切れ目
 *   ・ダッシュが無ければ、何も変えずにそのまま返す。ふつうのハイフン（-）・長音（ー）・波（〜）は触らない
 *
 * 構造化データ（FAQPage の答えなど）・meta の題と説明・記事の本文（src/content/journal の Markdown）には使わない（変えない決まり）。
 */
export type DashLang = 'ja' | 'en';
export interface NoDashOpt {
  /** 文の中の1本を英語で何にするか（既定「: 」） */
  en?: ', ' | ': ';
  /** 文の中の1本を日本語で何にするか（既定「：」） */
  ja?: '：' | '、';
}

/** ダッシュ1文字（— U+2014・– U+2013・― U+2015） */
export const DASH = /[—–―]/;
/** 「題 — 説明」を切り分けるとき用（前後の空白ごと・続けた線もまとめて）。split に使う */
export const DASH_SPLIT = /\s*[—–―]+\s*/;

const ENT = /&(?:mdash|ndash|horbar);|&#(?:8212|8211|8213|x2014|x2013|x2015);/gi;
const ENT_CH: Record<string, string> = { mdash: '—', ndash: '–', horbar: '―', '8212': '—', '8211': '–', '8213': '―', x2014: '—', x2013: '–', x2015: '―' };
const SP = '[ \\t\\u00a0\\u3000]*';
const D = '[\\u2014\\u2013\\u2015]+';
const TAGS = '(?:\\uE000\\d+\\uE001)*';
const LEAD = new RegExp(`^(${SP}${TAGS}${SP})${D}${SP}`);
const TAIL = new RegExp(`${SP}${D}(${SP}${TAGS}${SP})$`);
const MID = new RegExp(`${SP}${D}${SP}`, 'g');
const RANGE = new RegExp(`(\\d)${SP}${D}${SP}(?=\\d)`, 'g');
const TAG_MARK = /\d+/g;
/** 次の言葉がこれなら、英語は「, 」でつなぐ（「:」にすると文が切れて読める） */
const CONJ = /^(?:and|but|or|so|yet|nor|then|because|while|which|who)\b/i;
/** 前がこの一言なら「, 」（「No — one rider」→「No, one rider」） */
const INTERJ = /(?:^|[\s(“"'])(?:no|yes)$/i;

export function noDash(input: string, lang: DashLang, opt: NoDashOpt = {}): string {
  if (!input) return input;
  let s = input.replace(ENT, (m) => ENT_CH[m.replace(/[&#;]/g, '').toLowerCase()] ?? m);
  if (!DASH.test(s)) return input;
  const en = lang === 'en';

  // タグを印に替えて守る（<br> は文の切れ目の印）
  const tags: string[] = [];
  s = s.replace(/<[^>]*>/g, (t) => {
    const i = tags.push(t) - 1;
    return /^<br\b/i.test(t) ? `${i}` : `${i}`;
  });

  // 1. 数の範囲
  s = s.replace(RANGE, en ? '$1 to ' : '$1〜');

  // 文（改行・<br>・文の終わりの記号）ごとに 2〜5 を当てる。奇数の番号は切れ目
  const parts = s.split(/(\n|\d+|(?<=[.!?])[ \t]+|(?<=[。！？]))/);
  const nextText = (i: number) => {
    for (let j = i + 2; j < parts.length; j += 2) {
      const t = (parts[j] || '').replace(TAG_MARK, '').trim();
      if (t) return t;
    }
    return '';
  };
  for (let i = 0; i < parts.length; i += 2) {
    let p = parts[i];
    if (!p || !DASH.test(p)) continue;
    // 2. 前後を挟む飾り・頭だけの線
    if (LEAD.test(p)) {
      p = p.replace(LEAD, '$1');
      if (TAIL.test(p)) p = p.replace(TAIL, '$1');
    }
    // 3. 文の終わりの線
    if (TAIL.test(p)) {
      const cont = en && CONJ.test(nextText(i));
      p = p.replace(TAIL, (en ? (cont ? ',' : ':') : '：') + '$1');
    }
    // 4・5. 文の中の線
    const n = (p.match(new RegExp(D, 'g')) || []).length;
    if (n) {
      p = p.replace(MID, (m: string, off: number, all: string) => {
        const before = all.slice(0, off).replace(/(?:\d+)+$/, '').trim();
        // 同じ文の前にもう「:」「：」があるときは、2つ目の「:」にしない（「…by chopper: the Turnpike…, and a soak at Tenzan, the definitive…」）。
        // 太字の見出しの後ろの「:」（<strong>For international riders:</strong>）は数えない
        const colon = /[:：](?![ \t]*)/.test(before);
        if (!en) return n === 2 || colon ? '、' : (opt.ja ?? '：');
        if (n === 2 || colon) return ', ';
        const after = all.slice(off + m.length).replace(/^(?:\d+)+/, '');
        if (CONJ.test(after) || INTERJ.test(before)) return ', ';
        return opt.en ?? ': ';
      });
    }
    parts[i] = p;
  }
  s = parts.join('');

  // 英語: 記号のすぐ後ろが行の終わり・<br>・文の終わりなら空白を付けない
  if (en) s = s.replace(/([,:]) +(?=\n||$)/g, '$1');

  // タグを戻す
  return s.replace(/(\d+)|(\d+)/g, (_m, a, b) => tags[Number(a ?? b)]);
}

/**
 * 「題 — 副題」を2つに分ける（JOURNAL の記事の題など。線は出さず、前を題・後ろを題の下の1行に）。
 * 空白で挟んだ線のときだけ分ける（「shrine—just」のような空白なしの線は文の中の線＝noDash で外す）。副題に残った線も noDash で外す
 */
export function splitDash(s: string, lang: DashLang): { main: string; sub: string } {
  const [main, ...rest] = s.split(/\s+[—–―]+\s+/);
  return { main, sub: noDash(rest.join(' '), lang) };
}
