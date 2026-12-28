/**
 * 規約3ページの中身（2026-12-02・DEV）
 *   TAKE 12/02 H9「プライバシーポリシー、特商法、重要事項説明の3つは、Notion に飛ばさずサイト内に簡略化して揃えてもいいかもしれません」
 *
 *   出典（フッターから飛んでいた Notion の3ページ＝microCMS の site-config の privacyPolicyUrl・tokushohoUrl・importantNoticesUrl。2026-12-02 に読んだ版）
 *     privacy   https://numerous-property-d81.notion.site/27249996ef50807d91c6fd22db3be5ef（日本語だけ＝英語は元の文を訳した）
 *     tokushoho https://numerous-property-d81.notion.site/29d49996ef5080fa9b79c255beef3d30（日本語だけ＝英語は元の文を訳した）
 *     important https://numerous-property-d81.notion.site/Important-Information-27149996ef50800eb490e680091e4abe（日本語と英語の両方）
 *   最終更新日は規約ごとに持つ（LEGAL_UPDATED）。元のページの日付は 2026-04-01。2026-12-18 に3つとも直した日に替えた（d5 sloppy_list 17）。
 *     ⚠️ 重要事項説明の Notion は 2026-10-14 に中身が変わった（5. 故障の行）のに、本文の日付は 2026-04-01 のまま。どの日にするかは TAKE が決める（2026-12-02 の点検 R3-R3-04）
 *
 *   簡略化＝読みやすく組み直しただけ（見出し・目次・点線の行・表）。決まり・金額・日数・時間・条件・禁止・責任は1つも落としていない。
 *   元の文と、このページの文の対応は TAKE が確かめる表に書いた:
 *     OCEANBEETLE_OS/01_PROJECTS/Websites/BEETLE_RIDER_Site/資料/20261202_規約3ページ_元と短くした文.md
 *   元から変えた所（全部は上の表の「元から変えた所」）: 会社の英語の名前 Ltd. を Inc. に（会社の決まり・ABOUT と同じ）／特商法の「サイトURL」を beetlerider.com に／
 *   文からダッシュと矢印を外した（サイトの決まり）／英語の住所に建物の名前（日本語の元にある）／特商法は項目の名前と中身はそのまま、4つのまとまりに分けた／
 *   英語の特商法の運営責任者は本名のローマ字 Ryuichiro Nozaki（日本語の元が本名の 野崎 龍一郎。通称の Lou Nozaki は ABOUT などの見せる名前。2026-12-02）
 *
 *   文の中の html は、ここで書いた物だけ（<strong>・<a>・<br>・<wbr>・&nbsp;・1つの語を折らない <span class="nw">）。外から来た文は入れない
 */
import { TANDEM_PUBLIC, TOUR_HOURS, tourYen } from '../../data/guidedTour';
import { LIGHT_LIABILITY } from '../../data/insurance';
import { chopperDay, ebikePlans, mopedPlans, extras, gearLoss as G, chopperLongStay, yen } from '../../data/prices'; // sys-prices
import { STORE } from '../../data/store'; // d9（12/22 夜・W87）: 店の住所と電話は store.ts の1か所から
import { tandemNames, tandemNamesEn } from '../../data/tandem';
const EB_NAME: Record<string, string> = { quick: 'QUICK RIDE', cruise: 'CRUISE RIDE', allday: 'ALL DAY' };

export type LegalKey = 'privacy' | 'tokushoho' | 'important';
export type Lang = 'ja' | 'en';

/** 箇条書きの1行。sub＝その行の下の小さい箇条書き（元のページの入れ子）。num＝sub が ①②③ の番号付き（印を出さない） */
export type Item = string | { html: string; sub: string[]; num?: boolean };
/** 表。cap＝表の名前（車の種類なら札の色: chopper＝赤・ebike＝ピンク） */
export interface Table { cap?: string; kind?: 'chopper' | 'ebike'; head: string[]; rows: string[][] }
/** 点線の行（左に項目・右に中身）。v＝1行の中身・blocks＝中に箇条書きや表 */
export interface Row { id?: string; k: string; v?: string; blocks?: Block[] }
export type Block =
  | { t: 'p'; html: string }
  | { t: 'note'; html: string }
  | { t: 'list'; items: Item[] }
  | { t: 'rows'; rows: Row[] }
  | { t: 'tables'; tables: Table[] };

export interface Section { id: string; title: string; blocks: Block[] }
export interface LegalDoc {
  /** ページの上の大きい英字（日本語のページ）。英語のページは title がそのまま大きい題 */
  label: string;
  title: string;
  /** 3つの規約の切り替え（ページの上）に出す名前 */
  nav: string;
  metaTitle: string;
  metaDesc: string;
  lead?: string;
  sections: Section[];
}

export const LEGAL_ORDER: LegalKey[] = ['privacy', 'tokushoho', 'important'];
export const LEGAL_PATH: Record<LegalKey, string> = { privacy: '/privacy', tokushoho: '/tokushoho', important: '/important' };
/** 最終更新日（規約ごと・YYYY-MM-DD）。
 *  2026-12-18（d5・sloppy_list 17）: 特商法の料金の表を直した日に、3つとも替えた（12/17 に特商法の支払いの行と重要事項の装備品の文を直していたのに 2026-04-01 のままだった）
 *  2026-12-21（台帳 W27「規約は任せるよ」）: 特商法と重要事項を版1（d6 の書き直しの案＋I9・M50 の2行）の日に。プライバシーは変えていないので 12-18 のまま */
export const LEGAL_UPDATED: Record<LegalKey, string> = {
  privacy: '2026-12-21', // 12/21: 免許証・旅券の写しの収集・目的・保存を足した（TAKE「パスポートとか免許証をコピーできない…ってことはないよね？」）
  tokushoho: '2026-12-28', // E2・E5・E6: ツアーと Meta Glasses の値段・ツアーの成立の時期・予約はカードだけ（12/28 TAKE OK）
  important: '2026-12-27', // 12/26 夜 TAKE「雨の規約も全部ポリシーに入れといて」
};

// ---- どのページにも出る事実（元の3ページで同じ値） -------------------------------------------
const TEL = `<a href="tel:${STORE.telIntl}">${STORE.telShown}</a>`;
const MAIL = '<a href="mailto:info@beetlerider.com">info@beetlerider.com</a>';
const ADDR_JA = STORE.addressFull.ja;
const ADDR_EN = STORE.addressFull.en;

const CONTACT_JA: Row[] = [
  { k: '店舗', v: 'OCEANBEETLE KAMAKURA（BEETLE RIDER）' },
  { k: '所在地', v: ADDR_JA },
  { k: '電話', v: TEL },
  { k: 'メール', v: MAIL },
];
const CONTACT_EN: Row[] = [
  { k: 'Shop', v: 'OCEANBEETLE KAMAKURA (BEETLE RIDER)' },
  { k: 'Address', v: ADDR_EN },
  { k: 'Phone', v: TEL },
  { k: 'Email', v: MAIL },
];

// d6 直しの回（2026-12-18・書き直しの案＝TAKE が OK するまで DEV だけ）: 価格設計 5-5 が「重要事項に書く」と決めた物。前と後は ~/brdesign_work/d6/legal_before_after.md
// 2026-12-21 TAKE「規約は任せるよ」（台帳 W27・決めること #24 #27 #56）: この案のまま版1に確定（#27 の残り4つも案のまま）。本番に出すのは公開の日
const W = extras;
const WAIVER_JA: Item[] = [
  { html: '<strong>免責補償</strong>（予約のときに付けられます）', sub: [   // 2026-12-23 TAKE「消して」: 当日に店で付けられることは書かない（仕組みは残す）。予約システムの版1（seeds/launch/0102_terms_v1.sql）と同じ文
    `チョッパー：<span class="nw">1日 ${yen(W.chopperWaiverPerDay)}</span>（連泊は日数分）。付けると、車両の修理代の負担は <span class="nw">¥0</span> です（<span class="nw">1回 ${yen(W.chopperWaiverCap)} まで</span>。超えた分はお客様のご負担）。盗難は補償の外です。`,
    `E-BIKE・E-MOPED：<span class="nw">1台 ${yen(W.ebikeWaiver)}</span>。付けると、修理代とパンクの負担は <span class="nw">¥0</span>、盗難のときの負担は <span class="nw">${yen(W.ebikeTheftMax)} まで</span>です（鍵をかけていた・鍵を返せる・警察に届けた、の3つがそろうとき）。`,
  ] },
  '免責補償を付けない場合、車両の修理代も盗難も実費でお客様のご負担となります。',
];
const WAIVER_EN: Item[] = [
  { html: '<strong>Damage waiver</strong> (can be added when you book)', sub: [   // 2026-12-21 M50・版1 と同じ文
    `Chopper: <span class="nw">${yen(W.chopperWaiverPerDay)} per day</span> (multi-day rentals are charged for each day). With the waiver, you pay <span class="nw">¥0</span> toward repairs to the vehicle (up to <span class="nw">${yen(W.chopperWaiverCap)}</span> per incident; any amount above that is payable by you). Theft is not covered.`,
    `E-BIKE and E-MOPED: <span class="nw">${yen(W.ebikeWaiver)} per vehicle</span>. With the waiver, you pay <span class="nw">¥0</span> for repairs and punctures, and no more than <span class="nw">${yen(W.ebikeTheftMax)}</span> if the vehicle is stolen (only where all three of the following apply: the vehicle was locked, you can return the key, and you have reported the theft to the police).`,
  ] },
  'Without the damage waiver, you bear the actual cost of both repairs to the vehicle and theft.',
];
const FUEL_JA = `チョッパーはガソリンを<strong>9割まで入れて</strong>返却してください（満タンまで入れるとあふれるため）。9割に届いていないときは<strong>一律 ${yen(W.chopperFuelFlat)}</strong>をいただきます。`;
const FUEL_EN = `Return the chopper with the fuel tank <strong>filled to 90%</strong> (filling it to the brim makes it overflow). If the tank is below 90%, a <strong>flat charge of ${yen(W.chopperFuelFlat)}</strong> applies.`;
const TANDEM_JA = `チョッパーの2人乗り（タンデム）：<strong>+${yen(W.chopperTandem)}</strong>（タンデムできる車両は ${tandemNames}）`;
const TANDEM_EN = `Carrying a passenger on a chopper (two-up riding, also called tandem): <strong>+${yen(W.chopperTandem)}</strong> (vehicles that can carry a passenger: ${tandemNamesEn})`;
const JAF_JA = 'ドイツ・フランス・スイス・ベルギー・モナコ・台湾の方は、IDPでは乗車できません。IDPの代わりに「母国の運転免許証（原本）＋JAF発行の日本語翻訳文」をお持ちください。';
// 2026-12-21 台帳 I9「免許に米軍の免許もいけるよね？それもいれといて」: 在日米軍の運転許可証。チョッパーは二輪の区分があるものだけ
const USFJ_JA = '在日米軍の方は、米軍の運転許可証（USFJ Form 4EJ）でも乗車できます。二輪（大型のバイク）の区分があるものに限ります（店でカードの区分を確かめます）。';
const USFJ_EN = 'US Forces Japan personnel may also ride on a US Forces Japan driving permit (USFJ Form 4EJ), but only one that includes a motorcycle class covering large motorcycles (we check the class on your card at the shop).';
const JAF_EN = 'Riders from Germany, France, Switzerland, Belgium, Monaco and Taiwan cannot ride on an IDP. Instead of an IDP, please bring your home country driver\'s license (original) together with a Japanese translation of it issued by JAF.';
const CHOPPER_HOURS_JA = chopperDay.map((d) => `${d.hours}時間`);
const CHOPPER_HOURS_EN = chopperDay.map((d) => `${d.hours} hours`);

// キャンセルポリシー（特商法と重要事項説明で同じ。表の名前だけ元のページの書き方のまま: 特商法＝CHOPPER・重要事項説明＝チョッパー）
const CANCEL_EBIKE_JA: Table = { cap: 'E-BIKE・E-MOPED', kind: 'ebike', head: ['タイミング', 'キャンセル料'], rows: [['24時間以上前', '無料'], ['24時間を切ってから', '料金の100%']] };
const cancelChopperJa = (cap: string): Table => ({ cap, kind: 'chopper', head: ['タイミング', 'キャンセル料'], rows: [['5日より前<span class="nw">（120時間以上前）</span>', '無料'], ['5〜4日前<span class="nw">（120〜72時間前）</span>', '料金の50%'], ['3〜2日前<span class="nw">（72〜24時間前）</span>', '料金の70%'], ['24時間を切ってから', '料金の100%']] });   // 2026-12-21 W27: 予約システムの段の名前（版1・決めること #31）
// 荒天（2026-12-17 site-copy）: 台帳 3 章の 18（TAKE 12/16 OK）と P19。予約システムは鎌倉市に警報・特別警報が出た日（気象庁）と店が付けた日に「荒天の印」を付け、
// その日にかかる予約は当日でも日の変更が無料・取り消しは全額返金（予約システム cancellation.ts・change.ts・weather.ts）。店の中止（weather）も全額返金
// 2026-12-25 TAKE 追加106（台帳 W273）: 雨の予報・荒天の日・日付の変更。予約システムの規約の版2（seeds/launch/0160_terms_v2.sql）と同じ文。数字を変えるときは両方
const CHANGE_JA: Block[] = [
  { t: 'p', html: '<strong>日付の変更</strong>（空いている日へ。長さを変えるときは料金の差額があります）' },
  { t: 'list', items: [
    'E-BIKE・E-MOPED：24時間前までは何回でも無料。24時間前〜2時間前は1回まで無料。それ以外は料金の100%',
    'チョッパー：5日前（120時間前）までは何回でも無料。5日前〜24時間前は1回まで無料、2回目からは上のキャンセル料と同じ率。24時間を切ってからは料金の100%',
    'キャンセル料がかかる時期に日付を変えたご予約は、そのあとキャンセルするときの率が、変えた時点の率を下回りません。',
  ] },
];
const WEATHER_JA: Block[] = [
  { t: 'p', html: '<strong>雨・荒天のとき</strong>' },
  { t: 'list', items: [
    '<strong>雨の予報：</strong>前日17時以降の気象庁の発表で、ご利用時間（連泊は1日目の開始から18時まで）の半分以上が雨の予報で、降水確率が60%以上のときは、受け取りの時刻まで<span class="nw">無料で日にちを変更</span>できます。対象のご予約には前日にメールでお知らせします。小雨や短い時間だけの雨の予報は対象になりません。この変更をしたあとは、お客様のご都合でキャンセルしても返金はありません。新しい日も前日に雨の予報になったときは、もう一度無料で変更できます。',
    '<strong>警報：</strong>鎌倉市に大雨・暴風などの警報が出た日のご予約は、当日でも無料で日にちを変更するか、<span class="nw">全額返金</span>でキャンセルできます。',
    '<strong>荒天で店を閉める日：</strong>日帰りは<span class="nw">全額返金</span>します。連泊は、1日目にあたるときは次の営業日からの開始に変更し（その次の営業日からも選べます）、短くなった分を返金します。返却日にあたるときはその日の分を返金し、返却日を次の営業日まで延ばします（追加の料金はかかりません）。途中の日にあたるときは、そのままご利用いただけます。ご利用いただける日が残らないときは、全額返金します。',
    '<strong>雨の予報の案内について：</strong>前日の発表で1回だけ決めます。案内のあとで予報が変わっても、無料の変更はそのまま使えます。発表のあとに入ったご予約と、日にちが決まっているツアーやイベントは対象になりません。',
    '<strong>ほかの予約サイトからのご予約：</strong>GetYourGuide や Klook などからのご予約は、変更と返金がそのサイトの決まりと手続きになります。荒天で店を閉めるときは、当店からご連絡します。',
    '上のほか、当店の判断で催行を中止した場合も<span class="nw">全額返金</span>いたします。',
  ] },
];
// 英語は重要事項説明の英語の文（元のページ）。「5 と 3 days」の間のダッシュだけ「5 to 3 days」に
const CANCEL_EBIKE_EN: Table = { cap: 'E-BIKE and E-MOPED', kind: 'ebike', head: ['When you cancel', 'Cancellation fee'], rows: [['24 hours or more before', 'Free'], ['Less than 24 hours before', '100% of the rental fee']] };
const CANCEL_CHOPPER_EN: Table = { cap: 'Chopper', kind: 'chopper', head: ['When you cancel', 'Cancellation fee'], rows: [['More than 5 days before <span class="nw">(120 h or more)</span>', 'Free'], ['5 to 4 days before <span class="nw">(120 to 72 h)</span>', '50% of the rental fee'], ['3 to 2 days before <span class="nw">(72 to 24 h)</span>', '70% of the rental fee'], ['Less than 24 hours before', '100% of the rental fee']] };   // 2026-12-21 W27: 版1
/** キャンセル料の表の行（かんたん版 RentalTermsPage も同じ表を読む） */
export const cancelRows = (lang: Lang): { chopper: string[][]; ebike: string[][] } => (lang === 'en' ? { chopper: CANCEL_CHOPPER_EN.rows, ebike: CANCEL_EBIKE_EN.rows } : { chopper: cancelChopperJa('').rows, ebike: CANCEL_EBIKE_JA.rows });
const CHANGE_EN: Block[] = [
  { t: 'p', html: '<strong>Date changes</strong> (to an available day; a price difference applies if you change the length)' },
  { t: 'list', items: [
    'E-BIKE and E-MOPED: free as often as you like until 24 hours before, and free once from 24 to 2 hours before. Otherwise, 100% of the rental fee',
    'Chopper: free as often as you like until 5 days (120 h) before. From 5 days to 24 hours before, free once; from the second change, the same rate as the cancellation fee above. Less than 24 hours before, 100% of the rental fee',
    'If you change the date at a time when a cancellation fee applies, the rate for a later cancellation will not go below the rate at the time of that change.',
  ] },
];
const WEATHER_EN: Block[] = [
  { t: 'p', html: '<strong>Rain and severe weather</strong>' },
  { t: 'list', items: [
    '<strong>Rain forecast:</strong> If the Japan Meteorological Agency forecast issued at or after 5 pm on the day before shows rain, with a 60% or higher chance of precipitation, for at least half of your rental time (for multi-day rentals, from the start until 6 pm on the first day), you may <span class="nw">change the date free</span> of charge until your pick-up time. We will email you the day before if your booking qualifies. Light rain and short showers do not qualify. After this change, there is no refund if you cancel for your own reasons. If rain is forecast again the day before your new date, you may change it free of charge once more.',
    '<strong>Weather warnings:</strong> For a booking on a day when a warning (heavy rain, storm or similar) has been issued for Kamakura City, you may change the date free of charge or cancel for a <span class="nw">full refund</span>, even on the day itself.',
    '<strong>Days we close for severe weather:</strong> Day rentals are refunded in full. For multi-day rentals: if it is your first day, your booking starts on our next open day instead (you may also choose the open day after that) and we refund the difference for the shorter rental; if it is your return day, we refund that day and extend your return to our next open day at no extra charge; if it is a day in between, your rental continues as planned. If no rental days remain, we refund you in full.',
    '<strong>How the rain offer works:</strong> We decide once, from the forecast issued the day before. If the forecast changes after we email you, you can still change the date free of charge. Bookings made after that forecast, and tours or events with a fixed date, do not qualify.',
    '<strong>Bookings made through other booking sites:</strong> For bookings made through sites such as GetYourGuide or Klook, changes and refunds follow the rules and procedures of that site. If we close for severe weather, we will contact you.',
    'If we cancel the rental at our own discretion for any other reason, we will also <span class="nw">refund you in full</span>.',
  ] },
];

// =====================================================================================
// プライバシーポリシー
// =====================================================================================
const privacyJa: LegalDoc = {
  label: 'Privacy Policy',
  title: 'プライバシーポリシー',
  nav: 'プライバシー<wbr>ポリシー',
  metaTitle: 'プライバシーポリシー｜BEETLE RIDER 鎌倉',
  metaDesc: 'BEETLE RIDER（beetlerider.com）のプライバシーポリシー。収集する情報、利用目的、第三者提供、Cookieの利用、お問い合わせ窓口について。',
  lead: '当サイト（beetlerider.com、以下「本サイト」）では、お客様の個人情報を適切に取り扱うため、以下の方針を定めます。',
  sections: [
    { id: 'collect', title: '1. 収集する情報', blocks: [
      { t: 'p', html: '本サイトでは、予約・決済・お問い合わせの際に以下の情報を収集します。' },
      { t: 'list', items: [
        '氏名・メールアドレス・電話番号・住所（請求先情報として）',
        'クレジットカード情報（決済時に外部決済サービスを通じて処理されます。当サイトではカード番号を保持しません）',
        '運転免許証・国際運転免許証・旅券などの写し（画像）と、その番号・国・生年月日・有効期限（貸し出しのとき）',
        'Cookie・アクセス解析情報',
        'IPアドレス・言語設定（言語自動切替のため）',
      ] },
    ] },
    { id: 'purpose', title: '2. 利用目的', blocks: [
      { t: 'p', html: '収集した情報は、以下の目的で利用いたします。' },
      { t: 'list', items: [
        '予約の受付・管理・確認',
        '決済およびその関連処理',
        '本人と運転資格の確認、法令（道路運送法）にもとづく貸渡簿の作成と保存、事故・違反・盗難のときの対応',
        'お問い合わせ対応',
        'サービス改善や新サービス開発',
        'アクセス解析やマーケティング施策（Google Analytics等の利用を含む）',
        '言語設定の保存・最適化',
      ] },
    ] },
    { id: 'third-party', title: '3. 個人情報の第三者提供', blocks: [
      { t: 'p', html: '本サイトは、次の場合を除き、個人情報を第三者に提供しません。' },
      { t: 'list', items: [
        '本人の同意がある場合',
        '法令に基づく場合',
        { html: '予約・決済に必要な範囲で外部事業者に提供する場合', sub: [
          '<strong>JTB Bokun</strong>（予約管理・決済代行）',
          '<strong>Google Analytics</strong>（アクセス解析）',
          '<strong>Stripe</strong>（決済）',
          '<strong>Cloudflare</strong>（ホスティング・CDN・GeoIP判定・予約と書類の保存・書類の読み取り）',
          '<strong>microCMS</strong>（コンテンツ管理）',
        ] },
      ] },
    ] },
    { id: 'security', title: '4. 個人情報の管理', blocks: [
      { t: 'list', items: [
        '個人情報は不正アクセス、紛失、改ざん、漏洩を防止するために適切に管理します。',
        'クレジットカード情報は当サイトで保持せず、Stripeを通じて安全に処理されます。',
        '免許証・旅券の写しは、外から見えない場所に保存し、見られるのは当店のスタッフだけです。番号は暗号にして保存します。予約に結びつかなかった写しは30日で消します。',
      ] },
    ] },
    { id: 'cookie', title: '5. Cookieの利用について', blocks: [
      { t: 'list', items: [
        '本サイトでは、サービス向上・利用状況の分析・言語設定の保存のため、Cookieを使用しています。',
        'Cookieを通じて収集される情報には、個人を特定できるものは含まれません。',
        'ブラウザの設定でCookieを無効化できます。ただし、その場合は一部のサービスが正常に利用できない可能性があります。',
      ] },
    ] },
    { id: 'rights', title: '6. 利用者の権利', blocks: [
      { t: 'p', html: 'お客様は、ご自身の個人情報の開示、訂正、削除を求めることができます。希望される場合は、下記の窓口までご連絡ください。' },
    ] },
    { id: 'contact', title: '7. お問い合わせ窓口', blocks: [{ t: 'rows', rows: CONTACT_JA }] },
  ],
};

// 元は日本語だけ＝英語は元の文を訳した
const privacyEn: LegalDoc = {
  label: 'Privacy Policy',
  title: 'Privacy Policy',
  nav: 'Privacy Policy',
  metaTitle: 'Privacy Policy｜BEETLE RIDER Kamakura',
  metaDesc: 'Privacy policy of BEETLE RIDER (beetlerider.com): what we collect, how we use it, sharing with third parties, cookies and how to contact us.',
  lead: 'This website (beetlerider.com, the “Site”) has adopted the following policy to ensure that your personal information is handled appropriately.',
  sections: [
    { id: 'collect', title: '1. Information We Collect', blocks: [
      { t: 'p', html: 'When you book, pay or contact us, the Site collects the following information.' },
      { t: 'list', items: [
        'Name, email address, phone number and address (as billing information)',
        'Credit card information (processed through an external payment service at checkout; the Site does not keep card numbers)',
        'Copies (images) of your driver\'s license, International Driving Permit, passport and similar documents, together with the document number, country, date of birth and expiry date (collected when you rent)',
        'Cookies and analytics data',
        'IP address and language settings (for automatic language switching)',
      ] },
    ] },
    { id: 'purpose', title: '2. How We Use It', blocks: [
      { t: 'p', html: 'We use the information we collect for the following purposes.' },
      { t: 'list', items: [
        'Receiving, managing and confirming bookings',
        'Payments and related processing',
        'Verifying your identity and your eligibility to drive, creating and keeping the rental register required by law (the Road Transportation Act), and dealing with accidents, traffic violations and theft',
        'Responding to inquiries',
        'Improving our services and developing new ones',
        'Site analytics and marketing (including the use of Google Analytics and similar tools)',
        'Saving and optimizing your language settings',
      ] },
    ] },
    { id: 'third-party', title: '3. Sharing with Third Parties', blocks: [
      { t: 'p', html: 'The Site does not share personal information with third parties, except in the following cases.' },
      { t: 'list', items: [
        'With your consent',
        'When required by law',
        { html: 'When we share it with outside providers, to the extent needed for booking and payment', sub: [
          '<strong>JTB Bokun</strong> (booking management and payment processing)',
          '<strong>Google Analytics</strong> (site analytics)',
          '<strong>Stripe</strong> (payments)',
          '<strong>Cloudflare</strong> (hosting, CDN, GeoIP detection, storing bookings and documents, and reading documents)',
          '<strong>microCMS</strong> (content management)',
        ] },
      ] },
    ] },
    { id: 'security', title: '4. How We Protect It', blocks: [
      { t: 'list', items: [
        'We manage personal information appropriately to prevent unauthorized access, loss, falsification and leakage.',
        'Credit card information is not kept on the Site. It is processed securely through Stripe.',
        'Copies of your license and passport are stored in a location that is not accessible from outside, and only our shop staff can view them. Document numbers are stored in encrypted form. Copies that do not end up linked to a booking are deleted after 30 days.',
      ] },
    ] },
    { id: 'cookie', title: '5. Cookies', blocks: [
      { t: 'list', items: [
        'The Site uses cookies to improve our services, analyze usage and save your language settings.',
        'The information collected through cookies does not include anything that identifies you personally.',
        'You can turn off cookies in your browser settings. If you do, some services may not work properly.',
      ] },
    ] },
    { id: 'rights', title: '6. Your Rights', blocks: [
      { t: 'p', html: 'You may ask us to disclose, correct or delete your personal information. To do so, please contact us using the details below.' },
    ] },
    { id: 'contact', title: '7. Contact', blocks: [{ t: 'rows', rows: CONTACT_EN }] },
  ],
};

// =====================================================================================
// 特定商取引法に基づく表記（元は1つの表＋9つの見出し。項目の名前と順は元のまま、4つのまとまりに分けた）
// =====================================================================================
const tokushohoJa: LegalDoc = {
  label: 'Legal Notice',
  title: '特定商取引法に基づく表記',
  nav: '特定商取引法に<wbr>基づく表記',
  metaTitle: '特定商取引法に基づく表記｜BEETLE RIDER 鎌倉',
  metaDesc: 'BEETLE RIDERの特定商取引法に基づく表記。事業者、利用料金、延長料金、支払い方法、キャンセルポリシー、返金、損害の費用負担と保険について。',
  sections: [
    { id: 'business', title: '事業者', blocks: [{ t: 'rows', rows: [
      { k: '事業者名', v: 'オーシャンビートル有限会社（OCEANBEETLE&nbsp;Inc.）' },
      { k: '運営責任者名', v: '野崎 龍一郎' },
      { k: '所在地', v: ADDR_JA },
      { k: '電話番号', v: TEL },
      { k: 'メールアドレス', v: MAIL },
      { k: 'サービス名称', v: 'BEETLE RIDER（チョッパーレンタル・E-BIKEレンタル）' },
      { k: 'サイトURL', v: '<a href="https://beetlerider.com/">https://beetlerider.com</a>' },
    ] }] },
    { id: 'price-payment', title: '料金とお支払い', blocks: [{ t: 'rows', rows: [
      { id: 'price', k: '利用料金', blocks: [
        { t: 'p', html: 'チョッパーと E-BIKE のページに<strong>税込価格</strong>で表示しています。' },
        { t: 'tables', tables: [
          { cap: 'E-BIKE', kind: 'ebike', head: ['プラン', '料金（税込）', '時間'], rows: ebikePlans.map((p) => [EB_NAME[p.key], yen(p.yen), p.key === 'allday' ? '18:00 まで（受け取りは 13:30 まで）' : `${p.hours}時間`]) }, // sys-prices: 値段は予約システムの値
          { cap: 'E-MOPED', kind: 'ebike', head: ['プラン', '料金（税込）', '時間'], rows: mopedPlans.map((p) => [EB_NAME[p.key], yen(p.yen), p.key === 'allday' ? '18:00 まで（受け取りは 13:30 まで）' : `${p.hours}時間`]) },
          { cap: 'CHOPPER（DAY RIDE）', kind: 'chopper', head: ['時間', '料金（税込）'], rows: chopperDay.map((d, i) => [CHOPPER_HOURS_JA[i], yen(d.yen)]) },
          ...(TANDEM_PUBLIC ? [{ cap: '三浦 ガイドツアー', kind: 'chopper' as const, head: ['時間', '料金（税込）'], rows: [[`${TOUR_HOURS}時間・1人`, yen(tourYen)]] }] : []),   // E5（12/28）
        ] },
        { t: 'note', html: `※ MULTI-DAY（連泊）プランあり。${chopperLongStay.fromDay}日目からは1日 +\u2060${yen(chopperLongStay.perDay)}（${chopperLongStay.maxDays}日まで）。詳細は各車両ページをご確認ください。` },   // M52（12/22）
        { t: 'list', items: [TANDEM_JA, `Meta Glasses の貸し出し（チョッパー）：<strong>+${yen(extras.metaGlasses)}</strong>（1個・1回の予約につき）`] },
      ] },
      { id: 'extension', k: '延長料金', blocks: [{ t: 'list', items: [`チョッパー：15分あたり ${yen(extras.chopperLatePer15min)}`, `E-BIKE・E-MOPED：15分あたり ${yen(extras.ebikeLatePer15min)}`, '延長料金は、24時間ごとに1日のレンタル料金（日帰りでいちばん長いプランの料金）までです。', `チョッパーのガソリン：タンクの9割まで入れて返却（満タンまで入れるとあふれるため）。届いていなければ一律 ${yen(extras.chopperFuelFlat)}`] }] },
      { id: 'payment', k: '支払い方法', blocks: [{ t: 'list', items: [
        '<strong>事前オンライン決済</strong>（本サイトの予約画面で予約し、クレジットカードで決済）',   // 2026-12-17 site-copy: 新しい予約システムへの切り替え（予約の決済は台帳 3 章の 4・M15）
        '店舗でのオプションの追加、延長料金、弁償などは、店舗でお支払いいただけます。',
      ] }] },
      { id: 'booking', k: '予約成立時期', blocks: [{ t: 'list', items: [
        '事前決済が完了した時点で予約が確定します。',
        ...(TANDEM_PUBLIC ? ['ガイドツアーは、当店が承認した時点で確定します。お申し込みのときはカードの利用枠を押さえるだけで、承認したときに代金をいただきます。24時間以内に承認しないとき、またはお断りするときは、押さえた枠を外し、代金はいただきません。'] : []),
      ] }] },
    ] }] },
    { id: 'rental-cancel', title: '貸し出しとキャンセル', blocks: [{ t: 'rows', rows: [
      { id: 'place', k: '貸渡・返却場所', blocks: [
        { t: 'p', html: `下記店舗にて車両の受け渡し・返却を行います。<br><strong>${ADDR_JA.replace(/^〒\d{3}-\d{4}\s*/, '')}</strong>` },
        { t: 'note', html: '※ 配送貸出は行っておりません。' },
      ] },
      { id: 'cancel', k: 'キャンセルポリシー', blocks: [
        { t: 'tables', tables: [CANCEL_EBIKE_JA, cancelChopperJa(TANDEM_PUBLIC ? 'CHOPPER・ガイドツアー' : 'CHOPPER')] },
        ...CHANGE_JA, ...WEATHER_JA,
      ] },
      { id: 'refund', k: '返品・返金について', blocks: [
        { t: 'p', html: 'サービスの性質上、<strong>ご利用後の返金には応じられません。</strong>キャンセルについては上記キャンセルポリシーに準じます。' },
      ] },
    ] }] },
    { id: 'damage-insurance', title: '損害と保険', blocks: [{ t: 'rows', rows: [
      { id: 'damage', k: '損害・破損・事故時の費用負担', blocks: [{ t: 'list', items: [
        'レンタル中に発生した<strong>車両の破損・盗難・事故による修理費用は利用者様の負担</strong>となります（免責補償を付けたときは、下の「保険」のとおり）。',
        'レッカー・ロードサービス費用は別途ご負担いただく場合があります。',
      ] }] },
      { id: 'insurance', k: '保険', blocks: [{ t: 'list', items: [
        `${LIGHT_LIABILITY ? '全車両に' : 'チョッパーには'}<strong>対人・対物賠償保険（無制限）</strong>が付帯しています。`,
        ...WAIVER_JA,
        'お客様ご自身のケガ・治療費は保険対象外です。',
      ] }] },
    ] }] },
  ],
};

// 元は日本語だけ＝英語は元の文を訳した（キャンセル・延長・保険は、重要事項説明の英語の文と同じ言い方）
const tokushohoEn: LegalDoc = {
  label: 'Legal Notice',
  title: 'Legal Notice',
  nav: 'Legal Notice',
  metaTitle: 'Legal Notice (Tokushoho)｜BEETLE RIDER Kamakura',
  metaDesc: 'Legal notice of BEETLE RIDER under Japan\'s Act on Specified Commercial Transactions: business details, prices, extension fees, payment, cancellation, refunds and insurance.',
  lead: 'Disclosure under Japan\'s Act on Specified Commercial Transactions (Tokushoho).',
  sections: [
    { id: 'business', title: 'Business', blocks: [{ t: 'rows', rows: [
      { k: 'Business name', v: 'OCEANBEETLE&nbsp;Inc. <span class="nw">(オーシャンビートル有限会社)</span>' },
      { k: 'Person in charge of operations', v: 'Ryuichiro Nozaki' },   // 法の表記は本名（日本語の版が 野崎 龍一郎）。通称の Lou Nozaki にしない（2026-12-02 全体の係の決め事）
      { k: 'Address', v: ADDR_EN },
      { k: 'Phone', v: TEL },
      { k: 'Email', v: MAIL },
      { k: 'Service', v: 'BEETLE RIDER (chopper rental and E-BIKE rental)' },
      { k: 'Website', v: '<a href="https://beetlerider.com/">https://beetlerider.com</a>' },
    ] }] },
    { id: 'price-payment', title: 'Prices & Payment', blocks: [{ t: 'rows', rows: [
      { id: 'price', k: 'Prices', blocks: [
        { t: 'p', html: 'Prices are shown <strong>including tax</strong> on the chopper and E-BIKE pages.' },
        { t: 'tables', tables: [
          { cap: 'E-BIKE', kind: 'ebike', head: ['Plan', 'Price (tax incl.)', 'Time'], rows: ebikePlans.map((p) => [EB_NAME[p.key], yen(p.yen), p.key === 'allday' ? 'Until 18:00 (pick-up by 13:30)' : `${p.hours} hours`]) },
          { cap: 'E-MOPED', kind: 'ebike', head: ['Plan', 'Price (tax incl.)', 'Time'], rows: mopedPlans.map((p) => [EB_NAME[p.key], yen(p.yen), p.key === 'allday' ? 'Until 18:00 (pick-up by 13:30)' : `${p.hours} hours`]) },
          { cap: 'CHOPPER (DAY RIDE)', kind: 'chopper', head: ['Time', 'Price (tax incl.)'], rows: chopperDay.map((d, i) => [CHOPPER_HOURS_EN[i], yen(d.yen)]) },
          ...(TANDEM_PUBLIC ? [{ cap: 'Miura Guided Tour', kind: 'chopper' as const, head: ['Time', 'Price (tax incl.)'], rows: [[`${TOUR_HOURS} hours, one person`, yen(tourYen)]] }] : []),
        ] },
        { t: 'note', html: `MULTI-DAY plans are also available. From day ${chopperLongStay.fromDay}: +${yen(chopperLongStay.perDay)} per day (up to ${chopperLongStay.maxDays} days). See each vehicle page for details.` },   // M52（12/22）
        { t: 'list', items: [TANDEM_EN, `Meta Glasses rental (chopper): <strong>+${yen(extras.metaGlasses)}</strong> (one pair, per booking)`] },
      ] },
      { id: 'extension', k: 'Extension fees', blocks: [{ t: 'list', items: [`Chopper: ${yen(extras.chopperLatePer15min)} per 15 minutes`, `E-BIKE and E-MOPED: ${yen(extras.ebikeLatePer15min)} per 15 minutes`, 'For each 24 hours, extension fees are never more than a one-day rental (the price of our longest day plan).', `Chopper fuel: return the vehicle with the tank filled to 90% (filling it to the brim makes it overflow). If it is below that level, a flat charge of ${yen(extras.chopperFuelFlat)} applies`] }] },
      { id: 'payment', k: 'Payment', blocks: [{ t: 'list', items: [
        '<strong>Advance online payment</strong> (book on the booking page of this site and pay by credit card)',
        'Extras added at the shop, extension fees and compensation can be paid at the shop.',
      ] }] },
      { id: 'booking', k: 'Booking confirmation', blocks: [{ t: 'list', items: [
        'Your booking is confirmed once the advance payment has been completed.',
        ...(TANDEM_PUBLIC ? ['Guided tours are confirmed when we approve them. When you apply, we only place a hold on your card, and we charge it when we approve. If we decline, or do not approve within 24 hours, we release the hold and you are not charged.'] : []),
      ] }] },
    ] }] },
    { id: 'rental-cancel', title: 'Rental & Cancellation', blocks: [{ t: 'rows', rows: [
      { id: 'place', k: 'Pick-up & return location', blocks: [
        { t: 'p', html: 'Vehicles are handed over and returned at our shop:<br><strong>Kamakura Asahi Bldg. 1F, 1-15-2 Komachi, Kamakura, Kanagawa</strong>' },
        { t: 'note', html: 'We do not deliver vehicles.' },
      ] },
      { id: 'cancel', k: 'Cancellation policy', blocks: [
        { t: 'tables', tables: [CANCEL_EBIKE_EN, { ...CANCEL_CHOPPER_EN, cap: TANDEM_PUBLIC ? 'CHOPPER and guided tours' : 'CHOPPER' }] },
        ...CHANGE_EN, ...WEATHER_EN,
      ] },
      { id: 'refund', k: 'Returns & refunds', blocks: [
        { t: 'p', html: 'Due to the nature of the service, <strong>no refund can be given once the service has been used.</strong> Cancellations are subject to the cancellation policy above.' },
      ] },
    ] }] },
    { id: 'damage-insurance', title: 'Damage & Insurance', blocks: [{ t: 'rows', rows: [
      { id: 'damage', k: 'Damage, theft & accidents', blocks: [{ t: 'list', items: [
        '<strong>The renter bears the cost of repairs arising from damage to the vehicle, theft or an accident during the rental</strong> (if you have added the damage waiver, see “Insurance” below).',
        'Towing and roadside assistance costs may be charged to you separately.',
      ] }] },
      { id: 'insurance', k: 'Insurance', blocks: [{ t: 'list', items: [
        `${LIGHT_LIABILITY ? 'All vehicles' : 'Our choppers'} are covered by <strong>third-party liability insurance (bodily injury and property damage, unlimited)</strong>.`,
        ...WAIVER_EN,
        'Injury to yourself and your own medical expenses are not covered by the insurance.',
      ] }] },
    ] }] },
  ],
};

// =====================================================================================
// 重要事項説明（元のページに日本語と英語の両方がある＝どちらも元の文）
// =====================================================================================
const importantJa: LegalDoc = {
  label: 'Important Information',
  title: '重要事項説明',
  nav: '重要事項<wbr>説明',
  metaTitle: '重要事項説明｜BEETLE RIDER 鎌倉',
  metaDesc: 'BEETLE RIDERの重要事項説明。運転資格・禁止行為、保険、延長料金・返却、キャンセルポリシー、事故・故障時の対応、その他の注意事項。',
  sections: [
    { id: 'qualification', title: '1. 運転資格・禁止行為', blocks: [{ t: 'rows', rows: [
      { k: 'チョッパー（バイク）', blocks: [{ t: 'list', items: [
        '有効な大型自動二輪免許が必要です。',
        { html: '外国人の方は、次の3点が必要です。', num: true, sub: ['① 母国の運転免許証（原本）', '② IDP（国際運転免許証・大型二輪にあたる「Category A」の記載が必要）', '③ パスポート'] },
        'IDPに「Category A」の記載がない場合、乗車はできません。',
        JAF_JA,
        USFJ_JA,
      ] }] },
      { k: 'E-BIKE', blocks: [{ t: 'list', items: [
        '16歳以上であれば免許不要です（特定小型原動機付自転車に該当）。',
        '最高速度は20km/hに制限されています。',
      ] }] },
      { k: 'E-MOPED（原付）', blocks: [{ t: 'list', items: [   // 2026-12-21 W27: 版1 と同じ文
        '16歳以上で、原付を運転できる免許が必要です（日本の原付・普通自動車・普通二輪・大型二輪の免許、国際運転免許証、または原付を運転できる区分がある米軍の運転許可証（USFJ Form 4EJ））。国際運転免許証の方は、母国の運転免許証（原本）とパスポートもお持ちください。',
      ] }] },
      { k: '共通の禁止行為', blocks: [{ t: 'list', items: [
        '飲酒運転・薬物使用下での運転は厳禁です。発覚した場合、理由を問わず乗車をお断りし、キャンセル料が発生します。',
        '契約者以外の運転は禁止です。',
        '免許証や身分証の虚偽申告は、契約即時無効・警察への通報・法的措置の対象となります。',
      ] }] },
    ] }] },
    { id: 'insurance', title: '2. 保険について', blocks: [{ t: 'list', items: [
      `${LIGHT_LIABILITY ? 'すべての車両に' : 'チョッパーには'}<strong>対人・対物賠償保険（無制限）</strong>が付帯しています。`,
      ...WAIVER_JA,
      'お客様ご自身のケガ・治療費は保険対象外です。自己責任となります。',
      '飲酒運転・無免許運転・規約違反・契約者以外の運転のときは、保険と免責補償が適用されません。',
    ] }] },
    { id: 'fees', title: '3. 料金・延長・返却', blocks: [{ t: 'rows', rows: [
      { id: 'extension', k: '延長料金', blocks: [{ t: 'list', items: [`チョッパー：<strong>15分あたり ${yen(W.chopperLatePer15min)}</strong>`, `E-BIKE・E-MOPED：<strong>15分あたり ${yen(W.ebikeLatePer15min)}</strong>`, '延長料金は、24時間ごとに1日のレンタル料金（日帰りでいちばん長いプランの料金）までです。'] }] },
      { k: '連泊', blocks: [{ t: 'list', items: [`チョッパーの MULTI-DAY は2日から${chopperLongStay.fromDay - 1}日まで予約できます。${chopperLongStay.fromDay}日目からは1日 +\u2060${yen(chopperLongStay.perDay)}（${chopperLongStay.maxDays}日まで）。`] }] },   // M52（12/22 夜）
      { k: 'タンデム', blocks: [{ t: 'list', items: [TANDEM_JA] }] },
      { k: '返却条件', blocks: [{ t: 'list', items: [FUEL_JA, 'E-BIKE・E-MOPEDは充電不要で返却可能です。'] }] },
      { k: '装備品', blocks: [{ t: 'list', items: ['ヘルメット・グローブ・スマホホルダーは無料貸し出しです。', `貸出装備品が戻らない・壊れて使えなくなったときは、1つあたり ヘルメット ${yen(G.helmet)}・グローブ ${yen(G.gloves)}・スマホホルダー ${yen(G.phoneHolder)}・シーシーバーバンド ${yen(G.sissyStrap)}・Meta Glasses ${yen(G.metaGlasses)}（税込）をご負担いただきます。`, 'スマホホルダーなどの備品は、お客様の判断でお使いください。備品の破損・外れ・不具合でスマートフォンや荷物が落ちたり壊れたりしても、<strong>修理代・買い替え代とお客様のおけがは補償しません</strong>（当店の故意または重大な過失による場合を除きます）。'] }] },
      { k: '手荷物', v: 'ライド中の手荷物は店舗でお預かりします。貴重品の管理はご自身でお願いします。' },
    ] }] },
    { id: 'cancel', title: '4. キャンセルポリシー', blocks: [
      { t: 'tables', tables: [CANCEL_EBIKE_JA, cancelChopperJa('チョッパー')] },
      ...CHANGE_JA, ...WEATHER_JA,
    ] },
    { id: 'accident', title: '5. 事故・故障時の対応', blocks: [{ t: 'list', items: [
      '事故が起きた場合は、<strong>必ず警察（110）と当店にご連絡</strong>ください。',
      '故障・不具合が発生した場合は、車両付属の工具で直し、<strong>当店に連絡</strong>してください。近くのバイク屋に相談することもできます。',
      '無断の改造・部品交換は禁止です。',
    ] }] },
    { id: 'notes', title: '6. その他注意事項', blocks: [{ t: 'list', items: [
      '交通ルールを遵守し、安全運転を心がけてください。',
      '危険運転・迷惑行為・騒音走行は禁止です。',
      '長袖・長ズボン・ブーツを推奨します（チョッパー）。',
      '契約違反が認められた場合、今後のご利用をお断りする場合があります。',
    ] }] },
    { id: 'contact', title: 'お問い合わせ', blocks: [{ t: 'rows', rows: CONTACT_JA }] },
  ],
};

const importantEn: LegalDoc = {
  label: 'Important Information',
  title: 'Important Information',
  nav: 'Important Information',
  metaTitle: 'Important Information｜BEETLE RIDER Kamakura',
  metaDesc: 'Important information for BEETLE RIDER renters: eligibility to ride and prohibited conduct, insurance, charges and return, cancellation policy, accidents and breakdowns.',
  sections: [
    { id: 'qualification', title: '1. Eligibility to Ride &amp; Prohibited Conduct', blocks: [{ t: 'rows', rows: [
      { k: 'Chopper (motorcycle)', blocks: [{ t: 'list', items: [
        'A valid Japanese large motorcycle license (ogata, no engine-size limit) is required.',
        { html: 'Riders from overseas must present all three of the following:', num: true, sub: ['① Home country driver\'s license (original)', '② IDP (International Driving Permit), which must show “Category A”, the category equivalent to a large motorcycle license', '③ Passport'] },
        'If your IDP does not show “Category A”, you may not ride.',
        JAF_EN,
        USFJ_EN,
      ] }] },
      { k: 'E-BIKE', blocks: [{ t: 'list', items: [
        'No license is required for riders aged 16 or over (the E-BIKE falls under the category of specified small motorized bicycle).',
        'Its top speed is limited to 20 km/h.',
      ] }] },
      { k: 'E-MOPED (moped)', blocks: [{ t: 'list', items: [   // 2026-12-21 W27: 版1 と同じ文
        'Riders must be aged 16 or over and hold a license valid for mopeds (a Japanese moped, standard car, standard motorcycle or large motorcycle license; an International Driving Permit; or a US Forces Japan driving permit (USFJ Form 4EJ) with a class that covers mopeds). Riders using an International Driving Permit must also bring their home country driver\'s license (original) and passport.',
      ] }] },
      { k: 'Prohibited conduct (all vehicles)', blocks: [{ t: 'list', items: [
        'Riding under the influence of alcohol or drugs is strictly prohibited. If this is discovered, we will refuse the rental regardless of the reason, and the cancellation fee will apply.',
        'No one other than the renter (the person who entered into the rental contract) may ride the vehicle.',
        'Any false statement regarding a driver\'s license or identification renders the contract void immediately and is subject to a report to the police and legal action.',
      ] }] },
    ] }] },
    { id: 'insurance', title: '2. Insurance', blocks: [{ t: 'list', items: [
      `${LIGHT_LIABILITY ? 'All vehicles' : 'Our choppers'} are covered by <strong>third-party liability insurance (bodily injury and property damage, unlimited)</strong>.`,
      ...WAIVER_EN,
      'Injury to yourself and your own medical expenses are <strong>not covered</strong> by the insurance. You ride at your own risk.',
      'Neither the insurance nor the damage waiver applies in the case of riding under the influence of alcohol, riding without a valid license, a breach of these terms, or riding by anyone other than the renter.',
    ] }] },
    { id: 'fees', title: '3. Charges, Extensions &amp; Return', blocks: [{ t: 'rows', rows: [
      { id: 'extension', k: 'Extension fees', blocks: [{ t: 'list', items: [`Chopper: <strong>${yen(W.chopperLatePer15min)} per 15 minutes</strong>`, `E-BIKE and E-MOPED: <strong>${yen(W.ebikeLatePer15min)} per 15 minutes</strong>`, 'For each 24 hours, extension fees are never more than a one-day rental (the price of our longest day plan).'] }] },
      { k: 'Multi-day rentals', blocks: [{ t: 'list', items: [`Chopper MULTI-DAY can be booked from 2 to ${chopperLongStay.fromDay - 1} days. From day ${chopperLongStay.fromDay}: +${yen(chopperLongStay.perDay)} per day (up to ${chopperLongStay.maxDays} days).`] }] },   // M52（12/22 夜）
      { k: 'Two-up riding', blocks: [{ t: 'list', items: [TANDEM_EN] }] },
      { k: 'Return conditions', blocks: [{ t: 'list', items: [FUEL_EN, 'The E-BIKE and E-MOPED may be returned without being recharged.'] }] },
      { k: 'Equipment', blocks: [{ t: 'list', items: ['Helmets, gloves and phone holders are lent free of charge.', `If any equipment we lend you is not returned, or is damaged so that it can no longer be used, you will be charged the following per item (tax included): helmet ${yen(G.helmet)}, gloves ${yen(G.gloves)}, phone holder ${yen(G.phoneHolder)}, sissy bar strap ${yen(G.sissyStrap)}, Meta Glasses ${yen(G.metaGlasses)}.`, 'Phone holders and other accessories are used at your own risk. If your phone or belongings fall or are damaged because an accessory breaks, comes loose or malfunctions, <strong>we do not cover repair or replacement costs, or any injury</strong> (except where caused by our willful misconduct or gross negligence).'] }] },
      { k: 'Luggage', v: 'We will keep your luggage at the shop during your ride. You are responsible for looking after your own valuables.' },
    ] }] },
    { id: 'cancel', title: '4. Cancellation Policy', blocks: [
      { t: 'tables', tables: [CANCEL_EBIKE_EN, CANCEL_CHOPPER_EN] },
      ...CHANGE_EN, ...WEATHER_EN,
    ] },
    { id: 'accident', title: '5. Accidents &amp; Breakdowns', blocks: [{ t: 'list', items: [
      'In the event of an accident, <strong>you must contact both the police (110) and our shop.</strong>',
      'If a breakdown or fault occurs, repair it using the tools supplied with the vehicle and <strong>contact our shop</strong>. You may also consult a nearby motorcycle shop.',
      'Unauthorized modifications and replacement of parts are prohibited.',
    ] }] },
    { id: 'notes', title: '6. Other Notes', blocks: [{ t: 'list', items: [
      'Obey the traffic rules and ride safely.',
      'Dangerous riding, behavior that causes a nuisance to others and noisy riding are prohibited.',
      'Long sleeves, long pants and boots are recommended (chopper).',
      'If a breach of the contract is found, we may refuse to rent to you in the future.',
    ] }] },
    { id: 'contact', title: 'Contact', blocks: [{ t: 'rows', rows: CONTACT_EN }] },
  ],
};

export const LEGAL: Record<LegalKey, Record<Lang, LegalDoc>> = {
  privacy: { ja: privacyJa, en: privacyEn },
  tokushoho: { ja: tokushohoJa, en: tokushohoEn },
  important: { ja: importantJa, en: importantEn },
};
