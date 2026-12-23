// CSS の左右を「行の始まり・終わり」に書き換える（U9・右から左の言語のため）。日本語や英語など左から右の言語では、見た目は1つも変わらない
// 変えない物: 地図・絵の中（svg・leaflet・.r4・.t1-・.ac9・.rm）と、left: 50%（真ん中に置く書き方）・translateX と組んだ物
const MAP = { left: 'inset-inline-start', right: 'inset-inline-end', 'padding-left': 'padding-inline-start', 'padding-right': 'padding-inline-end', 'margin-left': 'margin-inline-start', 'margin-right': 'margin-inline-end', 'border-left': 'border-inline-start', 'border-right': 'border-inline-end' };
const SKIP = /svg|leaflet|\.t1-|\.ac9-m|\.app-map|\.rm-|\.cb__|marquee|track|\.d9-num|kanji|::-webkit/;
export default () => ({
  postcssPlugin: 'br-logical',
  Declaration(d) {
    if (d.brl) return; d.brl = true;
    const sel = d.parent?.selector || '';
    if (SKIP.test(sel) || d.parent?.parent?.name === 'keyframes') return;
    if (d.prop === 'text-align') { if (d.value === 'left') d.value = 'start'; else if (d.value === 'right') d.value = 'end'; return; }
    const to = MAP[d.prop]; if (!to) return;
    if (/^(left|right)$/.test(d.prop) && (/50%|vw/.test(d.value) || d.parent.nodes.some((n) => n.type === 'decl' && n.prop === 'transform' && /translate(X|3d)?\(/.test(n.value)))) return;
    d.prop = to;
  },
});
