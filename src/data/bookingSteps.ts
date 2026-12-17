/**
 * 予約の流れの4つの段（d5・2026-12-18・W13・W23）。予約の画面（beetle-rider-booking の guest-ui/guest.js の steps）と同じ言葉・同じ数。
 * 予約の側の言葉が変わったら、ここを合わせる。部品は app/AppProgress.astro（線だけ・点けない）とトップの #how（AppSteps row）
 */
export const bookingSteps = {
  ja: ['日程と車両', '乗る人', '支払い', '完了'],
  en: ['Dates & bike', 'Riders', 'Payment', 'Done'],
} as const;

/** トップの How to Book. の4つ（題は上と同じ言葉） */
export const bookingStepText = {
  ja: ['カレンダーで空いている日を選び、車両を決めます。', '乗る人の名前と連絡先を入れます。', 'オンラインで支払います。', '予約が確定します。'],
  en: ['Pick an open date in the calendar and choose your bike.', "Enter the rider's name and contact details.", 'Pay online.', 'Your booking is confirmed.'],
} as const;
