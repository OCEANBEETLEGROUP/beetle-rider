/**
 * 交通ルールの図の道具（12/23・W126〜W130・W136）。上から見た道を、同じ寸法と同じ色で描く。
 *   色は SVG の中だけ（C11）。使う所は <svg data-sign-colors>（RuleFig.astro）だけ。
 *   日本は左側通行: 上（北）へ進む車線は道の左半分・右（東）へ進む車線は横の道の上半分。
 *   信号は実物の並び（左から青・黄・赤）。読む人に正面を向けて置く（回さない）＝点線の先の信号が、その人の見る信号。
 */
export const C = {
  road: '#50555C', walk: '#C3C8CD', block: '#E9EBED', curb: '#9BA2A9', white: '#FFFFFF', bike: '#1F74D1',
  ok: '#0B9A4A', ng: '#D5152A', ink: '#14171A', car: '#DDE1E5', glass: '#7F8891', vest: '#FFB000', skin: '#2A2E33',
  sigG: '#14C274', sigY: '#FFC21A', sigR: '#FF2B3D', offG: '#1E4636', offY: '#51451B', offR: '#552329',
} as const;
const r = (n: number) => Math.round(n * 10) / 10;
const rect = (x: number, y: number, w: number, h: number, f: string, x2 = '') => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="${f}" ${x2}/>`;
export type Dir = 'n' | 'e' | 's' | 'w';
const DEG: Record<Dir, number> = { n: 0, e: 90, s: 180, w: 270 };

/** 乗っている人（上から見た形・前が上）。長さ 58・幅 28 */
export const rider = (x: number, y: number, d: Dir | number = 'n', s = 1) => `<g transform="translate(${r(x)} ${r(y)}) rotate(${typeof d === 'number' ? d : DEG[d]}) scale(${s})">`
  + `<rect x="-6.5" y="-32" width="13" height="64" rx="6.5" fill="${C.white}"/>`
  + `<rect x="-4" y="-29.500" width="8" height="19" rx="4" fill="${C.ink}"/><rect x="-4" y="10.500" width="8" height="19" rx="4" fill="${C.ink}"/>`
  + `<path d="M-14 -11.500H14" stroke="${C.white}" stroke-width="8" stroke-linecap="round"/><path d="M-14 -11.500H14" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`
  + `<path d="M-12.500 -11C-15 -3 -13 7 -8 10.500H8C13 7 15 -3 12.500 -11L7.500 -9C8 -5 7 -4 5 -4H-5C-7 -4 -8 -5 -7.500 -9Z" fill="${C.vest}" stroke="${C.white}" stroke-width="2" stroke-linejoin="round" paint-order="stroke"/>`
  + `<circle cy="0" r="7.500" fill="${C.ink}"/><path d="M-5 -3.500A6 6 0 0 1 5 -3.500" fill="none" stroke="${C.vest}" stroke-width="2.200" stroke-linecap="round"/></g>`;

/** 歩いている人（上から見た形ではなく、信号と同じ立ち姿の印。1つの形） */
const manWalk = 'M0 -11.500a3.300 3.300 0 1 0 .01 0ZM-1.500 -4.300 L3 -4 L6.300 .6 L4.800 1.900 L1.900 -.6 L1.300 3 L4.300 7 L5 12.500 L2.500 12.800 L1.700 8.300 L-1.300 5.300 L-3.200 9 L-6 12.600 L-8 11 L-5.300 7.300 L-3.700 1.500 L-3.400 -.8 L-5.200 1 L-5.600 4 L-7.500 3.700 L-7 -.2 Z';
const manStand = 'M0 -11.500a3.300 3.300 0 1 0 .01 0ZM-4.200 -4.300H4.200Q5.400 -4.300 5.400 -3V4.500H3.500V12.500H.6V5.500H-.6V12.500H-3.500V4.500H-5.400V-3Q-5.400 -4.300 -4.200 -4.300Z';
export const walker = (x: number, y: number, s = 1.6, stand = false, f: string = C.ink) => `<path d="${stand ? manStand : manWalk}" transform="translate(${r(x)} ${r(y)}) scale(${s})" fill="${f}" stroke="${C.white}" stroke-width="2.400" stroke-linejoin="round" paint-order="stroke"/>`;

/** 車（上から・前が上） */
export const car = (x: number, y: number, d: Dir = 'n', s = 1) => `<g transform="translate(${r(x)} ${r(y)}) rotate(${DEG[d]}) scale(${s})"><rect x="-15" y="-31" width="30" height="62" rx="7" fill="${C.car}"/><path d="M-11.500 -13Q0 -18 11.500 -13L9.500 -4H-9.500Z" fill="${C.glass}"/><path d="M-9.500 17H9.500L11 23Q0 26 -11 23Z" fill="${C.glass}"/></g>`;

/** 車の信号（横・左から青・黄・赤）。x,y は真ん中 */
export const sigCar = (x: number, y: number, lit: 'g' | 'y' | 'r', s = 1) => {
  const on = { g: [C.sigG, C.offY, C.offR], y: [C.offG, C.sigY, C.offR], r: [C.offG, C.offY, C.sigR] }[lit];
  const i = 'gyr'.indexOf(lit);
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><rect x="-52" y="-19" width="104" height="38" rx="19" fill="${C.ink}" stroke="${C.white}" stroke-width="3"/>`
    + [-32, 0, 32].map((cx, k) => `<circle cx="${cx}" r="13" fill="${on[k]}"/>`).join('') + `<circle cx="${[-32, 0, 32][i]}" r="13" fill="none" stroke="${C.white}" stroke-width="2.500"/></g>`;
};
/** 歩行者用の信号（縦・上が赤で止まっている人・下が青で歩いている人） */
export const sigPed = (x: number, y: number, lit: 'g' | 'r', s = 1) => `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><rect x="-21" y="-39" width="42" height="78" rx="4" fill="${C.ink}" stroke="${C.white}" stroke-width="3"/>`
  + `<rect x="-16" y="-34" width="32" height="32" fill="${lit === 'r' ? C.sigR : C.offR}"/><path d="${manStand}" transform="translate(0 -18)" fill="${lit === 'r' ? C.white : '#7A4A50'}"/>`
  + `<rect x="-16" y="2" width="32" height="32" fill="${lit === 'g' ? C.sigG : C.offG}"/><path d="${manWalk}" transform="translate(0 18)" fill="${lit === 'g' ? C.white : '#4B6E5F'}"/></g>`;
/** 「歩行者・自転車専用」の札（実物は白い板に青い字） */
export const plate = (x: number, y: number, s = 1) => `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><rect x="-41" y="-22" width="82" height="44" fill="${C.white}" stroke="${C.bike}" stroke-width="2"/><g fill="${C.bike}" font-family="'Hiragino Sans','Noto Sans JP',sans-serif" font-weight="700" font-size="14.500" text-anchor="middle"><text y="-3.500">歩行者・</text><text y="14">自転車専用</text></g></g>`;

/** 進む矢印（折れ線の点の列）。白い縁つき。dash＝これから進む所 */
export const arrow = (pts: [number, number][], f: string = C.ok, o: { w?: number; dash?: boolean; head?: boolean; d?: string } = {}) => {
  const w = o.w ?? 9, h = w * 1.75;
  const [ax, ay] = pts[pts.length - 2], [bx, by] = pts[pts.length - 1];
  const a = Math.atan2(by - ay, bx - ax), L = Math.hypot(bx - ax, by - ay);
  const ex = bx - Math.cos(a) * Math.min(h, L), ey = by - Math.sin(a) * Math.min(h, L);
  const body = o.d ?? 'M' + [...pts.slice(0, -1), [ex, ey]].map(([x, y]) => `${r(x)} ${r(y)}`).join('L');
  const tri = `<path d="M0 0L${r(-h * 1.15)} ${r(-h * .82)}V${r(h * .82)}Z" transform="translate(${r(bx)} ${r(by)}) rotate(${r((a * 180) / Math.PI)})" fill="${f}" stroke="${C.white}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/>`;
  return `<path d="${body}" fill="none" stroke="${C.white}" stroke-width="${w + 5}" stroke-linejoin="round"/>${tri}<path d="${body}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" ${o.dash ? `stroke-dasharray="${w * 1.3} ${w * .8}"` : ''}/>`;
};
/** 見る信号への点線 */
export const look = (x1: number, y1: number, x2: number, y2: number) => `<path d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 11"/><path d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}" stroke="${C.sigY}" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="0 11"/>`;
/** 順番の番号 */
export const num = (x: number, y: number, n: number | string, f: string = C.ok) => `<g transform="translate(${r(x)} ${r(y)})"><circle r="15" fill="${f}" stroke="${C.white}" stroke-width="3"/><text y="7" text-anchor="middle" fill="${C.white}" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="21">${n}</text></g>`;
/** 正しい（緑）・だめ（赤） */
export const good = (x: number, y: number, s = 1) => `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><circle r="16" fill="${C.ok}" stroke="${C.white}" stroke-width="3"/><path d="M-7.500 .5L-2 6L8 -5.500" fill="none" stroke="${C.white}" stroke-width="4.500" stroke-linecap="square"/></g>`;
export const bad = (x: number, y: number, s = 1) => `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><circle r="16" fill="${C.ng}" stroke="${C.white}" stroke-width="3"/><path d="M-6 -6L6 6M6 -6L-6 6" fill="none" stroke="${C.white}" stroke-width="4.500" stroke-linecap="square"/></g>`;

/** 路面の矢印（白いペンキ・進む向きは上） l＝左折だけ・r＝右折だけ・s＝まっすぐ・sl＝まっすぐと左 */
export const lane = (x: number, y: number, t: 'l' | 'r' | 's' | 'sl', s = 1) => {
  const f = `fill="${C.white}"`;
  const up = `<path d="M-2.500 22V-10H-8L0 -24L8 -10H2.500V22Z" ${f}/>`;
  const side = `<path d="M2.500 22H-2.500V-12H3V-18.500L15 -9.500L3 -.5V-7H2.500Z" ${f}/>`;
  const sl = `<path d="M-2.500 22V6H-8V11L-16 3L-8 -5V0H-2.500V-10H-8L0 -24L8 -10H2.500V22Z" ${f}/>`;
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${s})">${t === 's' ? up : t === 'sl' ? sl : t === 'r' ? side : `<g transform="scale(-1 1)">${side}</g>`}</g>`;
};

export type Cross = { sw?: number; W: number; H: number; vx: number; vn: number; vs: number; hy: number; he: number; hw: number; lw: number; t?: boolean; arrows?: ('l' | 'r' | 's' | 'sl')[] };
const CW = 26, GAP = 6;
/** 交差点の寸法（図の中で使う場所） */
export const geo = (c: Cross) => {
  const vm = c.vx + c.vn * c.lw, vr = vm + c.vs * c.lw, hm = c.hy + c.he * c.lw, hb = hm + c.hw * c.lw;
  const stopY = hb + GAP + CW + 8;   // 上へ進む車線の停止線（上の端）
  return { vl: c.vx, vm, vr, ht: c.hy, hm, hb, stopY,
    /** 車線 i（左から 0）の真ん中 */ laneX: (i: number) => c.vx + (i + .5) * c.lw,
    /** いちばん左の端を走る人の x */ edgeX: c.vx + 17, /** 右へ進む車線の左の端（上の端）を走る人の y */ edgeY: c.hy + 17 };
};
/** 道の角は直角。横断歩道・停止線・車線の線・中央の線 */
export const cross = (c: Cross) => {
  const g = geo(c), { W, H, lw } = c, SW = c.sw ?? 26, o: string[] = [];
  const zebraH = (x0: number, x1: number, y: number) => { let s = ''; for (let x = x0 + 4; x + 7 <= x1 - 2; x += 14) s += rect(x, y, 7, CW, C.white); return s; };
  const zebraV = (y0: number, y1: number, x: number) => { let s = ''; for (let y = y0 + 4; y + 7 <= y1 - 2; y += 14) s += rect(x, y, CW, 7, C.white); return s; };
  o.push(rect(0, 0, W, H, C.block));
  // 歩道（グレー）→ 車道
  o.push(rect(g.vl - SW, c.t ? g.ht - SW : 0, g.vr - g.vl + SW * 2, H, C.walk), rect(0, g.ht - SW, W, g.hb - g.ht + SW * 2, C.walk));
  o.push(rect(g.vl, c.t ? g.ht : 0, g.vr - g.vl, H, C.road), rect(0, g.ht, W, g.hb - g.ht, C.road));
  const near = g.hb + GAP, far = g.ht - GAP - CW, west = g.vl - GAP - CW, east = g.vr + GAP;
  o.push(zebraH(g.vl, g.vr, near), zebraV(g.ht, g.hb, west), zebraV(g.ht, g.hb, east));
  if (!c.t) o.push(zebraH(g.vl, g.vr, far));
  // 停止線: 進む側の車線だけ
  o.push(rect(g.vl, g.stopY, g.vm - g.vl - 2, 6, C.white), rect(west - 14, g.ht, 6, g.hm - g.ht - 2, C.white), rect(east + CW + 8, g.hm + 2, 6, g.hb - g.hm - 2, C.white));
  if (!c.t) o.push(rect(g.vm + 2, far - 14, g.vr - g.vm - 2, 6, C.white));
  // 中央の線（実線）
  o.push(rect(g.vm - 1.5, g.stopY, 3, H - g.stopY, C.white), rect(0, g.hm - 1.5, west - 8, 3, C.white), rect(east + CW + 8, g.hm - 1.5, W, 3, C.white));
  if (!c.t) o.push(rect(g.vm - 1.5, 0, 3, far - 8, C.white));
  // 車線の線（交差点の前は実線・その先は点線）
  const vline = (x: number, y0: number, y1: number, solid = 0) => { if (solid) o.push(rect(x - 1, y0, 2, Math.min(solid, y1 - y0), C.white)); for (let y = y0 + solid + (solid ? 8 : 0); y < y1; y += 22) o.push(rect(x - 1, y, 2, Math.min(12, y1 - y), C.white)); };
  const hline = (y: number, x0: number, x1: number) => { for (let x = x0; x < x1; x += 22) o.push(rect(x, y - 1, Math.min(12, x1 - x), 2, C.white)); };
  for (let i = 1; i < c.vn; i++) { vline(g.vl + i * lw, g.stopY + 6, H, 74); if (!c.t) vline(g.vl + i * lw, 0, far - 8); }
  for (let i = 1; i < c.vs; i++) { vline(g.vm + i * lw, g.stopY + 6, H); if (!c.t) vline(g.vm + i * lw, 0, far - 8); }
  for (let i = 1; i < c.he; i++) { hline(g.ht + i * lw, 0, west - 8); hline(g.ht + i * lw, east + CW + 8, W); }
  for (let i = 1; i < c.hw; i++) { hline(g.hm + i * lw, 0, west - 8); hline(g.hm + i * lw, east + CW + 8, W); }
  (c.arrows ?? []).forEach((a, i) => o.push(lane(g.laneX(i), g.stopY + 104, a, .95)));
  return o.join('');
};

/** 二段階の標識（青い丸・白い矢印）と、小回りの標識（赤い輪と斜めの帯・青い矢印）。道路標識令 327の8・327の9 の形 */
const genArrows = (f: string) => `<path d="M-23 24V-6H-31L-19.500 -24L-8 -6H-16V24Z" fill="${f}"/><path d="M-14 -31H14V-39L33 -27L14 -15V-23H-14Z" fill="${f}"/><text x="11" y="21" text-anchor="middle" font-family="'Hiragino Sans','Noto Sans JP',sans-serif" font-weight="700" font-size="23" fill="${f}">原付</text>`;
export const signTwo = (x: number, y: number, s = 1) => `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><circle r="52" fill="${C.white}" stroke="${C.curb}" stroke-width="1"/><circle r="48" fill="${C.bike}"/>${genArrows(C.white)}</g>`;
export const signSmall = (x: number, y: number, s = 1) => `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><circle r="52" fill="${C.white}" stroke="${C.curb}" stroke-width="1"/><circle r="43" fill="${C.white}" stroke="${C.ng}" stroke-width="11"/><path d="M-29 -29L29 29" stroke="${C.ng}" stroke-width="10"/><g transform="scale(.82)">${genArrows(C.bike)}</g></g>`;
