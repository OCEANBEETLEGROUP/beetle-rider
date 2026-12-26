// W313（12/26 TAKE「来てる国数はリアルタイムに更新していってほしい」「レビュー数は100単位で」）: 開いたときに予約システムの数と見比べて、増えていたら差し替える。
//   [data-cn="all|chopper|ebike"][data-n]: 国の数（字の中の数だけ替える＝どの言葉の文でも同じ）と、流れる旗（.cb-set）
//   [data-rv="200"]: レビューの数（100 の単位。予約システムが切り捨てて返す）
//   読めない・同じ・減っているときは何もしない（組み立てたときのままの画面）。
import { BOOKING_BASE_URL } from '../lib/booking';

const swap = (root: Element, from: string, to: string) => {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const v = n.nodeValue ?? '', r = v.replace(new RegExp(`(^|\\D)${from}(?!\\d)`), `$1${to}`);
    if (r !== v) { n.nodeValue = r; return; }
  }
};
async function run() {
  const cn = [...document.querySelectorAll<HTMLElement>('[data-cn]')], rv = [...document.querySelectorAll<HTMLElement>('[data-rv]')];
  if ((!cn.length && !rv.length) || BOOKING_BASE_URL === 'bokun') return;
  let d: { ok?: boolean; reviews?: number; countries?: Record<string, string[]> };
  try { d = await (await fetch(`${BOOKING_BASE_URL}/api/v2/site-facts`)).json(); } catch { return; }
  if (!d?.ok) return;
  for (const e of rv) if ((d.reviews ?? 0) > Number(e.dataset.rv)) { swap(e, e.dataset.rv!, String(d.reviews)); e.dataset.rv = String(d.reviews); }
  for (const e of cn) {
    const list = d.countries?.[e.dataset.cn!] ?? [];
    if (list.length <= Number(e.dataset.n)) continue;
    const num = e.querySelector<HTMLElement>('[data-count]');
    if (num) { if (num.textContent === e.dataset.n) num.textContent = String(list.length); num.dispatchEvent(new CustomEvent('br:count', { detail: list.length })); }   // 数が増える動き（SkinRuntime の 3）の終わりの数も替える
    else swap(e, e.dataset.n!, String(list.length));
    e.dataset.n = String(list.length);
    for (const set of e.querySelectorAll<HTMLElement>('.cb-set')) {
      const last = set.querySelector<HTMLElement>('[data-cc="jp"]');
      for (const c of list.map((x) => x.toLowerCase())) {
        if (set.querySelector(`[data-cc="${c}"]`)) continue;
        const chip = (last ?? set.firstElementChild)!.cloneNode(true) as HTMLElement, img = chip.querySelector('img')!, name = new Intl.DisplayNames(['en'], { type: 'region' }).of(c.toUpperCase()) ?? c.toUpperCase();
        chip.dataset.cc = c; img.onerror = () => img.remove(); img.src = `/assets/flags/${c}.svg`; img.alt = ''; chip.querySelector('span')!.textContent = name;
        set.insertBefore(chip, last);
      }
    }
  }
}
run();
