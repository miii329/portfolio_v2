import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import noImage from "@/assets/image/noimage.jpg";

// src/assets/image 以下の画像を "/image/..." のパスで引けるようにする
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/image/**/*.{png,jpg,jpeg,webp,avif}",
  { eager: true },
);

/** "/image/HPLP.png" のようなパスから、ビルド時に最適化できる画像を返す。なければ undefined（SVG など） */
export function localImage(path: string): ImageMetadata | undefined {
  return images[`/src/assets${path}`]?.default;
}

/** サムネイルがないときの代わりの画像（指定幅の WebP）の URL を返す */
export async function noImageSrc(width: number) {
  const image = await getImage({ src: noImage, width, format: "webp" });
  return image.src;
}
