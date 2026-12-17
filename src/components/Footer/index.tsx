import styles from "./index.module.css";
import { localizePath, useTranslations, type Lang } from "@/i18n";

type Props = {
  lang: Lang;
};

// フッターに並べるリンク（今サイトにある情報だけを使う）。Menu は表示中の言語に合わせる
const getColumns = (lang: Lang) => {
  const t = useTranslations(lang);
  return [
  {
    title: "Menu",
    links: [
      { label: t("nav.news"), href: localizePath("/news", lang) },
      { label: t("nav.works"), href: localizePath("/works", lang) },
      { label: t("nav.service"), href: localizePath("/service", lang) },
      { label: t("nav.aboutme"), href: localizePath("/aboutme", lang) },
      { label: t("nav.contact"), href: localizePath("/contact", lang) },
      { label: t("nav.privacy"), href: localizePath("/privacy", lang) },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "SongStash", href: "https://song.list-vm.workers.dev", external: true },
      { label: "KnowMe", href: "https://know-me.vmworks.workers.dev", external: true },
      { label: "Find Good", href: "https://find-good.vmworks.workers.dev", external: true },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "GitHub", href: "https://github.com/miii329", external: true },
      { label: "Qiita", href: "https://qiita.com/hey_miii", external: true },
      { label: "Zenn", href: "https://zenn.dev/hey_miii", external: true },
    ],
  },
  ];
};

export default function Footer({ lang }: Props) {
  const columns = getColumns(lang);
  const t = useTranslations(lang);
  // ビルドした年を入れておき、開いた時点の年とずれていればページ側のスクリプトで書き換える
  const year = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} py-[100px]! max-md:py-[70px]!`}>
      <div className={`inner ${styles.layout}`}>
        <div className={styles.brand}>
          <a href={localizePath("/", lang)} aria-label="Go to top page">
            <p className={`${styles.logo} font-barlow`}>Visionary Mate</p>
          </a>
          <p className={`${styles.tagline} font-barlow`}>
            Shaping your Vision.
            <br />
            Your visionary partner in digital creation.
          </p>
        </div>

        <nav className={styles.columns} aria-label={t("nav.footer")}>
          {columns.map((column) => (
            <div key={column.title}>
              <p className={`${styles.column_title} font-barlow`}>{column.title}</p>
              <ul className={styles.links}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <p className={styles.copyright}>
          © <span data-current-year>{year}</span> Visionary Mate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
