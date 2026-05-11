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
import { SearchOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { PageBreadcrumb } from "@/components/layout";
import {
  DataTable,
  FilterToggleButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  buildRequiredReports,
  type RequiredReportRow,
  type RequiredReportStatus,
} from "@/lib/donations-mock";

function formatDisplayDate(iso: string | null) {
  if (!iso) return null;
  return dayjs(iso).isValid() ? dayjs(iso).format("DD/MM/YYYY") : iso;
}

export default function DonationsRequiredReportsPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildRequiredReports(), []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const statusTag = (status: RequiredReportStatus) => {
    const styles: Record<
      RequiredReportStatus,
      { border: string; color: string; bg: string }
    > = {
      pending: {
        border: "#fde68a",
        color: "#92400e",
        bg: "#fffbeb",
      },
      processing: {
        border: "#bae6fd",
        color: "#0369a1",
        bg: "#f0f9ff",
      },
      completed: {
        border: "#bbf7d0",
        color: "#15803d",
        bg: "#f0fdf4",
      },
      failed: {
        border: "#fecaca",
        color: "#b91c1c",
        bg: "#fef2f2",
      },
    };
    const s = styles[status];
    return (
      <Tag
        style={{
          margin: 0,
          borderRadius: 999,
          borderColor: s.border,
          color: s.color,
          background: s.bg,
        }}
      >
        {t(`donations.requiredReports.status.${status}`)}
      </Tag>
    );
  };

  const columns: ColumnsType<RequiredReportRow> = [
    {
      title: t("donations.requiredReports.table.serial"),
      dataIndex: "serial",
      width: 64,
      sorter: (a, b) => a.serial - b.serial,
    },
    {
      title: t("donations.requiredReports.table.reportType"),
      dataIndex: "report_type",
      width: 180,
    },
    {
      title: t("donations.requiredReports.table.status"),
      dataIndex: "status",
      width: 130,
      render: (v: RequiredReportStatus) => statusTag(v),
    },
    {
      title: t("donations.requiredReports.table.createdAt"),
      dataIndex: "created_at",
      width: 130,
      render: (v: string | null) =>
        formatDisplayDate(v) ?? t("donations.requiredReports.emptyValue"),
    },
    {
      title: t("donations.requiredReports.table.completedAt"),
      dataIndex: "completed_at",
      width: 130,
      render: (v: string | null) =>
        formatDisplayDate(v) ?? t("donations.requiredReports.emptyValue"),
    },
    {
      title: t("donations.requiredReports.table.entriesCount"),
      dataIndex: "entries_count",
      width: 120,
      align: "center",
    },
    {
      title: t("donations.requiredReports.table.file"),
      dataIndex: "file_name",
      width: 160,
      render: (v: string) =>
        v ? (
          <Typography.Link href="#" onClick={(e) => e.preventDefault()}>
            {v}
          </Typography.Link>
        ) : (
          t("donations.requiredReports.emptyValue")
        ),
    },
    {
      title: t("donations.requiredReports.table.fileSize"),
      dataIndex: "file_size",
      width: 100,
      render: (v: string) => v || t("donations.requiredReports.emptyValue"),
    },
    {
      title: t("donations.requiredReports.table.createdBy"),
      dataIndex: "created_by",
      width: 140,
      render: (v: string) => v || t("donations.requiredReports.emptyValue"),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("donations.requiredReports.title")}
        subtitle={t("donations.requiredReports.subtitle")}
        items={[
          { label: t("sidebar.donations") },
          { label: t("donations.requiredReports.title") },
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
            {t("donations.requiredReports.title")}
          </Typography.Title>
          <FilterToggleButton
            open={filterOpen}
            label={t("donations.requiredReports.filterResults")}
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
            <Row gutter={[12, 12]}>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Input
                  placeholder={t("donations.requiredReports.filter.keyword")}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.requiredReports.filter.reportType")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.requiredReports.filter.status")}
                  allowClear
                  style={{ width: "100%" }}
                  options={(
                    ["pending", "processing", "completed", "failed"] as const
                  ).map((value) => ({
                    value,
                    label: t(`donations.requiredReports.status.${value}`),
                  }))}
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


        <DataTable<RequiredReportRow>
          noCard
          tableId="donations-required-reports"
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 1200 }}
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: false,
            onChange: (p, ps) => {
              setPage(p);
              setPageSize(ps);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t("donations.requiredReports.paginationTotal", {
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
