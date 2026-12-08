import styles from "./index.module.css";
import type { FormEvent } from "react";
import { localizePath, type Lang } from "@/i18n";

type Props = {
  defaultQuery?: string;
  lang?: Lang;
};

export default function SearchField({ defaultQuery, lang = "ja" }: Props) {
  const searchPath = localizePath("/news/search", lang);
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = e.currentTarget.elements.namedItem("q");
    if (q instanceof HTMLInputElement) {
      const params = new URLSearchParams();
      params.set("q", q.value.trim());
      window.location.assign(`${searchPath}?${params.toString()}`);
    }
  };
  return (
    <form onSubmit={handleSubmit} className={`${styles.form} mb-[80px]!`} action={searchPath}>
      <label className={styles.search}>
        <img
          src="/image/search.svg"
          alt="Search Icon"
          width={20}
          height={20}
          className={styles.searchIcon}
        />
        <input
          type="text"
          name="q"
          defaultValue={defaultQuery}
          placeholder="Search..."
          className={styles.searchInput}
        />
      </label>
    </form>
  );
}
