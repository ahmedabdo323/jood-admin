"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Space } from "antd";
import { EditOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { AssociationProfileTabs } from "@/components/association/AssociationProfileTabs";
import { useLocale } from "@/providers/locale-provider";

export default function AssociationProfilePage() {
  const { t, direction } = useLocale();
  const router = useRouter();

  return (
    <div dir={direction}>
      <PageBreadcrumb
        title={t("sidebar.associationData")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("sidebar.myAssociation") },
          { label: t("sidebar.associationData") },
        ]}
        extra={
          <Space wrap>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => router.push("/association/profile/edit")}
            >
              {t("sidebar.editAssociationData")}
            </Button>
          </Space>
        }
      />

      <Card style={{ borderRadius: 12 }}>
        <AssociationProfileTabs mode="view" />
      </Card>
    </div>
  );
}
