"use client";

import React, { useMemo } from "react";
import { Button, Checkbox, Dropdown, Space, Typography } from "antd";
import { SettingOutlined } from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";
import { secondaryActionButtonStyle } from "./list-controls";

export interface ColumnToggleProps {
  allKeys: string[];
  columnLabels: Record<string, string>;
  lockedColumnKeys: string[];
  hiddenKeys: string[];
  setHiddenKeys: (next: string[] | ((prev: string[]) => string[])) => void;
  resetVisibility: () => void;
}

export function ColumnToggle({
  allKeys,
  columnLabels,
  lockedColumnKeys,
  hiddenKeys,
  setHiddenKeys,
  resetVisibility,
}: ColumnToggleProps) {
  const { t } = useLocale();
  const locked = useMemo(() => new Set(lockedColumnKeys), [lockedColumnKeys]);

  const visibleKeys = useMemo(
    () => allKeys.filter((k) => locked.has(k) || !hiddenKeys.includes(k)),
    [allKeys, hiddenKeys, locked],
  );

  const options = useMemo(
    () =>
      allKeys.map((key) => ({
        label: columnLabels[key] ?? key,
        value: key,
        disabled: locked.has(key),
      })),
    [allKeys, columnLabels, locked],
  );

  const dropdownContent = (
    <div
      style={{
        padding: 12,
        minWidth: 240,
        maxWidth: 320,
        background: "#fff",
        borderRadius: 8,
        boxShadow:
          "0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Space direction="vertical" size={10} style={{ width: "100%" }}>
        <Space size={12} wrap style={{ width: "100%" }}>
          <Typography.Link
            onClick={(e) => {
              e.preventDefault();
              setHiddenKeys([]);
            }}
          >
            {t("table.columns.showAll")}
          </Typography.Link>
          <Typography.Link
            onClick={(e) => {
              e.preventDefault();
              setHiddenKeys(allKeys.filter((k) => !locked.has(k)));
            }}
          >
            {t("table.columns.hideAll")}
          </Typography.Link>
          <Typography.Link
            onClick={(e) => {
              e.preventDefault();
              resetVisibility();
            }}
          >
            {t("table.columns.reset")}
          </Typography.Link>
        </Space>
        <div style={{ maxHeight: 280, overflowY: "auto" }}>
          <Checkbox.Group
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
            value={visibleKeys}
            options={options}
            onChange={(checked) => {
              const nextVisible = checked as string[];
              setHiddenKeys(allKeys.filter((k) => !nextVisible.includes(k)));
            }}
          />
        </div>
      </Space>
    </div>
  );

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomLeft"
      dropdownRender={() => dropdownContent}
    >
      <Button
        icon={<SettingOutlined />}
        style={secondaryActionButtonStyle}
        title={t("table.columns.tooltip")}
      >
        {t("table.columns.toggle")}
      </Button>
    </Dropdown>
  );
}
