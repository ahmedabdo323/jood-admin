"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  FilterOutlined,
  PlusOutlined,
  ExportOutlined,
  SearchOutlined,
  EditOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  CloseCircleOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { DataTable, ListActionToolbar } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  buildCampaigns,
  type CampaignRow,
  type CampaignStatus,
} from "@/lib/campaigns-mock";

const secondaryBtnStyle: React.CSSProperties = {
  borderColor: "#b2ebf2",
  color: "#00838f",
  background: "#e0f7fa",
};

const circleAction = (
  icon: React.ReactNode,
  color: string,
  title: string,
  onClick?: (e: React.MouseEvent) => void,
) => (
  <Button
    type="text"
    size="small"
    title={title}
    icon={icon}
    onClick={(e) => {
      e.stopPropagation();
      onClick?.(e);
    }}
    style={{
      width: 32,
      height: 32,
      minWidth: 32,
      borderRadius: "50%",
      padding: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color,
      border: `1px solid ${color}33`,
      background: `${color}14`,
    }}
  />
);

export default function DonorCampaignsPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const allRows = useMemo(() => buildCampaigns(), []);

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const statusTag = (status: CampaignStatus) => {
    switch (status) {
      case "under_review":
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
            {t("campaigns.status.underReview")}
          </Tag>
        );
      case "approved":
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
            {t("campaigns.status.approved")}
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
            {t("campaigns.status.rejected")}
          </Tag>
        );
    }
  };

  const columns: ColumnsType<CampaignRow> = [
    {
      title: t("campaigns.table.code"),
      dataIndex: "code",
      width: 100,
    },
    {
      title: t("campaigns.table.title"),
      dataIndex: "title",
      render: (title: string, row: CampaignRow) => (
        <Link
          href={`/donor-campaigns/${encodeURIComponent(row.id)}`}
          onClick={(e) => e.stopPropagation()}
        >
          {title}
        </Link>
      ),
    },
    {
      title: t("campaigns.table.classification"),
      dataIndex: "classification",
      width: 140,
    },
    {
      title: t("campaigns.table.phone"),
      dataIndex: "phone",
      width: 140,
    },
    {
      title: t("campaigns.table.targetAmount"),
      dataIndex: "targetAmount",
      width: 140,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("campaigns.table.totalDonations"),
      dataIndex: "totalDonations",
      width: 130,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("campaigns.table.status"),
      dataIndex: "status",
      width: 120,
      render: (status: CampaignStatus) => statusTag(status),
    },
    {
      title: t("campaigns.table.date"),
      dataIndex: "date",
      width: 160,
    },
    {
      title: t("campaigns.table.showInInitiatives"),
      dataIndex: "showInInitiatives",
      width: 120,
      render: (show: boolean) =>
        show ? (
          <CheckCircleOutlined style={{ color: "#15803d", fontSize: 18 }} />
        ) : (
          <CloseCircleOutlined style={{ color: "#b91c1c", fontSize: 18 }} />
        ),
    },
    {
      title: t("campaigns.table.options"),
      key: "options",
      width: 160,
      render: (_: unknown, row: CampaignRow) => (
        <Space size={6} wrap>
          {circleAction(
            <CheckCircleOutlined />,
            "#15803d",
            t("campaigns.approve"),
            () => {},
          )}
          {circleAction(<EditOutlined />, "#0284c7", t("common.edit"), () =>
            router.push(`/donor-campaigns/${encodeURIComponent(row.id)}/edit`),
          )}
          {circleAction(<DeleteOutlined />, "#dc2626", t("common.delete"))}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.donorCampaigns")}
        subtitle={t("campaigns.subtitle")}
        items={[
          { label: t("common.dashboard"), href: "/dashboard" },
          { label: t("sidebar.donorCampaigns") },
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
            {t("campaigns.listTitle")}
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
              {t("campaigns.filterResults")}
            </Button>
            <Link
              href="/donor-campaigns/add"
              style={{ display: "inline-flex" }}
            >
              <Button type="primary" icon={<PlusOutlined />}>
                {t("campaigns.addCampaign")}
              </Button>
            </Link>
          </Space>
        </div>

        <ListActionToolbar filterOpen={filterOpen}>
          <Space wrap size={8}>
            <Button icon={<FileExcelOutlined />} style={secondaryBtnStyle}>
              {t("campaigns.exportExcel")}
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
              {t("campaigns.showEntries")}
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
                <Input placeholder={t("campaigns.filter.keyword")} allowClear />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("campaigns.filter.status")}
                  allowClear
                  style={{ width: "100%" }}
                  options={[
                    {
                      value: "under_review",
                      label: t("campaigns.status.underReview"),
                    },
                    {
                      value: "approved",
                      label: t("campaigns.status.approved"),
                    },
                    {
                      value: "rejected",
                      label: t("campaigns.status.rejected"),
                    },
                  ]}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Select
                  placeholder={t("campaigns.filter.classification")}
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

        <DataTable<CampaignRow>
          noCard
          rowKey="id"
          size="middle"
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
          columns={columns}
          dataSource={pagedData}
          scroll={{ x: 1200 }}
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
            t("campaigns.paginationTotal", {
              from: range[0],
              to: range[1],
              total: tot,
            })
          }
          onRow={(record) => ({
            onClick: (e) => {
              const el = e.target as HTMLElement;
              if (el.closest("a, button, .ant-checkbox-wrapper, label")) return;
              router.push(`/donor-campaigns/${encodeURIComponent(record.id)}`);
            },
            style: { cursor: "pointer" },
          })}
        />
      </Card>
    </div>
  );
}
