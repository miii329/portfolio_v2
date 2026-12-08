import { NEWS_LIST_LIMIT, WORKS_LIST_LIMIT } from "@/constants";
import styles from "./index.module.css";
import { localizePath, type Lang } from "@/i18n";

type Props = {
  totalCount: number;
  current?: number;
  type?: "works" | "news";
  lang?: Lang;
};

export default function Pagination({ totalCount, current = 1, type = "works", lang = "ja" }: Props) {
  const limit = type === "news" ? NEWS_LIST_LIMIT : WORKS_LIST_LIMIT;
  const pages = Array.from({ length: Math.ceil(totalCount / limit) }, (_, i) => i + 1);
  const basePath = localizePath(type === "news" ? "/news" : "/works", lang);

  return (
    <nav>
      <ul className={styles.container}>
        {pages.map((page) => (
          <li key={page}>
            <a href={`${basePath}/p/${page}`} className={page === current ? styles.current : ""}>
              {page}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
