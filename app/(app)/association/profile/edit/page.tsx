"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { EyeOutlined } from "@ant-design/icons";
import { Button, Card, Space } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { AssociationProfileTabs } from "@/components/association/AssociationProfileTabs";
import { useLocale } from "@/providers/locale-provider";

export default function EditAssociationProfilePage() {
  const { t } = useLocale();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.editAssociationData")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("common.dashboard"), href: "/dashboard" },
          { label: t("sidebar.myAssociation") },
          { label: t("sidebar.editAssociationData") },
        ]}
      />

      <Card style={{ borderRadius: 12 }}>
        <Space
          style={{
            width: "100%",
            justifyContent: "flex-end",
            marginBottom: 16,
          }}
        >
          <Button
            type="primary"
            icon={<EyeOutlined />}
            onClick={() => router.push("/association/profile")}
          >
            عرض بيانات الجمعية
          </Button>
        </Space>
        <AssociationProfileTabs mode="edit" />
      </Card>
    </div>
  );
}
