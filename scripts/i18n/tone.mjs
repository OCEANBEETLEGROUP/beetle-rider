// W341（12/28）: 話しかけ方は言語ごとに1つ（言葉の使い分け）。決めた形と反対の言葉が入っていたら止める。
// 規約のページだけはかしこまった形でよい。お客さんの口コミ（“ ” で囲んだ文）は、書いた人の言い方のまま。複数の人に言う形（2人で乗る・列で走る）はここで見ない
// 予約システムの scripts/lang_tone.mjs と同じ中身。直すときは両方直す
const W = (s) => new RegExp(`(?<![\\p{L}\\p{M}’'{])(?:${s})(?![\\p{L}\\p{M}}])`, 'iu');
export const TONE = {
  de: /(?<![.!?:„“»·…] )(?<!^)\b(?:Sie|Ihr|Ihre[nmrs]?)\b|\bIhnen\b|(?:^|[.!?:] )\p{L}+en Sie\b|(?:^|[.!?] )Ihre?[nmrs]? /u,
  nl: W('u|uw|uzelf'), fr: W('tu|te|toi|ton|tes|vérifie|appuie|sélectionne|saisis|touchez-toi'),
  es: W('usted|ustedes|vuestr[oa]s?|elija|toque|muestre|introduzca|seleccione|escriba|verifique'),
  it: W('scelga|inserisca|tocchi|mostri|prema|selezioni|legga'), 'pt-br': W('teu|teus|tua|tuas|contigo|convosco'),
  pl: W('pani|panu|państwo|państwa|państwu'), cs: W('potvrďte|vraťte|zadejte|vyberte|klepněte|ukažte|vaší|vašeho|vašemu|vámi'),
  hu: W('ön|önnek|önt|önök|válasszon|válassza|adjon|kattintson|mutassa|fizessen|koppintson|szeretne'),
  ro: W('dumneavoastră|dvs|introduceți|puteți|alegeți|verificați|bifați|apăsați|selectați|atingeți'),
  ru: W('ты|тебя|тебе|тобой|твой|твоя|твоё|твои|твоего|твоей|выбери|покажи|нажми|введи|проверь|можешь'),
  uk: W('ти|тебе|тобі|тобою|твій|твоя|твоє|твої|твого|твоєї|вибери|обери|покажи|натисни|введи|перевір|можеш'),
  el: W('εσύ|εσένα|επίλεξε|διάλεξε|δείξε|πάτησε|κάνε|μπορείς|θέλεις|έχεις'), tr: W('sen|seni|sana|senin|yapabilirsin|seçebilirsin|istersen'),
  id: W('anda'), ms: W('kamu|awak'), vi: W('quý khách|quý vị'), th: /ของท่าน|(?:^|\s)ท่าน/u, 'zh-cn': /您/u, 'zh-tw': /您/u,
  sv: /(?<=\p{Ll},? )(?:Er|Ert|Era)\b/u, da: /(?<=\p{Ll},? )(?:De|Dem|Deres)\b/u, nb: /(?<=\p{Ll},? )(?:De|Dem|Deres)\b/u,
  fil: W('opo|ninyo|inyo'), hi: /(?:^|\s)(?:तुम|तुम्हें|तुम्हारा|तुम्हारी|तुम्हारे|तू|तेरा|तेरी)(?=[\s।,?!]|$)/u, ko: /(?:하십시오|십니까|당신)/u,
};
const QUOTE = /^\s*["“”„«»「『]/;
/** 混ざった言葉（無ければ null） */
export const toneBad = (lang, s) => (QUOTE.test(s) ? null : TONE[lang.toLowerCase()]?.exec(s)?.[0]?.trim() ?? null);
