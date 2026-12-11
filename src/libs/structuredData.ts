// 構造化データ（JSON-LD）。検索エンジンに「このサイトは何を提供しているか」を機械が読める形で伝える
// https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
import { localizePath, useTranslations, type Lang } from "@/i18n";

type Thing = Record<string, unknown>;

const SITE_NAME = "Visionary Mate";

/** サイト内で使い回す ID。ほかのデータから「同じ事業者」として参照する */
export const ids = (site: URL) => ({
  website: new URL("/#website", site).toString(),
  organization: new URL("/#organization", site).toString(),
});

const copy = {
  ja: {
    description:
      "デザイナー兼エンジニアとして、Web制作・LP制作・アプリ開発を行っています。デザインから実装、公開後の保守運用まで対応します。",
    services: ["Web制作・LP制作・アプリ開発", "バナー制作", "UI/UX 改善", "Web サイトの保守運用"],
  },
  en: {
    description:
      "A designer and engineer building websites, landing pages and apps, from design and implementation to ongoing maintenance.",
    services: ["Website, landing page and app development", "Banner design", "UI/UX improvement", "Website maintenance"],
  },
} satisfies Record<Lang, { description: string; services: string[] }>;

/** 全ページ共通：サイトそのもの（WebSite）と運営者（Organization） */
export function siteGraph(site: URL, lang: Lang): Thing[] {
  const id = ids(site);
  const home = new URL(localizePath("/", lang), site).toString();
  return [
    {
      "@type": "WebSite",
      "@id": id.website,
      url: home,
      name: SITE_NAME,
      inLanguage: lang,
      publisher: { "@id": id.organization },
    },
    {
      "@type": "Organization",
      "@id": id.organization,
      name: SITE_NAME,
      url: new URL("/", site).toString(),
      logo: new URL("/apple-touch-icon.png", site).toString(),
      image: new URL("/image/ogp.png", site).toString(),
      description: copy[lang].description,
      areaServed: "JP",
      knowsAbout: ["Web制作", "LP制作", "アプリ開発", "UI/UX デザイン", "Jamstack", "Astro", "Next.js", "microCMS"],
      makesOffer: copy[lang].services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, provider: { "@id": id.organization } },
      })),
      sameAs: ["https://github.com/miii329", "https://qiita.com/hey_miii", "https://zenn.dev/hey_miii"],
    },
  ];
}

/**
 * パンくず（トップ > 一覧 > 詳細）。URL から組み立てる
 * ページ送り（/p/2）と検索結果はパンくずを出さない
 */
export function breadcrumb(site: URL, pathname: string, lang: Lang, pageTitle?: string): Thing | null {
  const t = useTranslations(lang);
  const path = lang === "en" ? pathname.replace(/^\/en(?=\/|$)/, "") : pathname;
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 0 || segments.includes("p") || segments.includes("search")) return null;

  const names: Record<string, string> = {
    news: t("nav.news"),
    works: t("nav.works"),
    service: t("nav.service"),
    aboutme: t("nav.aboutme"),
    contact: t("nav.contact"),
    privacy: t("nav.privacy"),
  };
  const items = [{ name: SITE_NAME, path: "/" }];
  segments.forEach((segment, i) => {
    const isLast = i === segments.length - 1;
    const name = names[segment] ?? (isLast ? pageTitle : undefined);
    if (name) items.push({ name, path: `/${segments.slice(0, i + 1).join("/")}/` });
  });
  if (items.length < 2) return null;

  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(localizePath(item.path, lang), site).toString(),
    })),
  };
}

/** ニュース記事 */
export function articleData(
  site: URL,
  url: URL,
  article: { title: string; description?: string; publishedAt: string; updatedAt?: string; thumbnail?: { url: string } },
): Thing {
  const id = ids(site);
  return {
    "@type": "BlogPosting",
    "@id": `${new URL(url.pathname, site).toString()}#article`,
    mainEntityOfPage: new URL(url.pathname, site).toString(),
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    image: article.thumbnail ? [article.thumbnail.url] : [new URL("/image/ogp.png", site).toString()],
    author: { "@id": id.organization },
    publisher: { "@id": id.organization },
    inLanguage: "ja",
  };
}

/** 制作実績 */
export function workData(
  site: URL,
  url: URL,
  work: { title: string; summary?: string; publishedAt: string; workImage?: { url: string } },
): Thing {
  const id = ids(site);
  return {
    "@type": "CreativeWork",
    "@id": `${new URL(url.pathname, site).toString()}#work`,
    url: new URL(url.pathname, site).toString(),
    name: work.title,
    description: work.summary,
    datePublished: work.publishedAt,
    image: work.workImage?.url,
    creator: { "@id": id.organization },
    inLanguage: "ja",
  };
}

/** <script type="application/ld+json"> に入れる文字列。"</script>" で途中終了しないよう < を逃がす */
export function toJsonLd(graph: Thing[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
