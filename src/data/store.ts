/**
 * 店の情報の正（d9・12/22 夜・段0・台帳 W87「鎌倉に結び付けない・店の情報は1か所」）。
 * 店の名前・住所・時間・電話・駅からの分・地図の URL はここだけに書く。Footer・HomeAccess・AccessPage・RideGuidePage・legal/docs.ts はここから読む。
 * 🔴 BEETLE RIDER はいずれ他の地域（沖縄など）にも店を出す。名前・ロゴ・見出しに「鎌倉」を入れない。鎌倉は「今の1店の場所」としてここにだけ書く。
 *    店が増えたら stores に足し、STORE を「今のページの店」に替える形にする（今は1店）。
 * CMS（microCMS の site_config）に住所・電話・時間があれば、その値が先（storeFromCms）。無いときはここの値。
 * 時間の幅は「10:00〜18:00」「10:00 to 18:00」（ダッシュは使わない）。
 */
import { travelTimes } from './travelTimes';

export interface StoreInfo {
  key: string;
  /** 店の名前（日英とも同じ。「鎌倉」を付けない＝TAKE 12/10） */
  name: string;
  /** 店の名前の2行目（どの店か・W105）。店舗情報と ACCESS の表だけ。地名は area から */
  place: string;
  /** 今の場所の名前（地名として書くときだけ使う） */
  area: { ja: string; en: string };
  zip: string;
  address: { ja: string; en: string };
  /** 建物の名前まで入れた住所（規約・特商法の表） */
  addressFull: { ja: string; en: string };
  /** 開く時刻と閉じる時刻 */
  open: string;
  close: string;
  /** 電話（tel: のリンク用・区切りなし） */
  tel: string;
  /** 見せる書き方（0467-37-9926） */
  telShown: string;
  /** 国の番号つき（tel:+81…） */
  telIntl: string;
  /** Google マップで開く */
  mapUrl: string;
  /** 最寄りの駅と、駅から歩いて何分か */
  station: { ja: string; en: string; walkMin: number; exit: { ja: string; en: string } };
  /** 東京駅から電車で何分か */
  trainFromTokyoMin: number;
  /** 地図の上の位置（構造化データ用） */
  geo: { lat: number; lng: number };
}

export const STORE: StoreInfo = {
  key: 'kamakura',
  name: 'BEETLE RIDER',
  place: 'OCEANBEETLE KAMAKURA',
  area: { ja: '鎌倉', en: 'Kamakura' },
  zip: '248-0006',
  address: { ja: '神奈川県鎌倉市小町1-15-2', en: '1-15-2 Komachi, Kamakura, Kanagawa' },
  addressFull: { ja: '〒248-0006 神奈川県鎌倉市小町1-15-2 鎌倉朝日ビル1F', en: 'Kamakura Asahi Bldg. 1F, 1-15-2 Komachi, Kamakura, Kanagawa 248-0006, Japan' },
  open: '10:00',
  close: '18:00',
  tel: '0467379926',
  telShown: '0467-37-9926',
  telIntl: '+81467379926',
  mapUrl: 'https://maps.app.goo.gl/BiByu9Q6iXXFKN9E9',
  station: { ja: '鎌倉駅', en: 'Kamakura Station', walkMin: travelTimes.walk.min, exit: { ja: '東口', en: 'East Exit' } },
  trainFromTokyoMin: travelTimes.train.min,
  geo: { lat: 35.3197, lng: 139.5503 },
};

/** CMS の値（site_config）があれば上書きした店の情報 */
export function storeFromCms(cms?: { address?: string; phone?: string; businessHours?: string; mapUrl?: string }): StoreInfo {
  if (!cms) return STORE;
  const s: StoreInfo = { ...STORE, address: { ...STORE.address }, station: { ...STORE.station } };
  if (cms.address) s.address.ja = cms.address;
  if (cms.phone) {
    s.tel = cms.phone.replace(/[^\d]/g, '');
    s.telShown = s.tel.replace(/^(0467)(\d{2})(\d{4})$/, '$1-$2-$3');
    s.telIntl = '+81' + s.tel.replace(/^0/, '');
  }
  if (cms.mapUrl) s.mapUrl = cms.mapUrl;
  const m = (cms.businessHours || '').match(/(\d{1,2}:\d{2})\s*[-–—〜~]\s*(\d{1,2}:\d{2})/);
  if (m) { s.open = m[1]; s.close = m[2]; }
  return s;
}

/** 営業時間の1行（10:00〜18:00／10:00 to 18:00） */
export const hoursText = (s: StoreInfo, lang: string): string => (lang === 'en' ? `${s.open} to ${s.close}` : `${s.open}〜${s.close}`);
/** 住所の1行（日本語は〒つき） */
export const addressText = (s: StoreInfo, lang: string): string => (lang === 'en' ? `${s.address.en} ${s.zip.replace('-', '\u2011')}` : `〒${s.zip} ${s.address.ja}`);
/** 駅から歩いて（鎌倉駅 東口から徒歩5分／5 min walk from Kamakura Station (East Exit)） */
export const walkText = (s: StoreInfo, lang: string): string =>
  lang === 'en' ? `${s.station.walkMin} min walk from ${s.station.en} (${s.station.exit.en})` : `${s.station.ja} ${s.station.exit.ja}から徒歩${s.station.walkMin}分`;
/** 東京駅から電車で */
export const trainText = (s: StoreInfo, lang: string): string =>
  lang === 'en' ? `${s.trainFromTokyoMin} min by train from Tokyo Station` : `東京駅から電車で${s.trainFromTokyoMin}分`;

/** お客さん向けのメール（特商法・重要事項と同じ）。ASK の DM の下に出す（W349 の4） */
export const STORE_MAIL = 'info@beetlerider.com';
