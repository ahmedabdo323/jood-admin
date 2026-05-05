"use client";

import React from "react";
import Link from "next/link";
import {
  ApiOutlined,
  CreditCardOutlined,
  FontSizeOutlined,
  GiftOutlined,
  LineChartOutlined,
  SettingOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";

export type SettingsSectionNavActive =
  | "general"
  | "integration"
  | "payment"
  | "seo"
  | "donationSuccess"
  | "maintenance"
  | "messages";

interface SettingsSectionNavProps {
  active: SettingsSectionNavActive;
}

export function SettingsSectionNav({ active }: SettingsSectionNavProps) {
  const { t } = useLocale();

  const linkStyle = (isActive: boolean): React.CSSProperties => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "12px 20px",
    textDecoration: "none",
    color: isActive ? "#13b8bc" : "rgba(0, 0, 0, 0.65)",
    borderBottom: isActive ? "2px solid #13b8bc" : "2px solid transparent",
    marginBottom: -1,
    fontWeight: isActive ? 600 : 400,
  });

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        borderBottom: "1px solid #f0f0f0",
        marginBottom: 24,
      }}
    >
      <Link href="/settings/general" style={linkStyle(active === "general")}>
        <SettingOutlined />
        {t("settings.tabs.general")}
      </Link>
      <Link
        href="/settings/service-integration"
        style={linkStyle(active === "integration")}
      >
        <ApiOutlined />
        {t("settings.tabs.connectServices")}
      </Link>
      <Link
        href="/settings/payment-methods"
        style={linkStyle(active === "payment")}
      >
        <CreditCardOutlined />
        {t("settings.tabs.paymentMethods")}
      </Link>
      <Link href="/settings/seo" style={linkStyle(active === "seo")}>
        <LineChartOutlined />
        {t("settings.tabs.seo")}
      </Link>
      <Link
        href="/settings/donation-success"
        style={linkStyle(active === "donationSuccess")}
      >
        <GiftOutlined />
        {t("settings.tabs.donationSuccess")}
      </Link>
      <Link
        href="/settings/maintenance"
        style={linkStyle(active === "maintenance")}
      >
        <ToolOutlined />
        {t("settings.tabs.maintenance")}
      </Link>
      <Link href="/settings/messages" style={linkStyle(active === "messages")}>
        <FontSizeOutlined />
        {t("settings.tabs.messages")}
      </Link>
    </div>
  );
}
