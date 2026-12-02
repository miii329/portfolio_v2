// お知らせのカテゴリ名ごとのタグの色。ここにないカテゴリはグレーになる
// 新しいカテゴリを microCMS で作ったら、ここに1行足すと色が付く
export const categoryColors: Record<string, CategoryColor> = {
  エンジニアリング: "blue",
  開発者体験: "blue",
  セキュリティ: "blue",
  デザイン: "pink",
  UI: "purple",
  UX: "purple",
  マーケティング: "amber",
  イベント: "green",
};

export type CategoryColor = "blue" | "pink" | "purple" | "amber" | "green" | "gray";

export function categoryColor(name: string): CategoryColor {
  return categoryColors[name] ?? "gray";
}
