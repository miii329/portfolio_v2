import type { ElementType, ReactNode } from "react";
import styles from "./SlideIn.module.css";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number; // アニメーションを遅らせる時間（秒）
  as?: ElementType; // タグを自由に変更可能にする
};

/**
 * 画面に入ったらスライドインする要素。
 * 表示の切り替えは Layout の共通スクリプト（IntersectionObserver）が
 * data-visible を付けて行うので、静的に描画しても動く。
 */
export default function SlideIn({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: Props) {
  return (
    <Tag
      data-slide-in=""
      className={`${styles.slideIn} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
