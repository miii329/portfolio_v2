import {
  ZOHO_ACCOUNTS_URL,
  ZOHO_CLIENT_ID,
  ZOHO_CLIENT_SECRET,
  ZOHO_REFRESH_TOKEN,
} from "astro:env/server";
import { useTranslations, type Lang } from "@/i18n";

export type FormState = {
  status: "success" | "error" | "";
  message: string;
};

type ContactInput = {
  name: string;
  company: string;
  email: string;
  message: string;
};

function validateEmail(email: string) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function getField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function validate(input: ContactInput, lang: Lang): FormState | null {
  const t = useTranslations(lang);
  if (!input.name) return { status: "error", message: t("form.errorName") };
  if (!input.email) return { status: "error", message: t("form.errorEmail") };
  if (!validateEmail(input.email)) {
    return { status: "error", message: t("form.errorEmailFormat") };
  }
  if (!input.message) {
    return { status: "error", message: t("form.errorMessage") };
  }
  return null;
}

/** リフレッシュトークンから Zoho のアクセストークンと API のドメインを取得する */
async function getZohoAccessToken() {
  if (!ZOHO_CLIENT_ID || !ZOHO_CLIENT_SECRET || !ZOHO_REFRESH_TOKEN) {
    throw new Error("Zoho CRM の設定（ZOHO_CLIENT_ID / ZOHO_CLIENT_SECRET / ZOHO_REFRESH_TOKEN）がありません");
  }
  const params = new URLSearchParams({
    refresh_token: ZOHO_REFRESH_TOKEN,
    client_id: ZOHO_CLIENT_ID,
    client_secret: ZOHO_CLIENT_SECRET,
    grant_type: "refresh_token",
  });
  const res = await fetch(`${ZOHO_ACCOUNTS_URL}/oauth/v2/token`, {
    method: "POST",
    body: params,
  });
  const json = (await res.json()) as { access_token?: string; api_domain?: string; error?: string };
  if (!json.access_token || !json.api_domain) {
    throw new Error(`Zoho のアクセストークンを取得できませんでした: ${json.error ?? res.status}`);
  }
  return { accessToken: json.access_token, apiDomain: json.api_domain };
}

/** 問い合わせを Zoho CRM の見込み客（Leads）として登録する */
async function createZohoLead(input: ContactInput) {
  const { accessToken, apiDomain } = await getZohoAccessToken();
  const res = await fetch(`${apiDomain}/crm/v8/Leads`, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: [
        {
          // Leads は「姓」と「会社名」が必須項目なので、名前は姓にまとめて入れる
          Last_Name: input.name,
          Company: input.company || "（未記入）",
          Email: input.email,
          Description: input.message,
        },
      ],
      // Zoho 側のワークフロー（通知メールなど）を動かす
      trigger: ["workflow"],
    }),
  });
  const json = (await res.json()) as { data?: { code?: string; message?: string }[] };
  const result = json.data?.[0];
  if (result?.code !== "SUCCESS") {
    throw new Error(`Zoho CRM への登録に失敗しました: ${result?.code ?? res.status} ${result?.message ?? ""}`);
  }
}

export async function submitContact(formData: FormData): Promise<FormState> {
  // フォームが送ってきた言語でメッセージを返す（英語ページからなら英語）
  const lang: Lang = getField(formData, "lang") === "en" ? "en" : "ja";
  const t = useTranslations(lang);
  const input: ContactInput = {
    name: getField(formData, "name"),
    company: getField(formData, "company"),
    email: getField(formData, "email"),
    message: getField(formData, "message"),
  };

  const error = validate(input, lang);
  if (error) return error;

  try {
    await createZohoLead(input);
  } catch (e) {
    console.error(e);
    return { status: "error", message: t("form.error") };
  }
  return {
    status: "success",
    message: t("form.success"),
  };
}
