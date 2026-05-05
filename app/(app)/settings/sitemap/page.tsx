"use client";

import React from "react";
import { App, Button, Card, Space, Typography } from "antd";
import {
  ApartmentOutlined,
  HomeOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { useLocale } from "@/providers/locale-provider";

const rows = [
  {
    key: "news",
    icon: <UnorderedListOutlined />,
    labelKey: "settings.sitemap.rows.news",
    actionKey: "settings.sitemap.buttons.pending",
    actionType: "pending" as const,
  },
  {
    key: "projects",
    icon: <ApartmentOutlined />,
    labelKey: "settings.sitemap.rows.projects",
    actionKey: "settings.sitemap.buttons.pending",
    actionType: "pending" as const,
  },
  {
    key: "pages",
    icon: <HomeOutlined />,
    labelKey: "settings.sitemap.rows.pages",
    actionKey: "settings.sitemap.buttons.createFile",
    actionType: "create" as const,
  },
];

export default function SettingsSitemapPage() {
  const { t } = useLocale();
  const { message } = App.useApp();

  return (
    <div>
      <PageBreadcrumb
        title={t("settings.sitemap.pageTitle")}
        items={[
          { label: t("settings.breadcrumb.general"), href: "/settings" },
          { label: t("settings.sitemap.breadcrumb") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
        {rows.map((row, index) => (
          <div
            key={row.key}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              padding: "18px 20px",
              borderBottom:
                index === rows.length - 1 ? "none" : "1px solid #f0f0f0",
              flexWrap: "wrap",
            }}
          >
            <Space align="center" size={10}>
              <Typography.Text style={{ fontSize: 32, color: "#2dcdd0" }}>
                {row.icon}
              </Typography.Text>
              <Typography.Text style={{ fontSize: 32, fontWeight: 500 }}>
                {t(row.labelKey)}
              </Typography.Text>
            </Space>

            <Button
              type="primary"
              size="large"
              onClick={() =>
                row.actionType === "create"
                  ? message.success(t("settings.sitemap.created"))
                  : message.info(t("settings.sitemap.pending"))
              }
              style={{
                borderRadius: 12,
                minWidth: 140,
                background: "#0d6efd",
                borderColor: "#0d6efd",
                fontWeight: 600,
              }}
            >
              {t(row.actionKey)}
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
}
