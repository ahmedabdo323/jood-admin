"use client";

import React, { useMemo } from "react";
import {
  App,
  Button,
  Card,
  Col,
  Form,
  Row,
  Select,
  Tag,
  Typography,
} from "antd";
import type { CustomTagProps } from "rc-select/lib/BaseSelect";
import { PageBreadcrumb } from "@/components/layout";
import { SettingsSectionNav, SettingsStoreAside } from "@/components/settings";
import {
  DONATION_SUCCESS_PROJECT_IDS,
  type DonationSuccessProjectId,
} from "@/lib/donation-success-projects-mock";
import { useLocale } from "@/providers/locale-provider";

const sectionHeadingStyle: React.CSSProperties = {
  color: "#00838f",
  borderBottom: "2px solid #13b8bc",
  paddingBottom: 8,
  marginBottom: 20,
  marginTop: 8,
};

const tagRender = (props: CustomTagProps) => {
  const { label, closable, onClose } = props;
  return (
    <Tag
      color="#13b8bc"
      closable={closable}
      onClose={onClose}
      style={{ marginInlineEnd: 4 }}
    >
      {label}
    </Tag>
  );
};

export default function SettingsDonationSuccessPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const options = useMemo(
    () =>
      DONATION_SUCCESS_PROJECT_IDS.map((id) => ({
        value: id,
        label: t(`settings.donationSuccess.projectOptions.${id}`),
      })),
    [t],
  );

  const initialValues = useMemo(
    () => ({
      suggestedProjects: ["ramadan"] as DonationSuccessProjectId[],
    }),
    [],
  );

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
            <SettingsSectionNav active="donationSuccess" />

            <Typography.Title level={5} style={sectionHeadingStyle}>
              {t("settings.donationSuccess.sectionTitle")}
            </Typography.Title>

            <Form
              form={form}
              layout="vertical"
              initialValues={initialValues}
              onFinish={() => message.success(t("settings.general.saved"))}
              requiredMark={false}
            >
              <Form.Item
                name="suggestedProjects"
                label={t("settings.donationSuccess.fields.suggestedProjects")}
              >
                <Select
                  mode="multiple"
                  allowClear
                  showSearch
                  optionFilterProp="label"
                  tagRender={tagRender}
                  options={options}
                  style={{ width: "100%" }}
                  placeholder={t("settings.donationSuccess.placeholder")}
                />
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
