// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import assetHash from './scripts/asset_hash.mjs';
import slashLinks from './scripts/slash_links.mjs';
import logical from './scripts/i18n/logical.mjs';
import { TANDEM_PUBLIC, TANDEM_PATH } from './scripts/tandem_public.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://beetlerider.com',
  // microCMS画像をビルド時に取り込み・最適化してCloudflareから配信（microCMS転送量の超過対策・2026-06-29）
  image: {
    domains: ['images.microcms-assets.io'],
  },
  integrations: [
    sitemap({
      // 期間限定の特設ページ（noindex）と、部品の見本（/d4-kit/・/d8-kit/・noindex・本番に出す前に消すかはまとめ役）はサイトマップに載せない
      filter: (page) => !page.includes('/beetle-run') && !/\/404\/?$/.test(page) && !page.includes('/d4-kit') && !page.includes('/d8-kit/') && !page.includes('/d9-kit/') && !page.includes('/map-test/') && (TANDEM_PUBLIC || !page.includes(TANDEM_PATH + '/')),   // 三浦 ガイドツアーは公開の印が立つまで載せない（W283）
      i18n: {
        defaultLocale: 'ja',
        locales: {
          ja: 'ja-JP',
          en: 'en-US',
        },
      },
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
    slashLinks(),
    assetHash(),
  ],
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en'],
    routing: {
      prefixDefaultLocale: false,  // ja → /, en → /en/
    },
  },
  vite: {
    plugins: [tailwindcss()],
    css: { postcss: { plugins: [logical()] } },
  },
});
