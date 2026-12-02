# Visionary Mate

Astro + React + microCMS で作ったポートフォリオサイトです。Cloudflare Workers にデプロイします。

## 構成

- **Astro**：ページはビルド時に静的生成（microCMS の記事も含む）
- **React**：動きのある部品だけ島（island）として読み込み（メニュー・検索欄・問い合わせフォーム）
- **リクエスト時に処理するもの**（Cloudflare Workers 上）
  - `/news/search`：ニュース検索
  - `/api/contact`：問い合わせフォームの送信（Zoho CRM の見込み客に登録する）
- **スタイル**：Tailwind CSS v4 + CSS Modules

## 開発

Node.js 22.23.4 以上が必要です（`.node-version` / `.tool-versions`）。

```bash
pnpm install
pnpm dev
```

`.env.example` をコピーして `.env.local` を作り、値を入れてください（`cp .env.example .env.local`）。

```
MICROCMS_SERVICE_DOMAIN=
MICROCMS_API_KEY=
ZOHO_CLIENT_ID=
ZOHO_CLIENT_SECRET=
ZOHO_REFRESH_TOKEN=
# 日本以外の地域でアカウントを作った場合だけ指定（例：https://accounts.zoho.com）
# ZOHO_ACCOUNTS_URL=
```

## デプロイ（Cloudflare Workers）

```bash
pnpm run deploy
```

初回は Cloudflare にシークレットを登録してください。

```bash
pnpm wrangler secret put MICROCMS_SERVICE_DOMAIN
pnpm wrangler secret put MICROCMS_API_KEY
pnpm wrangler secret put ZOHO_CLIENT_ID
pnpm wrangler secret put ZOHO_CLIENT_SECRET
pnpm wrangler secret put ZOHO_REFRESH_TOKEN
```

## microCMS の更新を反映するには

記事ページは静的生成なので、microCMS で記事を公開・更新したら再ビルドが必要です。
Cloudflare の Workers Builds（Git 連携）を使い、microCMS の Webhook からデプロイフックを呼ぶと自動で反映されます。

## Zoho CRM の鍵の作り方

問い合わせは Zoho CRM の API で「見込み客（Leads）」に登録します。最初に一度だけ、次の手順でリフレッシュトークンを作ります。

1. [Zoho API Console](https://api-console.zoho.jp/) で「Self Client」を作り、クライアント ID とクライアントシークレットを控える
2. 「Generate Code」でスコープに `ZohoCRM.modules.leads.CREATE` を入れ、コード（数分で期限切れ）を発行する
3. すぐに次のコマンドでリフレッシュトークンに交換する（`refresh_token` の値を `ZOHO_REFRESH_TOKEN` に入れる）

```bash
curl -X POST https://accounts.zoho.jp/oauth/v2/token \
  -d grant_type=authorization_code \
  -d client_id=クライアントID \
  -d client_secret=クライアントシークレット \
  -d code=発行したコード
```

## 更新履歴

- 2026-12-03：Next.js（Vercel）から Astro（Cloudflare Workers）に移行。あわせて画像の最適化、pnpm への移行、問い合わせの送信先を HubSpot から Zoho CRM に変更（[#64](https://github.com/miii329/portfolio_v2/pull/64)）
