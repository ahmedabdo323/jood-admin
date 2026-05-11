"use client";

import React from "react";
import { App, Button, Card, Col, Form, Input, Row, Typography } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { SettingsSectionNav, SettingsStoreAside } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";

const { TextArea } = Input;

const sectionHeadingStyle: React.CSSProperties = {
  color: "#00838f",
  borderBottom: "2px solid #13b8bc",
  paddingBottom: 8,
  marginBottom: 20,
  marginTop: 8,
};

const initialValues = {
  seoTitle: "جود للتبرعات الإلكترونية - نسخة تجريبية",
  seoKeywords:
    "جود للتبرعات الإلكترونية, متجر خيري سعودي, تبرع إلكتروني, جمعية خيرية, تبرعات أونلاين, جود",
  seoDescription: "جود للتبرعات الإلكترونية - فقط",
};

export default function SettingsSeoPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const keywordsLabel = `${t("settings.seo.fields.keywords")} ${t("settings.seo.fields.keywordsHint")}`;

  return (
    <div>
      <PageBreadcrumb
        title={t("settings.general.editTitle")}
        subtitle={t("settings.subtitle")}
        items={[{ label: t("settings.general.breadcrumbEdit") }]}
      />

      <Row gutter={[24, 24]}>
      <Col xs={24} lg={8} xl={7}>
          <SettingsStoreAside />
        </Col>
        <Col xs={24} lg={16} xl={17}>
          <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 24 } }}>
            <SettingsSectionNav active="seo" />

            <Typography.Title level={5} style={sectionHeadingStyle}>
              {t("settings.seo.sectionTitle")}
            </Typography.Title>

            <Form
              form={form}
              layout="vertical"
              initialValues={initialValues}
              onFinish={() => message.success(t("settings.general.saved"))}
              requiredMark={false}
            >
              <Form.Item name="seoTitle" label={t("settings.seo.fields.title")}>
                <Input />
              </Form.Item>

              <Form.Item name="seoKeywords" label={keywordsLabel}>
                <TextArea rows={5} />
              </Form.Item>

              <Form.Item
                name="seoDescription"
                label={t("settings.seo.fields.description")}
              >
                <TextArea rows={6} />
              </Form.Item>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: 24,
                }}
              >
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  style={{
                    borderRadius: 999,
                    minWidth: 140,
                    background: "#2563eb",
                    borderColor: "#2563eb",
                  }}
                >
                  {t("common.save")}
                </Button>
              </div>
            </Form>
          </Card>
        </Col>

       
      </Row>
    </div>
  );
}
