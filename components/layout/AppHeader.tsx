"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ConfigProvider,
  Layout,
  Button,
  Space,
  Dropdown,
  Avatar,
  Typography,
  Badge,
} from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  GlobalOutlined,
  SettingOutlined,
  LogoutOutlined,
  QuestionCircleOutlined,
  SyncOutlined,
  ExportOutlined,
  BellOutlined,
  GiftOutlined,
} from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";
import { HEADER_NOTIFICATIONS_MOCK } from "@/lib/header-notifications-mock";

const { Header } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

const platformBrowseUrl = process.env.NEXT_PUBLIC_PLATFORM_URL?.trim() || "/";
const notificationsListUrl = "/support/requests";
const teal = "var(--jood-dashboard-primary, #13b8bc)";
const tealSoftBg = "rgba(19, 184, 188, 0.14)";
const tealFooterBg = "rgba(19, 184, 188, 0.12)";

export function AppHeader({ collapsed, onToggle }: AppHeaderProps) {
  const router = useRouter();
  const { locale, setLocale, t } = useLocale();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationCount = HEADER_NOTIFICATIONS_MOCK.length;

  const notificationsPanel = useMemo(
    () => (
      <div
        style={{
          width: 360,
          maxWidth: "calc(100vw - 32px)",
          padding: "16px 16px 14px",
          background: "#fff",
          borderRadius: 12,
          boxShadow:
            "0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Typography.Text
          strong
          style={{
            display: "block",
            marginBottom: 12,
            color: teal,
            fontSize: 15,
            textAlign: "start",
          }}
        >
          {t("notifications.title")}
        </Typography.Text>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {HEADER_NOTIFICATIONS_MOCK.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                setNotificationsOpen(false);
                router.push(notificationsListUrl);
              }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                width: "100%",
                padding: "10px 8px",
                margin: 0,
                border: "none",
                borderRadius: 10,
                background: "transparent",
                cursor: "pointer",
                textAlign: "start",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: tealSoftBg,
                  color: teal,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                }}
              >
                <GiftOutlined />
              </div>
              <div style={{ minWidth: 0, paddingTop: 2 }}>
                <Typography.Text
                  style={{
                    display: "block",
                    fontWeight: 600,
                    color: "#262626",
                    fontSize: 14,
                    lineHeight: 1.45,
                  }}
                >
                  {t(n.titleKey)}
                </Typography.Text>
                <Typography.Text
                  type="secondary"
                  style={{
                    display: "block",
                    marginTop: 4,
                    fontSize: 13,
                    lineHeight: 1.45,
                  }}
                >
                  {t(n.subtitleKey)}
                </Typography.Text>
              </div>
            </button>
          ))}
        </div>

        <Button
          type="text"
          block
          onClick={() => {
            setNotificationsOpen(false);
            router.push(notificationsListUrl);
          }}
          style={{
            marginTop: 12,
            height: 40,
            borderRadius: 10,
            background: tealFooterBg,
            color: teal,
            fontWeight: 600,
          }}
        >
          {t("notifications.all")}
        </Button>
      </div>
    ),
    [router, t],
  );

  return (
    <Header
      style={{
        background: "var(--jood-sidebar-bg, #0f172a)",

        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #f0f0f0",
        position: "sticky",
        top: 0,
        zIndex: 99,
        height: 64,
      }}
    >
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={onToggle}
        style={{ fontSize: 16, color: "#fff" }}
      />

      <Space size={16}>
        <ConfigProvider
          theme={{
            components: {
              Button: {
                colorPrimary: "#33c2c2",
                primaryShadow: "none",
              },
            },
          }}
        >
          <Button
            type="primary"
            shape="round"
            icon={<ExportOutlined />}
            href={platformBrowseUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ height: 36, paddingInline: 18, fontWeight: 500 }}
          >
            {t("common.browsePlatform")}
          </Button>
        </ConfigProvider>
        <ConfigProvider
          theme={{
            components: {
              Button: {
                colorPrimary: "#0f172a",
                primaryShadow: "none",
              },
            },
          }}
        >
          <Space size={8}>
            <Button
              type="primary"
              shape="round"
              icon={<QuestionCircleOutlined />}
              onClick={() => router.push("/support/dashboard-guide")}
              style={{ height: 36, paddingInline: 18, fontWeight: 500 }}
            >
              {t("support.dashboardGuide.headerCta")}
            </Button>
            <Button
              type="primary"
              shape="round"
              icon={<SyncOutlined />}
              onClick={() => router.push("/support/system-updates")}
              style={{ height: 36, paddingInline: 18, fontWeight: 500 }}
            >
              {t("support.systemUpdates.headerCta")}
            </Button>
          </Space>
        </ConfigProvider>

        <Dropdown
          menu={{
            items: [
              {
                key: "en",
                label: t("common.english"),
                onClick: () => setLocale("en"),
              },
              {
                key: "ar",
                label: t("common.arabic"),
                onClick: () => setLocale("ar"),
              },
            ],
            selectedKeys: [locale],
          }}
          trigger={["click"]}
        >
          <Button
            type="text"
            icon={<GlobalOutlined />}
            style={{ color: "#fff" }}
          >
            {locale === "ar" ? "العربية" : "EN"}
          </Button>
        </Dropdown>

        <Dropdown
          open={notificationsOpen}
          onOpenChange={setNotificationsOpen}
          trigger={["click"]}
          placement={locale === "ar" ? "bottomLeft" : "bottomRight"}
          dropdownRender={() => notificationsPanel}
        >
          <span
            style={{ display: "inline-flex", cursor: "pointer", lineHeight: 0 }}
          >
            <Badge
              count={notificationCount}
              size="small"
              color={teal}
              offset={[6, -2]}
              styles={{ indicator: { boxShadow: "none" } }}
            >
              <Button
                type="text"
                icon={<BellOutlined style={{ fontSize: 18 }} />}
                style={{ color: "#fff" }}
              />
            </Badge>
          </span>
        </Dropdown>

        <Dropdown
          menu={{
            items: [
              {
                key: "change-password",
                icon: <SettingOutlined />,
                label: t("common.changePassword"),
                onClick: () => router.push("/change-password"),
              },
              { type: "divider" },
              {
                key: "logout",
                icon: <LogoutOutlined />,
                label: t("common.logout"),
                danger: true,
                onClick: () => router.push("/login?logout=true"),
              },
            ],
          }}
          trigger={["click"]}
        >
          <Space style={{ cursor: "pointer" }}>
            <Avatar
              size={32}
              style={{ background: "var(--jood-dashboard-primary, #13b8bc)" }}
            >
              A
            </Avatar>
            <Text strong style={{ color: "#fff" }}>
              Admin
            </Text>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
}
