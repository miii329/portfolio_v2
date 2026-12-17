// 日本語（既定）と英語の切り替え。
// 日本語はこれまでどおりの URL（/aboutme など）、英語は /en を前に付けた URL（/en/aboutme など）にする。

export const LANGS = ["ja", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "ja";

/** URL から言語を決める（/en または /en/... なら英語） */
export function getLang(url: URL | string): Lang {
  const pathname = typeof url === "string" ? url : url.pathname;
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ja";
}

/** サイト内のパス（/news など）を、指定した言語の URL にする */
export function localizePath(path: string, lang: Lang): string {
  if (lang === "ja") return path;
  return path === "/" ? "/en/" : `/en${path}`;
}

/** 今のページと同じページの、別の言語の URL（言語切り替えのリンク先） */
export function switchLangPath(pathname: string, to: Lang): string {
  const base = getLang(pathname) === "en" ? pathname.replace(/^\/en(?=\/|$)/, "") || "/" : pathname;
  return localizePath(base, to);
}

// メニュー・フッター・フォームなど、複数のページで使う文言
export const ui = {
  ja: {
    "nav.news": "ニュース",
    "nav.works": "制作事例",
    "nav.service": "できること",
    "nav.aboutme": "運営者情報",
    "nav.contact": "お問い合わせ",
    "nav.privacy": "プライバシーポリシー",
    "nav.toggle": "メニューを開閉",
    "nav.footer": "フッターメニュー",
    "lang.switch": "言語を切り替える",

    "meta.description":
      "デザインも実装もできるエンジニアが、Web制作・LP制作・アプリ開発をお手伝いします。窓口はひとつ。企画から保守運用まで一貫して対応するので、伝言や確認の手間が少なく、スムーズに形にできます。",
    "meta.twitterDescription":
      "デザインも実装もできるエンジニアが、Web制作・LP制作・アプリ開発をお手伝いします。",

    "news.subtitle": "お知らせ",
    "news.backToList": "News一覧へ",
    "news.noResults": "検索結果がありません",
    "works.backToList": "Works一覧へ",

    "form.name": "お名前",
    "form.namePlaceholder": "田中太郎",
    "form.company": "会社名",
    "form.email": "メールアドレス",
    "form.message": "お問い合わせ内容",
    "form.messagePlaceholder": "お問い合わせ内容をご記入ください。",
    "form.privacyBefore": "",
    "form.privacyLink": "プライバシーポリシー",
    "form.privacyAfter": "をご確認のうえ、送信してください。",
    "form.submit": "送信する",
    "form.thanks1": "お問い合わせいただき、ありがとうございます。",
    "form.thanks2": "お返事まで今しばらくお待ちください。",
    "form.error": "お問い合わせの送信に失敗しました。時間をおいて再度お試しください。",
    "form.errorName": "お名前は必須項目です。",
    "form.errorEmail": "メールアドレスは必須項目です。",
    "form.errorEmailFormat": "メールアドレスの形式が誤っています。",
    "form.errorMessage": "お問い合わせ内容を入力してください。",
    "form.success": "お問い合わせを送信しました。内容確認後、ご連絡致します。",

    "notFound.title": "ページが見つかりません",
    "notFound.text": "お探しのページは見つかりませんでした。",
    "notFound.back": "トップへ戻る",
  },
  en: {
    "nav.news": "News",
    "nav.works": "Works",
    "nav.service": "Services",
    "nav.aboutme": "About",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy Policy",
    "nav.toggle": "Toggle menu",
    "nav.footer": "Footer menu",
    "lang.switch": "Switch language",

    "meta.description":
      "An engineer who designs and builds, helping with websites, landing pages and apps. One point of contact from planning to maintenance means less back-and-forth and a smoother path to launch.",
    "meta.twitterDescription": "An engineer who designs and builds websites, landing pages and apps.",

    "news.subtitle": "Updates",
    "news.backToList": "Back to News",
    "news.noResults": "No results found.",
    "works.backToList": "Back to Works",

    "form.name": "Name",
    "form.namePlaceholder": "Jane Smith",
    "form.company": "Company",
    "form.email": "Email",
    "form.message": "Message",
    "form.messagePlaceholder": "Tell me about your project or question.",
    "form.privacyBefore": "Please read the ",
    "form.privacyLink": "Privacy Policy",
    "form.privacyAfter": " before sending.",
    "form.submit": "Send",
    "form.thanks1": "Thank you for getting in touch.",
    "form.thanks2": "I'll get back to you shortly.",
    "form.error": "Your message could not be sent. Please try again later.",
    "form.errorName": "Please enter your name.",
    "form.errorEmail": "Please enter your email address.",
    "form.errorEmailFormat": "Please enter a valid email address.",
    "form.errorMessage": "Please enter a message.",
    "form.success": "Your message has been sent. I'll get back to you after reviewing it.",

    "notFound.title": "Page not found",
    "notFound.text": "The page you were looking for could not be found.",
    "notFound.back": "Back to top",
  },
} as const;

export type UIKey = keyof (typeof ui)["ja"];

/** 言語を決めて、共通の文言を引く関数を返す */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui.ja[key];
}
