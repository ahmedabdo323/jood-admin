"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ConfigProvider, App, theme } from "antd";
import type { Locale } from "antd/es/locale";
import arEG from "antd/locale/ar_EG";
import enUS from "antd/locale/en_US";
import { useLocale } from "./locale-provider";
import {
  applyWebsiteCssVariables,
  loadAssociationTheme,
  THEME_UPDATE_EVENT,
} from "@/lib/association-theme";

/** antd ar_EG uses full weekday names here; they overflow the panel in RTL. */
const AR_PICKER_SHORT_WEEK_DAYS = [
  "أحد",
  "إثن",
  "ثل",
  "أرب",
  "خم",
  "جم",
  "سب",
] as const;

const arLocalePickerFix = {
  ...arEG,
  DatePicker: {
    ...arEG.DatePicker!,
    lang: {
      ...arEG.DatePicker!.lang,
      shortWeekDays: [...AR_PICKER_SHORT_WEEK_DAYS] as string[],
    },
  },
  Calendar: {
    ...arEG.Calendar!,
    lang: {
      ...arEG.Calendar!.lang,
      shortWeekDays: [...AR_PICKER_SHORT_WEEK_DAYS] as string[],
    },
  },
} as Locale;

export function AntdProvider({ children }: { children: React.ReactNode }) {
  const { locale, direction } = useLocale();
  const [colorPrimary, setColorPrimary] = useState("#13b8bc");

  useEffect(() => {
    const apply = () => {
      const t = loadAssociationTheme();
      setColorPrimary(t.dashboardPrimary);
      applyWebsiteCssVariables(t);
    };
    apply();
    window.addEventListener(THEME_UPDATE_EVENT, apply);
    window.addEventListener("storage", apply);
    return () => {
      window.removeEventListener(THEME_UPDATE_EVENT, apply);
      window.removeEventListener("storage", apply);
    };
  }, []);

  const antdLocale = useMemo(
    () => (locale === "ar" ? arLocalePickerFix : enUS),
    [locale],
  );

  return (
    <ConfigProvider
      direction={direction}
      locale={antdLocale}
      theme={{
        token: {
          colorPrimary,
          borderRadius: 6,
          fontFamily:
            locale === "ar" ? "'Cairo', sans-serif" : "'Inter', sans-serif",
        },
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <App>{children}</App>
    </ConfigProvider>
  );
}
