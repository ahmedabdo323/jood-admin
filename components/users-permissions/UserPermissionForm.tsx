"use client";

import React, { useMemo } from "react";
import {
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Typography,
} from "antd";
import { useLocale } from "@/providers/locale-provider";
import {
  permissionLabel,
  splitPermissionIdsIntoColumns,
  USER_PERMISSION_IDS,
  type UserPermissionId,
} from "@/lib/user-permission-options";
import type { UserAccountFormValues } from "./user-form-values";

const readOnlyLikeSurface: React.CSSProperties = {
  backgroundColor: "#f5f5f5",
  borderRadius: 8,
};

export type UserPermissionFormProps = {
  mode: "add" | "edit";
  formKey?: string;
  initialValues: UserAccountFormValues;
  onSubmit: (values: UserAccountFormValues) => Promise<void>;
  onBack: () => void;
};

export function UserPermissionForm({
  mode,
  formKey,
  initialValues,
  onSubmit,
  onBack,
}: UserPermissionFormProps) {
  const { t, locale } = useLocale();
  const [form] = Form.useForm<UserAccountFormValues>();
  const loc = locale === "ar" ? "ar" : "en";

  const [col1, col2, col3] = useMemo(() => splitPermissionIdsIntoColumns(), []);

  const allIds = USER_PERMISSION_IDS;
  const watchedPerms = Form.useWatch("permissions", form);
  const perms: UserPermissionId[] =
    watchedPerms ?? initialValues.permissions ?? [];
  const allChecked = perms.length === allIds.length && allIds.length > 0;
  const indeterminate = perms.length > 0 && !allChecked;

  const requiredMsg = t("news.form.fieldRequired");

  const setSelectAll = (checked: boolean) => {
    form.setFieldsValue({
      permissions: checked ? [...allIds] : [],
    });
  };

  const renderCol = (ids: UserPermissionId[]) =>
    ids.map((id) => (
      <div key={id} style={{ marginBottom: 4 }}>
        <Checkbox value={id}>{permissionLabel(id, loc)}</Checkbox>
      </div>
    ));

  const passwordRules =
    mode === "add"
      ? [
          { required: true, message: requiredMsg },
          { min: 8, message: t("usersPermissions.form.passwordMin") },
        ]
      : [
          {
            validator: (_: unknown, v: string) => {
              if (!v || String(v).length >= 8) return Promise.resolve();
              return Promise.reject(
                new Error(t("usersPermissions.form.passwordMin")),
              );
            },
          },
        ];

  const fieldRow = (label: string, item: React.ReactNode) => (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 18,
      }}
    >
      <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
        {label}
      </Typography.Text>
      <div style={{ flex: "1 1 360px", maxWidth: 440, minWidth: 0 }}>
        {item}
      </div>
    </div>
  );

  return (
    <Form<UserAccountFormValues>
      key={formKey ?? `user-form-${mode}`}
      form={form}
      layout="vertical"
      requiredMark={false}
      initialValues={initialValues}
      scrollToFirstError
      onFinish={async (values) => {
        await onSubmit({
          ...values,
          permissions: values.permissions ?? [],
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
          {mode === "add"
            ? t("usersPermissions.form.titleAdd")
            : t("usersPermissions.form.titleEdit")}
        </Typography.Title>

        {fieldRow(
          t("usersPermissions.table.name"),
          <Form.Item
            name="name"
            rules={[{ required: true, whitespace: true, message: requiredMsg }]}
            style={{ marginBottom: 0 }}
          >
            <Input size="large" style={{ ...readOnlyLikeSurface }} />
          </Form.Item>,
        )}

        {fieldRow(
          t("usersPermissions.table.phone"),
          <Form.Item
            name="phone"
            rules={[{ required: true, whitespace: true, message: requiredMsg }]}
            style={{ marginBottom: 0 }}
          >
            <Input size="large" style={{ ...readOnlyLikeSurface }} />
          </Form.Item>,
        )}

        {fieldRow(
          t("usersPermissions.table.email"),
          <Form.Item
            name="email"
            rules={[
              { required: true, message: requiredMsg },
              { type: "email", message: requiredMsg },
            ]}
            style={{ marginBottom: 0 }}
          >
            <Input size="large" style={{ ...readOnlyLikeSurface }} />
          </Form.Item>,
        )}

        {fieldRow(
          t("usersPermissions.form.password"),
          <Form.Item
            name="password"
            rules={passwordRules}
            style={{ marginBottom: 0 }}
          >
            <Input.Password
              size="large"
              autoComplete="new-password"
              placeholder={
                mode === "edit"
                  ? t("usersPermissions.form.passwordPlaceholderEdit")
                  : undefined
              }
              style={{ ...readOnlyLikeSurface }}
            />
          </Form.Item>,
        )}

        <Typography.Title
          level={5}
          style={{ margin: "8px 0 12px", textAlign: "start" }}
        >
          {t("usersPermissions.form.permissionsSection")}
        </Typography.Title>

        <div style={{ marginBottom: 12 }}>
          <Checkbox
            checked={allChecked}
            indeterminate={indeterminate}
            onChange={(e) => setSelectAll(e.target.checked)}
          >
            {t("usersPermissions.form.selectAll")}
          </Checkbox>
        </div>

        <Form.Item
          name="permissions"
          rules={[
            {
              type: "array",
              min: 1,
              required: true,
              message: t("usersPermissions.form.permissionsRequired"),
            },
          ]}
          style={{ marginBottom: 8 }}
        >
          <Checkbox.Group style={{ width: "100%" }}>
            <Row gutter={[16, 0]}>
              <Col xs={24} md={8}>
                {renderCol(col1)}
              </Col>
              <Col xs={24} md={8}>
                {renderCol(col2)}
              </Col>
              <Col xs={24} md={8}>
                {renderCol(col3)}
              </Col>
            </Row>
          </Checkbox.Group>
        </Form.Item>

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
              minWidth: 140,
              borderRadius: 24,
              background: "#1d6fd8",
              borderColor: "#1d6fd8",
            }}
          >
            {t("common.save")}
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
