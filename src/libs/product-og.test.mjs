import { test } from "node:test";
import assert from "node:assert/strict";
import { findOgImage, productOgResponse } from "./product-og.ts";
const site = "https://know-me.vmworks.workers.dev";
const html = (value) => new Response(value, { headers: { "Content-Type": "text/html; charset=utf-8" } });

test("属性順・HTMLエンティティ・相対画像URLを処理する", () => {
  assert.equal(findOgImage('<meta content="/opengraph-image.png?v=2&amp;size=large" property="og:image">', site), `${site}/opengraph-image.png?v=2&size=large`);
});
test("外部ホスト・危険なスキーム・空の値は採用しない", () => {
  for (const value of ["https://evil.example/image.png", "http://127.0.0.1/image", "javascript:alert(1)", "", "https://user:pass@know-me.vmworks.workers.dev/x"]) {
    assert.equal(findOgImage(`<meta property="og:image" content="${value}">`, site), null);
  }
  assert.equal(findOgImage('<meta property="og:image">', site), null);
  assert.equal(findOgImage('<!-- <meta property="og:image" content="/fake"> -->', site), null);
});
test("許可済みサービスだけを取得し5分間キャッシュする", async () => {
  const result = await productOgResponse("know-me", async (url, options) => {
    assert.equal(url, site);
    assert.equal(options.redirect, "manual");
    return html('<head><meta property="og:image" content="/og.png?v=new"></head>');
  });
  assert.equal(result.status, 302);
  assert.equal(result.headers.get("location"), `${site}/og.png?v=new`);
  assert.match(result.headers.get("cache-control"), /max-age=300/);
});
test("任意URL・不明な商品・オブジェクトの継承キーでは取得しない", async () => {
  for (const id of ["https://evil.example", "unknown", "toString", "__proto__"]) {
    assert.equal((await productOgResponse(id, async () => { throw new Error("must not fetch"); })).status, 404);
  }
});
test("取得失敗・OGPなし・大きすぎるHTMLでは固定画像を維持するためエラーを返す", async () => {
  for (const fetcher of [
    async () => { throw new Error("timeout"); },
    async () => new Response(null, { status: 500 }),
    async () => new Response(null, { status: 302, headers: { Location: "https://evil.example/" } }),
    async () => html('<head><title>no OGP</title></head>'),
    async () => html('x'.repeat(512 * 1024 + 1)),
  ]) {
    const result = await productOgResponse("know-me", fetcher);
    assert.equal(result.status, 503);
    assert.equal(result.headers.get("cache-control"), "no-store");
  }
});
