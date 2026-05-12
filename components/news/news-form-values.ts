import type { UploadFile } from "antd/es/upload/interface";
import type { NewsRow } from "@/lib/news-mock";

export type Lang = "ar" | "en" | "fr";

export type NewsFormValues = {
  translations: Record<Lang, { title: string }>;
  details: string;
  category: string;
  image?: UploadFile[];
  seo_title: string;
  seo_keywords: string;
  seo_description: string;
  custom_link: string;
};

export type NewsFormSubmitBody = Omit<NewsFormValues, "image"> & {
  image: string[];
};

export const NEWS_DETAILS_PREVIEW_BASE =
  "https://association.sabel.io/News/Details/";

export const DEFAULT_NEWS_FORM_VALUES: NewsFormValues = {
  translations: {
    ar: { title: "" },
    en: { title: "" },
    fr: { title: "" },
  },
  details: "",
  category: "",
  image: [],
  seo_title: "",
  seo_keywords: "",
  seo_description: "",
  custom_link: "",
};

export function normFile(e: { fileList?: UploadFile[] } | UploadFile[]) {
  if (Array.isArray(e)) return e;
  return e?.fileList ?? [];
}

export function serializeNewsFormValues(
  values: NewsFormValues,
): NewsFormSubmitBody {
  return {
    ...values,
    image: values.image?.map((f) => f.name).filter(Boolean) ?? [],
  };
}

export function newsRowToFormValues(row: NewsRow): NewsFormValues {
  return {
    ...DEFAULT_NEWS_FORM_VALUES,
    translations: {
      ar: { title: row.title },
      en: { title: row.title },
      fr: { title: row.title },
    },
  };
}
