/**
 * 乗り方の写真の上に重ねる印（12/26・W292・W293）。写真は TAKE の 12/26 の8枚（public/assets/howto-2/・切り出しは ~/brdesign_work/1226guide/tools/prep_ai.py・AI できれいにした後の写真＝W294）。
 *   viewBox は写真と同じ形（400×360・ブレーキは 400×250）。印は数字と輪と矢印だけ＝言葉は入れない（29言語でそのまま使える）。言葉は下の HTML
 *   同じ印を A4 の紙でも使う（04_ASSETS/Assets/ebike_ride_guide/figs.json）。位置を直したら紙も作り直す
 */
const RED = '#C30E23';
const two = (d: string, w = 5) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${RED}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ring = (x: number, y: number, rx: number, ry = rx, rot = 0) => ['#fff', RED].map((c, i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${c}" stroke-width="${i ? 5 : 10}"/>`).join('');
const box = (x: number, y: number, w: number, h: number) => ['#fff', RED].map((c, i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${c}" stroke-width="${i ? 4 : 8}"/>`).join('');
const num = (x: number, y: number, n: number) => `<circle cx="${x}" cy="${y}" r="17" fill="${RED}" stroke="#fff" stroke-width="3.500"/><text x="${x}" y="${y + 8}" text-anchor="middle" fill="#fff" font-family="'Barlow Condensed','Arial Narrow',Arial,sans-serif" font-weight="800" font-size="24">${n}</text>`;
const tag = (x: number, y: number, s: string, on = false) => { const w = s.length * 14 + 22; return `<rect x="${x}" y="${y}" width="${w}" height="34" rx="4" fill="${on ? RED : '#0A0A0A'}" stroke="#fff" stroke-width="3"/><text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" fill="#fff" font-family="'Barlow Condensed','Arial Narrow',Arial,sans-serif" font-weight="800" font-size="24" letter-spacing="1">${s}</text>`; };

export type HowName = 'battery' | 'key' | 'power' | 'as1' | 'as2' | 'read' | 'switch' | 'key_off' | 'lock' | 'remote' | 'brake_l' | 'brake_r';
/** 写真の名前・形の高さ・重ねる印 */
export const HOW: Record<HowName, { img: string; h: number; art: string }> = {
  battery: { img: 'battery', h: 360, art: ring(127, 111, 30) },
  key: { img: 'key', h: 360, art: tag(14, 14, 'OFF') + tag(218, 14, 'ON', true) },
  power: { img: 'mon1', h: 360, art: box(26, 160, 46, 42) },
  as1: { img: 'mon1', h: 360, art: ring(120, 237, 21) },
  as2: { img: 'mon2', h: 360, art: box(38, 109, 46, 38) + ring(138, 230, 29, 22) },
  read: { img: 'mon1', h: 360, art: box(106, 150, 98, 43) + box(206, 114, 122, 72) + num(106, 150, 1) + num(328, 114, 2) },
  switch: { img: 'switch', h: 360, art: num(284, 52, 1) + num(276, 264, 2) + num(252, 324, 3) },
  key_off: { img: 'key_off', h: 360, art: tag(14, 14, 'OFF') + two('M70 236L34 292M34 292L38 264M34 292L60 280') },
  lock: { img: 'remote_lock', h: 360, art: ring(198, 181, 48, 40) },
  remote: { img: 'remote', h: 360, art: num(276, 101, 1) + num(276, 162, 2) + num(276, 224, 3) },
  brake_l: { img: 'brake_l', h: 250, art: ring(90, 34, 80, 26, 5) },
  brake_r: { img: 'brake_r', h: 250, art: ring(224, 70, 92, 26, -4) + two('M158 128C186 142 190 178 166 204M166 204L190 196M166 204L166 180') },
};
export const howSrc = (img: string, w: 480 | 960) => `/assets/howto-2/${img}-${w}.webp`;

/** 制限速度の標識（30）。色は標識の色 */
export const SIGN30 = `<rect width="400" height="360" fill="#EFEBE3"/><circle cx="200" cy="180" r="132" fill="#fff"/><circle cx="200" cy="180" r="113" fill="none" stroke="#D5152A" stroke-width="34"/><text x="200" y="224" text-anchor="middle" fill="#12429B" font-family="'Barlow Condensed','Arial Narrow',Arial,sans-serif" font-weight="800" font-size="128">30</text>`;
/** 横から見た乗り物（右向き）。止まる側のタイヤだけ赤。左の札＝後ろ・右の札＝前 と同じ並び */
export const bikeSide = (front: boolean) => { const w = (x: number, on: boolean) => `<circle cx="${x}" cy="46" r="15" fill="${on ? RED : 'none'}" stroke="${on ? '#fff' : 'currentColor'}" stroke-width="${on ? 3 : 4}"/>${on ? `<circle cx="${x}" cy="46" r="4" fill="#fff"/>` : ''}`; return `<path d="M22 46L44 46L58 24L36 22L22 46M44 46L34 16M28 15H42M78 46L66 12L56 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${w(22, !front)}${w(78, front)}`; };
