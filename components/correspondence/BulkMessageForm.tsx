"use client";

import React, { useMemo, useState } from "react";
import { App, Button, Form, Input, Select, Space, Typography } from "antd";
import { useLocale } from "@/providers/locale-provider";

const { TextArea } = Input;

export function BulkMessageForm() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [sender, setSender] = useState<string | undefined>();
  const [sendType, setSendType] = useState("general");
  const [audience, setAudience] = useState("all");
  const [content, setContent] = useState("");
  const [targetCount, setTargetCount] = useState(0);

  const recipientCounts = useMemo<Record<string, number>>(
    () => ({
      all: 0,
      activeDonors: 0,
      newDonors: 0,
    }),
    [],
  );

  return (
    <Form layout="vertical">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
          marginBottom: 10,
        }}
      >
        <Form.Item
          label={t("correspondence.form.sendType")}
          style={{ marginBottom: 0 }}
        >
          <Select
            value={sendType}
            onChange={setSendType}
            options={[
              {
                value: "general",
                label: t("correspondence.form.sendType.general"),
              },
            ]}
          />
        </Form.Item>
        <Form.Item
          label={t("correspondence.form.senderName")}
          style={{ marginBottom: 0 }}
        >
          <Select
            allowClear
            value={sender}
            onChange={setSender}
            placeholder={t("correspondence.form.selectPlaceholder")}
            options={[
              {
                value: "system",
                label: t("correspondence.form.sender.system"),
              },
              {
                value: "support",
                label: t("correspondence.form.sender.support"),
              },
            ]}
          />
        </Form.Item>
      </div>

      <Form.Item label={t("correspondence.form.registeredAudience")}>
        <Select
          value={audience}
          onChange={setAudience}
          options={[
            { value: "all", label: t("common.all") },
            {
              value: "activeDonors",
              label: t("correspondence.form.audience.activeDonors"),
            },
            {
              value: "newDonors",
              label: t("correspondence.form.audience.newDonors"),
            },
          ]}
        />
      </Form.Item>

      <Form.Item label={t("correspondence.form.messageContent")}>
        <TextArea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          autoSize={{ minRows: 8, maxRows: 12 }}
          placeholder={t("correspondence.form.messagePlaceholder")}
        />
      </Form.Item>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 10,
          textAlign: "center",
          marginBottom: 18,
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
          <div>{targetCount}</div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          width: "100%",
        }}
      >
        <Space wrap>
          <Button
            onClick={() => {
              const count = recipientCounts[audience] ?? 0;
              setTargetCount(count);
              message.success(
                t("correspondence.actions.targetCountCalculated", { count }),
              );
            }}
          >
            {t("correspondence.actions.calculateTargets")}
          </Button>
          <Button
            type="primary"
            onClick={() => {
              message.success(t("correspondence.actions.sent"));
            }}
          >
            {t("correspondence.actions.send")}
          </Button>
        </Space>
      </div>
    </Form>
  );
}
