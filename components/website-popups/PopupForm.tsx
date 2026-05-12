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
} from "antd";
import { MaintenanceRichText } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";
import {
  type Lang,
  type PopupFormSubmitBody,
  type PopupFormValues,
  POPUP_LOCATION_OPTION_VALUES,
  serializePopupFormValues,
} from "./popup-form-values";

export type {
  Lang,
  PopupFormSubmitBody,
  PopupFormValues,
} from "./popup-form-values";
export {
  DEFAULT_POPUP_FORM_VALUES,
  popupRowToFormValues,
  serializePopupFormValues,
} from "./popup-form-values";

export type PopupFormProps = {
  formKey?: string;
  initialValues: PopupFormValues;
  onSubmit: (body: PopupFormSubmitBody) => Promise<void>;
  submitLabel: React.ReactNode;
  onBack: () => void;
};

export function PopupForm({
  formKey = "default",
  initialValues,
  onSubmit,
  submitLabel,
  onBack,
}: PopupFormProps) {
  const { t } = useLocale();
  const [form] = Form.useForm<PopupFormValues>();
  const [lang, setLang] = useState<Lang>("ar");

  const langSegOptions = useMemo(
    () => [
      { label: t("popups.form.lang.ar"), value: "ar" as const },
      { label: t("popups.form.lang.en"), value: "en" as const },
      { label: t("popups.form.lang.fr"), value: "fr" as const },
    ],
    [t],
  );

  const locationOptions = useMemo(
    () =>
      POPUP_LOCATION_OPTION_VALUES.map((value) => ({
        value,
        label: t(`popups.displayLocation.${value}`),
      })),
    [t],
  );

  const handleFinish = async (values: PopupFormValues) => {
    await onSubmit(
      serializePopupFormValues({
        ...initialValues,
        ...values,
        active: initialValues.active,
      }),
    );
  };

  return (
    <Form<PopupFormValues>
      key={formKey}
      form={form}
      layout="horizontal"
      labelCol={{ flex: "160px" }}
      wrapperCol={{ flex: "auto" }}
      labelAlign="right"
      colon={false}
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
              {t("popups.form.lang.ar")} / {t("popups.form.lang.en")} /{" "}
              {t("popups.form.lang.fr")}
            </Typography.Text>
            <Segmented
              options={langSegOptions}
              value={lang}
              onChange={(v) => setLang(v as Lang)}
            />
          </div>

          <Form.Item
            label={t("popups.form.title")}
            name={["translations", lang, "title"]}
            rules={
              lang === "ar"
                ? [
                    {
                      required: true,
                      message: t("popups.form.fieldRequired"),
                    },
                  ]
                : []
            }
            labelAlign="left"
          >
            <Input />
          </Form.Item>
     

          <Form.Item
           labelAlign="left"
            label={t("popups.form.displayLocation")}
            name="location"
            rules={[
              {
                required: true,
                message: t("popups.form.fieldRequired"),
              },
            ]}
          >
            <Select
              allowClear
              placeholder={t("popups.form.displayLocationPlaceholder")}
              options={locationOptions}
            />
          </Form.Item>

          <Form.Item
            labelAlign="left"
            label={t("popups.form.message")}
            name={["translations", lang, "content"]}
            getValueFromEvent={(html: string) => html}
          >
            <MaintenanceRichText />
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
