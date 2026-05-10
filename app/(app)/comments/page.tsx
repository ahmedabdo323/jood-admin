"use client";

import React, { useMemo, useState } from "react";
import { Button, Card, Col, Input, Row, Space, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  SearchOutlined,
  PauseOutlined,
  DeleteOutlined,
  LinkOutlined,
  MenuOutlined,
  ExportOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  FilterToggleButton,
  ListActionToolbar,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface CommentRow {
  id: string;
  project: string;
  client: string;
  message: string;
  sendDate: string;
  reply?: string;
  replyDate?: string;
  status: "active" | "paused";
}

export default function CommentsPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Sample data matching screenshot
  const allRows: CommentRow[] = useMemo(
    () => [
      {
        id: "1",
        project: "إعاقة عزة",
        client: "+201550395384",
        message: "تعليق رابع",
        sendDate: "PM 12:35 31/03/2026",
        status: "active",
      },
      {
        id: "2",
        project: "إعاقة عزة",
        client: "+201550395384",
        message: "تعليق ثالث",
        sendDate: "PM 12:35 31/03/2026",
        status: "active",
      },
      {
        id: "3",
        project: "إعاقة عزة",
        client: "+201550395384",
        message: "تعليق ثاني",
        sendDate: "PM 12:35 31/03/2026",
        status: "active",
      },
      {
        id: "4",
        project: "إعاقة عزة",
        client: "+201550395384",
        message: "تعليق أولي",
        sendDate: "PM 12:35 31/03/2026",
        status: "active",
      },
      {
        id: "5",
        project: "1000 مصحف",
        client: "زائر",
        message: "test",
        sendDate: "AM 10:56 17/03/2026",
        status: "active",
      },
      {
        id: "6",
        project: "غذاء لكل بيت",
        client: "966503295555",
        message: "eef",
        sendDate: "PM 03:49 17/03/2026",
        status: "paused",
      },
      {
        id: "7",
        project: "كشكالة طالب علم",
        client: "زائر",
        message: "helloo",
        sendDate: "PM 01:24 16/03/2026",
        status: "active",
      },
      {
        id: "8",
        project: "كشكالة طالب علم",
        client: "زائر",
        message: "hello from jood",
        sendDate: "PM 01:24 16/03/2026",
        status: "active",
      },
    ],
    [],
  );

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const columns: ColumnsType<CommentRow> = [
    {
      title: t("comments.table.project"),
      dataIndex: "project",
      width: 160,
    },
    {
      title: t("comments.table.client"),
      dataIndex: "client",
      width: 140,
    },
    {
      title: t("comments.table.message"),
      dataIndex: "message",
      width: 180,
    },
    {
      title: t("comments.table.sendDate"),
      dataIndex: "sendDate",
      width: 150,
    },
    {
      title: t("comments.table.reply"),
      dataIndex: "reply",
      width: 120,
      render: (v?: string) => v || "-",
    },
    {
      title: t("comments.table.replyDate"),
      dataIndex: "replyDate",
      width: 150,
      render: (v?: string) => v || "-",
    },
    {
      title: t("comments.table.status"),
      dataIndex: "status",
      width: 100,
      render: (status: string) => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 999,
            borderColor: status === "active" ? "#bbf7d0" : "#fde68a",
            color: status === "active" ? "#15803d" : "#92400e",
            background: status === "active" ? "#f0fdf4" : "#fffbeb",
          }}
        >
          {status === "active"
            ? t("comments.status.active")
            : t("comments.status.paused")}
        </Tag>
      ),
    },
    {
      title: t("comments.table.options"),
      key: "actions",
      width: 120,
      render: (_, record) => (
        <Space size={6}>
          <CircleIconActionButton
            icon={<PauseOutlined />}
            color={record.status === "active" ? "#d97706" : "#16a34a"}
            title={t("comments.pause")}
          />
          <CircleIconActionButton
            icon={<DeleteOutlined />}
            color="#dc2626"
            title={t("common.delete")}
          />
          <CircleIconActionButton
            icon={<LinkOutlined />}
            color="#2563eb"
            title={t("common.view")}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.comments")}
        subtitle={t("comments.subtitle")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.comments") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        {/* Header */}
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
            {t("comments.title")}
          </Typography.Title>
          <Space wrap size={8}>
            <FilterToggleButton
              open={filterOpen}
              label={t("comments.filterResults")}
              onToggle={() => setFilterOpen((o) => !o)}
            />
          </Space>
        </div>

        <ListActionToolbar filterOpen={filterOpen}>
          <Space wrap size={8}>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              size="small"
              style={{ minWidth: 36 }}
            />
            <Button icon={<ExportOutlined />}>{t("comments.exportCSV")}</Button>
          </Space>
        </ListActionToolbar>

        {/* Filter Panel */}
        {filterOpen && (
          <Card
            size="small"
            style={{
              marginBottom: 16,
              background: "#fafafa",
              borderColor: "#f0f0f0",
            }}
            styles={{ body: { padding: 16 } }}
          >
            <Row gutter={[12, 12]}>
              <Col xs={24} sm={12} md={8}>
                <Input placeholder={t("comments.filter.project")} allowClear />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Input placeholder={t("comments.filter.client")} allowClear />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Button
                  type="primary"
                  icon={<SearchOutlined />}
                  style={{ background: "#1e40af", width: "100%" }}
                >
                  {t("common.search")}
                </Button>
              </Col>
            </Row>
          </Card>
        )}

        {/* Data Table */}
        <DataTable<CommentRow>
          noCard
          rowKey="id"
          size="middle"
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 1100 }}
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: true,
            pageSizeOptions: [10, 25, 50],
            onChange: (p, ps) => {
              setPage(p);
              setPageSize(ps);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t("comments.paginationTotal", {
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
