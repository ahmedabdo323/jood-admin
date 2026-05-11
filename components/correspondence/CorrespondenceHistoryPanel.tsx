"use client";

import React, { useMemo, useState } from "react";
import {
  App,
  Button,
  Card,
  Col,
  Input,
  Row,
  Select,
  Space,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DeleteOutlined,
  ExportOutlined,
  FileExcelOutlined,
  MenuOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { DataTable, SecondaryActionButton } from "@/components/table";
import {
  buildBulkCorrespondenceHistory,
  buildSingleCorrespondenceHistory,
  type CorrespondenceBulkHistoryRow,
  type CorrespondenceSingleHistoryRow,
} from "@/lib/correspondence-history-mock";
import { useLocale } from "@/providers/locale-provider";

export function CorrespondenceHistoryPanel() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [singlePage, setSinglePage] = useState(1);
  const [singlePageSize, setSinglePageSize] = useState(10);
  const [bulkPage, setBulkPage] = useState(1);
  const [bulkPageSize, setBulkPageSize] = useState(10);

  const allSingleRows = useMemo(() => buildSingleCorrespondenceHistory(), []);
  const allBulkRows = useMemo(() => buildBulkCorrespondenceHistory(), []);

  const filteredSingleRows = useMemo(() => {
    let rows = allSingleRows;

    if (statusFilter !== "all") {
      rows = rows.filter((row) => row.sendStatus === statusFilter);
    }

    const normalizedQuery = query.trim();
    if (!normalizedQuery) return rows;

    return rows.filter(
      (row) =>
        row.mobile.includes(normalizedQuery) ||
        row.content.includes(normalizedQuery),
    );
  }, [allSingleRows, query, statusFilter]);

  const pagedSingleRows = useMemo(() => {
    const start = (singlePage - 1) * singlePageSize;
    return filteredSingleRows.slice(start, start + singlePageSize);
  }, [filteredSingleRows, singlePage, singlePageSize]);

  const pagedBulkRows = useMemo(() => {
    const start = (bulkPage - 1) * bulkPageSize;
    return allBulkRows.slice(start, start + bulkPageSize);
  }, [allBulkRows, bulkPage, bulkPageSize]);

  const singleColumns: ColumnsType<CorrespondenceSingleHistoryRow> = [
    {
      title: t("correspondence.history.single.table.sentAt"),
      dataIndex: "sentAt",
      width: 180,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.history.single.table.content"),
      dataIndex: "content",
      width: 360,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.history.single.table.mobile"),
      dataIndex: "mobile",
      width: 150,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.history.single.table.sendStatus"),
      dataIndex: "sendStatus",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.history.single.table.resendCount"),
      dataIndex: "resendCount",
      width: 120,
      render: (v: number) => v ?? "—",
    },
    {
      title: t("correspondence.history.single.table.supportedCount"),
      dataIndex: "supportedCount",
      width: 120,
      render: (v: number) => v ?? "—",
    },
    {
      title: t("common.delete"),
      key: "delete",
      width: 90,
      render: () => (
        <Button
          type="text"
          size="small"
          icon={<DeleteOutlined />}
          style={{ color: "#ef4444" }}
          onClick={() => message.info(t("settings.comingSoon"))}
        />
      ),
    },
  ];

  const bulkColumns: ColumnsType<CorrespondenceBulkHistoryRow> = [
    {
      title: t("correspondence.history.bulk.table.sentAt"),
      dataIndex: "sentAt",
      width: 180,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.history.bulk.table.content"),
      dataIndex: "content",
      width: 360,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.history.bulk.table.recipientsCount"),
      dataIndex: "recipientsCount",
      width: 180,
      render: (v: number) => v ?? "—",
    },
    {
      title: t("correspondence.history.bulk.table.sentTodayCount"),
      dataIndex: "sentTodayCount",
      width: 200,
      render: (v: number) => v ?? "—",
    },
    {
      title: t("correspondence.history.bulk.table.supportedCount"),
      dataIndex: "supportedCount",
      width: 160,
      render: (v: number) => v ?? "—",
    },
    {
      title: t("correspondence.history.bulk.table.resend"),
      key: "resend",
      width: 120,
      render: () => (
        <Button
          type="text"
          size="small"
          icon={<ExportOutlined />}
          style={{ color: "#13b8bc" }}
          onClick={() => message.info(t("settings.comingSoon"))}
        />
      ),
    },
  ];

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("correspondence.pages.history")}
          </Typography.Title>
          <Space wrap>
            <SecondaryActionButton icon={<ExportOutlined />}>
              {t("correspondence.history.actions.resendTwoDays")}
            </SecondaryActionButton>
            <SecondaryActionButton icon={<ExportOutlined />}>
              {t("correspondence.history.actions.resendUndelivered")}
            </SecondaryActionButton>
          </Space>
        </div>

        <Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
          <Col xs={24} md={8}>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              style={{ width: "100%", borderRadius: 10 }}
            >
              {t("common.search")}
            </Button>
          </Col>
          <Col xs={24} md={8}>
            <Select
              value={statusFilter}
              onChange={(value) => setStatusFilter(value)}
              style={{ width: "100%" }}
              options={[
                {
                  value: "all",
                  label: t("correspondence.history.filters.allStatuses"),
                },
                {
                  value: "تم بنجاح",
                  label: t("correspondence.history.filters.success"),
                },
              ]}
            />
          </Col>
          <Col xs={24} md={8}>
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSinglePage(1);
              }}
              placeholder={t("correspondence.history.filters.keyword")}
            />
          </Col>
        </Row>

        <Space wrap size={8} style={{ marginBottom: 12 }}>
          <Button
            type="primary"
            icon={<MenuOutlined />}
            size="small"
            style={{ minWidth: 36 }}
          />
          <SecondaryActionButton icon={<FileExcelOutlined />}>
            {t("transfers.exportExcel")}
          </SecondaryActionButton>
          <Select
            value={singlePageSize}
            style={{ width: 80 }}
            options={[
              { value: 10, label: "10" },
              { value: 25, label: "25" },
              { value: 50, label: "50" },
            ]}
            onChange={(value) => {
              setSinglePageSize(value);
              setSinglePage(1);
            }}
          />
          <Typography.Text type="secondary">
            {t("settings.messages.show")}
          </Typography.Text>
        </Space>

        <DataTable<CorrespondenceSingleHistoryRow>
          noCard
          tableId="correspondence-history-single"
          rowKey="id"
          columns={singleColumns}
          dataSource={pagedSingleRows}
          scroll={{ x: 1200 }}
          pagination={{
            current: singlePage,
            pageSize: singlePageSize,
            total: filteredSingleRows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setSinglePage(nextPage);
              setSinglePageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(total, range) =>
            t("transfers.paginationTotal", {
              from: range[0],
              to: range[1],
              total,
            })
          }
        />
      </Card>

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <Typography.Title level={4} style={{ marginTop: 0, marginBottom: 12 }}>
          {t("correspondence.history.bulk.title")}
        </Typography.Title>

        <Space wrap size={8} style={{ marginBottom: 12 }}>
          <Button
            type="primary"
            icon={<MenuOutlined />}
            size="small"
            style={{ minWidth: 36 }}
          />
          <SecondaryActionButton>
            {t("correspondence.history.bulk.copy")}
          </SecondaryActionButton>
          <Select
            value={bulkPageSize}
            style={{ width: 80 }}
            options={[
              { value: 10, label: "10" },
              { value: 25, label: "25" },
              { value: 50, label: "50" },
            ]}
            onChange={(value) => {
              setBulkPageSize(value);
              setBulkPage(1);
            }}
          />
          <Typography.Text type="secondary">
            {t("settings.messages.show")}
          </Typography.Text>
        </Space>

        <DataTable<CorrespondenceBulkHistoryRow>
          noCard
          tableId="correspondence-history-bulk"
          rowKey="id"
          columns={bulkColumns}
          dataSource={pagedBulkRows}
          scroll={{ x: 1100 }}
          pagination={{
            current: bulkPage,
            pageSize: bulkPageSize,
            total: allBulkRows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setBulkPage(nextPage);
              setBulkPageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(total, range) =>
            t("transfers.paginationTotal", {
              from: range[0],
              to: range[1],
              total,
            })
          }
        />
      </Card>
    </Space>
  );
}
