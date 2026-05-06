"use client";

import React, { useMemo, useState } from "react";
import { Button, Card, Select, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { MenuOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  DataTable,
  ListActionToolbar,
  SecondaryActionButton,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface RequestsListPageProps<T> {
  title: string;
  breadcrumbLabel: string;
  columns: ColumnsType<T>;
  rows: T[];
  rowKey: string | ((record: T) => string);
  showCsv?: boolean;
  scrollX?: number;
  headerActions?: React.ReactNode;
  listKeyPrefix?: string;
  exportLabelKey?: string;
  menuButtonStyle?: React.CSSProperties;
}

export function RequestsListPage<T extends Record<string, any>>({
  title,
  breadcrumbLabel,
  columns,
  rows,
  rowKey,
  showCsv = false,
  scrollX = 1100,
  headerActions,
  listKeyPrefix = "requests.list",
  exportLabelKey,
  menuButtonStyle,
}: RequestsListPageProps<T>) {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  }, [rows, page, pageSize]);

  return (
    <div>
      <PageBreadcrumb title={title} items={[{ label: breadcrumbLabel }]} />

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
            {title}
          </Typography.Title>
          {headerActions}
        </div>

        <ListActionToolbar>
          <Space wrap size={8}>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              size="small"
              style={{ minWidth: 36, ...menuButtonStyle }}
            />
            {showCsv && (
              <SecondaryActionButton>
                {t(`${listKeyPrefix}.csv`)}
              </SecondaryActionButton>
            )}
            <SecondaryActionButton>
              {t(exportLabelKey ?? `${listKeyPrefix}.exportExcel`)}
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
            <Typography.Text>
              {t(`${listKeyPrefix}.showEntries`)}
            </Typography.Text>
          </Space>
        </ListActionToolbar>

        <DataTable<T>
          noCard
          rowKey={rowKey}
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: scrollX }}
          pagination={{
            current: page,
            pageSize,
            total: rows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setPage(nextPage);
              setPageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t(`${listKeyPrefix}.paginationTotal`, {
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
