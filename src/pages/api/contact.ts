import type { APIRoute } from "astro";
import { createContactDate } from "@/libs/contact";

// 問い合わせはリクエスト時に Cloudflare Workers 上で処理する
export const prerender = false;

export const POST: APIRoute = async ({ request, site, clientAddress }) => {
  const formData = await request.formData();
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0] ??
    clientAddress ??
    "";
  const siteUrl = (site ?? new URL(request.url)).origin;

  const result = await createContactDate(formData, ip, siteUrl);
  return Response.json(result, { status: result.status === "error" ? 400 : 200 });
};
