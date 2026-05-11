"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  App,
  Button,
  Checkbox,
  Col,
  Collapse,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Row,
  Segmented,
  Select,
  Space,
} from "antd";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { PageBreadcrumb } from "@/components/layout";
import { useLocale } from "@/providers/locale-provider";
import { MaintenanceRichText } from "@/components/settings/MaintenanceRichText";

type Lang = "ar" | "en" | "fr";

export type CampaignFormValues = {
  translations: Record<
    Lang,
    {
      title: string;
      short_description: string;
      details: string;
    }
  >;
  classification: string;
  target_amount: number;
  start_date?: Dayjs;
  end_date?: Dayjs;
  show_achievement_indicator: boolean;
  show_percentage_only: boolean;
  show_in_campaigns: boolean;
  enable_quick_payment: boolean;
  project_completion_alert: boolean;
};

async function submitCampaign(_body: unknown): Promise<void> {
  await Promise.resolve();
}

export default function DonorCampaignsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const [form] = Form.useForm<CampaignFormValues>();
  const [lang, setLang] = useState<Lang>("ar");

  const langSegOptions = useMemo(
    () => [
      { label: t("campaigns.form.lang.ar"), value: "ar" as const },
      { label: t("campaigns.form.lang.en"), value: "en" as const },
      { label: t("campaigns.form.lang.fr"), value: "fr" as const },
    ],
    [t],
  );

  const classificationOptions = useMemo(
    () => [
      { value: "", label: t("campaigns.form.allClassifications") },
      { value: "waqf", label: t("campaigns.form.classWaqf") },
      { value: "charity", label: t("campaigns.form.classCharity") },
      { value: "housing", label: t("campaigns.form.classHousing") },
    ],
    [t],
  );

  const onFinish = async (values: CampaignFormValues) => {
    const body = {
      ...values,
      start_date: values.start_date
        ? dayjs(values.start_date).format("YYYY-MM-DD")
        : null,
      end_date: values.end_date
        ? dayjs(values.end_date).format("YYYY-MM-DD")
        : null,
    };
    await submitCampaign(body);
    message.success(t("common.save"));
    router.push("/donor-campaigns");
  };

  return (
    <div>
      <PageBreadcrumb
        title={t("campaigns.addCampaign")}
        subtitle={t("campaigns.addSubtitle")}
        items={[
          { label: t("sidebar.donorCampaigns"), href: "/donor-campaigns" },
          { label: t("campaigns.addCampaign") },
        ]}
      />

      <Form<CampaignFormValues>
        form={form}
        layout="vertical"
        scrollToFirstError
        initialValues={{
          translations: {
            ar: { title: "", short_description: "", details: "" },
            en: { title: "", short_description: "", details: "" },
            fr: { title: "", short_description: "", details: "" },
          },
          classification: "",
          target_amount: 0,
          show_achievement_indicator: false,
          show_percentage_only: false,
          show_in_campaigns: false,
          enable_quick_payment: false,
          project_completion_alert: false,
        }}
        onFinish={onFinish}
      >
        <Collapse
          accordion
          defaultActiveKey="info"
          style={{ borderRadius: 12, marginBottom: 16, background: "#fff" }}
          items={[
            {
              key: "info",
              label: t("campaigns.form.sectionInfo"),
              forceRender: true,
              children: (
                <Space
                  direction="vertical"
                  size="large"
                  style={{ width: "100%" }}
                >
                  <Segmented
                    options={langSegOptions}
                    value={lang}
                    onChange={(v) => setLang(v as Lang)}
                  />

                  <Form.Item
                    label={t("campaigns.form.titleOnPlatform")}
                    name={["translations", lang, "title"]}
                    rules={
                      lang === "ar"
                        ? [
                            {
                              required: true,
                              message: t("campaigns.form.fieldRequired"),
                            },
                          ]
                        : []
                    }
                  >
                    <Input />
                  </Form.Item>

                  <Form.Item
                    label={t("campaigns.form.shortDescription")}
                    name={["translations", lang, "short_description"]}
                  >
                    <Input.TextArea rows={4} />
                  </Form.Item>

                  <Form.Item
                    label={t("campaigns.form.details")}
                    name={["translations", lang, "details"]}
                  >
                    <MaintenanceRichText />
                  </Form.Item>

                  <Row gutter={[16, 16]}>
                    <Col xs={24} md={12}>
                      <Form.Item
                        label={t("campaigns.form.classification")}
                        name="classification"
                        rules={[
                          {
                            required: true,
                            message: t("campaigns.form.fieldRequired"),
                          },
                        ]}
                      >
                        <Select options={classificationOptions} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item
                        label={t("campaigns.form.targetAmount")}
                        name="target_amount"
                        rules={[
                          {
                            required: true,
                            message: t("campaigns.form.fieldRequired"),
                          },
                        ]}
                      >
                        <InputNumber min={0} style={{ width: "100%" }} />
                      </Form.Item>
                    </Col>
                  </Row>
                </Space>
              ),
            },
            {
              key: "settings",
              label: t("campaigns.form.sectionSettings"),
              forceRender: true,
              children: (
                <>
                  <Row gutter={[16, 16]}>
                    <Col xs={24} md={12}>
                      <Form.Item
                        label={t("campaigns.form.startDate")}
                        name="start_date"
                      >
                        <DatePicker
                          style={{ width: "100%" }}
                          format="YYYY-MM-DD"
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item
                        label={t("campaigns.form.endDate")}
                        name="end_date"
                      >
                        <DatePicker
                          style={{ width: "100%" }}
                          format="YYYY-MM-DD"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Space
                    direction="vertical"
                    size={10}
                    style={{ width: "100%" }}
                  >
                    <Form.Item
                      name="show_achievement_indicator"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("campaigns.form.showAchievementIndicator")}
                      </Checkbox>
                    </Form.Item>
                    <Form.Item
                      name="show_percentage_only"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("campaigns.form.showPercentageOnly")}
                      </Checkbox>
                    </Form.Item>
                    <Form.Item
                      name="show_in_campaigns"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>{t("campaigns.form.showInCampaigns")}</Checkbox>
                    </Form.Item>
                    <Form.Item
                      name="enable_quick_payment"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("campaigns.form.enableQuickPayment")}
                      </Checkbox>
                    </Form.Item>
                    <Form.Item
                      name="project_completion_alert"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("campaigns.form.projectCompletionAlert")}
                      </Checkbox>
                    </Form.Item>
                  </Space>
                </>
              ),
            },
          ]}
        />

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <Button size="large" onClick={() => router.push("/donor-campaigns")}>
            {t("common.cancel")}
          </Button>
          <Button type="primary" htmlType="submit" size="large">
            {t("common.save")}
          </Button>
        </div>
      </Form>
    </div>
  );
}
