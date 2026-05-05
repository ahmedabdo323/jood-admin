"use client";

import React from "react";
import { Card, Col, Row, Typography } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { useLocale } from "@/providers/locale-provider";


interface CorrespondencePageLayoutProps {
  titleKey: string;
  children: React.ReactNode;
}

export function CorrespondencePageLayout({
  titleKey,
  children,
}: CorrespondencePageLayoutProps) {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t(titleKey)}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          {
            label: t("sidebar.correspondence"),
            href: "/correspondence/bulk-message",
          },
          { label: t(titleKey) },
        ]}
      />

      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            style={{ borderRadius: 12 }}
            styles={{
              body: {
                padding: 20,
              },
            }}
          >
            <Typography.Title
              level={4}
              style={{ marginTop: 0, marginBottom: 20 }}
            >
              {t(titleKey)}
            </Typography.Title>
            {children}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
