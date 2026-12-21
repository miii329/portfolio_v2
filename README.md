# Visionary Mate

Astro + React + microCMS で作ったポートフォリオサイトです。Cloudflare Workers にデプロイします。

## 構成

- **Astro**：ページはビルド時に静的生成（microCMS の記事も含む）
- **React**：動きのある部品だけ島（island）として読み込み（メニュー・検索欄・問い合わせフォーム）
- **リクエスト時に処理するもの**（Cloudflare Workers 上）
  - `/api/product-og/:product`：自社サービスのOGP画像URLを取得
  - `/news/search`：ニュース検索
  - `/api/contact`：問い合わせフォームの送信（Zoho CRM の見込み客に登録する）
- **スタイル**：Tailwind CSS v4 + CSS Modules

## 開発

Node.js 22 系が必要です（`.node-version`）。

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

## 旧サイト（Vercel）からの転送

以前公開していた `https://visionary-mate.vercel.app` は、`vercel.json` の設定で今のサイトへ同じパスのまま恒久的に転送（308）しています。Vercel ではビルドをせず、転送だけを行います。

## アクセス解析と自分のアクセスの除外

- Google Analytics（測定 ID：`G-5015YP6RV0`）と Microsoft Clarity（ID：`znzcr0k8fj`）を使っています。どちらも本番だけで読み込み、手元の `pnpm dev` では計測しません。
- GA のデータは「visionary-mate」というストリームに入ります。Vercel 時代から同じ測定 ID を使っているので、それまでのデータとつながっています。
- 自分のアクセスを計測から外すには、そのブラウザで一度だけ `?notrack` を付けて開きます。
  - 例：`https://visionary-mate.vmworks.workers.dev/?notrack`
  - 「除外しました」と出れば完了です。以後そのブラウザでは GA も Clarity も読み込みません。回線が Wi-Fi でもモバイルでも同じです。
  - 計測を再開するには `?track` を付けて開きます。
  - 印はブラウザごとに localStorage に保存されます。端末やブラウザ（Safari / Chrome）ごとに開いてください。サイトデータを消したときは開き直します。プライベートブラウズでは残りません。
- 自宅の回線は、GA の管理画面でも除外できます。
  - 設定場所：管理 → データストリーム → タグ設定を行う → 内部トラフィックの定義
  - 登録したあと、データフィルタ「Internal Traffic」を「有効」にします。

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

## 自社サービス紹介のOGP画像

トップページ（日英）の紹介画像は固定画像を先に表示し、画面に近づくと `/api/product-og/:product` から最新の `og:image` を取得して差し替えます。KnowMe・Find Good・SongStashが対象です。公開先のOGP更新後は、このサイトを再ビルドする必要はありません。HTML取得と転送先は各5分キャッシュするため、反映まで通常5〜10分程度と再読み込みが必要です（画像配信元のキャッシュ設定にも依存します）。

取得失敗・OGP未設定・JavaScript無効時は `src/assets/image/products/` の固定画像を表示します。取得先は登録済みの3サービスに限定し、同一オリジンのHTTPS画像のみ許可します。新しいサービスや画像CDNを使う際は `src/libs/product-og.ts` を更新してください。
