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

const secondaryBtnStyle: React.CSSProperties = {
  borderColor: "#b2ebf2",
  color: "#00838f",
  background: "#e0f7fa",
};

interface CurrentDonorRow {
  id: string;
  projectName: string;
  phone: string;
  email: string;
}

export default function CurrentDonorsPage() {
  const { t } = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  // Empty data to match screenshot
  const allRows: CurrentDonorRow[] = useMemo(() => [], []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const columns: ColumnsType<CurrentDonorRow> = [
    {
      title: t("donors.current.table.projectName"),
      dataIndex: "projectName",
      align: "center",
    },
    {
      title: t("donors.current.table.phone"),
      dataIndex: "phone",
      align: "center",
    },
    {
      title: t("donors.current.table.email"),
      dataIndex: "email",
      align: "center",
    },
    {
      title: t("donors.current.table.options"),
      dataIndex: "id",
      align: "center",
      render: () => "-",
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.currentDonors")}
        subtitle={t("donors.current.subtitle")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.currentDonors") },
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
            {t("donors.current.title")}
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
              {t("donors.current.filterResults")}
            </Button>
          </Space>
        </div>

        <ListActionToolbar filterOpen={filterOpen}>
          <Space wrap size={8}>
            <Button icon={<FileExcelOutlined />} style={secondaryBtnStyle}>
              {t("donors.current.exportExcel")}
            </Button>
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
                <Input
                  placeholder={t("donors.current.filter.projectName")}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Input
                  placeholder={t("donors.current.filter.phone")}
                  allowClear
                />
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
        <DataTable<CurrentDonorRow>
          noCard
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 800 }}
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: true,
            pageSizeOptions: [10, 15, 25, 50, 100],
            onChange: (p, ps) => {
              setPage(p);
              setPageSize(ps);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t("donors.current.paginationTotal", {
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
