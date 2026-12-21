/**
 * microCMS の控え（2026-12-21 21:4x・d8 直す回3 土台）。
 * なぜ: microCMS の beetlerider が「API is stopped for beetlerider service. Please upgrade your plan.」を返し始め、dev もビルドも止まった。
 *   src/lib/microcms.ts は microCMS がエラーを返したら、ここを使う（例外を投げない）。
 * 中身の出どころ:
 *   vehicles   … 止まる前に dev サーバーが取っていた getVehicles() の答え（8台）そのまま。写真の URL は images.microcms-assets.io（21:50 時点で配信は 200）。
 *                値段は getVehicles() が src/data/prices.ts で上書きする（ここの値段は使わない）
 *   siteConfig … 本番 https://beetlerider.com/ の表示（営業時間・住所・電話・地図・Instagram）。お知らせの帯は本番も出ていないので無し
 *   instagram  … 21:23 のビルド（dist）の FOLLOW の写真（各アカウント3枚・800x1000）を public/assets/ig/ に置いた物。
 * CMS が戻ったら microcms.ts は CMS の答えを使う（ここは使われない）。車両を足したり替えたりしたら、ここも直す。
 */
import type { Vehicle, SiteConfig, InstagramPost } from '../lib/microcms';
type List<T> = { contents: T[]; totalCount: number; offset: number; limit: number };
const snap = {
 "vehicles": {
  "contents": [
   {
    "id": "ou5ee6-htqo",
    "createdAt": "2026-03-21T13:27:55.021Z",
    "updatedAt": "2026-04-16T07:50:56.444Z",
    "publishedAt": "2026-03-21T13:27:55.021Z",
    "revisedAt": "2026-04-16T07:50:56.444Z",
    "slug": "one",
    "name": "O.N.E",
    "status": [
     "active"
    ],
    "base": "'99 XLH883",
    "engine": "Evolution Sportster",
    "transmission": "5-Speed",
    "fuelTank": "8L",
    "tires": "F19in/R16in",
    "weight": "310kg",
    "style": "Bobber",
    "builder": "@build_by_jose",
    "painter": "@gen_loveearart",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/45b1a48b50d1432c8bb3e4b3cc5175bf/674A7861.jpg",
     "height": 2667,
     "width": 4000
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/0d614293193149c3827da2297a4d0d52/674A7856.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/65a89e0fb4af4672ad255875bbb1fb7b/674A7864.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/6d9f72cb2c9b44cdbc8f90e09d606ef5/674A7860.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/4878871e5f79407286e9ef5eea190873/674A7873.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/8337b865ea964c61a7838629521aa954/674A7858.jpg",
      "height": 2667,
      "width": 4000
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1189899",
    "bokunMultiDayId": "1189905",
    "order": 1
   },
   {
    "id": "i9ckucp-h6vd",
    "createdAt": "2026-03-21T13:28:00.473Z",
    "updatedAt": "2026-07-17T01:36:09.091Z",
    "publishedAt": "2026-03-21T13:28:00.473Z",
    "revisedAt": "2026-07-17T01:36:09.091Z",
    "slug": "hellfire",
    "name": "HELL FIRE",
    "status": [
     "active"
    ],
    "base": "'88 XLH883",
    "engine": "Evolution Sportster",
    "transmission": "4-Speed",
    "fuelTank": "8L",
    "tires": "F19in/R16in",
    "weight": "310kg",
    "style": "Chopper",
    "builder": "@oceanbeetle_motorcycle",
    "painter": "@oceanbeetle_motorcycle",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/e1b8971a7f104f9588322029d1ad7cef/674A5832.jpg",
     "height": 1333,
     "width": 2000
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/c8e98f387e874e03ad7eb4827e04d043/674A5839.jpg",
      "height": 1333,
      "width": 2000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/2b4a89b23aa74bcd8dbc708b3e537f1c/674A5833.jpg",
      "height": 2667,
      "width": 4000
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1189933",
    "bokunMultiDayId": "1189934",
    "order": 2
   },
   {
    "id": "py3ryk2ih",
    "createdAt": "2026-07-15T01:18:43.123Z",
    "updatedAt": "2026-11-24T09:51:51.735Z",
    "publishedAt": "2026-07-15T01:18:43.123Z",
    "revisedAt": "2026-11-24T09:51:51.735Z",
    "slug": "coke",
    "name": "COKE",
    "status": [
     "active"
    ],
    "base": "'88 XLH883 HUGGER",
    "engine": "Evolution Sportster",
    "transmission": "4-Speed",
    "fuelTank": "8L",
    "tires": "F19in/R16in",
    "weight": "310kg",
    "style": "Chopper",
    "builder": "@oceanbeetle_motorcycle",
    "painter": "@oceanbeetle_motorcycle",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/6ff8abe7abb044e59d02ec193342a3a3/IMG_3715_1.jpg",
     "height": 2333,
     "width": 3500
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/be8b5bfb06064af0ae035b99f5fee99b/IMG_3719_1.jpg",
      "height": 2333,
      "width": 3500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/5b42eaa8bdca488791f25a62002f3bea/IMG_3725_1.jpg",
      "height": 2333,
      "width": 3500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/a1d41d13b58644adac4a2f63e53afccc/IMG_3721_1.jpg",
      "height": 2333,
      "width": 3500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/1c0c265bc8c641b38acf6532da128263/IMG_3717_1.jpg",
      "height": 2333,
      "width": 3500
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1253202",
    "bokunMultiDayId": "1253203",
    "order": 3
   },
   {
    "id": "a9adrm--h",
    "createdAt": "2026-06-05T02:18:23.187Z",
    "updatedAt": "2026-07-20T09:31:50.482Z",
    "publishedAt": "2026-06-05T02:18:23.187Z",
    "revisedAt": "2026-07-20T09:31:50.482Z",
    "slug": "vision",
    "name": "VISION",
    "status": [
     "active"
    ],
    "base": "'99 XL883",
    "engine": "Evolution Sportster",
    "transmission": "5-Speed",
    "fuelTank": "6L",
    "tires": "F19in/R16in",
    "weight": "310kg",
    "style": "Chopper",
    "builder": "@build_by_jose",
    "painter": "@the_harpoon",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/2ee0dc2e19ab4a88bbb007afcd4d3fcc/F96BA9EB-2D08-4A01-AE32-38BDF339F48A_1_201_a.jpg",
     "height": 2239,
     "width": 3356
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/9b389c84cd2d4a6abc2e69425ef10be0/674A9992.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/ee889612fb704b6b9b212671f7e925ed/674A9981.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/726c9c2b24e74c6aa36d7c06ecfb9d04/674A9984.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/995026b7e5614c1084900212606b0238/674A9988.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/2a4775377b4c4b3dad46b25f260cb17a/674A9985.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/b2e8b77a1799462b92c3cf2ac27cbe55/674A9995.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/4035170c09c04e80821163037c71e1e8/674A9994.jpg",
      "height": 2667,
      "width": 4000
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1228394",
    "bokunMultiDayId": "1228397",
    "order": 4
   },
   {
    "id": "z9d4sir4jhl",
    "createdAt": "2026-03-21T13:28:08.554Z",
    "updatedAt": "2026-12-02T01:44:10.522Z",
    "publishedAt": "2026-03-21T13:28:08.554Z",
    "revisedAt": "2026-12-02T01:44:10.522Z",
    "slug": "shogun",
    "name": "SHOGUN",
    "status": [
     "active"
    ],
    "base": "'99 XL883C",
    "engine": "Evolution Sportster",
    "transmission": "5-Speed",
    "fuelTank": "7L",
    "tires": "F19in/R16in",
    "weight": "310kg",
    "style": "Chopper",
    "builder": "@build_by_jose",
    "painter": "@the_harpoon",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/938935520a564761906f63ee6167ae6b/IMG_3453_trim.jpg",
     "height": 1487,
     "width": 2500
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/f4c26fea4f8e44eca6b5a2b7f5825279/IMG_3452_1_1.jpg",
      "height": 1666,
      "width": 2500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/8d1e0b8a29954e65bdcd9f6e0e237979/IMG_3449_1_1.jpg",
      "height": 1666,
      "width": 2500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/e6f5be122ca349a693c0f5e0e4f8b8f3/IMG_3445_1_1.jpg",
      "height": 1666,
      "width": 2500
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1192703",
    "bokunMultiDayId": "1192705",
    "order": 5
   },
   {
    "id": "u998u6fqe-4",
    "createdAt": "2026-05-03T09:10:12.631Z",
    "updatedAt": "2026-08-06T01:16:50.332Z",
    "publishedAt": "2026-05-03T09:10:12.631Z",
    "revisedAt": "2026-08-06T01:16:50.332Z",
    "slug": "miles",
    "name": "MILES",
    "status": [
     "active"
    ],
    "base": "'94 XL883",
    "engine": "Evolution Sportster",
    "transmission": "5-Speed",
    "fuelTank": "8L",
    "tires": "F19in/R16in",
    "weight": "310kg",
    "style": "Chopper",
    "builder": "@build_by_jose",
    "painter": "@____joe_________",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/a9b8e0a8fb8b46878fdd9db9014ac4b2/674A8931.jpg",
     "height": 2667,
     "width": 4000
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/e837831f44384757bd63bd9c0d90f151/674A8830.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/048acd7b15e74002a1bc9b987880ea42/674A8923.jpg",
      "height": 2667,
      "width": 4000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/961b6c3f273e47399ac342f95e1cb0db/674A8933.jpg",
      "height": 2667,
      "width": 4000
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1208658",
    "bokunMultiDayId": "1208661",
    "order": 7
   },
   {
    "id": "03s7vb_6lol",
    "createdAt": "2026-07-15T01:18:42.541Z",
    "updatedAt": "2026-07-17T01:36:08.618Z",
    "publishedAt": "2026-07-15T01:18:42.541Z",
    "revisedAt": "2026-07-17T01:36:08.618Z",
    "slug": "riley",
    "name": "RILEY",
    "status": [
     "active"
    ],
    "base": "'99 XLH883 HUGGER",
    "engine": "Evolution Sportster",
    "transmission": "5-Speed",
    "fuelTank": "8.52L",
    "tires": "F19in/R16in",
    "weight": "320kg",
    "style": "Stock",
    "builder": "@build_by_jose",
    "painter": "@oceanbeetle_motorcycle",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/40ab705490f54c5880acea7a5b0ff347/riley_1.jpg",
     "height": 2333,
     "width": 3500
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/0e091240161c4a8d87f93326c6d192ec/riley_2.jpg",
      "height": 2333,
      "width": 3500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/2dab1f08e844498ba6c5ceb83bb2f07c/riley_3.jpg",
      "height": 2333,
      "width": 3500
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/9a4d7b544b844c5e8d401d55168f4d9d/riley_4.jpg",
      "height": 2333,
      "width": 3500
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1253199",
    "bokunMultiDayId": "1253201",
    "order": 8
   },
   {
    "id": "nwnoo9do5y6m",
    "createdAt": "2026-09-10T04:43:52.382Z",
    "updatedAt": "2026-09-10T05:02:48.743Z",
    "publishedAt": "2026-09-10T04:43:52.382Z",
    "revisedAt": "2026-09-10T05:02:48.743Z",
    "slug": "indigo",
    "name": "INDIGO",
    "status": [
     "active"
    ],
    "base": "'98 XL883 HUGGER",
    "engine": "Evolution Sportster",
    "transmission": "5-Speed",
    "fuelTank": "8L",
    "tires": "F18in/R16in",
    "weight": "330kg",
    "style": "Chopper",
    "builder": "@build_by_jose",
    "painter": "@blue_motel_960",
    "thumbnail": {
     "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/f00136bdb1b843588b97ae08a23a15a0/indigo_1.jpg",
     "height": 2000,
     "width": 3000
    },
    "gallery": [
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/56d710b6bceb4fe593bac5a5f80c320a/indigo_2.jpg",
      "height": 2000,
      "width": 3000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/20158fef4b5b4492b15cc661a064071f/indigo_3.jpg",
      "height": 2000,
      "width": 3000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/9fc22947058e4612976e80aa29112365/indigo_4.jpg",
      "height": 2000,
      "width": 3000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/d38c2cd377ab462f885931fac33f69f5/indigo_5.jpg",
      "height": 2000,
      "width": 3000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/3715fd7df3c74befb444c86b3362bc72/indigo_6.jpg",
      "height": 2000,
      "width": 3000
     },
     {
      "url": "https://images.microcms-assets.io/assets/f1a917e6798140ef89ee97ccedb54ec5/f34da7ce67814f8d9faaf4d590e1282b/indigo_7.jpg",
      "height": 2000,
      "width": 3000
     }
    ],
    "dayRidePrice": 28000,
    "multiDayPrice": 64000,
    "bokunDayRideId": "1286162",
    "bokunMultiDayId": "1286163",
    "order": 9
   }
  ],
  "totalCount": 8,
  "offset": 0,
  "limit": 10
 },
 "siteConfig": {
  "businessHours": "10:00 - 18:00",
  "address": "神奈川県鎌倉市小町1-15-2",
  "mapUrl": "https://maps.app.goo.gl/BiByu9Q6iXXFKN9E9",
  "phone": "0467379926",
  "instagramChopper": "https://instagram.com/beetlerider_japan",
  "instagramEbike": "https://instagram.com/beetlerider_ebike"
 },
 "instagram": [
  {
   "image": {
    "url": "/assets/ig/chopper-1.webp",
    "width": 800,
    "height": 1000
   },
   "account": "chopper",
   "altText": "",
   "order": 1
  },
  {
   "image": {
    "url": "/assets/ig/chopper-2.webp",
    "width": 800,
    "height": 1000
   },
   "account": "chopper",
   "altText": "",
   "order": 2
  },
  {
   "image": {
    "url": "/assets/ig/chopper-3.webp",
    "width": 800,
    "height": 1000
   },
   "account": "chopper",
   "altText": "",
   "order": 3
  },
  {
   "image": {
    "url": "/assets/ig/ebike-1.webp",
    "width": 800,
    "height": 1000
   },
   "account": "ebike",
   "altText": "",
   "order": 1
  },
  {
   "image": {
    "url": "/assets/ig/ebike-2.webp",
    "width": 800,
    "height": 1000
   },
   "account": "ebike",
   "altText": "",
   "order": 2
  },
  {
   "image": {
    "url": "/assets/ig/ebike-3.webp",
    "width": 800,
    "height": 1000
   },
   "account": "ebike",
   "altText": "",
   "order": 3
  }
 ]
} as const;
export const cmsSnapshot = {
  vehicles: snap.vehicles as unknown as List<Vehicle>,
  siteConfig: snap.siteConfig as unknown as SiteConfig,
  instagram: snap.instagram as unknown as InstagramPost[],
};
