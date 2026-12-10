/**
 * 地図＝帯の「赤い線を引く」動き（7回目・2026-12-09・road の係）。トップ（HomeAccess.astro）と ACCESS（AccessMap.astro）の台本が使う。
 * 見本 ~/brdesign_work/r7/proto/final/kit.js の drawRoute・fracNear・ringAt を写した（setInterval・回しっぱなしの rAF は使わない＝1回引いたら止まる）。
 * ・赤い線 .m-main は pathLength="1"。stroke-dasharray を「0 始まり 長さ 1」で入れて、始まり（0〜1）から鎌倉（1）まで伸ばす
 * ・🔴 dash の線に vector-effect を付けない（mapband.css）。値は割合（0〜1）で入れる
 * ・動きを減らす設定・段 0 は still()＝すぐ描き終えた形。撮るとき（document の br:finish）は finish() で描き終えた形
 */
type St = { tok: number; raf: number; t: number; from: number };
const ST = new WeakMap<SVGSVGElement, St>();
const st = (svg: SVGSVGElement): St => {
  let s = ST.get(svg);
  if (!s) { s = { tok: 0, raf: 0, t: 0, from: 0 }; ST.set(svg, s); }
  return s;
};

/** 動きを減らす設定・段 0（data-motion="0"） */
export const still = (): boolean =>
  (!!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
  document.documentElement.getAttribute('data-motion') === '0';

/** 線の上で (x, y) にいちばん近い所の割合（0〜1） */
export function fracNear(path: SVGGeometryElement, x: number, y: number): number {
  try {
    const L = path.getTotalLength();
    let best = 0, bd = 1e9;
    for (let i = 0; i <= 120; i++) {
      const pt = path.getPointAtLength((L * i) / 120);
      const dd = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
      if (dd < bd) { bd = dd; best = i / 120; }
    }
    return best;
  } catch { return 0; }
}

/** 赤い輪を出す丸（data-o が id の物だけ .is-on） */
export function ringAt(svg: SVGSVGElement, id: string): void {
  svg.querySelectorAll('.app-o').forEach((o) => o.classList.toggle('is-on', o.getAttribute('data-o') === id));
}

const ease = (p: number) => 1 - Math.pow(1 - p, 3);

function setLine(svg: SVGSVGElement, from: number, cur: number): void {
  const main = svg.querySelector<SVGGeometryElement>('.m-main');
  if (!main) return;
  main.style.strokeDashoffset = '0';
  main.style.strokeDasharray = `0 ${from} ${Math.max(0.0001, cur - from)} 1`;
  const run = svg.querySelector<SVGCircleElement>('.app-map__run');
  if (run) {
    try {
      const pt = main.getPointAtLength(main.getTotalLength() * cur);
      run.setAttribute('cx', pt.x.toFixed(1));
      run.setAttribute('cy', pt.y.toFixed(1));
    } catch { /* 測れないときは動かさない */ }
  }
}

/** 隠して待つ（画面に入る前）: 始まりの所に長さ 0 の線 */
export function hideRoute(svg: SVGSVGElement, from = 0): void {
  const s = st(svg);
  s.from = from;
  setLine(svg, from, from);
}

/**
 * 赤い線を from（0〜1）から鎌倉まで ms ミリ秒で引く。wait があれば、その間は始まりの所で待つ（羽田: 京急の線を先に引く）。
 * ms が 0 か still() のときは、すぐ描き終えた形
 */
export function drawRoute(svg: SVGSVGElement, from: number, ms: number, wait = 0): void {
  const s = st(svg);
  s.tok++;
  const tok = s.tok;
  s.from = from;
  cancelAnimationFrame(s.raf);
  clearTimeout(s.t);
  svg.classList.remove('is-run', 'is-arrive');
  if (ms <= 0 || still()) { setLine(svg, from, 1); return; }
  setLine(svg, from, from);
  const go = () => {
    if (s.tok !== tok) return;
    svg.classList.add('is-run');
    const t0 = performance.now();
    const step = (now: number) => {
      if (s.tok !== tok) return;
      const p = Math.min(1, (now - t0) / ms);
      setLine(svg, from, from + (1 - from) * ease(p));
      if (p < 1) { s.raf = requestAnimationFrame(step); return; }
      svg.classList.remove('is-run');
      void svg.getBoundingClientRect();
      svg.classList.add('is-arrive');
    };
    s.raf = requestAnimationFrame(step);
  };
  if (wait > 0) s.t = window.setTimeout(go, wait); else go();
}

/** 描き終えた形にする（撮るとき・動きを止めるとき）。始まりの所はそのまま */
export function finish(svg: SVGSVGElement): void {
  const s = st(svg);
  s.tok++;
  cancelAnimationFrame(s.raf);
  clearTimeout(s.t);
  svg.classList.remove('is-run', 'is-arrive');
  setLine(svg, s.from, 1);
}

/**
 * 画面に入ったら1回引く（IntersectionObserver・4.5 割見えたとき）。動きを減らす設定・段 0・IO が無いときは最初から描き終えた形。
 * 撮るとき（br:finish）は描き終えた形。onFirst は1回目に引く前に呼ぶ（始まりの丸の輪を出すなど）
 */
export function drawOnView(svg: SVGSVGElement, getFrom: () => number, ms = 1300): void {
  let done = false;
  const end = () => { done = true; finish(svg); };
  document.addEventListener('br:finish', end);
  if (still() || !('IntersectionObserver' in window)) { setLine(svg, getFrom(), 1); return; }
  hideRoute(svg, getFrom());
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    if (done) return;
    drawRoute(svg, getFrom(), ms);
  }, { threshold: 0.45 });
  // 箱（帯）の高さが絵より低いので、絵の箱（親）を見る
  io.observe(svg.parentElement || svg);
}
