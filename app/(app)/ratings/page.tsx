"use client";

import React, { useMemo, useState } from "react";
import { Button, Card, Input, Select, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CloseCircleOutlined,
  MenuOutlined,
  SearchOutlined,
  StarFilled,
  StarOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  ListActionToolbar,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface RatingRow {
  id: string;
  name: string;
  phone: string;
  comment: string;
  sendDate: string;
  rating: number;
}

function RatingStars({ value }: { value: number }) {
  return (
    <Space size={4}>
      {Array.from({ length: 5 }, (_, i) =>
        i < value ? (
          <StarFilled key={i} style={{ color: "#f59e0b" }} />
        ) : (
          <StarOutlined key={i} style={{ color: "#9ca3af" }} />
        ),
      )}
    </Space>
  );
}

export default function RatingsPage() {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");

  const allRows = useMemo<RatingRow[]>(
    () => [
      {
        id: "1",
        name: "حازم حسني",
        phone: "+201097899908",
        comment: "جيدة",
        sendDate: "AM 10:05 29/03/2026",
        rating: 5,
      },
      {
        id: "2",
        name: "fathi fayez",
        phone: "+201097899908",
        comment: "تقييم ليست",
        sendDate: "PM 12:47 31/03/2026",
        rating: 5,
      },
      {
        id: "3",
        name: "حازم حسني",
        phone: "+201097899908",
        comment: "تعليقي",
        sendDate: "PM 05:35 16/04/2026",
        rating: 4,
      },
      {
        id: "4",
        name: "حازم حسني",
        phone: "+201097899908",
        comment: "تجربة ممتازة",
        sendDate: "PM 12:07 04/04/2026",
        rating: 4,
      },
      {
        id: "5",
        name: "حازم حسني",
        phone: "+201097899908",
        comment: "تجربة جيدة",
        sendDate: "PM 02:07 16/04/2026",
        rating: 4,
      },
      {
        id: "6",
        name: "fathi fayez",
        phone: "+201550395384",
        comment: "تجربة جيدة",
        sendDate: "PM 12:31 03/03/2026",
        rating: 5,
      },
      {
        id: "7",
        name: "حازم حسني",
        phone: "+201097899908",
        comment: "تجربة جيدة",
        sendDate: "PM 12:43 31/03/2026",
        rating: 5,
      },
      {
        id: "8",
        name: "فتحي",
        phone: "96658888888",
        comment: "تجربة جميلة جدا",
        sendDate: "PM 04:11 27/04/2026",
        rating: 4,
      },
      {
        id: "9",
        name: "fathi fayez",
        phone: "-",
        comment: "بإنتظار",
        sendDate: "PM 03:27 07/04/2026",
        rating: 3,
      },
      {
        id: "10",
        name: "حازم حسني",
        phone: "-",
        comment: "sus",
        sendDate: "PM 12:45 31/03/2026",
        rating: 5,
      },
    ],
    [],
  );

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return allRows;

    return allRows.filter((row) =>
      [row.name, row.phone, row.comment, row.sendDate].some((field) =>
        field.toLowerCase().includes(term),
      ),
    );
  }, [allRows, search]);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const columns: ColumnsType<RatingRow> = [
    { title: t("ratings.table.name"), dataIndex: "name", width: 180 },
    { title: t("ratings.table.phone"), dataIndex: "phone", width: 150 },
    { title: t("ratings.table.comment"), dataIndex: "comment", width: 200 },
    { title: t("ratings.table.sendDate"), dataIndex: "sendDate", width: 170 },
    {
      title: t("ratings.table.rating"),
      dataIndex: "rating",
      width: 150,
      render: (value: number) => <RatingStars value={value} />,
    },
    {
      title: t("ratings.table.options"),
      key: "actions",
      width: 100,
      render: () => (
        <CircleIconActionButton
          icon={<CloseCircleOutlined />}
          color="#dc2626"
          title={t("common.delete")}
        />
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.ratings")}
        subtitle={t("ratings.subtitle")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
          { label: t("sidebar.ratings") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("ratings.title")}
          </Typography.Title>
          <Space wrap>
            <Typography.Text>{t("ratings.searchLabel")}</Typography.Text>
            <Input
              allowClear
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              style={{ width: 260 }}
              prefix={<SearchOutlined style={{ color: "#999" }} />}
            />
          </Space>
        </div>

        <ListActionToolbar>
          <Space wrap size={8}>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              size="small"
              style={{ minWidth: 36 }}
            />
            <SecondaryActionButton>
              {t("ratings.exportExcel")}
            </SecondaryActionButton>
            <Select
              value={String(pageSize)}
              style={{ width: 78 }}
              onChange={(value) => {
                setPageSize(Number(value));
                setPage(1);
              }}
              options={[
                { value: "10", label: "10" },
                { value: "25", label: "25" },
                { value: "50", label: "50" },
              ]}
            />
            <Typography.Text>{t("ratings.showEntries")}</Typography.Text>
          </Space>
        </ListActionToolbar>

        <DataTable<RatingRow>
          noCard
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
            t("ratings.paginationTotal", {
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
