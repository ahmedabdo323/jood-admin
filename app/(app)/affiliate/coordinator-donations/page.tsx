"use client";

import React, { useMemo, useState } from "react";
import { Button, Card, Col, Input, Row, Select, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DollarOutlined,
  FileExcelOutlined,
  HeartFilled,
  MenuOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  DataTable,
  FilterToggleButton,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface CoordinatorDonationRow {
  id: string;
  transactionId: string;
  advertiserName: string;
  link: string;
  donorName: string;
  phone: string;
  projectTitle: string;
  category: string;
  type: string;
  sharesCount: number;
  amount: string;
  method: string;
  bankAccount: string;
  date: string;
}

export default function AffiliateCoordinatorDonationsPage() {
  const { t, locale } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo<CoordinatorDonationRow[]>(() => [], []);

  const totalDonations = useMemo(() => {
    return allRows.reduce((sum, row) => {
      const n = Number(String(row.amount).replace(/[^\d.-]/g, ""));
      return sum + (Number.isFinite(n) ? n : 0);
    }, 0);
  }, [allRows]);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const columns: ColumnsType<CoordinatorDonationRow> = [
    {
      title: t("affiliate.coordinatorDonations.table.transactionId"),
      dataIndex: "transactionId",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.advertiserName"),
      dataIndex: "advertiserName",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.link"),
      dataIndex: "link",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.donorName"),
      dataIndex: "donorName",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.phone"),
      dataIndex: "phone",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.projectTitle"),
      dataIndex: "projectTitle",
      width: 140,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.category"),
      dataIndex: "category",
      width: 100,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.type"),
      dataIndex: "type",
      width: 90,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.sharesCount"),
      dataIndex: "sharesCount",
      width: 110,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.coordinatorDonations.table.amount"),
      dataIndex: "amount",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.method"),
      dataIndex: "method",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.bankAccount"),
      dataIndex: "bankAccount",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.coordinatorDonations.table.date"),
      dataIndex: "date",
      width: 140,
      sorter: true,
      render: (v: string) => v || "—",
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.adLinksCoordinatorDonations")}
        subtitle={t("affiliate.coordinatorDonations.subtitle")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.adLinks") },
          { label: t("sidebar.adLinksCoordinatorDonations") },
        ]}
      />

      <Card
        style={{ borderRadius: 12, marginBottom: 16 }}
        styles={{ body: { padding: 20 } }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#e0f7fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              color: "#00838f",
              fontSize: 22,
            }}
          >
            <HeartFilled />
            <DollarOutlined />
          </div>
          <div>
            <Typography.Text type="secondary" style={{ display: "block" }}>
              {t("affiliate.coordinatorDonations.totalLabel")}
            </Typography.Text>
            <Typography.Title level={3} style={{ margin: "4px 0 0" }}>
              {totalDonations.toLocaleString(
                locale === "ar" ? "ar-SA" : "en-US",
              )}
            </Typography.Title>
          </div>
        </div>
      </Card>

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
            {t("sidebar.adLinksCoordinatorDonations")}
          </Typography.Title>
          <FilterToggleButton
            open={filterOpen}
            label={t("transfers.filterResults")}
            onToggle={() => setFilterOpen((o) => !o)}
          />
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
              <Col xs={24} sm={12} md={8}>
                <Input
                  allowClear
                  placeholder={t(
                    "affiliate.coordinatorDonations.filter.keyword",
                  )}
                />
              </Col>
              <Col xs={24} sm={12} md={4}>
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

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Space wrap size={8}>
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
              value={pageSize}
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
        </div>

        <DataTable<CoordinatorDonationRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 1800 }}
          pagination={{
            current: page,
            pageSize,
            total: allRows.length,
            showSizeChanger: false,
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
