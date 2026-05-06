"use client";

import React from "react";
import { Card } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { SupportFaqList } from "@/components/support";
import { SUPPORT_FAQ_MOCK_ROWS } from "@/lib/support-faq-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SupportFaqPage() {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t("support.faq.pageTitle")}
        items={[{ label: t("support.faq.pageTitle") }]}
      />
      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 12 } }}>
        <SupportFaqList items={SUPPORT_FAQ_MOCK_ROWS} />
      </Card>
    </div>
  );
}
