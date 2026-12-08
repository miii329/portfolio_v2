import { useActionState } from "react";
import styles from "./index.module.css";
import SlideIn from "../SlideIn";
import type { FormState } from "@/libs/contact";
import { localizePath, useTranslations, type Lang } from "@/i18n";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const lang = formData.get("lang") === "en" ? "en" : "ja";
  try {
    const res = await fetch("/api/contact", { method: "POST", body: formData });
    return (await res.json()) as FormState;
  } catch {
    return { status: "error", message: useTranslations(lang)("form.error") };
  }
}

const initialState: FormState = {
  status: "",
  message: "",
};

type Props = {
  lang?: Lang;
};

export default function ContactForm({ lang = "ja" }: Props) {
  const [state, formAction] = useActionState(submitContact, initialState);
  const t = useTranslations(lang);

  const handleSubmit = () => {
    window.gtag?.("event", "contact", { value: "submit" });
  };

  if (state.status === "success") {
    return (
      <p className={styles.success}>
        {t("form.thanks1")}
        <br />
        {t("form.thanks2")}
      </p>
    );
  }
  return (
    <form className={styles.form} action={formAction} onSubmit={handleSubmit}>
      {/* 送信結果のメッセージを、表示中の言語で返してもらう */}
      <input type="hidden" name="lang" value={lang} />
      <SlideIn className={styles.item} delay={1.3}>
        <label className={styles.label} htmlFor="name">
          {t("form.name")} <span className={styles.required}>*</span>
        </label>
        <input
          className={styles.textfield}
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          placeholder={t("form.namePlaceholder")}
          required
        />
      </SlideIn>

      <SlideIn className={styles.item} delay={1.4}>
        <label className={styles.label} htmlFor="company">
          {t("form.company")}
        </label>
        <input
          className={styles.textfield}
          type="text"
          id="company"
          autoComplete="company"
          name="company"
        />
      </SlideIn>

      <SlideIn className={styles.item} delay={1.5}>
        <label className={styles.label} htmlFor="email">
          {t("form.email")} <span className={styles.required}>*</span>
        </label>
        <input
          className={styles.textfield}
          type="text"
          id="email"
          name="email"
          autoComplete="email"
          placeholder="example@example.com"
          required
        />
      </SlideIn>

      <SlideIn className={styles.item} delay={1.6}>
        <label className={styles.label} htmlFor="message">
          {t("form.message")} <span className={styles.required}>*</span>
        </label>
        <textarea
          className={styles.textarea}
          id="message"
          name="message"
          autoComplete="message"
          placeholder={t("form.messagePlaceholder")}
          required
        />
      </SlideIn>

      <SlideIn className={styles.action} delay={1.7}>
        <p className={styles.privacy_note}>
          {t("form.privacyBefore")}
          <a href={localizePath("/privacy", lang)} target="_blank" rel="noopener noreferrer">
            {t("form.privacyLink")}
          </a>
          {t("form.privacyAfter")}
        </p>
        {state.status === "error" && (
          <p className={styles.error}>{state.message}</p>
        )}
        <input type="submit" value={t("form.submit")} className={styles.button} />
      </SlideIn>
    </form>
  );
}
