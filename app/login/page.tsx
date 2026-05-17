"use client";

import React from "react";
import { App, Button, Card, Form, Input, Typography } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useLocale } from "@/providers/locale-provider";

type LoginFormValues = {
  email: string;
  password: string;
};

const inputSurface: React.CSSProperties = {
  borderRadius: 8,
  backgroundColor: "#fafafa",
};

const teal = "var(--jood-dashboard-primary, #13b8bc)";
const navy = "var(--jood-website-secondary, #0f172a)";

function WordmarkBars() {
  return (
    <svg
      width={40}
      height={44}
      viewBox="0 0 40 44"
      aria-hidden
      style={{ flexShrink: 0 }}
    >
      <path
        d="M8 36 L14 8"
        stroke={teal}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M18 38 L24 14"
        stroke={teal}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M28 40 L34 20"
        stroke={navy}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function LoginPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const [form] = Form.useForm<LoginFormValues>();
  const year = new Date().getFullYear();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f3f4f6",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 16px",
        }}
      >
        <div style={{ width: "100%", maxWidth: 440 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 4,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <Typography.Text
                  strong
                  style={{
                    display: "block",
                    fontSize: 28,
                    lineHeight: 1.2,
                    color: navy,
                  }}
                >
                  جود
                </Typography.Text>
                <Typography.Text
                  style={{
                    display: "block",
                    fontSize: 15,
                    fontWeight: 600,
                    color: teal,
                    letterSpacing: 0.5,
                  }}
                >
                  Jood
                </Typography.Text>
              </div>
              <WordmarkBars />
            </div>
          </div>

          <Card
            style={{
              width: "100%",
              borderRadius: 16,
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
            styles={{ body: { padding: "32px 28px 36px" } }}
          >
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <Typography.Text
                type="secondary"
                style={{ display: "block", fontSize: 13, marginBottom: 4 }}
              >
                {t("login.welcome")}
              </Typography.Text>
              <Typography.Text
                style={{
                  display: "block",
                  fontSize: 14,
                  color: "rgba(0,0,0,0.75)",
                  marginBottom: 6,
                }}
              >
                {t("login.systemName")}
              </Typography.Text>
              <Typography.Title
                level={4}
                style={{ margin: 0, fontWeight: 700 }}
              >
                {t("login.associationName")}
              </Typography.Title>
            </div>

            <Form<LoginFormValues>
              form={form}
              layout="vertical"
              requiredMark={false}
              onFinish={async () => {
                await Promise.resolve();
                message.success(t("login.success"));
                router.push("/dashboard");
              }}
            >
              <Form.Item
                name="email"
                rules={[
                  { required: true, message: t("login.fieldRequired") },
                  { type: "email", message: t("login.emailInvalid") },
                ]}
                style={{ marginBottom: 16 }}
              >
                <Input
                  size="large"
                  prefix={<MailOutlined style={{ color: "#bfbfbf" }} />}
                  placeholder={t("login.emailPlaceholder")}
                  autoComplete="email"
                  style={inputSurface}
                />
              </Form.Item>
              <Form.Item
                name="password"
                rules={[{ required: true, message: t("login.fieldRequired") }]}
                style={{ marginBottom: 24 }}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                  placeholder={t("login.passwordPlaceholder")}
                  autoComplete="current-password"
                  style={inputSurface}
                />
              </Form.Item>
              <Form.Item style={{ marginBottom: 12 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  style={{
                    height: 44,
                    borderRadius: 999,
                    fontWeight: 600,
                  }}
                >
                  {t("login.submit")}
                </Button>
              </Form.Item>
            </Form>

            <div style={{ textAlign: "center" }}>
              <Typography.Link href="#" style={{ color: navy }}>
                {t("login.forgotPassword")}
              </Typography.Link>
            </div>
          </Card>
        </div>
      </div>

      <footer
        style={{
          padding: "16px 24px 24px",
          color: "rgba(0,0,0,0.45)",
          fontSize: 12,
          textAlign: "center",
        }}
      >
        © {year} {t("login.copyright")}
      </footer>
    </div>
  );
}
