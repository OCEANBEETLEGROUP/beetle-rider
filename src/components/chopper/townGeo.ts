/**
 * 町の地図（town-geo-pc.svg・town-geo-m.svg）の細かい道と丘の線を、HTML から別のファイルに分ける（速さ・2026-12-29）。
 *   なぜ: この線だけで HTML が 250KB 近く増え（PC とスマホの2枚を両方書く）、E-BIKE のページは字より先に地図の線を読んでいた。
 *   どうする: 長い path（g5-hill・g5-rd）を <use data-geo="/assets/map/town-pc.svg#g1" class="同じ class"> に替える。色と太さは <use> の class から線に受け継がれる＝見た目は同じ。
 *     陸の形（g5-land）・印・字・行き先のリンクは HTML に残す。つなぐのは RouteMap.astro のスクリプト。
 *   ファイルは src/pages/assets/map/[name].svg.ts が組み立てのときに書き出す（元の svg を書き出し直せば、こちらも勝手に新しくなる）
 */
const LONG = /<path class="(g5-(?:hill|rd)[^"]*)"((?: fill-rule="[a-z]+")?) d="([^"]{600,})"\s*\/>/g;
export function splitGeo(svg: string, name: string): { html: string; file: string } {
  const defs: string[] = [];
  const html = svg.replace(LONG, (_, cls: string, rule: string, d: string) => {
    defs.push(`<path id="g${defs.length + 1}"${rule} d="${d}"/>`);
    return `<use class="${cls}" data-geo="/assets/map/${name}.svg#g${defs.length}"/>`;
  });
  return { html, file: `<svg xmlns="http://www.w3.org/2000/svg"><defs>${defs.join('')}</defs></svg>\n` };
}
