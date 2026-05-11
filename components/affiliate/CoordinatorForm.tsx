"use client";

import React from "react";
import { Button, Card, Form, Input, Typography } from "antd";
import type { CoordinatorFormValues } from "@/lib/affiliate-coordinators-mock";
import { useLocale } from "@/providers/locale-provider";

const inputShell: React.CSSProperties = {
  background: "#f3f4f6",
  borderRadius: 10,
  border: "none",
};

const pillButton: React.CSSProperties = {
  borderRadius: 9999,
  minWidth: 120,
  height: 40,
};

export type CoordinatorFormMode = "add" | "edit";

export interface CoordinatorFormProps {
  mode: CoordinatorFormMode;
  initialValues: CoordinatorFormValues;
  onSubmit: (values: CoordinatorFormValues) => void | Promise<void>;
  onBack: () => void;
}

export function CoordinatorForm({
  mode,
  initialValues,
  onSubmit,
  onBack,
}: CoordinatorFormProps) {
  const { t } = useLocale();
  const [form] = Form.useForm<CoordinatorFormValues>();

  const title =
    mode === "add"
      ? t("affiliate.coordinators.form.titleAdd")
      : t("affiliate.coordinators.form.titleEdit");

  return (
    <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 24 } }}>
      <Typography.Title level={4} style={{ marginTop: 0, marginBottom: 24 }}>
        {title}
      </Typography.Title>

      <Form<CoordinatorFormValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        initialValues={initialValues}
        onFinish={async (values) => {
          await onSubmit(values);
        }}
      >
        <FormRow label={t("affiliate.coordinators.table.name")}>
          <Form.Item
            name="name"
            rules={[
              {
                required: true,
                message: t("affiliate.coordinators.form.rules.name"),
              },
            ]}
            style={{ marginBottom: 0 }}
          >
            <Input size="large" style={inputShell} />
          </Form.Item>
        </FormRow>

        <FormRow label={t("affiliate.coordinators.table.email")}>
          <Form.Item
            name="email"
            rules={[
              {
                required: true,
                message: t("affiliate.coordinators.form.rules.email"),
              },
              {
                type: "email",
                message: t("affiliate.coordinators.form.rules.emailInvalid"),
              },
            ]}
            style={{ marginBottom: 0 }}
          >
            <Input size="large" style={inputShell} />
          </Form.Item>
        </FormRow>

        <FormRow label={t("affiliate.coordinators.table.phone")}>
          <Form.Item
            name="phone"
            rules={[
              {
                required: true,
                message: t("affiliate.coordinators.form.rules.phone"),
              },
            ]}
            style={{ marginBottom: 0 }}
          >
            <Input size="large" style={inputShell} />
          </Form.Item>
        </FormRow>

        <FormRow
          label={t("affiliate.coordinators.detail.fields.customKeyword")}
        >
          <Form.Item name="referralLink" style={{ marginBottom: 0 }}>
            <Input size="large" style={inputShell} />
          </Form.Item>
        </FormRow>

        <div
          dir="ltr"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "flex-start",
            marginTop: 28,
          }}
        >
          <Button onClick={onBack} style={pillButton}>
            {t("common.back")}
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{
              ...pillButton,
              background: "#1d70c1",
              borderColor: "#1d70c1",
            }}
          >
            {t("common.save")}
          </Button>
        </div>
      </Form>
    </Card>
  );
}

function FormRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 16,
        marginBottom: 20,
      }}
    >
      <Typography.Text strong style={{ minWidth: 140, flexShrink: 0 }}>
        {label}
      </Typography.Text>
      <div style={{ flex: "1 1 220px", minWidth: 0 }}>{children}</div>
    </div>
  );
}
