import styles from "./index.module.css";
import type { FormEvent } from "react";

type Props = {
  defaultQuery?: string;
};

export default function SearchField({ defaultQuery }: Props) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = e.currentTarget.elements.namedItem("q");
    if (q instanceof HTMLInputElement) {
      const params = new URLSearchParams();
      params.set("q", q.value.trim());
      window.location.assign(`/news/search?${params.toString()}`);
    }
  };
  return (
    <form onSubmit={handleSubmit} className={`${styles.form} mb-[80px]!`} action="/news/search">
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
