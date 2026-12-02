# Visionary Mate

Astro + React + microCMS で作ったポートフォリオサイトです。Cloudflare Workers にデプロイします。

## 構成

- **Astro**：ページはビルド時に静的生成（microCMS の記事も含む）
- **React**：動きのある部品だけ島（island）として読み込み（メニュー・検索欄・問い合わせフォーム）
- **リクエスト時に処理するもの**（Cloudflare Workers 上）
  - `/news/search`：ニュース検索
  - `/api/contact`：問い合わせフォームの送信（HubSpot に送る）
- **スタイル**：Tailwind CSS v4 + CSS Modules

## 開発

Node.js 22.23.4 以上が必要です（`.node-version` / `.tool-versions`）。

```bash
pnpm install
pnpm dev
```

`.env.local` に次の値を入れてください。

```
MICROCMS_SERVICE_DOMAIN=
MICROCMS_API_KEY=
HUBSPOT_PORTAL_ID=
HUBSPOT_FORM_ID=
```

## デプロイ（Cloudflare Workers）

```bash
pnpm run deploy
```

初回は Cloudflare にシークレットを登録してください。

```bash
pnpm wrangler secret put MICROCMS_SERVICE_DOMAIN
pnpm wrangler secret put MICROCMS_API_KEY
pnpm wrangler secret put HUBSPOT_PORTAL_ID
pnpm wrangler secret put HUBSPOT_FORM_ID
```

## microCMS の更新を反映するには

記事ページは静的生成なので、microCMS で記事を公開・更新したら再ビルドが必要です。
Cloudflare の Workers Builds（Git 連携）を使い、microCMS の Webhook からデプロイフックを呼ぶと自動で反映されます。
