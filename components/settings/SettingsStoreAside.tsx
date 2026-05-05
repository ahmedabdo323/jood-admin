"use client";

import React from "react";
import { Card, Divider, Typography } from "antd";
import { useLocale } from "@/providers/locale-provider";

const LICENSE_NO = 362;

export function SettingsStoreAside() {
  const { t, locale } = useLocale();

  return (
    <Card
      style={{ borderRadius: 12, height: "fit-content" }}
      styles={{ body: { padding: 24, textAlign: "center" } }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          margin: "0 auto 12px",
          borderRadius: 12,
          background:
            "linear-gradient(145deg, #13b8bc 0%, #0d9488 50%, #0f766e 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 28,
          fontWeight: 800,
        }}
      >
        {locale === "ar" ? "ج" : "J"}
      </div>
      <Typography.Title level={4} style={{ margin: "0 0 4px" }}>
        {t("layout.appName")}
      </Typography.Title>
      <Typography.Text type="secondary" style={{ display: "block" }}>
        {t("settings.general.storeName")}
      </Typography.Text>
      <Divider style={{ margin: "20px 0" }} />
      <Typography.Text>
        {t("settings.general.licenseNumber", { n: LICENSE_NO })}
      </Typography.Text>
    </Card>
  );
}
