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
  EyeOutlined,
  FileExcelOutlined,
  PauseCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  FilterToggleButton,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  buildCurrentDeductions,
  type CurrentDeductionRow,
  type DeductionActivation,
} from "@/lib/donations-mock";

function formatDisplayDate(iso: string) {
  return dayjs(iso).isValid() ? dayjs(iso).format("DD/MM/YYYY") : iso;
}

export default function CurrentDeductionsPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(() => buildCurrentDeductions(), []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const activationTag = (activation: DeductionActivation) => {
    if (activation === "active") {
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
          {t("donations.deductions.status.active")}
        </Tag>
      );
    }
    return (
      <Tag
        style={{
          margin: 0,
          borderRadius: 999,
          borderColor: "#e5e7eb",
          color: "#6b7280",
          background: "#f9fafb",
        }}
      >
        {t("donations.deductions.status.paused")}
      </Tag>
    );
  };

  const columns: ColumnsType<CurrentDeductionRow> = [
    {
      title: t("donations.deductions.table.serial"),
      dataIndex: "serial",
      width: 72,
      sorter: (a, b) => a.serial - b.serial,
    },
    {
      title: t("donations.deductions.table.project"),
      dataIndex: "project_title",
      width: 220,
    },
    {
      title: t("donations.deductions.table.donorName"),
      dataIndex: "donor_name",
      width: 160,
    },
    {
      title: t("donations.deductions.table.phone"),
      dataIndex: "phone",
      width: 150,
    },
    {
      title: t("donations.deductions.table.startDate"),
      dataIndex: "start_date",
      width: 120,
      render: (v: string) => formatDisplayDate(v),
    },
    {
      title: t("donations.deductions.table.endDate"),
      dataIndex: "end_date",
      width: 120,
      render: (v: string) => formatDisplayDate(v),
    },
    {
      title: t("donations.deductions.table.nextPayment"),
      dataIndex: "next_payment",
      width: 130,
      render: (v: string) => formatDisplayDate(v),
    },
    {
      title: t("donations.deductions.table.activation"),
      dataIndex: "activation",
      width: 130,
      render: (v: DeductionActivation) => activationTag(v),
    },
    {
      title: t("donations.deductions.table.options"),
      key: "actions",
      width: 100,
      render: () => (
        <Space size={6}>
          <CircleIconActionButton
            icon={<EyeOutlined />}
            color="#6366f1"
            title={t("donations.deductions.view")}
          />
          <CircleIconActionButton
            icon={<PauseCircleOutlined />}
            color="#ea580c"
            title={t("donations.deductions.pause")}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.donationsCurrentDeductions")}
        subtitle={t("donations.deductions.subtitle")}
        items={[
          { label: t("sidebar.donations") },
          { label: t("sidebar.donationsCurrentDeductions") },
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
            {t("donations.deductions.title")}
          </Typography.Title>
          <Space wrap size={8}>
            <FilterToggleButton
              open={filterOpen}
              label={t("donations.deductions.filterResults")}
              onToggle={() => setFilterOpen((o) => !o)}
            />
            <SecondaryActionButton icon={<FileExcelOutlined />}>
              {t("donations.deductions.exportExcel")}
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
                  placeholder={t("donations.deductions.filter.keyword")}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.deductions.filter.project")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("donations.deductions.filter.activation")}
                  allowClear
                  style={{ width: "100%" }}
                  options={[
                    {
                      value: "active",
                      label: t("donations.deductions.status.active"),
                    },
                    {
                      value: "paused",
                      label: t("donations.deductions.status.paused"),
                    },
                  ]}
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

        <DataTable<CurrentDeductionRow>
          noCard
          tableId="donations-current-deductions"
          lockedColumnKeys={["actions"]}
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 1300 }}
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
