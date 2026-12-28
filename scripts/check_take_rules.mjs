// TAKE が一度決めた所を黙って戻さないための点検（12/23・同じ指摘が6回目だったので組み立てのあとに必ず流す）
//  1) ヘッダーの項目が全部ある（JOURNAL が消えていた）  2) 言語ボタンは短い（JP／EN だけ）  3) 「All of Kamakura」のまとめカードを出さない
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS } from './i18n/langs.mjs';
const LP = `(/(en|${LANGS.map((l) => l.code).join('|')}))?`, SH = new RegExp(`^(JP|EN|${LANGS.map((l) => l.s).join('|')})( ▾)?$`);
const root = process.argv[2] ?? 'dist', bad = [];
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : p.endsWith('.html') ? [p] : []; });
const NAV = ['/chopper', '/ebike', '/spots', '/access', '/faq', '/journal'];
const text = (h) => h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
let n = 0;
for (const p of files(root)) {
  const s = readFileSync(p, 'utf8'), i = s.indexOf('<header');
  if (i < 0 || /http-equiv="refresh"/i.test(s)) continue;
  const h = s.slice(i, s.indexOf('</header>', i));
  if (!h.includes('data-loc')) continue; // 頭の無い特別なページ
  n++;
  for (const u of NAV) if (!new RegExp(`href="${LP}${u}/?"`).test(h)) bad.push(`${p}: ヘッダーに ${u} が無い`);
  if (!h.includes('data-hd-manage') || !s.includes('data-menu-manage')) bad.push(`${p}: ヘッダーかスマホのメニューに「予約を見る」が無い（W266）`);
  const sm = text(h.slice(h.indexOf('data-loc')).match(/<summary[\s\S]*?<\/summary>/)?.[0] ?? '');
  if (!SH.test(sm)) bad.push(`${p}: 言語ボタンが長い「${sm}」`);
}
for (const p of ['index.html', 'ebike/index.html', 'spots/index.html']) for (const l of ['', 'en/']) {
  const s = text(readFileSync(join(root, l + p), 'utf8'));
  if (/鎌倉をひとまわり|All of Kamakura/i.test(s)) bad.push(`${l}${p}: まとめのカード（All of Kamakura）がある`);
}
// 4) スポットのカードは全部ページがある（W231）  5) 鎌倉高校前には「スラムダンク」と書く（W230）
for (const l of ['', 'en/']) {
  for (const p of ['index.html', 'ebike/index.html', 'spots/index.html']) if (/href="(\/en)?\/spots\/?#(?!chopper|ebike)[a-z]/.test(readFileSync(join(root, l + p), 'utf8'))) bad.push(`${l}${p}: ページの無いスポットがある`);
  for (const p of ['kamakura-kokomae/index.html', 'spots/index.html']) if (!(l ? /Slam Dunk/ : /スラムダンク/).test(text(readFileSync(join(root, l + p), 'utf8')))) bad.push(`${l}${p}: スラムダンクの字が無い`);
}
// 6) E-BIKE の返す時刻は 18:00 まで（営業時間と同じ・M57）。19:00 と書かない
for (const p of files(root)) if (/19:00/.test(text(readFileSync(p, 'utf8')))) bad.push(`${p}: 19:00 と書いてある（返すのは 18:00 まで）`);
// 7) 車両の縦の写真は「真ん中より少し下」の版だけ（W234）。前の版の置き場所（tallc）を指さない
for (const p of files(root)) if (/\/bikes\/tallc\//.test(readFileSync(p, 'utf8'))) bad.push(`${p}: 前の版の車両の写真（tallc）を指している`);
// 8) PRICE の「車両とコース」に赤い四角の矢印を付けない（W233）
if (/\.hp-see[^{]*\{[^}]*background(-color)?:\s*(var\(--br-red|#c30e23)/i.test(readFileSync('src/components/home/HomePrice.astro', 'utf8'))) bad.push('HomePrice: 「車両とコース」が赤い四角になっている');
// W239〜W241（12/23 夜 TAKE）: 地図の光る輪は付けない・THINK YOU CAN に「ボタン」「セル」「腰を浮かす」と書かない・ACCESS の鎌倉の鳥居は海岸線の内側（字は鳥居より下＝海の上）
if (/class="app-o"/.test(readFileSync('src/components/home/home-map.svg', 'utf8')) || /ringAt\(/.test(readFileSync('src/components/home/HomeAccess.astro', 'utf8'))) bad.push('トップの地図: 光る輪が付いている');
{ const h = readFileSync('src/components/chopper/HandleBand.astro', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, ''); if (/ボタンを|ボタンで|セルは|腰を浮か|hb10__ck|普段から乗っている/.test(h)) bad.push('THINK YOU CAN: 「ボタン」「セル」「腰を浮かす」か、外した確かめの3行（W243）が戻っている'); }
for (const f of ['pc', 'm']) { const a = readFileSync(`src/components/info/access-${f}.svg`, 'utf8'); const t = a.match(/ac9-tr" transform="translate\([\d.-]+ ([\d.-]+)\)/), k = a.match(/ac9-goal__t" x="[\d.-]+" y="([\d.-]+)"/); if (!t || !k || +k[1] - +t[1] < 25) bad.push(`ACCESS の地図（${f}）: KAMAKURA の字が鳥居の横（海岸線の上）に戻っている`); }
// 9) E-BIKE の地図で店から出る線は3本まで（W235）
for (const f of ['town-pc', 'town-m']) {
  const v = readFileSync(`src/components/chopper/${f}.svg`, 'utf8'), h = v.match(/t1-shop" transform="translate\(([\d.]+) ([\d.]+)/), d = [...v.matchAll(/class="t1-rd"[^>]*? d="([^"]+)"/g)].map((m) => m[1]).join('');
  if (!h || !d) { bad.push(`${f}: 店の印か道が見つからない（点検が空回り）`); continue; }
  let c = 0; for (const m of d.split('M').filter(Boolean)) { const q = [...m.matchAll(/(-?[\d.]+)[ ,](-?[\d.]+)/g)]; for (const e of [q[0], q.at(-1)]) if (e && Math.hypot(e[1] - h[1], e[2] - h[2]) < 14) c++; }
  if (c > 3) bad.push(`${f}: 店から線が ${c} 本出ている（3本まで）`);
  if (process.env.V) console.log(f, '店から', c);
}
// 10) トップの値段の行に説明の文を足さない（W265・12/25 TAKE「プライスのところにはいらないです。長くなっちゃうので」）。乗り換えの一文は CHOPPER と車両のページだけ
for (const l of ['', 'en/']) {
  const m = readFileSync(join(root, l + 'index.html'), 'utf8').match(/<a [^>]*class="hp-r[ "][\s\S]*?<\/a>/g) ?? [];
  if (m.length < 6) bad.push(`${l}index.html: 値段の行が見つからない（点検が空回り）`);
  for (const r of m) if (text(r).length > (l ? 70 : 45) || /乗り換え|switch to another/.test(text(r))) bad.push(`${l}index.html: 値段の行が長い「${text(r).slice(0, 60)}…」`);
  if (!/埋まっている日だけ|booked on some of your days/.test(text(readFileSync(join(root, l + 'chopper/index.html'), 'utf8')))) bad.push(`${l}chopper: 乗り換えの一文が無い`);
}
// 11) 12/26 TAKE: 「CHOPPER ORGASM」は使わない・E-MOPED は「法定速度 30km」・ボタンの角は使い分け（W314〜W316）
for (const p of files(root)) { const t = text(readFileSync(p, 'utf8')); if (/orgasm/i.test(t)) bad.push(`${p}: ORGASM の字がある`); if (/法律で出(せるの|してよいの|していいの)は/.test(t)) bad.push(`${p}: 「法律で出せるのは」→「法定速度 30km」`); }
// 角は使い分け（W315・12/26 TAKE「メインのCTA以外は四角でいい」「Can You Rideとか価格表とかが角丸なのはすごくいい」「写真も角丸」）
{ const css = ['app', 'd8', 'd9', 'd10a', 'd10b'].map((f) => readFileSync(`src/styles/${f}.css`, 'utf8')).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  const v = (n) => css.match(new RegExp(`${n}: *([^;]+);`))?.[1].trim();
  for (const n of ['--br-r-btn', '--br-r-chip']) if (parseFloat(v(n)) !== 0) bad.push(`${n} が 0 でない（メインの CTA・カード・価格表・写真のほかは四角）`);
  for (const n of ['--br-r-cta', '--br-r-card', '--br-r-photo']) if (!(parseFloat(v(n)) > 0)) bad.push(`${n} が丸くない（メインの CTA・カード・価格表・写真は角丸）`);
  const rad = (sel) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[1].split(',').some((x) => x.trim() === sel)).map((m) => m[2].match(/border-radius: *([^;]+)/)?.[1].trim()).filter(Boolean).at(-1);
  const sq = ['.d9-loc__b', '.d9-loc__l', '.d9-loc__cur select', '.d8-dr__dm', '.d8-dr__mng', '.d8-btn', '.d9-ask__b', '.d9-bar__pick', '.otd10__gb', '.eb10-rules__go'];
  const cta = ['.d5-book.app-btn', '.app-btn--red', '.d8-fm-ok', '.cpp10__b', '.cpp10__c.is-on .cpp10__go'], card = ['.d9-lcf', '.d9-lcm__b', '.d9-lco select', '.cpp10__c', '.cpp10__m', '.cpp10__step', '.d9-pick', '.d9-card'];
  for (const [l, w] of [[sq, '--br-r-btn'], [cta, '--br-r-cta'], [card, '--br-r-card']]) for (const x of l) if (rad(x) !== `var(${w})`) bad.push(`${x} の角が ${rad(x) ?? '（指定なし）'}（決まりは ${w}）`); }
// 追加156（12/27 TAKE「鎌倉のスクリーンをドアップにするみたいな表記の仕方にしなくていい」）: E-BIKE の町の地図に拡大の囲みを付けない
for (const f of ['pc', 'm']) if ((readFileSync(`src/components/chopper/town-geo-${f}.svg`, 'utf8').match(/<svg/g) || []).length > 1) bad.push(`town-geo-${f}: 拡大の囲みが入っている`);
// 12) 細かい地図は E-BIKE（とガイドツアー）のページだけ（W319・W320。12/27 TAKE「E-Bike ページは正確な地図にしてっていったよね」＝決めたのに入れ忘れた）
for (const l of ['', 'en/']) {
  if (!/r4-map--geo/.test(readFileSync(join(root, l + 'ebike/index.html'), 'utf8'))) bad.push(`${l}ebike: 正確な地図になっていない`);
  for (const p of ['index.html', 'chopper/index.html', 'access/index.html']) if (/r4-map--geo/.test(readFileSync(join(root, l + p), 'utf8'))) bad.push(`${l}${p}: 細かい地図が出ている（ここは絵の地図）`);
}
// 13) 面の色にベージュを使わない（W329・12/27 TAKE「もともとベージュ使ってたっけ？元に戻して」）。#F3F0EA のような近い色も止める。
//     使ってよいのは、地図の陸・BEETLE RUN のページ・オフホワイト #FAF8F5 だけ
{ const src = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? src(p) : /\.(css|astro)$/.test(p) ? [p] : []; });
  let seen = 0;
  for (const p of src('src')) {
    if (/AfterRun|\/d\d+-kit\.astro$|map-test|AccessMap|RouteMap/.test(p)) continue;
    const css = readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
    // .d8-prices__r--go:hover の #F6F3EF は前からある（いまはどのページにも出ていない・親の会話へ知らせた）
    for (const m of css.replace('.d8-prices__r--go:hover { background: #F6F3EF; }', '').matchAll(/background(?:-color)?:([^;}"]*)/g)) {
      seen++;
      const at = `${p}:${css.slice(0, m.index).split('\n').length}`;
      if (/--br-beige|--map-land/.test(m[1])) bad.push(`${at}: 地図の陸の色を面に使っている`);
      for (const [h] of m[1].matchAll(/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/gi)) {
        const x = h.length === 4 ? [...h.slice(1)].map((c) => c + c).join('') : h.slice(1), [r, g, b] = [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
        if (x.toUpperCase() !== 'FAF8F5' && r >= 205 && b >= 165 && r >= g && g > b && r - b >= 5) bad.push(`${at}: 面の色がベージュ（${h}）`);
      }
    }
  }
  if (seen < 200) bad.push('ベージュの点検が空回り'); }
// 14) 整備中の車両も、先の日は予約できる（W330・12/27 TAKE「期限決まってるのになんで？将来の予約はさせていいよね」）。どの車両のページにも予約のボタンがあり、組み立てたときの「整備中」が焼き付いていない
for (const l of ['', 'en/']) { let k = 0;
  for (const p of files(join(root, l + 'chopper'))) { const h = readFileSync(p, 'utf8'); if (!h.includes('data-fleet-page=')) continue; k++;
    for (const at of ['detail-hero', 'detail-bar']) if (!new RegExp(`<a [^>]*data-book-at="${at}"`).test(h)) bad.push(`${p}: 予約のボタン（${at}）が無い`);
    if (/MAINTENANCE|メンテナンス中/.test(text(h))) bad.push(`${p}: 期限の無い「整備中」が焼き付いている`); }
  if (k < 5) bad.push(`${l}chopper: 車両のページが見つからない（点検が空回り）`); }
// 15) 値段の区画に長い説明を置かない（追加219・12/28 TAKE「文章が長すぎてちょっとデザインを崩しちゃいますね」）。1つの文のかたまりは60字まで。長い決まりはよくある質問か規約へ（E-BIKE の免許の札は別の部品なので数えない）
{ let k = 0;
  for (const p of ['ride-with-us', 'chopper', 'ebike']) { const h = readFileSync(join(root, p, 'index.html'), 'utf8'), a = h.search(/<section[^>]*id="price"/); if (a < 0) continue; k++;
    for (const [, x] of h.slice(a, h.indexOf('</section>', a)).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)) { const t = x.replace(/<[^>]+>|\s+/g, ''); if (t.length > 60 && !/E-MOPED/.test(t)) bad.push(`${p}: 値段の区画に長い文（${t.length}字）「${t.slice(0, 40)}」`); } }
  if (!k) bad.push('値段の区画が見つからない（点検が空回り）'); }
if (!n) bad.push('ヘッダーを1つも見つけられなかった（点検が空回り）');
if (bad.length) { console.error(`TAKE の決まり: NG ${bad.length}\n` + bad.slice(0, 20).join('\n')); process.exit(1); }
console.log(`TAKE の決まり: OK ${n} ページ`);
