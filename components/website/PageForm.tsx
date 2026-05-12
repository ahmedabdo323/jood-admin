"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  InputNumber,
  Row,
  Segmented,
  Space,
  Typography,
} from "antd";
import { MaintenanceRichText } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";
import {
  type Lang,
  type WebsitePageFormSubmitBody,
  type WebsitePageFormValues,
  serializeWebsitePageFormValues,
} from "./page-form-values";

export type {
  Lang,
  WebsitePageFormSubmitBody,
  WebsitePageFormValues,
} from "./page-form-values";
export {
  DEFAULT_WEBSITE_PAGE_FORM_VALUES,
  serializeWebsitePageFormValues,
  websitePageRowToFormValues,
} from "./page-form-values";

export type PageFormProps = {
  formKey?: string;
  initialValues: WebsitePageFormValues;
  onSubmit: (body: WebsitePageFormSubmitBody) => Promise<void>;
  submitLabel: React.ReactNode;
  onBack: () => void;
};

export function PageForm({
  formKey = "default",
  initialValues,
  onSubmit,
  submitLabel,
  onBack,
}: PageFormProps) {
  const { t } = useLocale();
  const [form] = Form.useForm<WebsitePageFormValues>();
  const [lang, setLang] = useState<Lang>("ar");

  const langSegOptions = useMemo(
    () => [
      { label: t("websitePages.form.lang.ar"), value: "ar" as const },
      { label: t("websitePages.form.lang.en"), value: "en" as const },
      { label: t("websitePages.form.lang.fr"), value: "fr" as const },
    ],
    [t],
  );

  const handleFinish = async (values: WebsitePageFormValues) => {
    await onSubmit(serializeWebsitePageFormValues(values));
  };

  return (
    <Form<WebsitePageFormValues>
      key={formKey}
      form={form}
      layout="vertical"
      scrollToFirstError
      initialValues={initialValues}
      onFinish={handleFinish}
    >
      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <div>
            <Typography.Text
              type="secondary"
              style={{ display: "block", marginBottom: 8 }}
            >
              {t("websitePages.form.lang.ar")} /{" "}
              {t("websitePages.form.lang.en")} /{" "}
              {t("websitePages.form.lang.fr")}
            </Typography.Text>
            <Segmented
              options={langSegOptions}
              value={lang}
              onChange={(v) => setLang(v as Lang)}
            />
          </div>

          <Form.Item
            label={t("websitePages.form.title")}
            name={["translations", lang, "title"]}
            rules={
              lang === "ar"
                ? [
                    {
                      required: true,
                      message: t("websitePages.form.fieldRequired"),
                    },
                  ]
                : []
            }
          >
            <Input />
          </Form.Item>

          <Form.Item
            label={t("websitePages.form.content")}
            name={["translations", lang, "content"]}
            getValueFromEvent={(html: string) => html}
          >
            <MaintenanceRichText />
          </Form.Item>

          <Form.Item
            label={t("websitePages.form.externalLink")}
            name="external_link"
          >
            <Input
              placeholder={t("websitePages.form.externalLinkPlaceholder")}
            />
          </Form.Item>

          <Form.Item label={t("websitePages.form.order")} name="order">
            <InputNumber min={0} precision={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="show_in_top_menu" valuePropName="checked">
            <Checkbox>{t("websitePages.form.showInTopMenu")}</Checkbox>
          </Form.Item>

          <Form.Item name="show_in_bottom_menu" valuePropName="checked">
            <Checkbox>{t("websitePages.form.showInBottomMenu")}</Checkbox>
          </Form.Item>

          <Form.Item label={t("websitePages.form.seoTitle")} name="seo_title">
            <Input />
          </Form.Item>

          <Form.Item
            label={t("websitePages.form.seoKeywords")}
            name="seo_keywords"
          >
            <Input />
          </Form.Item>

          <Form.Item
            label={t("websitePages.form.seoDescription")}
            name="seo_description"
          >
            <Input.TextArea rows={4} />
          </Form.Item>
        </Space>
      </Card>

      <Row
        style={{
          marginTop: 16,
          display: "flex",
          justifyContent: "flex-end",
          gap: 12,
        }}
      >
        <Button size="large" onClick={onBack}>
          {t("common.back")}
        </Button>
        <Button type="primary" htmlType="submit" size="large">
          {submitLabel}
        </Button>
      </Row>
    </Form>
  );
}
