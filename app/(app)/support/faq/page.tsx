"use client";

import React, { useMemo } from "react";
import { Card } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { SupportFaqList } from "@/components/support";
import { buildSupportFaqMockRows } from "@/lib/support-faq-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SupportFaqPage() {
  const { t, locale } = useLocale();

  const faqItems = useMemo(() => buildSupportFaqMockRows(t), [locale, t]);

  return (
    <div>
      <PageBreadcrumb
        title={t("support.faq.pageTitle")}
        subtitle={t("support.faq.subtitle")}
        items={[
          { label: t("sidebar.support") },
          { label: t("sidebar.supportFaq") },
        ]}
      />
      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 12 } }}>
        <SupportFaqList items={faqItems} />
      </Card>
    </div>
  );
}
