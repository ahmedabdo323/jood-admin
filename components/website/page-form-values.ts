import type { WebsitePageRow } from "@/lib/website-pages-mock";

export type Lang = "ar" | "en" | "fr";

export type WebsitePageFormValues = {
  translations: Record<Lang, { title: string; content: string }>;
  external_link: string;
  order: number;
  show_in_top_menu: boolean;
  show_in_bottom_menu: boolean;
  seo_title: string;
  seo_keywords: string;
  seo_description: string;
};

export type WebsitePageFormSubmitBody = WebsitePageFormValues;

export const DEFAULT_WEBSITE_PAGE_FORM_VALUES: WebsitePageFormValues = {
  translations: {
    ar: { title: "", content: "" },
    en: { title: "", content: "" },
    fr: { title: "", content: "" },
  },
  external_link: "",
  order: 0,
  show_in_top_menu: false,
  show_in_bottom_menu: false,
  seo_title: "",
  seo_keywords: "",
  seo_description: "",
};

export function serializeWebsitePageFormValues(
  values: WebsitePageFormValues,
): WebsitePageFormSubmitBody {
  return {
    ...values,
    order:
      values.order == null || Number.isNaN(values.order) ? 0 : values.order,
  };
}

export function websitePageRowToFormValues(
  row: WebsitePageRow,
): WebsitePageFormValues {
  return {
    ...DEFAULT_WEBSITE_PAGE_FORM_VALUES,
    order: row.order,
    translations: {
      ar: { title: row.title, content: "" },
      en: { title: "", content: "" },
      fr: { title: "", content: "" },
    },
  };
}
