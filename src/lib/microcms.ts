import { chopperDay, chopperMulti } from '../data/prices'; // sys-prices
import { createClient } from 'microcms-js-sdk';
import type { MicroCMSImage, MicroCMSListContent, MicroCMSObjectContent } from 'microcms-js-sdk';
import { cmsSnapshot } from '../data/cmsSnapshot';
import bikePhotos from '../data/bikePhotos.json';

/** 車両の写真（W192・12/23 夜 TAKE「画質荒いから、使うならドライブのしゃしんから」）: Drive の元の写真から作った物（scripts/build_bike_photos.py・3サイズ）に差し替える。横 3:2・1枚目が表紙 */
const bikeImgs = (slug: string): MicroCMSImage[] => Array.from({ length: (bikePhotos as Record<string, number>)[slug] ?? 0 }, (_, i) => ({ url: `/assets/bikes/${slug}-${i + 1}@1920.webp`, width: 1920, height: 1280 }));

// microCMS client
export const client = createClient({
  serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.MICROCMS_API_KEY,
});

/**
 * 2026-12-21 21:4x（d8 直す回3・土台）: microCMS の beetlerider が「API is stopped … Please upgrade your plan.」（HTTP 400）を返し始め、
 * dev もビルドも止まった（BaseLayout が毎回 getSiteConfig・getInstagramPosts を呼ぶ）。
 * microCMS がエラーを返したら例外を投げず、手元の控え src/data/cmsSnapshot.ts（今の本番と同じ中身）を使う。dev でもビルドでも同じ。
 * 控えを使ったときはログに1行出す（ビルドのログで分かるように）。CMS が戻れば CMS の答えを使う。
 */
const warned = new Set<string>();
const withSnapshot = async <T>(what: string, run: () => Promise<T>, snapshot: () => T): Promise<T> => {
  try {
    return await run();
  } catch (e) {
    if (!warned.has(what)) {
      warned.add(what);
      console.warn(`[microcms] ${what} が取れないので控え（src/data/cmsSnapshot.ts）を使う: ${String((e as Error)?.message ?? e).split('\n')[0]}`);
    }
    return snapshot();
  }
};
const listOf = <T>(contents: T[]) => ({ contents, totalCount: contents.length, offset: 0, limit: contents.length });

// ---------- Types ----------

export type Vehicle = {
  slug: string;
  name: string;
  base: string;
  engine?: string;
  transmission?: string;
  fuelTank?: string;
  tires?: string;
  weight?: string;
  style?: string;
  builder?: string;
  painter?: string;
  thumbnail: MicroCMSImage;
  gallery?: MicroCMSImage[];
  dayRidePrice: number;
  multiDayPrice: number;
  bokunDayRideId?: string;
  bokunMultiDayId?: string;
  status?: string[];
  order: number;
  /** microCMS公開終了日時（公開終了アイテムはAPIキーによっては返るため必ず除外に使う） */
  closedAt?: string;
} & MicroCMSListContent;

export type Destination = {
  slug: string;
  name: string;
  nameJp: string;
  description?: string;
  descriptionJp?: string;
  timeFromBase?: string;
  image: MicroCMSImage;
  category: 'chopper' | 'ebike' | 'both';
} & MicroCMSListContent;

export type InstagramPost = {
  image: MicroCMSImage;
  account: 'chopper' | 'ebike';
  altText?: string;
  order: number;
} & MicroCMSListContent;

export type SiteConfig = {
  businessHours?: string;
  address?: string;
  mapUrl?: string;
  phone?: string;
  instagramChopper?: string;
  instagramEbike?: string;
  announcement?: string;
  email?: string;
  privacyPolicyUrl?: string;
  tokushohoUrl?: string;
  importantNoticesUrl?: string;
} & MicroCMSObjectContent;

// ---------- Data Fetchers ----------

/** All vehicles sorted by order */
export async function getVehicles() {
  const r = await withSnapshot('vehicles', () => client.getList<Vehicle>({
    endpoint: 'vehicles',
    queries: { orders: 'order', limit: 10 },
  }), () => cmsSnapshot.vehicles as any);
  // sys-prices（2026-12-18）: 値段は予約システムが正。microCMS の dayRidePrice・multiDayPrice は使わず、src/data/prices.ts の値で上書きする
  //   （8 台とも同じ値段・予約の値段とサイトの値段をずらさない）
  return { ...r, contents: r.contents.map((v) => ({ ...v, ...(bikeImgs(v.slug).length ? { thumbnail: bikeImgs(v.slug)[0], gallery: bikeImgs(v.slug).slice(1) } : {}), dayRidePrice: chopperDay[0].yen, multiDayPrice: chopperMulti[0].yen })) };
}

/** Destinations, optionally filtered by category */
export async function getDestinations(category?: 'chopper' | 'ebike' | 'both') {
  // Note: microCMS select field values have trailing space
  const filters = category ? `category[contains]${category} ` : undefined;
  // 控えなし（どのページも今は使っていない）＝空の一覧
  return await withSnapshot('destinations', () => client.getList<Destination>({
    endpoint: 'destinations',
    queries: { filters, orders: 'createdAt', limit: 50 },
  }), () => listOf([]) as any);
}

/** Instagram gallery posts */
export async function getInstagramPosts(account?: 'chopper' | 'ebike') {
  const filters = account ? `account[contains]${account}` : undefined;
  return await withSnapshot('instagram', () => client.getList<InstagramPost>({
    endpoint: 'instagram',
    queries: { filters, orders: 'order', limit: 50 },
  }), () => listOf(cmsSnapshot.instagram.filter((p) => !account || p.account === account)) as any);
}

/** Site config (object type) */
export async function getSiteConfig() {
  return await withSnapshot('site-config', () => client.getObject<SiteConfig>({
    endpoint: 'site-config',
  }), () => cmsSnapshot.siteConfig as any);
}
