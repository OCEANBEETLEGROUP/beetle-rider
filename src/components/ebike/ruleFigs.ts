/**
 * 交通ルールの図（12/23・W126〜W130・W136）。どれも viewBox 400×360・上から見た道。道具と色は roadArt.ts。
 *   sig-go／sig-stop／sig-both ＝ルール1／pos-none／pos-eb／pos-mo ＝ルール2・3
 *   eb-1・eb-2・eb-3（どの交差点でも二段階）／eb-ng（斜めに曲がらない）／eb-t（T字路）＝ E-BIKE
 *   mo-right（普通の右折）／mo-two（二段階になる道）／mo-t（T字路）＝ E-MOPED
 * 🔴 直すときは 1 枚ずつ拡大して見る: 乗り物が道の左側にいる・進む向き・見る信号の色・停止線の手前で止まっている
 */
import { C, signTwo, signSmall, cross, geo, rider, walker, car, sigCar, sigPed, plate, arrow, look, num, good, bad, type Cross } from './roadArt';

const W = 400, H = 360;

// ---------- ルール1: 交差点の手前。左の歩道に人・道の左の端に乗り物・向こうに信号 ----------
const S: Cross = { W, H, vx: 152, vn: 1, vs: 1, hy: 100, he: 1, hw: 1, lw: 54, sw: 38 };
const sig = (carLit: 'g' | 'r', pedLit: 'g' | 'r', mode: 'go' | 'stop' | 'ped', tag = false) => {
  const g = geo(S), x = g.edgeX + 5, y = g.stopY + 46, wx = g.vl - 19, o = [cross(S)];
  o.push(sigPed(mode === 'ped' ? 62 : 68, 58, pedLit, 1.25), sigCar(258, 42, carLit, 1.35));
  if (tag) o.push(plate(62, 134, 1.08));   // E-MOPED: 札が付いていても見ない
  // 歩道の人（歩行者の信号どおり）
  if (mode === 'stop') o.push(arrow([[wx, g.stopY + 6], [wx, g.ht - 8]], C.ok, { w: 6 }));
  if (mode !== 'ped') o.push(walker(wx, g.stopY + 38, 1.7, pedLit === 'r'));
  if (mode === 'stop') {
    o.push(look(x + 12, y - 40, 236, 78), rider(x, y, 'n', 1.05), `<rect x="${g.vl + 2}" y="${g.stopY - 1}" width="50" height="8" fill="${C.ng}"/>`, bad(x, g.stopY - 24, 1.1));
  } else {
    if (mode === 'go') o.push(look(x + 14, y - 30, 236, 78));
    else o.push(plate(62, 134, 1.08), look(x - 12, y - 24, 104, 170));
    o.push(arrow([[x, y - 36], [x, g.ht - 12]], C.ok), rider(x, y, 'n', 1.05), good(x + 42, y));
  }
  return o.join('');
};

// ---------- ルール2・3: 走る位置。まっすぐの道（左から 歩道・（青い帯）・車道・反対の車道・歩道） ----------
// W168（12/23 夜）: 図を全部同じ大きさ（3列）にするため、正しい位置（none）と だめな位置（ng）を2枚に分けた
const pos = (mode: 'none' | 'ng' | 'eb' | 'mo', en: boolean) => {
  const blue = mode === 'eb' || mode === 'mo';
  const x0 = 78, xb = blue ? 124 : x0, xm = blue ? 212 : 196, xr = 322, o: string[] = [];
  const R = (x: number, y: number, w: number, h: number, f: string) => o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`);
  R(0, 0, W, H, C.block); R(20, 0, 58, H, C.walk); R(xr, 0, 58, H, C.walk); R(x0, 0, xr - x0, H, C.road);
  if (blue) { R(x0, 0, xb - x0, H, C.bike); R(xb - 1.5, 0, 3, H, C.white); }
  for (let y = 6; y < H; y += 34) R(xm - 1.5, y, 3, 20, C.white);
  const word = (x: number, s: string, y = 180) => o.push(`<g transform="translate(${x} ${y})"><text ${en ? 'transform="rotate(-90)" y="6"' : 'writing-mode="vertical-rl" y="0"'} text-anchor="middle" font-family="${en ? "'Barlow Condensed'" : "'Hiragino Sans','Noto Sans JP'"},sans-serif" font-weight="700" font-size="${en ? 19 : 17}" letter-spacing="${en ? 1.5 : 3}" fill="${C.ink}">${s}</text></g>`);
  word(351, en ? 'SIDEWALK' : '歩道', 110); word(49, en ? 'SIDEWALK' : '歩道', 110);
  if (blue) '自転車専用'.split('').forEach((ch, i) => o.push(`<text x="${(x0 + xb) / 2 - .5}" y="${40 + i * 25}" text-anchor="middle" font-family="'Hiragino Sans','Noto Sans JP',sans-serif" font-weight="700" font-size="22" fill="${C.white}">${ch}</text>`));
  // 反対から来る車
  const lx = mode === 'mo' ? xb + 27 : blue ? (x0 + xb) / 2 : x0 + 20, ox = xr - 34;
  o.push(car(xm + 38, 74, 's', 1.2));
  // 正しい位置（緑）
  if (mode !== 'ng') o.push(arrow([[lx, 236], [lx, mode === 'eb' ? 176 : 60]], C.ok), rider(lx, 272, 'n', 1.12), good(lx, 330));
  if (mode === 'none') return o.join('');
  // だめな位置（赤）: 歩道・（E-MOPED は青い帯）・逆走
  o.push(rider(49, 236, 'n', .98), bad(49, 292));
  if (mode === 'mo') o.push(rider((x0 + xb) / 2, 236, 'n', .98), bad((x0 + xb) / 2, 292));
  o.push(arrow([[ox, 236], [ox, 176]], C.ng, { w: 7 }), rider(ox, 272, 'n', .98), bad(ox, 330));
  return o.join('');
};

// ---------- 右折（どれも北へ進んで東へ曲がる） ----------
const A: Cross = { W, H, vx: 96, vn: 1, vs: 1, hy: 104, he: 1, hw: 1, lw: 50 };
const eb = (step: 1 | 2 | 3) => {
  const g = geo(A), x = g.edgeX, y = g.edgeY, y0 = g.stopY + 42, o = [cross(A)];
  if (step === 1) {
    o.push(look(x + 12, y0 - 36, 158, 66), arrow([[x, y0 - 34], [x, y + 2]]), sigCar(g.vm + 12, 40, 'g', 1.3), rider(x, y0, 'n', 1.05), num(x + 38, y0, 1));
  } else if (step === 2) {
    // ① で通って来た道（点線）→ 向こうの角（乗り物のすぐ下）まで上向き。角の手前で右へ曲がるように見せない
    o.push(`<path d="M${x} ${y0 + 34}V${y + 62}" stroke="${C.white}" stroke-width="12"/><path d="M${x} ${y0 + 34}V${y + 62}" stroke="${C.ok}" stroke-width="7" stroke-dasharray="9 6"/>`);
    o.push(arrow([[x, y + 64], [x, y + 24]], C.ok, { w: 7 }));
    o.push(look(x + 48, y - 6, 276, 66), sigCar(318, 40, 'r', 1.3), rider(x + 6, y, 'e', 1.05), `<rect x="${x + 44}" y="${g.ht + 2}" width="8" height="${A.lw - 8}" fill="${C.ng}"/>`, num(g.vl - 24, y, 2));
  } else {
    o.push(look(x + 44, y - 6, 276, 66), arrow([[x + 40, y], [372, y]]), sigCar(318, 40, 'g', 1.3), rider(x + 6, y, 'e', 1.05), num(g.vl - 24, y, 3));
  }
  return o.join('');
};
const ebNg = () => {
  const B: Cross = { ...A, vx: 96, vn: 2, lw: 42, arrows: ['sl', 'r'] };
  const g = geo(B), x = g.laneX(1), y0 = g.stopY + 42, ey = g.ht + 21, o = [cross(B)];
  o.push(arrow([[x + 60, ey], [364, ey]], C.ng, { d: `M${x} ${y0 - 34}V${g.hb}Q${x} ${ey} ${x + 74} ${ey}H344` }));
  o.push(sigCar(g.vm, 38, 'g', 1.2), rider(x, y0, 'n', 1.05), bad(x + 30, g.hm + 2, 1.5));
  return o.join('');
};
const T: Cross = { W, H, vx: 104, vn: 2, vs: 1, hy: 96, he: 1, hw: 1, lw: 46, t: true, arrows: ['l', 'r'] };
const ebT = () => {
  const g = geo(T), x = g.edgeX - 2, y = g.edgeY, y0 = g.stopY + 46, o = [cross(T)];
  o.push(arrow([[x, y0 - 34], [x, y + 34]]), arrow([[x + 40, y], [372, y]]));
  o.push(look(x + 12, y0 - 36, 188, 60), look(x + 46, y - 6, 296, 58), sigCar(188, 36, 'g', 1.05), sigCar(336, 36, 'g', 1.05), num(114, 36, 1), num(262, 36, 3), rider(x, y0, 'n', 1.05), rider(x + 6, y, 'e', 1.05));
  o.push(num(g.vl - 24, y0, 1), num(g.vl - 24, y, 2), num(306, y, 3));
  return o.join('');
};
const moRight = () => {
  const B: Cross = { ...A, vx: 96, vn: 2, lw: 42, arrows: ['sl', 'r'] };
  const g = geo(B), x = g.laneX(1), y0 = g.stopY + 42, ey = g.ht + 21, o = [cross(B)];
  o.push(look(x + 16, y0 - 30, 206, 62), arrow([[x + 60, ey], [364, ey]], C.ok, { d: `M${x} ${y0 - 34}V${g.hb}Q${x} ${ey} ${x + 74} ${ey}H344` }));
  o.push(sigCar(g.vm + 10, 38, 'g', 1.2), rider(x, y0, 'n', 1.05), good(x + 36, y0 + 40));
  return o.join('');
};
const moTwo = () => {
  const B: Cross = { W, H, vx: 58, vn: 3, vs: 2, hy: 100, he: 1, hw: 1, lw: 38, arrows: ['sl', 's', 'r'] };
  const g = geo(B), x = g.edgeX - 1, y = g.edgeY, y0 = g.stopY + 46, o = [cross(B)];
  o.push(arrow([[x, y0 - 34], [x, y + 34]]), arrow([[x + 40, y], [378, y]]));
  o.push(look(x + 12, y0 - 36, 156, 60), look(x + 46, y - 6, 300, 58), sigCar(156, 36, 'g', 1.05), sigCar(336, 36, 'g', 1.05), num(82, 36, 1), num(262, 36, 3), rider(x, y0, 'n', 1.05), rider(x + 6, y, 'e', 1.05), signTwo(336, 288, 1.05));
  o.push(num(g.vl - 22, y0, 1), num(g.vl - 22, y, 2), num(326, y, 3));
  return o.join('');
};
// W168: 二段階右折を E-BIKE と同じ 1・2・3 の3枚に分けた（片側3車線・青い標識つき）
const moStep = (step: 1 | 2 | 3) => {
  const B: Cross = { W, H, vx: 58, vn: 3, vs: 2, hy: 100, he: 1, hw: 1, lw: 38, arrows: ['sl', 's', 'r'] };
  const g = geo(B), x = g.edgeX - 1, y = g.edgeY, y0 = g.stopY + 46, o = [cross(B), signTwo(336, 288, 1.05)];
  if (step === 1) o.push(look(x + 12, y0 - 36, 156, 62), arrow([[x, y0 - 34], [x, y + 2]]), sigCar(170, 38, 'g', 1.2), rider(x, y0, 'n', 1.05), num(g.vl - 22, y0, 1));
  else if (step === 2) {
    o.push(`<path d="M${x} ${y0 + 34}V${y + 62}" stroke="${C.white}" stroke-width="12"/><path d="M${x} ${y0 + 34}V${y + 62}" stroke="${C.ok}" stroke-width="7" stroke-dasharray="9 6"/>`);
    o.push(arrow([[x, y + 64], [x, y + 24]], C.ok, { w: 7 }), look(x + 48, y - 6, 290, 62), sigCar(322, 38, 'r', 1.2), rider(x + 6, y, 'e', 1.05), `<rect x="${x + 44}" y="${g.ht + 2}" width="8" height="${B.lw - 6}" fill="${C.ng}"/>`, num(g.vl - 22, y, 2));
  } else o.push(look(x + 44, y - 6, 290, 62), arrow([[x + 40, y], [378, y]]), sigCar(322, 38, 'g', 1.2), rider(x + 6, y, 'e', 1.05), num(g.vl - 22, y, 3));
  return o.join('');
};
// 信号のない交差点（E-BIKE）: 通る道は同じ
const ebNo = () => {
  const g = geo(A), x = g.edgeX, y = g.edgeY, y0 = g.stopY + 42, o = [cross(A)];
  o.push(arrow([[x, y0 - 34], [x, y + 36]]), arrow([[x + 40, y], [372, y]]), rider(x, y0, 'n', 1.05), rider(x + 6, y, 'e', 1.05), num(x + 38, y0, 1), num(g.vl - 24, y, 2));
  return o.join('');
};
const moT = () => {
  const g = geo(T), x = g.laneX(1), y0 = g.stopY + 46, ey = g.edgeY + 5, o = [cross(T)];
  o.push(look(x + 16, y0 - 30, 206, 58), arrow([[x + 60, ey], [368, ey]], C.ok, { d: `M${x} ${y0 - 34}V${g.hb}Q${x} ${ey} ${x + 74} ${ey}H352` }));
  o.push(sigCar(g.vm + 6, 36, 'g', 1.05), rider(x, y0, 'n', 1.05), good(x + 36, y0 + 36));
  return o.join('');
};

// 標識2つ: 青い丸＝二段階で曲がる／赤い輪と斜めの帯＝二段階をしない（ふつうに右折）
const moSign = () => {
  const o = [`<rect width="${W}" height="${H}" fill="${C.block}"/><rect x="0" y="196" width="${W}" height="164" fill="${C.road}"/><rect x="198.500" y="0" width="3" height="${H}" fill="${C.white}"/>`];
  o.push(signTwo(100, 98, 1.45), signSmall(300, 98, 1.45));
  o.push(arrow([[52, 338], [52, 246]]), arrow([[78, 226], [172, 226]]), num(52, 226, 2, C.ok));
  o.push(arrow([[300, 232], [368, 232]], C.ok, { d: 'M252 338V286Q252 232 306 232H352' }));
  return o.join('');
};

export type FigName = 'sig-mo' | 'pos-ng' | 'eb-no' | 'mo-1' | 'mo-2' | 'mo-3' | 'sig-go' | 'sig-stop' | 'sig-both' | 'pos-none' | 'pos-eb' | 'pos-mo' | 'eb-1' | 'eb-2' | 'eb-3' | 'eb-ng' | 'eb-t' | 'mo-right' | 'mo-two' | 'mo-t' | 'mo-sign';
export const FIGS: Record<FigName, (en: boolean) => string> = {
  'sig-go': () => sig('g', 'r', 'go'), 'sig-stop': () => sig('r', 'g', 'stop'), 'sig-both': () => sig('r', 'g', 'ped'),
  'pos-none': (en) => pos('none', en), 'pos-eb': (en) => pos('eb', en), 'pos-mo': (en) => pos('mo', en),
  'eb-1': () => eb(1), 'eb-2': () => eb(2), 'eb-3': () => eb(3), 'eb-ng': ebNg, 'eb-t': ebT,
  'sig-mo': () => sig('r', 'g', 'stop', true), 'pos-ng': (en) => pos('ng', en), 'eb-no': ebNo, 'mo-1': () => moStep(1), 'mo-2': () => moStep(2), 'mo-3': () => moStep(3),
  'mo-right': moRight, 'mo-two': moTwo, 'mo-t': moT, 'mo-sign': moSign,
};
export const VIEW = `0 0 ${W} ${H}`;
