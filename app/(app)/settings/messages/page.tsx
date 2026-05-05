"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Input,
  Row,
  Select,
  Space,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DownOutlined,
  EditOutlined,
  MenuOutlined,
  PauseOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { SettingsSectionNav, SettingsStoreAside } from "@/components/settings";
import { CircleIconActionButton, DataTable } from "@/components/table";
import {
  buildSettingsMessages,
  type SettingsMessageRow,
} from "@/lib/settings-messages-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SettingsMessagesPage() {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildSettingsMessages(), []);

  const filteredRows = useMemo(() => {
    const normalized = query.trim();
    if (!normalized) return allRows;
    return allRows.filter((row) => row.name.includes(normalized));
  }, [allRows, query]);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const columns: ColumnsType<SettingsMessageRow> = [
    {
      title: t("settings.messages.table.name"),
      dataIndex: "name",
    },
    {
      title: (
        <Space size={4}>
          <span>{t("settings.messages.table.status")}</span>
          <DownOutlined style={{ fontSize: 10 }} />
        </Space>
      ),
      dataIndex: "status",
      width: 140,
      render: (status: SettingsMessageRow["status"]) => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 4,
            borderColor: status === "active" ? "#bbf7d0" : "#fecaca",
            color: status === "active" ? "#15803d" : "#b91c1c",
            background: status === "active" ? "#f0fdf4" : "#fef2f2",
            paddingInline: 12,
            fontWeight: 600,
          }}
        >
          {status === "active"
            ? t("settings.messages.status.active")
            : t("settings.messages.status.inactive")}
        </Tag>
      ),
    },
    {
      title: t("settings.messages.table.options"),
      key: "actions",
      width: 130,
      render: () => (
        <Space size={6}>
          <CircleIconActionButton
            icon={<PauseOutlined />}
            color="#d97706"
            title={t("settings.messages.pause")}
          />
          <CircleIconActionButton
            icon={<EditOutlined />}
            color="#13b8bc"
            title={t("common.edit")}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("settings.messages.pageTitle")}
        items={[{ label: t("settings.messages.pageTitle") }]}
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16} xl={17}>
          <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
            <SettingsSectionNav active="messages" />

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <Space align="center" size={8}>
                <Typography.Text>
                  {t("settings.messages.searchLabel")}
                </Typography.Text>
                <Input
                  allowClear
                  prefix={<SearchOutlined style={{ color: "#999" }} />}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t("settings.messages.searchPlaceholder")}
                  style={{ width: 280, maxWidth: "100%" }}
                />
              </Space>

              <Space wrap size={8}>
                <Button
                  type="primary"
                  icon={<MenuOutlined />}
                  size="small"
                  style={{
                    minWidth: 36,
                    background: "#13b8bc",
                    borderColor: "#13b8bc",
                  }}
                />
                <Button>{t("settings.messages.exportExcel")}</Button>
                <Select
                  value={pageSize}
                  onChange={(size) => {
                    setPageSize(size);
                    setPage(1);
                  }}
                  options={[
                    { value: 10, label: "10" },
                    { value: 25, label: "25" },
                    { value: 50, label: "50" },
                  ]}
                  style={{ width: 78 }}
                />
                <Typography.Text>{t("settings.messages.show")}</Typography.Text>
              </Space>
            </div>

            <DataTable<SettingsMessageRow>
              noCard
              rowKey="id"
              size="middle"
              columns={columns}
              dataSource={pagedRows}
              pagination={{
                current: page,
                pageSize,
                total: filteredRows.length,
                onChange: (p) => setPage(p),
              }}
              paginationShowTotal={(tot, range) =>
                t("settings.messages.paginationTotal", {
                  from: range[0],
                  to: range[1],
                  total: tot,
                })
              }
            />
          </Card>
        </Col>

        <Col xs={24} lg={8} xl={7}>
          <SettingsStoreAside />
        </Col>
      </Row>
    </div>
  );
}
