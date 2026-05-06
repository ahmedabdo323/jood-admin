"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Space } from "antd";
import { EditOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { AssociationProfileTabs } from "@/components/association/AssociationProfileTabs";
import { useLocale } from "@/providers/locale-provider";

export default function AssociationProfilePage() {
  const { t } = useLocale();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.associationData")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("sidebar.myAssociation") },
          { label: t("sidebar.associationData") },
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
            icon={<EditOutlined />}
            onClick={() => router.push("/association/profile/edit")}
          >
            تعديل بيانات الجمعية
          </Button>
        </Space>
        <AssociationProfileTabs mode="view" />
      </Card>
    </div>
  );
}
