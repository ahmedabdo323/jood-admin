"use client";

import React from "react";
import { App, Button, Card, Checkbox, Col, Form, Row, Typography } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import { SettingsSectionNav, SettingsStoreAside } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";

const sectionHeadingStyle: React.CSSProperties = {
  color: "#00838f",
  marginBottom: 20,
  marginTop: 8,
};

export default function SettingsPaymentMethodsPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm();

  return (
    <div>
      <PageBreadcrumb
        title={t("settings.general.editTitle")}
        subtitle={t("settings.subtitle")}
        items={[{ label: t("settings.general.breadcrumbEdit") }]}
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16} xl={17}>
          <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 24 } }}>
            <SettingsSectionNav active="payment" />

            <Typography.Title level={5} style={sectionHeadingStyle}>
              {t("settings.paymentMethods.sectionTitle")}
            </Typography.Title>

            <Form
              form={form}
              layout="vertical"
              initialValues={{ creditCard: true, bankTransfer: true }}
              onFinish={() => message.success(t("settings.general.saved"))}
              requiredMark={false}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 16,
                  flexWrap: "wrap",
                }}
              >
                <Typography.Text style={{ flex: "1 1 200px" }}>
                  {t("settings.paymentMethods.fields.creditCard")}
                </Typography.Text>
                <Form.Item name="creditCard" valuePropName="checked" noStyle>
                  <Checkbox>{t("common.yes")}</Checkbox>
                </Form.Item>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 24,
                  flexWrap: "wrap",
                }}
              >
                <Typography.Text style={{ flex: "1 1 200px" }}>
                  {t("settings.paymentMethods.fields.bankTransfer")}
                </Typography.Text>
                <Form.Item name="bankTransfer" valuePropName="checked" noStyle>
                  <Checkbox>{t("common.yes")}</Checkbox>
                </Form.Item>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: 8,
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

        <Col xs={24} lg={8} xl={7}>
          <SettingsStoreAside />
        </Col>
      </Row>
    </div>
  );
}
