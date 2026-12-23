/**
 * E-BIKE｜E-MOPED の切り替えに合わせて、下のバー（名前・値段・行き先）を替える（12/23 夕・W138・W153）。
 *   E-BIKE のページと交通ルールのページで使う。切り替えは <Seg group="ebride">（値は ebike・moped）。バーは <AppBar data-moped-price="…">。
 *   Seg の script とどちらが先に動いてもよいように、今の値を読んでから出来事（d9:seg）を聞く
 */
export const RIDE_GROUP = 'ebride';
export type Ride = 'ebike' | 'moped';
const pressed = (): Ride => (document.querySelector<HTMLButtonElement>(`[data-seg="${RIDE_GROUP}"] .d9-seg__b[aria-pressed="true"]`)?.value === 'moped' ? 'moped' : 'ebike');

/** 切り替わるたびに（はじめの1回も）呼ぶ */
export const onRide = (fn: (r: Ride) => void) => {
  fn(pressed());
  document.addEventListener('d9:seg', (e) => {
    const d = (e as CustomEvent).detail;
    if (d.group === RIDE_GROUP) fn(d.value === 'moped' ? 'moped' : 'ebike');
  });
};

/** #emoped などで開いた・飛んで来たとき、E-MOPED を選ぶ */
export const pickRideByHash = (map: Record<string, Ride>) => {
  const run = () => {
    const r = map[location.hash.slice(1)];
    if (r && r !== pressed()) document.querySelector<HTMLButtonElement>(`[data-seg="${RIDE_GROUP}"] .d9-seg__b[value="${r}"]`)?.click();
    return !!r;
  };
  window.addEventListener('hashchange', run);
  return run();
};

/** 予約のリンクの乗り物を替える */
export const setBookRide = (a: HTMLAnchorElement | null, r: Ride) => {
  if (!a) return;
  a.dataset.rideHref ??= a.href;   // はじめの行き先（E-BIKE）
  try {
    const u = new URL(a.dataset.rideHref);
    if (r === 'moped') { u.searchParams.set('class', 'moped1'); u.searchParams.set('plan', 'moped1-hourly'); }
    a.href = u.toString();
    if (a.dataset.bookPlan) a.dataset.bookPlan = r === 'moped' ? 'moped1-hourly' : 'ebike-hourly';
  } catch {}
};

export const swapBar = () => {
  const bar = document.querySelector<HTMLElement>('.app-bar');
  const nm = bar?.querySelector<HTMLElement>('.d8-bar__t span'), pr = bar?.querySelector<HTMLElement>('.d8-bar__t b');
  const go = bar?.querySelector<HTMLAnchorElement>('a[href]') ?? null;
  if (!bar || !go) return;
  const base = { name: nm?.textContent || '', price: pr?.textContent || '' };
  onRide((r) => {
    const m = r === 'moped';
    if (nm) nm.textContent = m ? 'E-MOPED' : base.name;
    if (pr) pr.textContent = m ? bar.dataset.mopedPrice || base.price : base.price;
    setBookRide(go, r);
  });
};
