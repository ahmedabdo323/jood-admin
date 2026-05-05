"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { App, Card, Typography } from "antd";
import {
  ApiOutlined,
  ApartmentOutlined,
  CreditCardOutlined,
  FontSizeOutlined,
  GiftOutlined,
  LineChartOutlined,
  SendOutlined,
  SettingOutlined,
  TagsOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { useLocale } from "@/providers/locale-provider";

type SettingsCardDef = {
  key: string;
  Icon: React.ComponentType<{
    style?: React.CSSProperties;
    className?: string;
  }>;
  labelKey: string;
  href?: string;
};

export default function SettingsHubPage() {
  const { t } = useLocale();
  const { message } = App.useApp();

  const cards = useMemo<SettingsCardDef[]>(
    () => [
      {
        key: "general",
        Icon: SettingOutlined,
        labelKey: "settings.cards.general",
        href: "/settings/general",
      },
      {
        key: "service",
        Icon: ApiOutlined,
        labelKey: "settings.cards.serviceIntegration",
        href: "/settings/service-integration",
      },
      {
        key: "payment",
        Icon: CreditCardOutlined,
        labelKey: "settings.cards.paymentMethods",
        href: "/settings/payment-methods",
      },
      {
        key: "seo",
        Icon: LineChartOutlined,
        labelKey: "settings.cards.seo",
        href: "/settings/seo",
      },
      {
        key: "donationSuccess",
        Icon: GiftOutlined,
        labelKey: "settings.cards.donationSuccess",
        href: "/settings/donation-success",
      },
      {
        key: "products",
        Icon: TagsOutlined,
        labelKey: "settings.cards.products",
      },
      {
        key: "shipping",
        Icon: SendOutlined,
        labelKey: "settings.cards.shipping",
      },
      {
        key: "messages",
        Icon: FontSizeOutlined,
        labelKey: "settings.cards.messages",
        href: "/settings/messages",
      },
      {
        key: "maintenance",
        Icon: ToolOutlined,
        labelKey: "settings.cards.maintenance",
        href: "/settings/maintenance",
      },
      {
        key: "sitemap",
        Icon: ApartmentOutlined,
        labelKey: "settings.cards.sitemap",
        href: "/settings/sitemap",
      },
    ],
    [],
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("common.settings")}
        subtitle={t("settings.subtitle")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("settings.breadcrumb.general") },
        ]}
      />

      <div
        style={{
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}
      >
        {cards.map(({ key, Icon, labelKey, href }) => {
          const card = (
            <Card
              hoverable
              style={{
                borderRadius: 12,
                height: "100%",
                transition: "box-shadow 0.2s",
              }}
              styles={{
                body: {
                  padding: "24px 16px",
                  textAlign: "center",
                },
              }}
            >
              <Icon
                style={{
                  fontSize: 36,
                  color: "#1677ff",
                  marginBottom: 12,
                  display: "block",
                }}
              />
              <Typography.Text strong style={{ fontSize: 15 }}>
                {t(labelKey)}
              </Typography.Text>
            </Card>
          );

          if (href) {
            return (
              <Link
                key={key}
                href={href}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {card}
              </Link>
            );
          }

          return (
            <div key={key} role="presentation">
              <div
                onClick={() => message.info(t("settings.comingSoon"))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    message.info(t("settings.comingSoon"));
                  }
                }}
                role="button"
                tabIndex={0}
                style={{ cursor: "pointer", height: "100%" }}
              >
                {card}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
