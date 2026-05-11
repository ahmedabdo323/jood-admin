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
  CalendarOutlined,
  CheckCircleOutlined,
  CloseOutlined,
  EditOutlined,
  EyeOutlined,
  FolderOutlined,
  PauseCircleOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import dayjs, { type Dayjs } from "dayjs";
import { PageBreadcrumb } from "@/components/layout";
import { CircleIconActionButton, DataTable } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface CurrentLinkRow {
  id: string;
  title: string;
  advertiserName: string;
  advertiserPhone: string;
  email: string;
  customKeyword: string;
  dateAdded: string;
  visits: number;
  newDonors: number;
  donationOps: number;
  donations: string;
}

export default function AffiliateCurrentLinksPage() {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [coordinatorFilter, setCoordinatorFilter] = useState<string>("all");
  const [keyword, setKeyword] = useState("");
  const [fromDate, setFromDate] = useState<Dayjs | null>(
    dayjs("2024-05-04T00:00:00"),
  );
  const [toDate, setToDate] = useState<Dayjs | null>(
    dayjs("2024-05-05T23:59:00"),
  );

  const allRows = useMemo<CurrentLinkRow[]>(() => [], []);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const columns: ColumnsType<CurrentLinkRow> = [
    {
      title: t("affiliate.currentLinks.table.title"),
      dataIndex: "title",
      width: 140,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.advertiserName"),
      dataIndex: "advertiserName",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.advertiserPhone"),
      dataIndex: "advertiserPhone",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.email"),
      dataIndex: "email",
      width: 160,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.customKeyword"),
      dataIndex: "customKeyword",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.dateAdded"),
      dataIndex: "dateAdded",
      width: 140,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.visits"),
      dataIndex: "visits",
      width: 90,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.currentLinks.table.newDonors"),
      dataIndex: "newDonors",
      width: 110,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.currentLinks.table.donationOps"),
      dataIndex: "donationOps",
      width: 120,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.currentLinks.table.donations"),
      dataIndex: "donations",
      width: 100,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.currentLinks.table.options"),
      key: "options",
      width: 130,
      fixed: "right",
      render: () => (
        <Space size={6}>
          <CircleIconActionButton
            icon={<EditOutlined />}
            color="#0284c7"
            title={t("common.edit")}
          />
          <CircleIconActionButton
            icon={<EyeOutlined />}
            color="#7c3aed"
            title={t("gifts.current.view")}
          />
          <CircleIconActionButton
            icon={<CloseOutlined />}
            color="#dc2626"
            title={t("common.delete")}
          />
        </Space>
      ),
    },
    {
      title: t("affiliate.currentLinks.table.archiveLink"),
      key: "archive",
      width: 110,
      fixed: "right",
      render: () => (
        <Button type="link" size="small" style={{ padding: 0 }}>
          {t("affiliate.currentLinks.rowArchive")}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.adLinks")}
        subtitle={t("sidebar.adLinksCurrent")}
        items={[
          { label: t("sidebar.adLinks") },
          { label: t("sidebar.adLinksCurrent") },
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
            {t("sidebar.adLinksCurrent")}
          </Typography.Title>
          <Space wrap size={8} style={{ marginBottom: 16 }}>
            <Button type="primary" icon={<PlusOutlined />}>
              {t("affiliate.currentLinks.add")}
            </Button>
            <Button
              danger
              icon={<CloseOutlined />}
              style={{
                borderColor: "#dc2626",
                color: "#dc2626",
                background: "#fff",
              }}
            >
              {t("affiliate.currentLinks.deleteSelected")}
            </Button>
            <Button
              icon={<FolderOutlined />}
              style={{
                borderColor: "#0284c7",
                color: "#0284c7",
                background: "#fff",
              }}
            >
              {t("affiliate.currentLinks.archiveSelected")}
            </Button>
            <Button
              icon={<PauseCircleOutlined />}
              style={{
                borderColor: "#ea580c",
                color: "#c2410c",
                background: "#fff",
              }}
            >
              {t("affiliate.currentLinks.stopSelected")}
            </Button>
            <Button
              icon={<CheckCircleOutlined />}
              style={{
                borderColor: "#16a34a",
                color: "#15803d",
                background: "#fff",
              }}
            >
              {t("affiliate.currentLinks.activateSelected")}
            </Button>
          </Space>
        </div>
        <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={12} md={6} lg={5}>
            <Select
              value={coordinatorFilter}
              onChange={setCoordinatorFilter}
              style={{ width: "100%" }}
              options={[
                {
                  value: "all",
                  label: t("affiliate.currentLinks.filter.allCoordinators"),
                },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={4}>
            <Input
              allowClear
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder={t("affiliate.currentLinks.filter.keyword")}
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={5}>
            <DatePicker
              value={fromDate}
              onChange={setFromDate}
              showTime={{ format: "HH:mm" }}
              format="YYYY/MM/DD HH:mm"
              style={{ width: "100%" }}
              suffixIcon={<CalendarOutlined />}
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={5}>
            <DatePicker
              value={toDate}
              onChange={setToDate}
              showTime={{ format: "HH:mm" }}
              format="YYYY/MM/DD HH:mm"
              style={{ width: "100%" }}
              suffixIcon={<CalendarOutlined />}
            />
          </Col>
          <Col xs={24} sm={12} md={12} lg={5}>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              style={{ background: "#1e40af", borderColor: "#1e40af" }}
              block
            >
              {t("common.search")}
            </Button>
          </Col>
        </Row>

        <DataTable<CurrentLinkRow>
          noCard
          tableId="affiliate-current-links"
          lockedColumnKeys={["options"]}
          rowKey="id"
          size="middle"
          rowSelection={{
            selectedRowKeys,
            onChange: setSelectedRowKeys,
          }}
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 1600 }}
          pagination={{
            current: page,
            pageSize,
            total: allRows.length,
            showSizeChanger: true,
            pageSizeOptions: [10, 25, 50],
            onChange: (p, ps) => {
              setPage(p);
              setPageSize(ps);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t("affiliate.currentLinks.paginationTotal", {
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
