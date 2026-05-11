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
  SearchOutlined,
  FileExcelOutlined,
  EditOutlined,
  FilePdfOutlined,
  SyncOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  FilterToggleButton,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  buildDonations,
  type DonationRow,
  type DonationStatus,
} from "@/lib/donations-mock";

export default function DonationOperationsPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildDonations(), []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const statusTag = (status: DonationStatus) => {
    switch (status) {
      case "accepted":
        return (
          <Tag
            style={{
              margin: 0,
              borderRadius: 999,
              borderColor: "#bbf7d0",
              color: "#15803d",
              background: "#f0fdf4",
            }}
          >
            {t("donations.status.accepted")}
          </Tag>
        );
      case "pending":
        return (
          <Tag
            style={{
              margin: 0,
              borderRadius: 999,
              borderColor: "#fde68a",
              color: "#92400e",
              background: "#fffbeb",
            }}
          >
            {t("donations.status.pending")}
          </Tag>
        );
      case "rejected":
        return (
          <Tag
            style={{
              margin: 0,
              borderRadius: 999,
              borderColor: "#fecaca",
              color: "#b91c1c",
              background: "#fef2f2",
            }}
          >
            {t("donations.status.rejected")}
          </Tag>
        );
    }
  };

  const columns: ColumnsType<DonationRow> = [
    {
      title: t("donations.ops.table.transactionId"),
      dataIndex: "transaction_id",
      width: 150,
    },
    {
      title: t("donations.ops.table.donorName"),
      dataIndex: "donor_name",
      width: 160,
    },
    {
      title: t("donations.ops.table.phone"),
      dataIndex: "phone",
      width: 140,
    },
    {
      title: t("donations.ops.table.amount"),
      dataIndex: "amount",
      width: 120,
      sorter: (a, b) => a.amount - b.amount,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("donations.ops.table.method"),
      dataIndex: "donation_method",
      width: 140,
    },
    {
      title: t("donations.ops.table.date"),
      dataIndex: "date",
      width: 130,
    },
    {
      title: t("donations.ops.table.status"),
      dataIndex: "status",
      width: 130,
      render: (status: DonationStatus) => statusTag(status),
    },
    {
      title: t("donations.ops.table.cardType"),
      dataIndex: "card_type",
      width: 150,
      sorter: true,
    },
    {
      title: t("donations.ops.table.actions"),
      key: "actions",
      width: 100,
      render: () => (
        <Space size={6}>
          <CircleIconActionButton
            icon={<EditOutlined />}
            color="#0284c7"
            title={t("common.edit")}
          />
        </Space>
      ),
    },
    {
      title: t("donations.ops.table.receipt"),
      key: "receipt",
      width: 80,
      render: () => (
        <CircleIconActionButton
          icon={<FilePdfOutlined />}
          color="#7c3aed"
          title={t("donations.ops.receipt")}
        />
      ),
    },
    {
      title: t("donations.ops.table.updateStatus"),
      key: "updateStatus",
      width: 130,
      render: () => (
        <CircleIconActionButton
          icon={<SyncOutlined />}
          color="#ea580c"
          title={t("donations.ops.updateStatus")}
        />
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.donationsOperations")}
        subtitle={t("donations.ops.subtitle")}
        items={[
          { label: t("sidebar.donations") },
          { label: t("sidebar.donationsOperations") },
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
            {t("donations.ops.title")}
          </Typography.Title>
          <Space wrap size={8}>
            <SecondaryActionButton icon={<InfoCircleOutlined />}>
              {t("donations.ops.myserQuery")}
            </SecondaryActionButton>
            <FilterToggleButton
              open={filterOpen}
              label={t("donations.ops.filterResults")}
              onToggle={() => setFilterOpen((o) => !o)}
            />
            <SecondaryActionButton icon={<FileExcelOutlined />}>
              {t("donations.ops.exportExcel")}
            </SecondaryActionButton>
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
            <Row gutter={[12, 12]}>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Input
                  placeholder={t("donations.ops.filter.keyword")}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.ops.filter.status")}
                  allowClear
                  style={{ width: "100%" }}
                  options={[
                    {
                      value: "accepted",
                      label: t("donations.status.accepted"),
                    },
                    { value: "pending", label: t("donations.status.pending") },
                    {
                      value: "rejected",
                      label: t("donations.status.rejected"),
                    },
                  ]}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.ops.filter.method")}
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

        <DataTable<DonationRow>
          noCard
          tableId="donations-operations"
          lockedColumnKeys={["actions", "receipt", "updateStatus"]}
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 1400 }}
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
