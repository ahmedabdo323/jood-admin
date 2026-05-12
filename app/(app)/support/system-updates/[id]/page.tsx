"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, Empty, Typography } from "antd";
import { FileTextOutlined, SnippetsOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { getSupportUpdateById } from "@/lib/support-updates-mock";
import { useLocale } from "@/providers/locale-provider";

function DetailSection({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 10,
          justifyContent: "flex-start",
        }}
      >
        {icon}
        <Typography.Text type="secondary">{label}</Typography.Text>
      </div>
      <Typography.Paragraph
        style={{
          marginBottom: 0,
          fontSize: 16,
          textAlign: "start",
          color: "rgba(0,0,0,0.88)",
        }}
      >
        {value}
      </Typography.Paragraph>
    </div>
  );
}

export default function SupportSystemUpdateDetailPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams();
  const id =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
        ? params.id[0]
        : "";

  const row = useMemo(() => (id ? getSupportUpdateById(id) : undefined), [id]);

  if (!row) {
    return (
      <div
        style={{
          background: "#f0f2f5",
          margin: -24,
          padding: 24,
          minHeight: 320,
        }}
      >
        <PageBreadcrumb
          title={t("support.systemUpdates.viewPageTitle")}
          items={[
            {
              label: t("support.systemUpdates.breadcrumbParent"),
              href: "/support/system-updates",
            },
            { label: t("support.systemUpdates.viewPageTitle") },
          ]}
        />
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 32 } }}>
          <Empty description={t("common.noData")}>
            <Button
              type="primary"
              onClick={() => router.push("/support/system-updates")}
            >
              {t("common.back")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#f0f2f5",
        margin: -24,
        padding: 24,
        minHeight: 320,
      }}
    >
      <PageBreadcrumb
        title={t("support.systemUpdates.viewPageTitle")}
        items={[
          {
            label: t("support.systemUpdates.breadcrumbParent"),
            href: "/support/system-updates",
          },
          { label: t("support.systemUpdates.viewPageTitle") },
        ]}
      />

      <Card
        style={{ borderRadius: 12 }}
        styles={{ body: { padding: "24px 28px 20px" } }}
      >
        <Typography.Title
          level={4}
          style={{ margin: "0 0 24px", textAlign: "start" }}
        >
          {t("support.systemUpdates.viewPageTitle")}
        </Typography.Title>

        <DetailSection
          icon={<FileTextOutlined style={{ color: "#8c8c8c", fontSize: 18 }} />}
          label={t("support.systemUpdates.detail.titleLabel")}
          value={row.alert}
        />

        <DetailSection
          icon={<SnippetsOutlined style={{ color: "#8c8c8c", fontSize: 18 }} />}
          label={t("support.systemUpdates.detail.detailsLabel")}
          value={row.details}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            paddingTop: 16,
            borderTop: "1px solid #f0f0f0",
          }}
        >
          <Link href="/support/system-updates" prefetch={false}>
            <Button
              size="large"
              style={{
                minWidth: 120,
                borderRadius: 24,
                background: "#f0f0f0",
                borderColor: "#d9d9d9",
                color: "rgba(0,0,0,0.88)",
              }}
            >
              {t("common.back")}
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
