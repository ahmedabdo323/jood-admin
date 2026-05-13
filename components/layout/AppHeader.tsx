"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  ConfigProvider,
  Layout,
  Button,
  Space,
  Dropdown,
  Avatar,
  Typography,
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
} from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";

const { Header } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

const platformBrowseUrl = process.env.NEXT_PUBLIC_PLATFORM_URL?.trim() || "/";

export function AppHeader({ collapsed, onToggle }: AppHeaderProps) {
  const router = useRouter();
  const { locale, setLocale, t } = useLocale();

  return (
    <Header
      style={{
        background: "#fff",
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
        style={{ fontSize: 16 }}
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
          <Button type="text" icon={<GlobalOutlined />}>
            {locale === "ar" ? "العربية" : "EN"}
          </Button>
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
            <Text strong>Admin</Text>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
}
