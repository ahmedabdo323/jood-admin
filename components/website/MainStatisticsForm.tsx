"use client";

import React, { useState } from "react";
import { App, Button, Form, Input, Space, Typography } from "antd";
import { useLocale } from "@/providers/locale-provider";

const ROW_COUNT = 6;

type StatRow = { title: string; iconClass: string; count: string };

const initialRows: StatRow[] = [
  { title: "عدد المستفيدين", iconClass: "pe-7s-helm", count: "1000" },
  { title: "", iconClass: "", count: "" },
  { title: "", iconClass: "", count: "" },
  { title: "", iconClass: "", count: "" },
  { title: "", iconClass: "", count: "" },
  { title: "", iconClass: "", count: "" },
];

export function MainStatisticsForm() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [rows, setRows] = useState<StatRow[]>(initialRows);

  const updateRow = (index: number, patch: Partial<StatRow>) => {
    setRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );
  };

  return (
    <Form layout="vertical">
      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        {rows.slice(0, ROW_COUNT).map((row, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 12,
              justifyContent: "space-between",
            }}
          >
            <Typography.Text style={{ minWidth: 72 }}>
              {t("mainStats.fields.title")}
            </Typography.Text>
            <Input
              value={row.title}
              onChange={(e) => updateRow(index, { title: e.target.value })}
              style={{ flex: "1 1 200px", minWidth: 160 }}
            />
            <Button
              type="link"
              style={{ padding: 0, height: "auto" }}
              onClick={() => message.info(t("settings.comingSoon"))}
            >
              {t("mainStats.fields.iconPick")}
            </Button>
            <Input
              value={row.iconClass}
              onChange={(e) => updateRow(index, { iconClass: e.target.value })}
              style={{ width: 140, maxWidth: "100%" }}
              placeholder={t("mainStats.iconPlaceholder")}
            />
            <Typography.Text style={{ minWidth: 56 }}>
              {t("mainStats.fields.count")}
            </Typography.Text>
            <Input
              value={row.count}
              onChange={(e) =>
                updateRow(index, {
                  count: e.target.value.replace(/[^\d]/g, ""),
                })
              }
              style={{ width: 100, maxWidth: "100%" }}
            />
          </div>
        ))}

        <div
          style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}
        >
          <Button
            type="primary"
            size="large"
            style={{ borderRadius: 999, minWidth: 112 }}
            onClick={() => message.success(t("settings.general.saved"))}
          >
            {t("common.save")}
          </Button>
        </div>
      </Space>
    </Form>
  );
}
