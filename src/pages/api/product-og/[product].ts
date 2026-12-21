import type { APIRoute } from "astro";
import { productOgResponse } from "@/libs/product-og";

export const prerender = false;
export const GET: APIRoute = ({ params }) => productOgResponse(params.product ?? "");
