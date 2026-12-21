/**
 * 予約の流れの4つの段（d5・2026-12-18・W13・W23）。予約の画面（beetle-rider-booking の guest-ui/guest.js の steps）と同じ言葉・同じ数。
 * 予約の側の言葉が変わったら、ここを合わせる。部品は app/AppProgress.astro（線だけ・点けない）とトップの #how（AppSteps row）
 */
export const bookingSteps = {
  ja: ['日程と車両', '乗る人', '支払い', '完了'],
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
      { t: '日にちを選ぶ', d: '' },
      { t: '名前を入れる', d: '' },
      { t: 'カードで払う', d: '' },
    ],
    done: 'その場で確定',
    doneLine: 'その場で確定。',
    day: { chopper: '5日以上前は無料キャンセル。', both: '', ebike: '24時間前まで無料キャンセル。', walk: (m: number) => `鎌倉駅から徒歩${m}分。` },
    arrive: { chopper: '当日は15分前に来てください。', both: '当日は CHOPPER は15分前、E-BIKE は10分前に。', ebike: '当日は10分前に来てください。' },
    mock: { name: '名前（パスポートと同じ）', namePh: 'YOUR NAME', from: (y: string) => `${y}〜` },
  },
  en: {
    title: 'HOW TO BOOK.',
    steps: [
      { t: 'PICK A DATE', d: '' },
      { t: 'ADD YOUR NAME', d: '' },
      { t: 'PAY BY CARD', d: '' },
    ],
    done: 'CONFIRMED ON THE SPOT.',
    doneLine: 'Confirmed on the spot.',
    day: { chopper: 'Free cancellation 5 or more days before.', both: '', ebike: 'Free cancellation up to 24 hours before.', walk: (m: number) => `${m} minutes on foot from Kamakura Station.` },
    arrive: { chopper: 'On the day: come 15 minutes early.', both: 'On the day: come 15 minutes early for a chopper, 10 for an e-bike.', ebike: 'On the day: come 10 minutes early.' },
    mock: { name: 'Name (as on your passport)', namePh: 'YOUR NAME', from: (y: string) => `FROM ${y}` },
  },
} as const;

/** トップの How to Book. の4つ（題は上と同じ言葉） */
export const bookingStepText = {
  ja: ['カレンダーで空いている日を選び、車両を決めます。', '乗る人の名前と連絡先を入れます。', 'オンラインで支払います。', '予約が確定します。'],
  en: ['Pick an open date in the calendar and choose your bike.', "Enter the rider's name and contact details.", 'Pay online.', 'Your booking is confirmed.'],
} as const;
