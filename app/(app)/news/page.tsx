"use client";

import React, { useMemo, useState } from "react";
import { App, Button, Card, Input, Select, Space, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DeleteOutlined,
  EditOutlined,
  MenuOutlined,
  PauseOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  FilterToggleButton,
  ListActionToolbar,
} from "@/components/table";
import { buildNewsRows, type NewsRow } from "@/lib/news-mock";
import { useLocale } from "@/providers/locale-provider";

export default function NewsPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedType, setSelectedType] = useState<"all" | NewsRow["type"]>(
    "all",
  );
  const [filterOpen, setFilterOpen] = useState(false);

  const allRows = useMemo(() => buildNewsRows(), []);

  const filteredRows = useMemo(() => {
    let rows = allRows;

    if (selectedType !== "all") {
      rows = rows.filter((row) => row.type === selectedType);
    }

    const normalized = query.trim();
    if (!normalized) return rows;

    return rows.filter((row) => row.title.includes(normalized));
  }, [allRows, selectedType, query]);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const columns: ColumnsType<NewsRow> = [
    {
      title: t("news.table.title"),
      dataIndex: "title",
      width: 360,
    },
    {
      title: t("news.table.type"),
      dataIndex: "type",
      width: 150,
      render: (type: NewsRow["type"]) =>
        type === "general" ? t("news.type.general") : t("news.type.urgent"),
    },
    {
      title: t("common.status"),
      dataIndex: "status",
      width: 140,
      render: (status: NewsRow["status"]) => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 8,
            borderColor: status === "active" ? "#bbf7d0" : "#fecaca",
            color: status === "active" ? "#15803d" : "#b91c1c",
            background: status === "active" ? "#f0fdf4" : "#fef2f2",
            paddingInline: 10,
          }}
        >
          {status === "active"
            ? t("news.status.active")
            : t("news.status.inactive")}
        </Tag>
      ),
    },
    {
      title: t("news.table.options"),
      key: "actions",
      width: 150,
      render: () => (
        <Space size={8}>
          <CircleIconActionButton
            icon={<DeleteOutlined />}
            color="#e11d48"
            title={t("common.delete")}
          />
          <CircleIconActionButton
            icon={<PauseOutlined />}
            color="#ca8a04"
            title={t("news.actions.toggle")}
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
        title={t("sidebar.news")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.website") },
          { label: t("sidebar.news") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 18,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("sidebar.news")}
          </Typography.Title>
          <Space wrap>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{
                background: "#13b8bc",
                borderColor: "#13b8bc",
                minWidth: 110,
              }}
              onClick={() => message.info(t("settings.comingSoon"))}
            >
              {t("news.add")}
            </Button>
            <FilterToggleButton
              open={filterOpen}
              label={t("news.filterResults")}
              onToggle={() => setFilterOpen((open) => !open)}
            />
          </Space>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
            flexWrap: "wrap",
          }}
        >
          <ListActionToolbar>
            <Space wrap size={8}>
              <Button
                type="primary"
                icon={<MenuOutlined />}
                size="small"
                style={{ minWidth: 36 }}
              />
              <Select
                value={String(pageSize)}
                style={{ width: 74 }}
                options={[
                  { value: "10", label: "10" },
                  { value: "25", label: "25" },
                  { value: "50", label: "50" },
                ]}
                onChange={(value) => {
                  setPageSize(Number(value));
                  setPage(1);
                }}
              />
              <Typography.Text>{t("news.showEntries")}</Typography.Text>
            </Space>
          </ListActionToolbar>

          <Space align="center">
            <Typography.Text>{t("news.searchLabel")}</Typography.Text>
            <Input
              allowClear
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              prefix={<SearchOutlined style={{ color: "#999" }} />}
              style={{ width: 220 }}
            />
          </Space>
        </div>

        {filterOpen && (
          <Card
            size="small"
            style={{
              marginBottom: 12,
              background: "#fafafa",
              borderColor: "#f0f0f0",
            }}
            styles={{ body: { padding: 12 } }}
          >
            <Select
              value={selectedType}
              onChange={(value) => {
                setSelectedType(value);
                setPage(1);
              }}
              style={{ width: 220, maxWidth: "100%" }}
              options={[
                { value: "all", label: t("news.filter.typeAll") },
                { value: "general", label: t("news.type.general") },
                { value: "urgent", label: t("news.type.urgent") },
              ]}
            />
          </Card>
        )}

        <DataTable<NewsRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 860 }}
          pagination={{
            current: page,
            pageSize,
            total: filteredRows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setPage(nextPage);
              setPageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(total, range) =>
            t("news.paginationTotal", {
              from: range[0],
              to: range[1],
              total,
            })
          }
        />
      </Card>
    </div>
  );
}
