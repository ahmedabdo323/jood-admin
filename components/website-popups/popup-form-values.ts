import type { PopupWindowRow } from "@/lib/popup-windows-mock";

export type Lang = "ar" | "en" | "fr";

/** Expand with new keys; labels come from `popups.displayLocation.<key>` */
export const POPUP_LOCATION_OPTION_VALUES = ["home"] as const;
export type PopupLocationValue = (typeof POPUP_LOCATION_OPTION_VALUES)[number];

export type PopupFormValues = {
  translations: Record<Lang, { title: string; content: string }>;
  location: string;
  active: boolean;
};

export type PopupFormSubmitBody = PopupFormValues;

export const DEFAULT_POPUP_FORM_VALUES: PopupFormValues = {
  translations: {
    ar: { title: "", content: "" },
    en: { title: "", content: "" },
    fr: { title: "", content: "" },
  },
  location: "",
  active: true,
};

export function serializePopupFormValues(
  values: PopupFormValues,
): PopupFormSubmitBody {
  return { ...values };
}

export function popupRowToFormValues(row: PopupWindowRow): PopupFormValues {
  return {
    ...DEFAULT_POPUP_FORM_VALUES,
    location: row.locationKey,
    active: row.active,
    translations: {
      ar: { title: row.title, content: row.content ?? "" },
      en: { title: "", content: "" },
      fr: { title: "", content: "" },
    },
  };
}
