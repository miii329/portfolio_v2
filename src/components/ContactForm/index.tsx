import { useActionState } from "react";
import styles from "./index.module.css";
import SlideIn from "../SlideIn";
import type { FormState } from "@/libs/contact";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  // HubSpot のトラッキング Cookie（hubspotutk）を送信時に読み取る
  const hutk =
    document.cookie
      .split("; ")
      .find((row) => row.startsWith("hubspotutk="))
      ?.split("=")[1] ?? "";
  formData.set("hutk", hutk);

  try {
    const res = await fetch("/api/contact", { method: "POST", body: formData });
    return (await res.json()) as FormState;
  } catch {
    return {
      status: "error",
      message: "お問い合わせの送信に失敗しました。時間をおいて再度お試しください。",
    };
  }
}

const initialState: FormState = {
  status: "",
  message: "",
};

export default function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);

  const handleSubmit = () => {
    window.gtag?.("event", "contact", { value: "submit" });
  };

  if (state.status === "success") {
    return (
      <p className={styles.success}>
        お問い合わせいただき、ありがとうございます。
        <br />
        お返事まで今しばらくお待ちください。
      </p>
    );
  }
  return (
    <form className={styles.form} action={formAction} onSubmit={handleSubmit}>
      <SlideIn className={styles.item} delay={1.3}>
        <label className={styles.label} htmlFor="name">
          お名前 <span className={styles.required}>*</span>
        </label>
        <input
          className={styles.textfield}
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          placeholder="田中太郎"
          required
        />
      </SlideIn>

      <SlideIn className={styles.item} delay={1.4}>
        <label className={styles.label} htmlFor="company">
          会社名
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
          メールアドレス <span className={styles.required}>*</span>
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
          お問い合わせ内容 <span className={styles.required}>*</span>
        </label>
        <textarea
          className={styles.textarea}
          id="message"
          name="message"
          autoComplete="message"
          placeholder="お問い合わせ内容をご記入ください。"
          required
        />
      </SlideIn>

      <SlideIn className={styles.action} delay={1.7}>
        {state.status === "error" && (
          <p className={styles.error}>{state.message}</p>
        )}
        <input type="submit" value="送信する" className={styles.button} />
      </SlideIn>
    </form>
  );
}
