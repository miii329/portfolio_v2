import styles from "./index.module.css";
import Category from "../Category";
import SlideIn from "../SlideIn";
import Date from "../Date";
import type { News } from "@/libs/microcms";
import { cmsImage, fillContain } from "@/libs/image";
import { localizePath, type Lang } from "@/i18n";

type Props = {
  news: News[];
  /** サムネイルがないときの画像の URL */
  noImage: string;
  lang?: Lang;
};

export default function NewsList({ news, noImage, lang = "ja" }: Props) {
  return (
    <SlideIn delay={0.2}>
      <ul className={styles.news_list}>
        {news.map((article, index) => (
          <SlideIn as="li" key={article.id} className={styles.news_item} delay={0.6 + index * 0.1}>
            <a href={localizePath(`/news/${article.id}`, lang)} className={styles.news_link}>
              <div className={styles.news_image}>
                <img
                  src={article.thumbnail ? cmsImage(article.thumbnail.url, 400) : noImage}
                  alt={article.thumbnail ? article.title : "No Image"}
                  loading="lazy"
                  decoding="async"
                  style={fillContain}
                />
              </div>

              <dl className={styles.news_wrapper}>
                <dt>
                  <h3>{article.title}</h3>
                </dt>
                <dd>
                  <span className={`flex flex-wrap gap-x-[15px] gap-y-0 ${styles.news_category}`}>
                    <Category categories={article.categories} />
                  </span>
                </dd>
                <dd>
                  <span>
                    <Date date={article.publishedAt} />
                  </span>
                </dd>
              </dl>
            </a>
          </SlideIn>
        ))}
      </ul>
    </SlideIn>
  );
}
