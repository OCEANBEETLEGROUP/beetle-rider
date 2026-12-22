/**
 * 予約の流れの4つの段（d5・2026-12-18・W13・W23）。予約の画面（beetle-rider-booking の guest-ui/guest.js の steps）と同じ言葉・同じ数。
 * 予約の側の言葉が変わったら、ここを合わせる。部品は app/AppProgress.astro（線だけ・点けない）とトップの #how（AppSteps row）
 */
export const bookingSteps = {
  ja: ['日にちと車両', '乗る人', '支払い', '完了'],   // 直す回15（REVIEW8 4・10）: 予約の画面の段（日にちと車両）と同じ
  en: ['Dates & bike', 'Riders', 'Payment', 'Done'],
} as const;

/**
 * d8（12/21 夜・DESIGN_BRIEF 5-0「D8BookFlow」・W41・W43）: 予約の流れは3つの段＋「その場で確定」。部品は src/components/d8/D8BookFlow.astro。
 * 直す回7（REVIEW3 1・2・3・18）: 段の題は動詞の1語句（題と同じ話の説明の行はやめた＝d は空）。題の下は予約の事実だけ（無料キャンセル）。
 *   当日の集合（15分前・10分前）は FIRST RIDE・FIRST TIME にあるので既定では出さない。無いページは <D8BookFlow arrive /> で前の1行（arrive＋walk）を出せる。
 *   mock は段の下の小さい実物（予約の画面と同じ言葉）。day.walk は EbikePage が使っている（消さない）
 */
export const d8BookFlow = {
  ja: {
    title: 'HOW TO BOOK.',
    steps: [
      { t: '日にちを選ぶ', d: '' },   // 01 の題はページで替わる（t0）。ここは t0 が無いときの予備
      { t: '乗る人の|名前を書く', d: '' },   // 直す回15（REVIEW8 4）: 予約の段「乗る人」「支払い」の言葉を入れた（前は 名前を入れる・カードで払う）。02 は PC で1行に収まる9字
      { t: '支払う', d: '' },   // 予約の段「支払い」。カードは段の下の小さい実物（カード番号の欄）で分かる＝スマホの左の列で1行
    ],
    done: 'その場で確定',
    doneLine: 'その場で確定。',
    homeGo: '空いてる日を見る',   // 直す回14（REVIEW7 A3）で「予約へ進む」にしたが、直す回18（入口の言葉）で予約の入口の字をサイトで1つにそろえた
    day: { chopper: '5日以上前は無料キャンセル。', both: '', ebike: '24時間前まで無料キャンセル。', walk: (m: number) => `鎌倉駅から徒歩${m}分。` },
    arrive: { chopper: '当日は15分前に来てください。', both: '当日は CHOPPER は15分前、E-BIKE は10分前に。', ebike: '当日は10分前に来てください。' },
    // 直す回11（REVIEW5 N5）: 01 の題は選ぶ物に合わせる。「|」はスマホの左の列で折る所（字は出ない）
    // 直す回15（REVIEW8 4）: CHOPPER は予約で8台から車両を選ぶ＝予約の段「日にちと車両」と同じ「日にちと車両を選ぶ」。E-BIKE は車両を選ばないので時間のまま
    t0: { both: '日にちと|車両を選ぶ', chopper: '日にちと|車両を選ぶ', ebike: '日にちと|時間を選ぶ' },
    // 直す回11（REVIEW5 N1・N4・N6・N7）: name は予約の画面（guest-ui/guest.js の name）と同じ言葉。予約の画面が変えたら、ここも合わせる。
    //   card・exp はカードの欄の薄い字（試しの番号やブランドは出さない）。wd は日にちの帯の曜日（12/22〜28）。lic は CHOPPER の 01 の上の1行（予約の画面は日にちの前に免許の確認）
    // 直す回13（REVIEW6_flow_top 3・4・9）: name は予約の画面が「日本の免許＝免許証と同じ・ほか＝パスポートと同じ」になったので、両方に合う言い方。
    //   wd は日曜から土曜の7つ（日にちの帯は開いた日から7日・曜日はその日の曜日）。lic は実物の上から外し、題の下の1行の後ろに足す1文
    mock: { name: '名前（免許証かパスポートと同じ）', card: 'カード番号', exp: 'MM / YY', wd: ['日', '月', '火', '水', '木', '金', '土'], lic: 'はじめに免許の国を選びます。', from: (y: string) => `${y}〜`,
      // 直す回17（REVIEW9 5）: 02 の2つ目の欄（PC だけ）。予約の画面の乗る人の欄と同じ言葉（guest.js の lic_country・生年月日）
      country: '免許を取った国', birth: '生年月日', ymd: 'YYYY / MM / DD' },
  },
  en: {
    title: 'HOW TO BOOK.',
    steps: [
      { t: 'PICK A DATE', d: '' },
      { t: 'ADD RIDER|NAMES', d: '' },   // 直す回15: 予約の段 Riders
      { t: 'PAY', d: '' },   // 英語のそろえ（12/22）: 予約の段 Payment・日本語「支払う」と同じ（カードは段の下の小さい実物で分かる）
    ],
    done: 'CONFIRMED ON THE SPOT.',
    doneLine: 'Confirmed on the spot.',
    homeGo: 'CHECK OPEN DATES',   // 直す回18（入口の言葉）: 前は START BOOKING
    day: { chopper: 'Free cancellation 5 or more days before.', both: '', ebike: 'Free cancellation up to 24 hours before.', walk: (m: number) => `${m} minutes on foot from Kamakura Station.` },
    arrive: { chopper: 'On the day: come 15 minutes early.', both: 'On the day: come 15 minutes early for a chopper, 10 for an e-bike.', ebike: 'On the day: come 10 minutes early.' },
    t0: { both: 'PICK A DATE|& BIKE', chopper: 'PICK A DATE|& BIKE', ebike: 'PICK A DATE|& TIME' },   // 英語のそろえ（12/22）: E-BIKE は予約の段 Dates & time・日本語「日にちと時間を選ぶ」と同じ
    mock: { name: 'Full name (as on passport)', card: 'Card number', exp: 'MM / YY', wd: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], lic: 'You pick your license country first.', from: (y: string) => `FROM ${y}`,
      country: 'Country that issued your license', birth: 'Date of birth', ymd: 'YYYY / MM / DD' },
  },
} as const;

/** トップの How to Book. の4つ（題は上と同じ言葉） */
export const bookingStepText = {
  ja: ['カレンダーで空いている日を選び、車両を決めます。', '乗る人の名前と連絡先を入れます。', 'オンラインで支払います。', '予約が確定します。'],
  en: ['Pick an open date in the calendar and choose your bike.', "Enter the rider's name and contact details.", 'Pay online.', 'Your booking is confirmed.'],
} as const;

/**
 * FIX_r1 A4（12/22 夜）: 予約の流れ3つ（d9 の Steps row）。題1行＋下の字1行にそろえる（390 の1列 約108px に入る長さ）。
 * 行き先のページ（DestinationPage）と、ホームの HomeHow（束B）が同じ物を使う。題は予約の画面の段（日にちと車両・乗る人・支払い）と同じ話
 */
export const d9BookSteps = {
  ja: [
    { i: 'calendar', t: '日にちと車両', d: '空きだけ出ます' },
    { i: 'person', t: '名前と免許', d: '乗る人の分' },
    { i: 'card', t: 'カードで払う', d: 'その場で確定' },
  ],
  en: [
    { i: 'calendar', t: 'DATE & BIKE', d: 'Open dates only' },
    { i: 'person', t: 'RIDERS', d: 'Name + license' },
    { i: 'card', t: 'PAY BY CARD', d: 'Instant booking' },
  ],
} as const;
