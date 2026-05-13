"use client";

import React from "react";
import { App, Button, Card, Form, Input, Typography } from "antd";
import { LockOutlined, SyncOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { useLocale } from "@/providers/locale-provider";

type ChangePasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const inputSurface: React.CSSProperties = {
  borderRadius: 8,
  backgroundColor: "#fafafa",
};

export default function ChangePasswordPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm<ChangePasswordFormValues>();
  const requiredMsg = t("news.form.fieldRequired");

  return (
    <div>
      <PageBreadcrumb
        title={t("changePassword.pageTitle")}
        items={[{ label: t("changePassword.breadcrumb") }]}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "24px 16px 48px",
          minHeight: "min(640px, calc(100vh - 200px))",
          background: "#f3f4f6",
          borderRadius: 12,
        }}
      >
        <Card
          style={{
            width: "100%",
            maxWidth: 440,
            borderRadius: 16,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
          styles={{ body: { padding: "32px 28px 36px" } }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "var(--jood-dashboard-primary, #13b8bc)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                marginBottom: 16,
              }}
            >
              <SyncOutlined />
            </div>
            <Typography.Title
              level={4}
              style={{ margin: 0, textAlign: "center" }}
            >
              {t("changePassword.pageTitle")}
            </Typography.Title>
          </div>

          <Form<ChangePasswordFormValues>
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={async () => {
              await Promise.resolve();
              message.success(t("changePassword.success"));
              form.resetFields();
            }}
          >
            <Form.Item
              name="oldPassword"
              rules={[{ required: true, message: requiredMsg }]}
              style={{ marginBottom: 16 }}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                placeholder={t("changePassword.oldPasswordPlaceholder")}
                autoComplete="current-password"
                style={inputSurface}
              />
            </Form.Item>
            <Form.Item
              name="newPassword"
              rules={[{ required: true, message: requiredMsg }]}
              style={{ marginBottom: 16 }}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                placeholder={t("changePassword.newPasswordPlaceholder")}
                autoComplete="new-password"
                style={inputSurface}
              />
            </Form.Item>
            <Form.Item
              name="confirmPassword"
              dependencies={["newPassword"]}
              rules={[
                { required: true, message: requiredMsg },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("newPassword") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(t("changePassword.mismatch")),
                    );
                  },
                }),
              ]}
              style={{ marginBottom: 24 }}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                placeholder={t("changePassword.confirmPasswordPlaceholder")}
                autoComplete="new-password"
                style={inputSurface}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: 0 }}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                style={{ height: 44, borderRadius: 8, fontWeight: 500 }}
              >
                {t("changePassword.submit")}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </div>
  );
}
