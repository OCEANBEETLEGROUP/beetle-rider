/**
 * 段 4（2026-12-15 夜）で決めた文（日英）の入口。🔴 d9（12/22 夜・段0）で中身を2つのファイルに分けた:
 *   ・src/data/copyChopper.ts … CHOPPER・SPOTS・行き先（dest）の文＝段1 は係1 だけが直す
 *   ・src/data/copyHome.ts    … ホーム・E-BIKE・ACCESS・FAQ の文＝段1 は係2 だけが直す
 *   ここは両方を読み直して、前と同じ名前（heads・req・heroTags・included など）で出すだけ。新しい文はここに書かない。
 * 決まり
 * ・数（値段・分）は打たない。値段は src/data/prices.ts、店までの時間は src/data/travelTimes.ts。店の事実は src/data/store.ts。
 * ・ダッシュ（—・–）を使わない。「お前」を使わない。車での行き方を書かない。新しい約束を書かない。カードや札の短い字で「保険込み」と書かない（W69）。
 */
import { pick, type D4Lang, type FareCell } from './copyCommon';
import { headsChopper, reqChopper, heroTagChopper, includedChopper } from './copyChopper';
import { headsHome, reqEbike, heroTagEbike, includedEbike } from './copyHome';

export type { D4Lang, FareCell };
export { destFit, avail, chopperFare, multiCols } from './copyChopper';
export { ebikeFare, howSteps, askRows, cover } from './copyHome';

/** Instagram の DM（W10: 問い合わせは全部ここ。電話・メール・WhatsApp・LINE のボタンは作らない） */
export const dm = {
  chopper: { handle: '@beetlerider_japan', url: 'https://ig.me/m/beetlerider_japan' },
  ebike: { handle: '@beetlerider_ebike', url: 'https://ig.me/m/beetlerider_ebike' },
} as const;

/** ページの中の決まった行き先（id は変えない） */
export const anchors = {
  price: 'price',
  how: 'how',
  ask: 'ask',
  license: 'licenseCheck',
  firstRide: 'firstRide',
  routes: 'routes',
} as const;

export const heads = {
  price: headsHome.price,
  routesTop: headsHome.routesTop,
  routesChopper: headsChopper.routesChopper,
  routesEbike: headsHome.routesEbike,
  how: headsHome.how,
  firstRideChopper: headsChopper.firstRideChopper,
  firstRideEbike: headsHome.firstRideEbike,
  ask: headsHome.ask,
} as const;

export const req = { chopper: reqChopper, ebike: reqEbike } as const;
export const heroTags = { chopper: heroTagChopper, ebike: heroTagEbike } as const;
export const included = { chopper: includedChopper, ebike: includedEbike } as const;

export const tx = pick;
