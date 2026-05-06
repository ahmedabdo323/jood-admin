"use client";

import React from "react";
import { Card } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { SupportGuideOutline } from "@/components/support";
import { SUPPORT_DASHBOARD_GUIDE_SECTIONS } from "@/lib/support-dashboard-guide-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SupportDashboardGuidePage() {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t("support.dashboardGuide.pageTitle")}
        items={[{ label: t("support.dashboardGuide.breadcrumbPages") }]}
      />
      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "320px 1fr ",
            minHeight: 560,
            background: "#f3f4f6",
          }}
        >
          <div
            style={{
              borderInlineStart: "1px solid #e8e8e8",
              background: "#efefef",
            }}
          >
            <SupportGuideOutline sections={SUPPORT_DASHBOARD_GUIDE_SECTIONS} />
          </div>
            <div />
        </div>
      </Card>
    </div>
  );
}
