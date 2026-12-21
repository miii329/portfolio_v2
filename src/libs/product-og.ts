import { Parser } from "htmlparser2";

// 任意のURLは受け付けない。運営するサービスのトップページだけを取得する。
export const productSites: Record<string, string> = {
  "know-me": "https://know-me.vmworks.workers.dev",
  "find-good": "https://find-good.vmworks.workers.dev",
  "song-stash": "https://song.list-vm.workers.dev",
};

export function findOgImage(html: string, site: string): string | null {
  let image: string | null = null;
  const parser = new Parser({
    onopentag(name, attrs) {
      if (name !== "meta" || attrs.property?.toLowerCase() !== "og:image" || !attrs.content?.trim() || image) return;
      try {
        const url = new URL(attrs.content, site);
        // 外部ホストや認証情報入りURLへの転送を禁止する。
        if (url.protocol === "https:" && url.origin === new URL(site).origin && !url.username && !url.password) {
          image = url.href;
        }
      } catch { /* 不正なメタタグは無視する */ }
    },
  });
  parser.end(html);
  return image;
}

export async function productOgResponse(id: string, fetcher: typeof fetch = fetch): Promise<Response> {
  const site = Object.hasOwn(productSites, id) ? productSites[id] : undefined;
  if (!site) return new Response(null, { status: 404 });
  try {
    const options = {
      // Workers は redirect: "error" に対応していない。転送は追わず、3xx は下の response.ok で失敗にする。
      redirect: "manual" as const,
      signal: AbortSignal.timeout(5000),
      headers: { Accept: "text/html" },
      cf: { cacheTtl: 300, cacheEverything: true },
    };
    const response = await fetcher(site, options);
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html") || !response.body) throw new Error("HTML unavailable");
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let html = "", bytes = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > 512 * 1024) throw new Error("HTML too large");
        html += decoder.decode(value, { stream: true });
        if (/<\/head\s*>/i.test(html)) break;
      }
      html += decoder.decode();
    } finally {
      await reader.cancel();
    }
    const image = findOgImage(html, site);
    if (!image) throw new Error("OG image unavailable");
    return new Response(null, {
      status: 302,
      headers: { Location: image, "Cache-Control": "public, max-age=300" },
    });
  } catch {
    // ブラウザ側は現在の固定画像をそのまま表示する。
    return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
