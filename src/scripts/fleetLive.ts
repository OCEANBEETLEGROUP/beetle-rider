// W221: 管理画面で写真・スペックを変えたら、サイトを組み立て直さなくても出るように、開いたときに予約システムの一覧と見比べて、変わっていた車両だけ差し替える。
//   カード: [data-fleet="<slug>"][data-rev]（FleetTile）／ 車両のページ: 'fleet:vehicle' を投げる（ChopperDetailPage のスクリプトが写真送りとスペックを組み直す）
//   読めない・同じなら何もしない（組み立てたときのままの画面）。
import type { FleetVehicle } from '../lib/fleet';
import { BOOKING_BASE_URL } from '../lib/booking';

const T = document.getElementById('brT')!.dataset;   // 言葉は BaseLayout の #brT（ほかの言語のページでは訳した言葉）
export const frameText = (f: string) => (f === 'suspension' ? T.tSusp : T.tRigid) || '';

// W330（12/27 TAKE「期限決まってるのになんで？将来の予約はさせていいよね」）: 整備は「いつまで」を書くだけ。予約のボタンはいつも出す。終わった整備は札も1行も出さない
const day = (s: number) => {
  const l = document.documentElement.lang, d = new Date(s * 1000), o = { timeZone: 'Asia/Tokyo', day: 'numeric' } as const;
  return l === 'ja' ? new Intl.DateTimeFormat('ja-JP', { ...o, month: 'numeric' }).format(d) : new Intl.DateTimeFormat(l === 'en' ? 'en-US' : `${l}-u-nu-latn-ca-gregory`, { ...o, month: 'short' }).format(d);
};
/** 店の休みの日（data/closures.ts → Header の brClosed）なら、休みのあとの日にする（unix 秒） */
const openFrom = (s: number) => Math.floor(((window as unknown as { brClosed?: { open(t: number): number } }).brClosed?.open(s * 1000) ?? s * 1000) / 1000);
export function paintFix(root: ParentNode = document) {
  for (const e of root.querySelectorAll<HTMLElement>('[data-fix]')) {
    const u = Number(e.dataset.fix), on = u > Date.now() / 1000;
    e.hidden = !on;
    // 終わりが 0:00 なら最後の日は前の日。{f} は次の日。E18（12/28）: 予約の1行（after）は、次の日が店の休みなら休みのあとの日から（{d} はその前の日）
    if (!on) continue;
    const after = e.hasAttribute('data-fix-after'), next = u - 1 + 86400, first = after ? openFrom(next) : next;
    e.textContent = ((after ? T.tFixafter : T.tFix) || '').replace('{d}', day(first === next ? u - 1 : first - 86400)).replace('{f}', day(first));
  }
}
const setFix = (root: HTMLElement, v: FleetVehicle) => {
  for (const e of root.querySelectorAll<HTMLElement>('[data-fix]')) e.dataset.fix = String((v.status === 'maintenance' && v.broken_until) || '');
  paintFix(root);
};
paintFix();

async function run() {
  const cards = [...document.querySelectorAll<HTMLElement>('[data-fleet]')];
  const page = document.querySelector<HTMLElement>('[data-fleet-page]');
  if ((!cards.length && !page) || BOOKING_BASE_URL === 'bokun') return;
  let list: FleetVehicle[] = [];
  try { const d = await (await fetch(`${BOOKING_BASE_URL}/api/v2/fleet`)).json(); list = d?.ok ? d.vehicles : []; } catch { return; }
  if (!list.length) return;
  for (const c of cards) {
    const v = list.find((x) => x.slug === c.dataset.fleet);
    if (!v) { c.hidden = true; continue; }        // 管理画面で「非公開」にした車両
    setFix(c, v);
    if (v.rev === c.dataset.rev) continue;
    const text = (sel: string, s: string) => { const e = c.querySelector(sel); if (e) e.textContent = s; };
    text('.fl-n', v.name); text('.fl-base', v.base ?? ''); text('.fl-k', frameText(v.frame));
    const p = v.tall ?? v.photos[0], img = c.querySelector('img');
    if (p && img) {   // 読めた写真だけ差し替える（読めないときは組み立てたときの写真のまま。黒いカードにしない）
      const src = p.src[1]?.url ?? p.src[0].url, set = p.src.map((s) => `${s.url} ${s.w}w`).join(', '), t = new Image();
      t.onload = () => { img.srcset = set; img.src = src; img.alt = v.name; };
      t.src = src;
    }
    const pass = c.querySelector<HTMLElement>('[data-pass]'); if (pass) pass.hidden = !v.tandem_ok;
    c.dataset.rev = v.rev;
  }
  const mine = page && list.find((x) => x.slug === page.dataset.fleetPage);
  if (page && mine) setFix(page, mine);
  if (page && mine && mine.rev !== page.dataset.rev) document.dispatchEvent(new CustomEvent('fleet:vehicle', { detail: mine }));
}
if (document.readyState === 'complete') run(); else window.addEventListener('load', () => run(), { once: true });
