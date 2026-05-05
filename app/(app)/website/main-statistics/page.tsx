"use client";

import React from "react";
import { Card, Typography } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { MainStatisticsForm } from "@/components/website";
import { useLocale } from "@/providers/locale-provider";

export default function WebsiteMainStatisticsPage() {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.mainStatistics")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.website") },
          { label: t("sidebar.mainStatistics") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <Typography.Title level={4} style={{ marginTop: 0 }}>
          {t("sidebar.mainStatistics")}
        </Typography.Title>
        <MainStatisticsForm />
      </Card>
    </div>
  );
}
