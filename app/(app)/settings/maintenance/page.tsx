"use client";

import React, { useMemo } from "react";
import {
  App,
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Typography,
} from "antd";
import { PageBreadcrumb } from "@/components/layout";
import {
  MaintenanceRichText,
  SettingsSectionNav,
  SettingsStoreAside,
} from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";

export default function SettingsMaintenancePage() {
  const { t, locale } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const initialValues = useMemo(
    () => ({
      enabled: false,
      title: t("settings.maintenance.defaults.title"),
      message: t("settings.maintenance.defaults.messageHtml"),
    }),
    [locale, t],
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("settings.maintenance.pageTitle")}
        subtitle={t("settings.maintenance.description")}
        items={[{ label: t("settings.maintenance.pageTitle") }]}
      />

      <Row gutter={[24, 24]}>
      <Col xs={24} lg={8} xl={7}>
          <SettingsStoreAside />
        </Col>
        <Col xs={24} lg={16} xl={17}>
          <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 24 } }}>
            <SettingsSectionNav active="maintenance" />

            <Form
              form={form}
              layout="vertical"
              initialValues={initialValues}
              key={locale}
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
                <Form.Item
                  name="enabled"
                  valuePropName="checked"
                  style={{ marginBottom: 0, flex: "1 1 200px" }}
                  noStyle
                >
                  <Checkbox>
                    {t("settings.maintenance.fields.enabled")}
                  </Checkbox>
                </Form.Item>
           
                <Form.Item name="enabled" valuePropName="checked" noStyle>
                  <Checkbox />
                </Form.Item>
              </div>

              <Form.Item
                name="title"
                label={t("settings.maintenance.fields.title")}
              >
                <Input />
              </Form.Item>

              <Form.Item
                name="message"
                label={t("settings.maintenance.fields.message")}
                getValueFromEvent={(html: string) => html}
              >
                <MaintenanceRichText />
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
