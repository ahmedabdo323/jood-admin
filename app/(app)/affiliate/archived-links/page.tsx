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
  CloseCircleOutlined,
  CloseOutlined,
  EditOutlined,
  EyeOutlined,
  FolderOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import dayjs, { type Dayjs } from "dayjs";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface ArchivedLinkRow {
  id: string;
  linkTitle: string;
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

export default function AffiliateArchivedLinksPage() {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [coordinatorFilter, setCoordinatorFilter] = useState<string>("all");
  const [keyword, setKeyword] = useState("");
  const [fromDate, setFromDate] = useState<Dayjs | null>(
    dayjs("2026-05-04T00:00:00"),
  );
  const [toDate, setToDate] = useState<Dayjs | null>(
    dayjs("2026-05-05T23:59:00"),
  );

  const allRows = useMemo<ArchivedLinkRow[]>(() => [], []);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const columns: ColumnsType<ArchivedLinkRow> = [
    {
      title: t("affiliate.archivedLinks.table.linkTitle"),
      dataIndex: "linkTitle",
      width: 140,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.advertiserName"),
      dataIndex: "advertiserName",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.advertiserPhone"),
      dataIndex: "advertiserPhone",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.email"),
      dataIndex: "email",
      width: 160,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.customKeyword"),
      dataIndex: "customKeyword",
      width: 130,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.dateAdded"),
      dataIndex: "dateAdded",
      width: 140,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.visits"),
      dataIndex: "visits",
      width: 90,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.archivedLinks.table.newDonors"),
      dataIndex: "newDonors",
      width: 110,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.archivedLinks.table.donationOps"),
      dataIndex: "donationOps",
      width: 120,
      render: (v: number) => (v != null ? v : "—"),
    },
    {
      title: t("affiliate.archivedLinks.table.donations"),
      dataIndex: "donations",
      width: 100,
      render: (v: string) => v || "—",
    },
    {
      title: t("affiliate.archivedLinks.table.options"),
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
      title: t("affiliate.archivedLinks.table.reactivateLink"),
      key: "reactivate",
      width: 130,
      fixed: "right",
      render: () => (
        <Button type="link" size="small" style={{ padding: 0 }}>
          {t("affiliate.archivedLinks.rowReactivate")}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.adLinksArchived")}
        subtitle={t("affiliate.archivedLinks.subtitle")}
        items={[
          { label: t("sidebar.adLinks") },
          { label: t("sidebar.adLinksArchived") },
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
            {t("sidebar.adLinksArchived")}
          </Typography.Title>
          <Space wrap size={12} style={{ marginBottom: 16 }}>
          <Button
              icon={<CloseCircleOutlined />}
              style={{
                borderColor: "#fecaca",
                color: "#b91c1c",
                background: "#fef2f2",
              }}
            >
              {t("affiliate.archivedLinks.deletePermanentSelected")}
            </Button>
            <SecondaryActionButton icon={<FolderOutlined />}>
              {t("affiliate.archivedLinks.reactivateSelected")}
            </SecondaryActionButton>
          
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
                  label: t("affiliate.archivedLinks.filter.allCoordinators"),
                },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={4}>
            <Input
              allowClear
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder={t("affiliate.archivedLinks.filter.searchWord")}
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

        <DataTable<ArchivedLinkRow>
          noCard
          tableId="affiliate-archived-links"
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
            t("affiliate.archivedLinks.paginationTotal", {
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
