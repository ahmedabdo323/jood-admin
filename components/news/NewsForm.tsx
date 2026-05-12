"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Row,
  Segmented,
  Select,
  Space,
  Typography,
  Upload,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { MaintenanceRichText } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";
import { buildNewsCategoryRows } from "@/lib/news-categories-mock";
import {
  type Lang,
  type NewsFormSubmitBody,
  type NewsFormValues,
  NEWS_DETAILS_PREVIEW_BASE,
  normFile,
  serializeNewsFormValues,
} from "./news-form-values";

export type {
  Lang,
  NewsFormSubmitBody,
  NewsFormValues,
} from "./news-form-values";
export {
  DEFAULT_NEWS_FORM_VALUES,
  newsRowToFormValues,
  serializeNewsFormValues,
} from "./news-form-values";

export type NewsFormProps = {
  formKey?: string;
  initialValues: NewsFormValues;
  previewFallbackId: string;
  onSubmit: (body: NewsFormSubmitBody) => Promise<void>;
  submitLabel: React.ReactNode;
  onBack: () => void;
};

export function NewsForm({
  formKey = "default",
  initialValues,
  previewFallbackId,
  onSubmit,
  submitLabel,
  onBack,
}: NewsFormProps) {
  const { t } = useLocale();
  const [form] = Form.useForm<NewsFormValues>();
  const [lang, setLang] = useState<Lang>("ar");

  const customLink = Form.useWatch("custom_link", form);

  const categoryOptions = useMemo(
    () =>
      buildNewsCategoryRows().map((c) => ({
        value: c.id,
        label: c.title,
      })),
    [],
  );

  const langSegOptions = useMemo(
    () => [
      { label: t("news.form.lang.ar"), value: "ar" as const },
      { label: t("news.form.lang.en"), value: "en" as const },
      { label: t("news.form.lang.fr"), value: "fr" as const },
    ],
    [t],
  );

  const previewUrl = useMemo(() => {
    const slug = customLink?.trim();
    const segment = slug || previewFallbackId || "0";
    const base = NEWS_DETAILS_PREVIEW_BASE.replace(/\/$/, "");
    return `${base}/${segment.replace(/^\//, "")}/`;
  }, [customLink, previewFallbackId]);

  const handleFinish = async (values: NewsFormValues) => {
    await onSubmit(serializeNewsFormValues(values));
  };

  return (
    <Form<NewsFormValues>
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
              {t("news.form.lang.ar")} / {t("news.form.lang.en")} /{" "}
              {t("news.form.lang.fr")}
            </Typography.Text>
            <Segmented
              options={langSegOptions}
              value={lang}
              onChange={(v) => setLang(v as Lang)}
            />
          </div>

          <Form.Item
            label={t("news.form.title")}
            name={["translations", lang, "title"]}
            rules={
              lang === "ar"
                ? [
                    {
                      required: true,
                      message: t("news.form.fieldRequired"),
                    },
                  ]
                : []
            }
          >
            <Input />
          </Form.Item>

          <Form.Item
            label={t("news.form.details")}
            name="details"
            getValueFromEvent={(html: string) => html}
          >
            <MaintenanceRichText />
          </Form.Item>

          <Form.Item
            label={t("news.form.category")}
            name="category"
            rules={[
              {
                required: true,
                message: t("news.form.fieldRequired"),
              },
            ]}
          >
            <Select
              allowClear
              placeholder={t("news.form.categoryPlaceholder")}
              options={categoryOptions}
            />
          </Form.Item>

          <Form.Item
            label={t("news.form.image")}
            name="image"
            valuePropName="fileList"
            getValueFromEvent={normFile}
          >
            <Upload
              listType="picture-card"
              maxCount={1}
              beforeUpload={() => false}
            >
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>{t("news.form.upload")}</div>
              </div>
            </Upload>
          </Form.Item>

          <Form.Item label={t("news.form.seoTitle")} name="seo_title">
            <Input />
          </Form.Item>

          <Form.Item label={t("news.form.seoKeywords")} name="seo_keywords">
            <Input />
          </Form.Item>

          <Form.Item
            label={t("news.form.seoDescription")}
            name="seo_description"
          >
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item
            label={t("news.form.customLink")}
            name="custom_link"
            extra={t("news.form.customLinkHint")}
          >
            <Input placeholder="slug" />
          </Form.Item>

          <Typography.Paragraph type="secondary" style={{ marginTop: -8 }}>
            {t("news.form.linkPreview")}:{" "}
            <Typography.Text code>{previewUrl}</Typography.Text>
          </Typography.Paragraph>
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
