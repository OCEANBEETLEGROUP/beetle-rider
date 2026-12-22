/**
 * d9（12/22 夜・段0・0-8）の写真の入口。public/assets/d9/ の webp（スマホ用 800・PC 用 1600）を名前で引く。作り直しは scripts/d9_photos.mjs。
 *   import { d9ph } from '../../data/d9photos';
 *   const p = d9ph('dest', 'hak_lake');   // { src, srcset }
 *   <img src={p.src} srcset={p.srcset} sizes="100vw" …>
 * 名前: dest＝hak_lake・hak_torii・hak_mtn・eno_sunset・coast_sunset・fuji_snow・fuji_sunrise・fuji_a・fuji_road2・fuji_bike・night_elev・night_hwy・night_trail・
 *        kama_daibutsu・kama_sea・kama_enoden・izu_beach・izu_cliff・izu_rock・moto_road・moto_mtn（Unsplash・出どころは ~/brdesign_work/1222night/photos/destinations/_sources.txt）
 *       store＝674A2928（全体）・674A2933（縦・チョッパーの並び）・674A2937（ヘルメットの棚）・674A2940（縦・チョッパーの並び）・674A2943（ソファと棚＝物販）・674A2944（縦・ソファと奥の棚＝物販）・674A2951（縦・光る棚＝物販）・674A2952a（縦・服の棚＝物販・係B が切り出し）
 *       ebike＝ebike_0008（横）・ebike_0007（斜め）・ebike_0005（後ろ）＝背景を外した切り抜き（透過）
 * 🔴 fuji_bike・moto_mtn・moto_road は他社のバイクが写る＝値段・車両の名前・予約のボタンと同じカードに置かない（S5 だけ）
 * 🔴 物販の区画（G10）に使うのは 674A2943・2944・2951・2952a だけ（2928〜2940 はレンタルの所）
 */
export type D9Dir = 'dest' | 'store' | 'ebike' | 'day';   // day＝当日の場面（IMG_9498＝海沿いで集合写真・自社・FIX_r1 A5）
export const d9ph = (dir: D9Dir, name: string) => {
  const base = `/assets/d9/${dir}/${name}`;
  return { src: `${base}.webp`, srcset: `${base}.webp 800w, ${base}@1600.webp 1600w` };
};
/** 他社のバイクが写る写真（S5 だけで使う） */
export const OTHER_BIKES = ['fuji_bike', 'moto_mtn', 'moto_road'] as const;
