"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Input,
  Row,
  Select,
  Space,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  FilterOutlined,
  SearchOutlined,
  FileExcelOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { DataTable, ListActionToolbar } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import { buildTransfers, type TransferRow } from "@/lib/transfers-mock";
import dayjs from "dayjs";

const secondaryBtnStyle: React.CSSProperties = {
  borderColor: "#b2ebf2",
  color: "#00838f",
  background: "#e0f7fa",
};

export default function TransfersListPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildTransfers(), []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const columns: ColumnsType<TransferRow> = [
    {
      title: t("transfers.table.operationId"),
      dataIndex: "transfer_operation_id",
      width: 180,
      sorter: true,
    },
    {
      title: t("transfers.table.reference"),
      dataIndex: "transfer_reference",
      width: 200,
    },
    {
      title: t("transfers.table.transferDate"),
      dataIndex: "transfer_date",
      width: 160,
      sorter: true,
    },
    {
      title: t("transfers.table.amount"),
      dataIndex: "amount",
      width: 140,
      sorter: true,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("transfers.table.bankFees"),
      dataIndex: "bank_fees",
      width: 140,
      sorter: true,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("transfers.table.operationsCount"),
      dataIndex: "operations_count",
      width: 130,
      sorter: true,
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.transfersList")}
        subtitle={t("transfers.subtitle")}
        items={[
          { label: t("common.dashboard"), href: "/dashboard" },
          { label: t("sidebar.transfers") },
          { label: t("sidebar.transfersList") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("transfers.title")}
          </Typography.Title>
          <Space wrap size={8}>
            <Button icon={<ReloadOutlined />} style={secondaryBtnStyle}>
              {t("transfers.refreshResults")}
            </Button>
            <Button
              icon={<FilterOutlined />}
              style={
                filterOpen
                  ? { ...secondaryBtnStyle, borderColor: "#00838f" }
                  : secondaryBtnStyle
              }
              onClick={() => setFilterOpen((o) => !o)}
            >
              {t("transfers.filterResults")}
            </Button>
          </Space>
        </div>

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
            <Row gutter={[12, 12]} align="bottom">
              <Col xs={24} sm={12} md={6}>
                <Typography.Text
                  type="secondary"
                  style={{ display: "block", marginBottom: 4 }}
                >
                  {t("transfers.filter.keyword")}
                </Typography.Text>
                <Input placeholder={t("transfers.filter.keyword")} allowClear />
              </Col>
              <Col xs={24} sm={12} md={5}>
                <Typography.Text
                  type="secondary"
                  style={{ display: "block", marginBottom: 4 }}
                >
                  {t("transfers.filter.fromDate")}
                </Typography.Text>
                <DatePicker
                  defaultValue={dayjs("2026-03-28")}
                  showTime
                  format="YYYY/MM/DD HH:mm"
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={5}>
                <Typography.Text
                  type="secondary"
                  style={{ display: "block", marginBottom: 4 }}
                >
                  {t("transfers.filter.toDate")}
                </Typography.Text>
                <DatePicker
                  defaultValue={dayjs("2026-04-28")}
                  showTime
                  format="YYYY/MM/DD HH:mm"
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={3}>
                <Typography.Text
                  type="secondary"
                  style={{ display: "block", marginBottom: 4 }}
                >
                  {t("transfers.filter.amountFrom")}
                </Typography.Text>
                <Input inputMode="numeric" allowClear />
              </Col>
              <Col xs={24} sm={12} md={3}>
                <Typography.Text
                  type="secondary"
                  style={{ display: "block", marginBottom: 4 }}
                >
                  {t("transfers.filter.amountTo")}
                </Typography.Text>
                <Input inputMode="numeric" allowClear />
              </Col>
              <Col xs={24} sm={12} md={2}>
                <Button
                  type="primary"
                  icon={<SearchOutlined />}
                  style={{ width: "100%" }}
                >
                  {t("common.search")}
                </Button>
              </Col>
            </Row>
          </Card>
        )}

        <ListActionToolbar>
          <Space wrap size={8}>
            <Button icon={<FileExcelOutlined />} style={secondaryBtnStyle}>
              {t("transfers.exportExcel")}
            </Button>
            <Select
              defaultValue={10}
              style={{ width: 80 }}
              options={[
                { value: 10, label: "10" },
                { value: 25, label: "25" },
                { value: 50, label: "50" },
              ]}
              onChange={(v) => {
                setPageSize(v);
                setPage(1);
              }}
            />
            <Typography.Text type="secondary">
              {t("transfers.showEntries")}
            </Typography.Text>
          </Space>
        </ListActionToolbar>

        <DataTable<TransferRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 950 }}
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
            t("transfers.paginationTotal", {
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
