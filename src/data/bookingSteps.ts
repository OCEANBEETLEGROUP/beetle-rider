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
 * 段の題は予約の画面の段と同じ言葉（上の bookingSteps の1〜3）。文は1つ6語まで。
 */
export const d8BookFlow = {
  ja: {
    title: 'HOW TO BOOK.',
    steps: [
      { t: '日程と車両', d: '空いている日と車両を選ぶ' },
      { t: '乗る人', d: '名前と連絡先を入れる' },
      { t: '支払い', d: 'カードで払う' },
    ],
    done: 'その場で確定',
    /** 直す回2（REVIEW1_chopper 中6・REVIEW1_home M3）: 札をやめ、03 の文の後ろに続ける1文 */
    doneLine: 'その場で確定。',
    day: { chopper: '当日は15分前に来てください。', both: '当日は CHOPPER は15分前、E-BIKE は10分前に。', ebike: '当日は10分前に来てください。', walk: (m: number) => `鎌倉駅から徒歩${m}分。` },
  },
  en: {
    title: 'HOW TO BOOK.',
    steps: [
      { t: 'DATES & BIKE', d: 'Pick an open date and your bike.' },
      { t: 'RIDERS', d: "Add each rider's name and contact." },
      { t: 'PAYMENT', d: 'Pay online by card.' },
    ],
    done: 'CONFIRMED ON THE SPOT.',
    doneLine: 'Confirmed on the spot.',
    day: { chopper: 'On the day: come 15 minutes early.', both: 'On the day: come 15 minutes early for a chopper, 10 for an e-bike.', ebike: 'On the day: come 10 minutes early.', walk: (m: number) => `${m} minutes on foot from Kamakura Station.` },
  },
} as const;

/** トップの How to Book. の4つ（題は上と同じ言葉） */
export const bookingStepText = {
  ja: ['カレンダーで空いている日を選び、車両を決めます。', '乗る人の名前と連絡先を入れます。', 'オンラインで支払います。', '予約が確定します。'],
  en: ['Pick an open date in the calendar and choose your bike.', "Enter the rider's name and contact details.", 'Pay online.', 'Your booking is confirmed.'],
} as const;
