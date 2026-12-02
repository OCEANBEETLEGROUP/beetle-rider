/**
 * OCEANBEETLE のグループのほかのサイト（2026-12-02・TAKE の直し G3・H7）
 *   ヘッダーの「OCEANBEETLE GROUP」（乗せると出る）・スマホのメニュー・フッターの列で同じ3つを出す（ここが1か所）。
 *   ・3つだけ（H7: オンラインストア・モーターサイクルセールス・カスタムパーツ。HOUND RACER と OCEANBEETLE USA の行は外した）
 *   ・行き先は前のヘッダーの3つと同じ（変えていない）
 *   ・何のサイトかの一言は、前のスマホのメニューと EC のメニューにある言葉（日本語）。英語は短い言い直し
 */
export const groupSites = [
  { href: 'https://oceanbeetle.ocnk.net/', label: 'Online Store', jp: 'ヘルメット・アパレル', en: 'Helmets & apparel' },
  { href: 'https://motorcycle.oceanbeetle.com/', label: 'Motorcycle Sales', jp: 'カスタムハーレー・中古車の販売', en: 'Custom Harleys & used bikes' },
  { href: 'https://www.houndracer.com/', label: 'Custom Parts', jp: 'ハーレー用パーツ / HOUND RACER', en: 'Harley parts by HOUND RACER' },
] as const;
