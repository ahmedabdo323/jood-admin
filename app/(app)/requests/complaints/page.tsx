"use client";

import React, { useMemo, useState } from "react";
import { Button, Card, Select, Space, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, MenuOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  ListActionToolbar,
  SecondaryActionButton,
} from "@/components/table";
import {
  COMPLAINTS_MOCK_ROWS,
  type ComplaintRow,
} from "@/lib/requests-complaints-mock";
import { useLocale } from "@/providers/locale-provider";

export default function RequestsComplaintsPage() {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => COMPLAINTS_MOCK_ROWS, []);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const columns: ColumnsType<ComplaintRow> = [
    {
      title: t("requests.complaints.table.messageNumber"),
      dataIndex: "messageNumber",
      width: 140,
      sorter: (a, b) => a.messageNumber.localeCompare(b.messageNumber),
    },
    {
      title: t("requests.complaints.table.mobile"),
      dataIndex: "mobile",
      width: 140,
      sorter: (a, b) => a.mobile.localeCompare(b.mobile),
    },
    {
      title: t("requests.complaints.table.messageType"),
      dataIndex: "messageType",
      width: 120,
      sorter: (a, b) => a.messageType.localeCompare(b.messageType),
      render: (type: ComplaintRow["messageType"]) =>
        type === "complaint"
          ? t("requests.complaints.type.complaint")
          : t("requests.complaints.type.suggestion"),
    },
    {
      title: t("requests.complaints.table.title"),
      dataIndex: "title",
      ellipsis: true,
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: t("requests.complaints.table.sendDate"),
      dataIndex: "sendDate",
      width: 170,
      sorter: (a, b) => a.sendDate.localeCompare(b.sendDate),
    },
    {
      title: t("requests.complaints.table.status"),
      dataIndex: "status",
      width: 100,
      sorter: (a, b) => a.status.localeCompare(b.status),
      render: () => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 999,
            borderColor: "#b2ebf2",
            color: "#006064",
            background: "#e0f7fa",
          }}
        >
          {t("requests.complaints.status.new")}
        </Tag>
      ),
    },
    {
      title: t("requests.complaints.table.options"),
      key: "actions",
      width: 88,
      render: () => (
        <CircleIconActionButton
          icon={<EditOutlined />}
          color="#13b8bc"
          title={t("common.edit")}
        />
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("requests.complaints.pageTitle")}
        items={[{ label: t("requests.complaints.breadcrumbView") }]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("requests.complaints.pageTitle")}
          </Typography.Title>
        </div>

        <ListActionToolbar>
          <Space wrap size={8}>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              size="small"
              style={{ minWidth: 36 }}
            />
            <SecondaryActionButton>
              {t("requests.list.exportExcel")}
            </SecondaryActionButton>
            <Select
              value={String(pageSize)}
              style={{ width: 78 }}
              onChange={(value) => {
                setPageSize(Number(value));
                setPage(1);
              }}
              options={[
                { value: "10", label: "10" },
                { value: "25", label: "25" },
                { value: "50", label: "50" },
              ]}
            />
            <Typography.Text>{t("requests.list.showEntries")}</Typography.Text>
          </Space>
        </ListActionToolbar>

        <DataTable<ComplaintRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 1100 }}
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
          paginationShowTotal={(tot, range) =>
            t("requests.list.paginationTotal", {
              from: range[0],
              to: range[1],
              total: tot,
            })
          }
        />
      </Card>
    </div>
  );
}
