"use client";

import React, { useMemo } from "react";
import { Card } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { SupportGuideOutline } from "@/components/support";
import { buildSupportDashboardGuideSections } from "@/lib/support-dashboard-guide-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SupportDashboardGuidePage() {
  const { t, locale, direction } = useLocale();

  const sections = useMemo(
    () => buildSupportDashboardGuideSections(t),
    [locale, t],
  );

  return (
    <div dir={direction}>
      <PageBreadcrumb
        title={t("support.dashboardGuide.pageTitle")}
        subtitle={t("support.dashboardGuide.subtitle")}
        items={[
          { label: t("sidebar.support") },
          { label: t("sidebar.supportDashboardGuide") },
        ]}
      />
      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(260px, 320px) minmax(0, 1fr)",
            minHeight: 560,
            background: "#f3f4f6",
          }}
        >
          <div
            style={{
              borderInlineEnd: "1px solid #e8e8e8",
              background: "#efefef",
            }}
          >
            <SupportGuideOutline sections={sections} />
          </div>
          <div />
        </div>
      </Card>
    </div>
  );
}
