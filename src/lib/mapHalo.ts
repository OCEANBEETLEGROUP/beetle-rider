/** 地図の地名のふち取り（12/24）。iPhone・Mac の Safari は paint-order の字を1字ずつ描くので、次の字のふちが前の字を削る。
 *  ふちだけの字を先に下へ敷き、その上に元の字を置く（どのブラウザでも同じ見え方）。色と太さは CSS の .map-halo */
export function mapHalo(sel: string) {
  document.querySelectorAll<SVGTextElement>(sel).forEach((t) => {
    if (t.dataset.halo || t.classList.contains('map-halo')) return;
    t.dataset.halo = '1';
    const h = t.cloneNode(true) as SVGTextElement;
    h.classList.add('map-halo'); h.removeAttribute('id'); h.setAttribute('aria-hidden', 'true');
    const g = t.parentElement!; const first = [...g.children].find((c) => c.tagName === 'text' && !c.classList.contains('map-halo'));
    g.insertBefore(h, first ?? t); // 同じ札の字（名前と時間）の下にまとめて敷く
  });
}
