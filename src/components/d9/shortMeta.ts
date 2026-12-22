/**
 * FIX_r5 A4: 英語の行き先のカードの注をホームと同じ短い形に（「15 min from Kamakura · 4 HOURS ¥28,000」→「15 MIN · 4H ¥28,000」）。
 * 日本語はそのまま。CHOPPER（ChopperPage）と SPOTS（SpotsPage）の meta に掛ける
 */
export function shortEn(t: string): string {
  return t
    .replace(/^about\s+/i, '')
    .replace(/\s+from (Kamakura|the shop)$/i, '')
    .replace(/(\d+) to (\d+) min/i, '$1-$2 min')
    .replace(/(\d+)\s*min\b/i, '$1 MIN')
    .replace(/(\d+)\s*hours?\b(?!\s*¥)/i, (m, n) => (/HOURS/.test(m) ? m : `${n} HRS`))
    .replace(/(\d+) HOURS(?= ¥)/, '$1H')
    .replace(/FROM (\d+) HOURS/, 'FROM $1H');
}
