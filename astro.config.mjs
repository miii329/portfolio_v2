// @ts-check
import { defineConfig, envField } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://visionary-mate.vmworks.workers.dev",
  // ページは基本ビルド時に静的生成し、検索・問い合わせだけリクエスト時に処理する
  output: "static",
  adapter: cloudflare({
    // microCMS の取得はビルド時に Node で行い、.env.local の値を使う
    prerenderEnvironment: "node",
    // ローカル画像はビルド時に sharp で変換する（Cloudflare Images は使わない）。
    // microCMS の画像は microCMS の画像 API で変換する
    imageService: "compile",
  }),
  // セッションは使わないので、KV の自動作成を止める
  session: false,
  integrations: [
    react(),
    // ビルドした全ページの一覧（/sitemap-index.xml）を作り、検索エンジンに渡す。
    // ページ送り（/news/p/2 など）は一覧の続き、検索ページは検索語がないと中身がないので載せない
    sitemap({
      filter: (page) => !/\/p\/\d+\/?$/.test(page) && !page.includes("/news/search"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      MICROCMS_SERVICE_DOMAIN: envField.string({ context: "server", access: "secret" }),
      MICROCMS_API_KEY: envField.string({ context: "server", access: "secret" }),
      // 問い合わせの登録先（Zoho CRM）。ビルドでは使わないので省略可にし、送信時に確かめる
      ZOHO_CLIENT_ID: envField.string({ context: "server", access: "secret", optional: true }),
      ZOHO_CLIENT_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
      ZOHO_REFRESH_TOKEN: envField.string({ context: "server", access: "secret", optional: true }),
      // アカウントを作った地域の認証サーバー（日本は accounts.zoho.jp）
      ZOHO_ACCOUNTS_URL: envField.string({
        context: "server",
        access: "secret",
        default: "https://accounts.zoho.jp",
      }),
    },
  },
});
