"use client";

import React, { useMemo, useState } from "react";
import { Button, Card, Col, Input, Row, Select, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  FilterOutlined,
  SearchOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { DataTable, ListActionToolbar } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  buildDetailedDonations,
  type DetailedDonationRow,
} from "@/lib/donations-mock";

const secondaryBtnStyle: React.CSSProperties = {
  borderColor: "#b2ebf2",
  color: "#00838f",
  background: "#e0f7fa",
};

export default function DetailedDonationsReportPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildDetailedDonations(), []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const columns: ColumnsType<DetailedDonationRow> = [
    {
      title: t("donations.detailed.table.transactionId"),
      dataIndex: "transaction_id",
      width: 150,
      sorter: true,
    },
    {
      title: t("donations.detailed.table.donorName"),
      dataIndex: "donor_name",
      width: 160,
    },
    {
      title: t("donations.detailed.table.phone"),
      dataIndex: "phone",
      width: 140,
    },
    {
      title: t("donations.detailed.table.projectTitle"),
      dataIndex: "project_title",
      width: 160,
    },
    {
      title: t("donations.detailed.table.classification"),
      dataIndex: "classification",
      width: 120,
    },
    {
      title: t("donations.detailed.table.category"),
      dataIndex: "category",
      width: 100,
    },
    {
      title: t("donations.detailed.table.shares"),
      dataIndex: "shares",
      width: 100,
    },
    {
      title: t("donations.detailed.table.amount"),
      dataIndex: "amount",
      width: 120,
      sorter: (a, b) => a.amount - b.amount,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("donations.detailed.table.method"),
      dataIndex: "donation_method",
      width: 140,
    },
    {
      title: t("donations.detailed.table.bankAccount"),
      dataIndex: "bank_account",
      width: 140,
    },
    {
      title: t("donations.detailed.table.date"),
      dataIndex: "date",
      width: 180,
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.donationsDetailedReport")}
        subtitle={t("donations.detailed.subtitle")}
        items={[
          { label: t("common.dashboard"), href: "/dashboard" },
          { label: t("sidebar.donations") },
          { label: t("sidebar.donationsDetailedReport") },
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
            marginBottom: 12,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("donations.detailed.title")}
          </Typography.Title>
          <Space wrap size={8}>
            <Button
              icon={<FilterOutlined />}
              style={
                filterOpen
                  ? { ...secondaryBtnStyle, borderColor: "#00838f" }
                  : secondaryBtnStyle
              }
              onClick={() => setFilterOpen((o) => !o)}
            >
              {t("donations.detailed.filterResults")}
            </Button>
          </Space>
        </div>

        <ListActionToolbar filterOpen={filterOpen}>
          <Space wrap size={8}>
            <Button icon={<FileExcelOutlined />} style={secondaryBtnStyle}>
              {t("donations.detailed.exportExcel")}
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
              {t("donations.detailed.showEntries")}
            </Typography.Text>
          </Space>
        </ListActionToolbar>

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
              <Col xs={24} sm={12} md={8} lg={6}>
                <Input
                  placeholder={t("donations.detailed.filter.keyword")}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.detailed.filter.classification")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.detailed.filter.method")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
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

        <DataTable<DetailedDonationRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 1500 }}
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
            t("donations.paginationTotal", {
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
