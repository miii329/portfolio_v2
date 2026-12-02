import type { CSSProperties } from "react";

/** next/image の fill + objectFit: contain 相当のスタイル */
export const fillContain: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain",
};

/** microCMS の画像 API で WebP・指定幅に変換した URL を返す */
export function cmsImage(url: string, width = 800) {
  const u = new URL(url);
  u.searchParams.set("fm", "webp");
  u.searchParams.set("w", String(width));
  return u.toString();
}

export const NO_IMAGE = "/image/noimage.jpg";
