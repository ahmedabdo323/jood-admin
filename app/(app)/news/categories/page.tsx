"use client";

import React, { useMemo, useState } from "react";
import { App, Button, Card, Select, Space, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DeleteOutlined,
  EditOutlined,
  MenuOutlined,
  PauseOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  ListActionToolbar,
} from "@/components/table";
import {
  buildNewsCategoryRows,
  type NewsCategoryRow,
} from "@/lib/news-categories-mock";
import { useLocale } from "@/providers/locale-provider";

export default function NewsCategoriesPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildNewsCategoryRows(), []);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const columns: ColumnsType<NewsCategoryRow> = [
    {
      title: t("news.categories.table.title"),
      dataIndex: "title",
      width: 380,
    },
    {
      title: t("common.status"),
      dataIndex: "status",
      width: 170,
      render: (status: NewsCategoryRow["status"]) => (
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
      width: 170,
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
        title={t("sidebar.newsCategories")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.news"), href: "/news" },
          { label: t("sidebar.newsCategories") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("sidebar.newsCategories")}
          </Typography.Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{
              background: "#1d6fd8",
              borderColor: "#1d6fd8",
              minWidth: 98,
            }}
            onClick={() => message.info(t("settings.comingSoon"))}
          >
            {t("common.add")}
          </Button>
        </div>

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

        <DataTable<NewsCategoryRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 860 }}
          pagination={{
            current: page,
            pageSize,
            total: allRows.length,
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
