"use client";

import React, { useMemo } from "react";
import { Button, Card, Col, Empty, Row, Space, Tabs, Typography } from "antd";
import {
  DollarOutlined,
  GiftOutlined,
  HeartOutlined,
  IdcardOutlined,
  LinkOutlined,
  MailOutlined,
  MobileOutlined,
  SwapOutlined,
  TeamOutlined,
  UserAddOutlined,
  UserOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import { useParams, useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import { findCoordinatorById } from "@/lib/affiliate-coordinators-mock";
import { useLocale } from "@/providers/locale-provider";

const accent = "#26A69A";

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <Card
      style={{ borderRadius: 12, height: "100%" }}
      styles={{ body: { padding: 16 } }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div>
          <Typography.Text
            type="secondary"
            style={{ display: "block", marginBottom: 4 }}
          >
            {label}
          </Typography.Text>
          <Typography.Title level={3} style={{ margin: 0, color: accent }}>
            {value}
          </Typography.Title>
        </div>
        <span
          style={{ color: accent, fontSize: 36, lineHeight: 1, opacity: 0.9 }}
        >
          {icon}
        </span>
      </div>
    </Card>
  );
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "14px 0",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <Space size={8}>
        <span style={{ color: accent }}>{icon}</span>
        <Typography.Text strong>{label}</Typography.Text>
      </Space>
      <Typography.Text style={{ textAlign: "end", wordBreak: "break-all" }}>
        {value}
      </Typography.Text>
    </div>
  );
}

export default function AffiliateCoordinatorDetailPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams();
  const id =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
        ? params.id[0]
        : "";

  const coordinator = useMemo(
    () => (id ? findCoordinatorById(id) : undefined),
    [id],
  );

  if (!coordinator) {
    return (
      <div>
        <PageBreadcrumb
          title={t("affiliate.coordinators.detail.notFound")}
          items={[
            { label: t("sidebar.adLinks") },
            {
              label: t("sidebar.adLinksCoordinators"),
              href: "/affiliate/coordinators",
            },
            { label: id || "—" },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t("affiliate.coordinators.detail.notFound")}>
            <Button
              type="primary"
              onClick={() => router.push("/affiliate/coordinators")}
            >
              {t("affiliate.coordinators.detail.backToList")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const { stats } = coordinator;
  const totalDonationsDisplay =
    stats.totalDonations > 0
      ? stats.totalDonations.toLocaleString(undefined, {
          maximumFractionDigits: 0,
        })
      : "0";

  const tabItems = [
    {
      key: "basic",
      label: (
        <Space size={6}>
          <IdcardOutlined />
          {t("affiliate.coordinators.detail.tabs.basic")}
        </Space>
      ),
      children: (
        <div style={{ paddingTop: 8 }}>
          <InfoRow
            label={t("affiliate.coordinators.table.name")}
            value={coordinator.name}
            icon={<IdcardOutlined />}
          />
          <InfoRow
            label={t("affiliate.coordinators.table.email")}
            value={coordinator.email}
            icon={<MailOutlined />}
          />
          <InfoRow
            label={t("affiliate.coordinators.table.phone")}
            value={coordinator.phone}
            icon={<MobileOutlined />}
          />
          <InfoRow
            label={t("affiliate.coordinators.detail.fields.customKeyword")}
            value={coordinator.referralLink}
            icon={<LinkOutlined />}
          />
        </div>
      ),
    },
    {
      key: "visitors",
      label: (
        <Space size={6}>
          <UserOutlined />
          {t("affiliate.coordinators.detail.tabs.visitors")}
        </Space>
      ),
      children: (
        <Empty description={t("affiliate.coordinators.detail.emptyTab")} />
      ),
    },
    {
      key: "loggedIn",
      label: (
        <Space size={6}>
          <UserSwitchOutlined />
          {t("affiliate.coordinators.detail.tabs.loggedIn")}
        </Space>
      ),
      children: (
        <Empty description={t("affiliate.coordinators.detail.emptyTab")} />
      ),
    },
    {
      key: "newClients",
      label: (
        <Space size={6}>
          <TeamOutlined />
          {t("affiliate.coordinators.detail.tabs.newClients")}
        </Space>
      ),
      children: (
        <Empty description={t("affiliate.coordinators.detail.emptyTab")} />
      ),
    },
    {
      key: "donations",
      label: (
        <Space size={6}>
          <HeartOutlined />
          {t("affiliate.coordinators.detail.tabs.donations")}
        </Space>
      ),
      children: (
        <Empty description={t("affiliate.coordinators.detail.emptyTab")} />
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("affiliate.coordinators.detail.viewTitle")}
        items={[
          { label: t("sidebar.adLinks") },
          {
            label: t("sidebar.adLinksCoordinators"),
            href: "/affiliate/coordinators",
          },
          { label: t("affiliate.coordinators.detail.viewTitle") },
        ]}
      />

      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <StatCard
              label={t("affiliate.coordinators.detail.stats.visits")}
              value={String(stats.visits)}
              icon={<GiftOutlined />}
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <StatCard
              label={t("affiliate.coordinators.detail.stats.newDonors")}
              value={String(stats.newDonors)}
              icon={<UserAddOutlined />}
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <StatCard
              label={t(
                "affiliate.coordinators.detail.stats.donationTransactions",
              )}
              value={String(stats.donationTransactions)}
              icon={<SwapOutlined />}
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <StatCard
              label={t("affiliate.coordinators.detail.stats.totalDonations")}
              value={totalDonationsDisplay}
              icon={<DollarOutlined />}
            />
          </Col>
        </Row>

        <Card
          style={{ borderRadius: 12 }}
          styles={{ body: { padding: "8px 8px 16px" } }}
        >
          <Tabs defaultActiveKey="basic" items={tabItems} size="large" />
        </Card>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button onClick={() => router.push("/affiliate/coordinators")}>
            {t("common.back")}
          </Button>
        </div>
      </Space>
    </div>
  );
}
