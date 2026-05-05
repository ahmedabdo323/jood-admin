"use client";

import React, { useState } from "react";
import {
  App,
  Button,
  Card,
  Col,
  Divider,
  Form,
  InputNumber,
  Radio,
  Row,
  Space,
  Typography,
  Upload,
} from "antd";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import type { UploadFile } from "antd/es/upload/interface";
import { PageBreadcrumb } from "@/components/layout";
import { SettingsSectionNav, SettingsStoreAside } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";

const GENERAL_FIELD_KEYS = [
  "hideQuickDonationIcon",
  "showNameEmailRegistration",
  "nameMandatoryRegistration",
  "stopQuickDonation",
  "whatsappChatIcon",
  "showApplePayMessage",
  "hideCountriesStore",
  "hideBankAccountsReceipt",
  "stopInternationalMessages",
] as const;

const PROJECT_TOGGLE_KEYS = [
  "mobileAlertNewCampaign",
  "emailAlertNewCampaign",
  "searchInProjects",
  "addComment",
  "hideAddButtonProject",
] as const;

const initialFormValues = {
  hideQuickDonationIcon: "yes",
  showNameEmailRegistration: "yes",
  nameMandatoryRegistration: "no",
  stopQuickDonation: "no",
  whatsappChatIcon: "yes",
  showApplePayMessage: "yes",
  hideCountriesStore: "no",
  hideBankAccountsReceipt: "yes",
  stopInternationalMessages: "yes",
  mobileAlertNewCampaign: "yes",
  emailAlertNewCampaign: "yes",
  searchInProjects: "yes",
  addComment: "yes",
  hideAddButtonProject: "yes",
  minTotalDonations: 1,
  minQuickDonation: 1,
};

function sectionTitleStyle(): React.CSSProperties {
  return {
    color: "#00838f",
    borderBottom: "2px solid #13b8bc",
    paddingBottom: 8,
    marginBottom: 20,
    marginTop: 8,
  };
}

export default function SettingsGeneralPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [completionFile, setCompletionFile] = useState<UploadFile | null>(null);

  const previewUrl = completionFile?.thumbUrl;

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
            <SettingsSectionNav active="general" />
            <Form
              form={form}
              layout="vertical"
              initialValues={initialFormValues}
              onFinish={() => message.success(t("settings.general.saved"))}
              requiredMark={false}
            >
              <Typography.Title level={5} style={sectionTitleStyle()}>
                {t("settings.general.sectionGeneral")}
              </Typography.Title>

              {GENERAL_FIELD_KEYS.map((key) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <Typography.Text style={{ flex: "1 1 200px" }}>
                    {t(`settings.general.fields.${key}`)}
                  </Typography.Text>
                  <Form.Item name={key} noStyle>
                    <Radio.Group>
                      <Radio value="yes">{t("common.yes")}</Radio>
                      <Radio value="no">{t("common.no")}</Radio>
                    </Radio.Group>
                  </Form.Item>
                </div>
              ))}

              <Divider style={{ margin: "28px 0" }} />

              <Typography.Title level={5} style={sectionTitleStyle()}>
                {t("settings.general.sectionProjects")}
              </Typography.Title>

              {PROJECT_TOGGLE_KEYS.map((key) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <Typography.Text style={{ flex: "1 1 200px" }}>
                    {t(`settings.general.fields.${key}`)}
                  </Typography.Text>
                  <Form.Item name={key} noStyle>
                    <Radio.Group>
                      <Radio value="yes">{t("common.yes")}</Radio>
                      <Radio value="no">{t("common.no")}</Radio>
                    </Radio.Group>
                  </Form.Item>
                </div>
              ))}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 16,
                  marginTop: 20,
                  marginBottom: 8,
                  flexWrap: "wrap",
                }}
              >
                <Typography.Text style={{ flex: "1 1 200px" }}>
                  {t("settings.general.fields.projectCompletionImage")}
                </Typography.Text>
                <Space direction="vertical" align="end" size={12}>
                  <div
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 8,
                      overflow: "hidden",
                      border: "1px solid #e5e7eb",
                      background: previewUrl ? undefined : "#dcfce7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: "50%",
                          background: "#16a34a",
                          opacity: 0.85,
                        }}
                      />
                    )}
                  </div>
                  <Space wrap>
                    <Upload
                      accept="image/*"
                      maxCount={1}
                      showUploadList={false}
                      beforeUpload={() => false}
                      fileList={completionFile ? [completionFile] : []}
                      onChange={({ fileList }) => {
                        const f = fileList[0] ?? null;
                        setCompletionFile(f);
                      }}
                    >
                      <Button type="primary" icon={<UploadOutlined />}>
                        {t("settings.general.upload")}
                      </Button>
                    </Upload>
                    <Button
                      danger
                      type="default"
                      icon={<DeleteOutlined />}
                      style={{
                        borderColor: "#ef4444",
                        color: "#dc2626",
                        background: "#fff",
                      }}
                      onClick={() => setCompletionFile(null)}
                    >
                      {t("common.delete")}
                    </Button>
                  </Space>
                </Space>
              </div>

              <Divider style={{ margin: "28px 0" }} />

              <Typography.Title level={5} style={sectionTitleStyle()}>
                {t("settings.general.sectionDonations")}
              </Typography.Title>

              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <Typography.Text
                    type="secondary"
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    {t("settings.general.fields.minTotalDonations")}
                  </Typography.Text>
                  <Form.Item name="minTotalDonations" noStyle>
                    <InputNumber min={0} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Typography.Text
                    type="secondary"
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    {t("settings.general.fields.minQuickDonation")}
                  </Typography.Text>
                  <Form.Item name="minQuickDonation" noStyle>
                    <InputNumber min={0} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: 32,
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
