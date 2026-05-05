"use client";

import React from "react";
import { Empty } from "antd";
import { useLocale } from "@/providers/locale-provider";

export function CorrespondenceComingSoon() {
  const { t } = useLocale();

  return <Empty description={t("settings.comingSoon")} />;
}
