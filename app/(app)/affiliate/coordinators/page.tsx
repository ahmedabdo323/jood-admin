"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Input, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CloseCircleOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  ListActionToolbar,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface CoordinatorRow {
  id: string;
  name: string;
  phone: string;
  email: string;
}

export default function AffiliateCoordinatorsPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const allRows = useMemo<CoordinatorRow[]>(
    () => [
      {
        id: "1",
        name: "محمد السباعي",
        phone: "966520000001",
        email: "mohamed@test.com",
      },
      {
        id: "2",
        name: "عمر عبدالرحمن",
        phone: "966520000002",
        email: "omar@test.com",
      },
    ],
    [],
  );

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return allRows;
    return allRows.filter((row) =>
      [row.name, row.phone, row.email].some((field) =>
        field.toLowerCase().includes(term),
      ),
    );
  }, [allRows, search]);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const columns: ColumnsType<CoordinatorRow> = [
    {
      title: t("affiliate.coordinators.table.name"),
      dataIndex: "name",
      width: 200,
      render: (name: string, row: CoordinatorRow) => (
        <Link href={`/affiliate/coordinators/${encodeURIComponent(row.id)}`}>
          <Button type="link" style={{ padding: 0, height: "auto" }}>
            {name}
          </Button>
        </Link>
      ),
    },
    {
      title: t("affiliate.coordinators.table.phone"),
      dataIndex: "phone",
      width: 160,
    },
    {
      title: t("affiliate.coordinators.table.email"),
      dataIndex: "email",
      width: 220,
    },
    {
      title: t("affiliate.coordinators.table.options"),
      key: "actions",
      width: 140,
      render: (_: unknown, row: CoordinatorRow) => (
        <Space size={6}>
          <CircleIconActionButton
            icon={<EditOutlined />}
            color="#0284c7"
            title={t("common.edit")}
            onClick={() =>
              router.push(
                `/affiliate/coordinators/${encodeURIComponent(row.id)}/edit`,
              )
            }
          />
          <CircleIconActionButton
            icon={<EyeOutlined />}
            color="#7c3aed"
            title={t("gifts.current.view")}
            onClick={() =>
              router.push(
                `/affiliate/coordinators/${encodeURIComponent(row.id)}`,
              )
            }
          />
          <CircleIconActionButton
            icon={<CloseCircleOutlined />}
            color="#dc2626"
            title={t("common.delete")}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("affiliate.coordinators.title")}
        subtitle={t("affiliate.coordinators.subtitle")}
        items={[
          { label: t("sidebar.adLinks") },
          { label: t("sidebar.adLinksCoordinators") },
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
            {t("affiliate.coordinators.title")}
          </Typography.Title>
        </div>

        <ListActionToolbar justifyContent="space-between">
          <Input
            allowClear
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            style={{ width: 280, maxWidth: "100%" }}
            placeholder={t("comments.search")}
            prefix={<SearchOutlined style={{ color: "#999" }} />}
          />
          <Space wrap size={8}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => router.push("/affiliate/coordinators/new")}
            >
              {t("affiliate.coordinators.add")}
            </Button>
            <SecondaryActionButton>
              {t("comments.exportCSV")}
            </SecondaryActionButton>
            <SecondaryActionButton>
              {t("affiliate.coordinators.exportExcel")}
            </SecondaryActionButton>
          </Space>
        </ListActionToolbar>

        <DataTable<CoordinatorRow>
          noCard
          tableId="affiliate-coordinators"
          lockedColumnKeys={["actions"]}
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 900 }}
          pagination={{
            current: page,
            pageSize,
            total: filteredRows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setPage(nextPage);
              setPageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t("affiliate.coordinators.paginationTotal", {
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
