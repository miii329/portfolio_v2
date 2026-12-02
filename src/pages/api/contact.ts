import type { APIRoute } from "astro";
import { submitContact } from "@/libs/contact";

// 問い合わせはリクエスト時に Cloudflare Workers 上で処理し、Zoho CRM に登録する
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();
  const result = await submitContact(formData);
  return Response.json(result, { status: result.status === "error" ? 400 : 200 });
};
