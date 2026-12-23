// W221: 管理画面で写真・スペックを変えたら、サイトを組み立て直さなくても出るように、開いたときに予約システムの一覧と見比べて、変わっていた車両だけ差し替える。
//   カード: [data-fleet="<slug>"][data-rev]（FleetTile）／ 車両のページ: 'fleet:vehicle' を投げる（ChopperDetailPage のスクリプトが写真送りとスペックを組み直す）
//   読めない・同じなら何もしない（組み立てたときのままの画面）。
import type { FleetVehicle } from '../lib/fleet';
import { BOOKING_BASE_URL } from '../lib/booking';

const T = document.getElementById('brT')!.dataset;   // 言葉は BaseLayout の #brT（ほかの言語のページでは訳した言葉）
export const frameText = (f: string) => (f === 'suspension' ? T.tSusp : T.tRigid) || '';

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
    if (v.rev === c.dataset.rev) continue;
    const text = (sel: string, s: string) => { const e = c.querySelector(sel); if (e) e.textContent = s; };
    text('.fl-n', v.name); text('.fl-base', v.base ?? ''); text('.fl-k', frameText(v.frame));
    const p = v.tall ?? v.photos[0], img = c.querySelector('img');
    if (p && img) {   // 読めた写真だけ差し替える（読めないときは組み立てたときの写真のまま。黒いカードにしない）
      const src = p.src[1]?.url ?? p.src[0].url, set = p.src.map((s) => `${s.url} ${s.w}w`).join(', '), t = new Image();
      t.onload = () => { img.srcset = set; img.src = src; img.alt = v.name; };
      t.src = src;
    }
    const tags = c.querySelector('.fl-tags');
    if (tags) {
      const s = document.createElement('span');
      if (v.status === 'maintenance') { s.className = 'app-tag app-tag--ink'; s.textContent = 'MAINTENANCE'; }
      else if (v.tandem_ok) { s.className = `app-tag app-tag--white${document.documentElement.matches('[lang="ja"],[data-jl]') ? ' app-tag--jp' : ''}`; s.textContent = T.tPass || ''; }
      for (const a of tags.getAttributeNames()) if (a.startsWith('data-astro-cid')) s.setAttribute(a, '');   // scoped の印を親から写す
      tags.replaceChildren(...(s.textContent ? [s] : []));
    }
    c.dataset.rev = v.rev;
  }
  const mine = page && list.find((x) => x.slug === page.dataset.fleetPage);
  if (page && mine && mine.rev !== page.dataset.rev) document.dispatchEvent(new CustomEvent('fleet:vehicle', { detail: mine }));
}
if (document.readyState === 'complete') run(); else window.addEventListener('load', () => run(), { once: true });
