"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { ConfigProvider, Layout, Menu, Typography } from "antd";
import {
  DashboardOutlined,
  BankOutlined,
  EditOutlined,
  FundProjectionScreenOutlined,
  GiftOutlined,
  ShoppingCartOutlined,
  HeartOutlined,
  HeartFilled,
  SwapOutlined,
  PieChartOutlined,
  UserOutlined,
  CommentOutlined,
  LinkOutlined,
  DollarOutlined,
  SettingOutlined,
  MailOutlined,
  GlobalOutlined,
  UnorderedListOutlined,
  CarryOutOutlined,
  CustomerServiceOutlined,
  QuestionCircleOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";

const { Sider } = Layout;
const { Text } = Typography;

interface AppSidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

export function AppSidebar({ collapsed, onCollapse }: AppSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLocale();

  const routeKeys = [
    "/dashboard",
    "/association/profile",
    "/association/profile/edit",
    "/projects-activities/current",
    "/projects-activities/archived",
    "/projects-activities/add",
    "/projects-activities/reports",
    "/gifts/current",
    "/gifts/archived",
    "/gifts/add",
    "/gifts",
    "/products/current",
    "/products/add",
    "/products/shipping-requests",
    "/products",
    "/donor-campaigns",
    "/donor-campaigns/add",
    "/donations/operations",
    "/donations/detailed-report",
    "/donations/supervisor-report",
    "/transfers",
    "/statistics",
    "/abandoned-carts",
    "/donors/current",
    "/comments",
    "/ratings",
    "/requests/complaints",
    "/requests/projects",
    "/requests/volunteer-forms",
    "/support/requests",
    "/support/faq",
    "/support/dashboard-guide",
    "/support/system-updates",
    "/users-permissions",
    "/affiliate/coordinators",
    "/affiliate/current-links",
    "/affiliate/archived-links",
    "/affiliate/coordinator-donations",
    "/news",
    "/news/categories",
    "/website/pages",
    "/website/home-elements",
    "/website/main-statistics",
    "/website/popups",
    "/correspondence/bulk-message",
    "/correspondence/custom-message",
    "/correspondence/store-service-points",
    "/correspondence/history",
    "/settings/general",
    "/settings/service-integration",
    "/settings/payment-methods",
    "/settings/seo",
    "/settings/donation-success",
    "/settings/maintenance",
    "/settings/messages",
    "/settings/sitemap",
    "/settings",
  ];

  const menuItems = [
    {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: t("common.dashboard"),
    },
    {
      key: "association-menu",
      icon: <BankOutlined />,
      label: t("sidebar.myAssociation"),
      children: [
        {
          key: "/association/profile",
          label: t("sidebar.associationData"),
        },
        {
          key: "/association/profile/edit",
          icon: <EditOutlined />,
          label: t("sidebar.editAssociationData"),
        },
      ],
    },
    {
      key: "projects-menu",
      icon: <FundProjectionScreenOutlined />,
      label: t("sidebar.projectsActivities"),
      children: [
        {
          key: "/projects-activities/current",
          label: t("sidebar.projectsCurrent"),
        },
        {
          key: "/projects-activities/archived",
          label: t("sidebar.projectsArchived"),
        },
        {
          key: "/projects-activities/add",
          label: t("sidebar.projectsAdd"),
        },
        {
          key: "/projects-activities/reports",
          label: t("sidebar.projectsReports"),
        },
      ],
    },
    {
      key: "gifts-menu",
      icon: <GiftOutlined />,
      label: t("sidebar.gifts"),
      children: [
        {
          key: "/gifts/current",
          label: t("sidebar.giftsCurrent"),
        },
        {
          key: "/gifts/archived",
          label: t("sidebar.giftsArchived"),
        },
        {
          key: "/gifts/add",
          label: t("sidebar.giftsAdd"),
        },
      ],
    },
    {
      key: "products-menu",
      icon: <ShoppingCartOutlined />,
      label: t("sidebar.products"),
      children: [
        {
          key: "/products/current",
          label: t("sidebar.productsCurrent"),
        },
        {
          key: "/products/add",
          label: t("sidebar.productsAdd"),
        },
        {
          key: "/products/shipping-requests",
          label: t("sidebar.productsShippingRequests"),
        },
      ],
    },
    {
      key: "donations-menu",
      icon: <HeartFilled />,
      label: t("sidebar.donations"),
      children: [
        {
          key: "/donations/operations",
          label: t("sidebar.donationsOperations"),
        },
        {
          key: "/donations/detailed-report",
          label: t("sidebar.donationsDetailedReport"),
        },
        {
          key: "/donations/supervisor-report",
          label: t("sidebar.donationsSupervisorReport"),
        },
      ],
    },
    {
      key: "campaigns-menu",
      icon: <HeartOutlined />,
      label: t("sidebar.donorCampaigns"),
      children: [
        {
          key: "/donor-campaigns",
          label: t("sidebar.campaignsList"),
        },
        {
          key: "/donor-campaigns/add",
          label: t("sidebar.campaignsAdd"),
        },
      ],
    },
    {
      key: "transfers-menu",
      icon: <SwapOutlined />,
      label: t("sidebar.transfers"),
      children: [
        {
          key: "/transfers",
          label: t("sidebar.transfersList"),
        },
      ],
    },
    {
      key: "/statistics",
      icon: <PieChartOutlined />,
      label: t("sidebar.statistics"),
    },
    {
      key: "/abandoned-carts",
      icon: <ShoppingCartOutlined />,
      label: t("sidebar.abandonedCarts"),
    },
    {
      key: "/donors/current",
      icon: <UserOutlined />,
      label: t("sidebar.currentDonors"),
    },
    {
      key: "feedback-menu",
      icon: <CommentOutlined />,
      label: t("sidebar.feedback"),
      children: [
        {
          key: "/comments",
          label: t("sidebar.comments"),
        },
        {
          key: "/ratings",
          label: t("sidebar.ratings"),
        },
      ],
    },

    {
      key: "ad-links-menu",
      icon: <LinkOutlined />,
      label: t("sidebar.adLinks"),
      children: [
        {
          key: "/affiliate/coordinators",
          icon: <UserOutlined />,
          label: t("sidebar.adLinksCoordinators"),
        },
        {
          key: "/affiliate/current-links",
          icon: <LinkOutlined />,
          label: t("sidebar.adLinksCurrent"),
        },
        {
          key: "/affiliate/archived-links",
          icon: <LinkOutlined />,
          label: t("sidebar.adLinksArchived"),
        },
        {
          key: "/affiliate/coordinator-donations",
          icon: <DollarOutlined />,
          label: t("sidebar.adLinksCoordinatorDonations"),
        },
      ],
    },

    {
      key: "/settings",
      icon: <SettingOutlined />,
      label: t("sidebar.settings"),
    },
    {
      key: "correspondence-menu",
      icon: <MailOutlined />,
      label: t("sidebar.correspondence"),
      children: [
        {
          key: "/correspondence/bulk-message",
          label: t("sidebar.correspondenceBulkMessage"),
        },
        {
          key: "/correspondence/custom-message",
          label: t("sidebar.correspondenceCustomMessage"),
        },
        {
          key: "/correspondence/store-service-points",
          label: t("sidebar.correspondenceStoreServicePoints"),
        },
        {
          key: "/correspondence/history",
          label: t("sidebar.correspondenceHistory"),
        },
      ],
    },
    {
      key: "website-menu",
      icon: <GlobalOutlined />,
      label: t("sidebar.website"),
      children: [
        {
          key: "website-news-menu",
          icon: <UnorderedListOutlined />,
          label: t("sidebar.news"),
          children: [
            {
              key: "/news",
              label: t("sidebar.newsList"),
            },
            {
              key: "/news/categories",
              label: t("sidebar.newsCategories"),
            },
          ],
        },
        {
          key: "/website/pages",
          label: t("sidebar.websitePages"),
        },
        {
          key: "/website/home-elements",
          label: t("sidebar.homeElements"),
        },
        {
          key: "/website/main-statistics",
          label: t("sidebar.mainStatistics"),
        },
        {
          key: "/website/popups",
          label: t("sidebar.popupWindows"),
        },
      ],
    },
    {
      key: "requests-menu",
      icon: <CarryOutOutlined />,
      label: t("sidebar.requests"),
      children: [
        {
          key: "/requests/complaints",
          label: t("sidebar.requestsComplaints"),
        },
        {
          key: "/requests/projects",
          label: t("sidebar.requestsProjects"),
        },
        {
          key: "/requests/volunteer-forms",
          label: t("sidebar.requestsVolunteerForms"),
        },
      ],
    },
    {
      key: "support-menu",
      icon: <CustomerServiceOutlined />,
      label: t("sidebar.support"),
      children: [
        {
          key: "/support/requests",
          label: t("sidebar.supportRequests"),
        },
        {
          key: "/support/faq",
          icon: <QuestionCircleOutlined />,
          label: t("sidebar.supportFaq"),
        },
        {
          key: "/support/dashboard-guide",
          icon: <LinkOutlined />,
          label: t("sidebar.supportDashboardGuide"),
        },
        {
          key: "/support/system-updates",
          icon: <FileTextOutlined />,
          label: t("sidebar.supportSystemUpdates"),
        },
      ],
    },
    {
      key: "/users-permissions",
      icon: <SettingOutlined />,
      label: t("sidebar.usersPermissions"),
    },
  ];

  const selectedKey =
    [...routeKeys]
      .sort((a, b) => b.length - a.length)
      .find((key) => pathname === key || pathname.startsWith(`${key}/`)) ||
    "/dashboard";

  return (
    <ConfigProvider
      theme={{
        components: {
          Menu: {
            colorText: "var(--jood-sidebar-text)",
            itemColor: "var(--jood-sidebar-text)",
            itemSelectedColor: "var(--jood-sidebar-accent)",
            subMenuItemSelectedColor: "var(--jood-sidebar-accent)",
            itemHoverColor: "var(--jood-sidebar-accent)",
            itemSelectedBg:
              "color-mix(in srgb, var(--jood-sidebar-accent) 14%, var(--jood-sidebar-bg))",
            itemHoverBg:
              "color-mix(in srgb, var(--jood-sidebar-accent) 10%, var(--jood-sidebar-bg))",
            itemActiveBg:
              "color-mix(in srgb, var(--jood-sidebar-accent) 12%, var(--jood-sidebar-bg))",
            subMenuItemBg: "transparent",
            groupTitleColor: "var(--jood-sidebar-text)",
            itemBg: "transparent",
          },
        },
      }}
    >
      <Sider
        className="jood-sidebar-root modern-scrollbar"
        collapsible
        collapsed={collapsed}
        onCollapse={onCollapse}
        trigger={null}
        width={240}
        style={{
          background: "var(--jood-sidebar-bg, #ffffff)",
          borderInlineEnd: "1px solid var(--jood-sidebar-border, #f0f0f0)",
          overflow: "auto",
          height: "100vh",
          position: "fixed",
          insetInlineStart: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderBottom: "1px solid var(--jood-sidebar-border, #f0f0f0)",
          }}
        >
          <Text
            strong
            style={{
              fontSize: collapsed ? 16 : 20,
              color: "var(--jood-sidebar-accent, #13b8bc)",
              transition: "all 0.2s",
            }}
          >
            {collapsed ? "J" : t("layout.appName")}
          </Text>
        </div>
        <Menu
          className="jood-sidebar-menu "
          mode="inline"
          selectedKeys={[selectedKey]}
          defaultOpenKeys={[
            "association-menu",
            "projects-menu",
            "gifts-menu",
            "products-menu",
            "campaigns-menu",
            "donations-menu",
            "transfers-menu",
            "feedback-menu",
            "requests-menu",
            "support-menu",
            "ad-links-menu",
            "website-menu",
            "website-news-menu",
            "correspondence-menu",
          ]}
          onClick={({ key }) => {
            if (typeof key === "string" && key.startsWith("/")) {
              router.push(key);
            }
          }}
          style={{
            borderInlineEnd: 0,
            paddingTop: 8,
            background: "transparent",
          }}
          items={menuItems}
        />
      </Sider>
    </ConfigProvider>
  );
}
