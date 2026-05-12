"use client";

import React, { useMemo } from "react";
import { Button, Card, Form, Input, Select, Typography, Upload } from "antd";
import type { UploadProps } from "antd";
import { CloudUploadOutlined } from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";
import type { SupportRequestFormValues } from "./support-request-form-values";
import {
  DEFAULT_SUPPORT_REQUEST_FORM_VALUES,
  SUPPORT_REQUEST_TYPE_OPTIONS,
} from "./support-request-form-values";

const readOnlyLikeSurface: React.CSSProperties = {
  backgroundColor: "#f5f5f5",
  borderRadius: 8,
};

function normFile(e: Parameters<NonNullable<UploadProps["onChange"]>>[0]) {
  if (Array.isArray(e)) return e;
  return e?.fileList ?? [];
}

function typeLabelKey(value: string): string {
  const map: Record<string, string> = {
    "technical-support": "support.requests.type.technicalSupport",
    "billing-inquiry": "support.requests.type.billingInquiry",
    "feature-suggestion": "support.requests.type.featureSuggestion",
  };
  return map[value] ?? "support.requests.type.technicalSupport";
}

export type SupportRequestFormProps = {
  formKey?: string;
  initialValues?: Partial<SupportRequestFormValues>;
  onSubmit: (values: SupportRequestFormValues) => Promise<void>;
  onBack: () => void;
};

export function SupportRequestForm({
  formKey = "support-request",
  initialValues,
  onSubmit,
  onBack,
}: SupportRequestFormProps) {
  const { t } = useLocale();
  const [form] = Form.useForm<SupportRequestFormValues>();
  const mergedInitial = useMemo(
    () => ({
      ...DEFAULT_SUPPORT_REQUEST_FORM_VALUES,
      ...initialValues,
    }),
    [initialValues],
  );

  const typeOptions = useMemo(
    () =>
      SUPPORT_REQUEST_TYPE_OPTIONS.map((o) => ({
        value: o.value,
        label: t(typeLabelKey(o.value)),
      })),
    [t],
  );

  const requiredMsg = t("news.form.fieldRequired");

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 18,
  };

  return (
    <Form<SupportRequestFormValues>
      key={formKey}
      form={form}
      layout="vertical"
      requiredMark={false}
      scrollToFirstError
      initialValues={mergedInitial}
      onFinish={async (values) => {
        await onSubmit({
          ...values,
          attachments: values.attachments ?? [],
        });
      }}
    >
      <Card
        style={{ borderRadius: 12 }}
        styles={{ body: { padding: "20px 24px" } }}
      >
        <Typography.Title
          level={4}
          style={{ margin: "0 0 20px", textAlign: "start" }}
        >
          {t("support.requests.form.pageTitle")}
        </Typography.Title>

        <div style={rowStyle}>
          <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
            {t("support.requests.table.requestType")}
          </Typography.Text>
          <Form.Item
            name="requestType"
            rules={[{ required: true, message: requiredMsg }]}
            style={{ flex: "1 1 360px", maxWidth: 440, marginBottom: 0 }}
          >
            <Select
              size="large"
              placeholder={t("support.requests.form.typePlaceholder")}
              options={typeOptions}
              allowClear
              style={{ width: "100%", ...readOnlyLikeSurface }}
            />
          </Form.Item>
        </div>

        <div style={rowStyle}>
          <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
            {t("support.requests.table.requestTitle")}
          </Typography.Text>
          <Form.Item
            name="requestTitle"
            rules={[{ required: true, whitespace: true, message: requiredMsg }]}
            style={{ flex: "1 1 360px", maxWidth: 440, marginBottom: 0 }}
          >
            <Input size="large" style={{ ...readOnlyLikeSurface }} />
          </Form.Item>
        </div>

        <div style={rowStyle}>
          <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
            {t("support.requests.form.details")}
          </Typography.Text>
          <Form.Item
            name="details"
            rules={[{ required: true, whitespace: true, message: requiredMsg }]}
            style={{ flex: "1 1 360px", maxWidth: 440, marginBottom: 0 }}
          >
            <Input.TextArea rows={5} style={{ ...readOnlyLikeSurface }} />
          </Form.Item>
        </div>

        <div style={{ ...rowStyle, marginBottom: 8 }}>
          <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
            {t("support.requests.form.attachments")}
          </Typography.Text>
          <Form.Item
            name="attachments"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            style={{ flex: "1 1 360px", maxWidth: 440, marginBottom: 0 }}
          >
            <Upload.Dragger
              multiple
              beforeUpload={() => false}
              maxCount={10}
              style={{
                borderRadius: 12,
                borderStyle: "dashed",
                borderColor: "#87e8de",
                background: "#f0fffe",
              }}
            >
              <p className="ant-upload-drag-icon" style={{ marginBottom: 8 }}>
                <CloudUploadOutlined
                  style={{ fontSize: 36, color: "#13b8bc" }}
                />
              </p>
              <Typography.Text strong style={{ color: "#13b8bc" }}>
                {t("support.requests.form.chooseFiles")}
              </Typography.Text>
              <Typography.Paragraph
                type="secondary"
                style={{ margin: "8px 0 0" }}
              >
                {t("support.requests.form.dragHint")}
              </Typography.Paragraph>
            </Upload.Dragger>
          </Form.Item>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            flexWrap: "wrap",
            gap: 12,
            paddingTop: 20,
            marginTop: 8,
            borderTop: "1px solid #f0f0f0",
          }}
        >
          <Button
            type="primary"
            size="large"
            htmlType="submit"
            style={{
              minWidth: 160,
              borderRadius: 24,
              background: "#1d6fd8",
              borderColor: "#1d6fd8",
            }}
          >
            {t("support.requests.form.submit")}
          </Button>
          <Button
            type="default"
            size="large"
            onClick={onBack}
            style={{
              minWidth: 120,
              borderRadius: 24,
              background: "#f0f0f0",
              borderColor: "#d9d9d9",
            }}
          >
            {t("common.back")}
          </Button>
        </div>
      </Card>
    </Form>
  );
}
