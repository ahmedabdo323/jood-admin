"use client";

import React, { useMemo, useState } from "react";
import { App, Button, Form, Input, Select, Typography } from "antd";
import { useLocale } from "@/providers/locale-provider";

const { TextArea } = Input;

interface CountryOption {
  value: string;
  label: string;
  dialCode: string;
  flag: string;
}

export function CustomMessageForm() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [country, setCountry] = useState("+966");
  const [phone, setPhone] = useState("");
  const [content, setContent] = useState("");

  const countryOptions = useMemo<CountryOption[]>(
    () => [
      {
        value: "+966",
        label: t("correspondence.custom.country.sa"),
        dialCode: "+966",
        flag: "🇸🇦",
      },
    ],
    [t],
  );

  const dialCode =
    countryOptions.find((item) => item.value === country)?.dialCode ?? "+966";
  const sendCount = phone.trim() ? 1 : 0;

  return (
    <Form layout="vertical">
      <div
        style={{
          borderRadius: 10,
          background: "#fafafa",
          border: "1px solid #f0f0f0",
          padding: 16,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 180px",
            alignItems: "center",
            gap: 16,
            marginBottom: 18,
          }}
        >
          <Input
            size="large"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder={t("correspondence.custom.phonePlaceholder")}
            addonBefore={
              <Select
                bordered={false}
                value={country}
                onChange={setCountry}
                options={countryOptions.map((option) => ({
                  value: option.value,
                  label: `${option.flag} ${option.dialCode}`,
                }))}
                style={{ minWidth: 92 }}
              />
            }
            style={{ width: "100%" }}
          />
          <Typography.Text strong style={{ textAlign: "start" }}>
            {t("correspondence.custom.phoneNumber")}
          </Typography.Text>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 180px",
            alignItems: "start",
            gap: 16,
          }}
        >
          <TextArea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            autoSize={{ minRows: 6, maxRows: 10 }}
            placeholder={t("correspondence.form.messagePlaceholder")}
            style={{ borderRadius: 8 }}
          />
          <Typography.Text strong style={{ textAlign: "start", marginTop: 8 }}>
            {t("correspondence.form.messageContent")}
          </Typography.Text>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(160px, 1fr))",
          gap: 10,
          textAlign: "center",
          marginBlock: "20px 18px",
        }}
      >
        <div>
          <Typography.Text strong>
            {t("correspondence.stats.characterCount")}
          </Typography.Text>
          <div>{content.length}</div>
        </div>
        <div>
          <Typography.Text strong>
            {t("correspondence.stats.sendCount")}
          </Typography.Text>
          <div>{sendCount}</div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          width: "100%",
        }}
      >
        <Button
          type="primary"
          size="large"
          style={{ minWidth: 104, borderRadius: 999 }}
          onClick={() => {
            if (!phone.trim()) {
              message.warning(
                t("correspondence.custom.validationPhoneRequired"),
              );
              return;
            }
            message.success(
              t("correspondence.custom.sentSingle", {
                phone: `${dialCode} ${phone.trim()}`,
              }),
            );
          }}
        >
          {t("correspondence.actions.send")}
        </Button>
      </div>
    </Form>
  );
}
