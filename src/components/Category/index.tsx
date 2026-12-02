import styles from "./index.module.css";
import type { Category } from "../../libs/microcms";
import { categoryColor } from "@/libs/categoryColors";

type Props = {
  categories: Category[] | undefined;
  /** 置く場所の背景。dark のときは黒背景で読みやすい明るい色にする */
  tone?: "light" | "dark";
};

export default function Category({ categories, tone = "light" }: Props) {
  const toneClass = tone === "dark" ? styles.dark : "";
  if (!categories || categories.length === 0) {
    return (
      <span className={`${styles.tag} ${toneClass}`} data-color="gray">
        未分類
      </span>
    );
  }
  return (
    <>
      {categories.map((cat) => (
        <span key={cat.id} className={`${styles.tag} ${toneClass}`} data-color={categoryColor(cat.name)}>
          {cat.name}
        </span>
      ))}
    </>
  );
}
