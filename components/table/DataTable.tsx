"use client";

import React, { useMemo } from "react";
import { Table, Card, Input, Space, Button, Empty } from "antd";
import type { TableProps } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import { useLocale } from "@/providers/locale-provider";

export interface DataTablePagination {
  current: number;
  pageSize: number;
  total?: number;
  onChange: (page: number, pageSize: number) => void;
  showSizeChanger?: boolean;
  pageSizeOptions?: (string | number)[];
}

interface DataTableProps<T> {
  columns: ColumnsType<T>;
  dataSource: T[];
  rowKey: string | ((record: T) => string);
  loading?: boolean;
  pagination?: DataTablePagination | false;
  title?: string;
  /** Renders in the Card header row (Ant Design `Card` `extra`), e.g. toolbar buttons. */
  headerExtra?: React.ReactNode;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearch?: (value: string) => void;
  onRefresh?: () => void;
  extra?: React.ReactNode;
  onRow?: (record: T) => React.HTMLAttributes<HTMLElement>;
  scroll?: { x?: number | string; y?: number | string };
  bordered?: boolean;
  size?: "large" | "middle" | "small";
  tableClassName?: string;
  cardClassName?: string;
  cardStyle?: React.CSSProperties;
  rowSelection?: TableProps<T>["rowSelection"];
  components?: TableProps<T>["components"];
  /** When true, renders the toolbar (if any) + table without wrapping `Card` (e.g. nested inside your own layout). */
  noCard?: boolean;
  /** Overrides default `table.showTotal` pagination summary. */
  paginationShowTotal?: (
    total: number,
    range: [number, number],
  ) => React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  dataSource,
  rowKey,
  loading = false,
  pagination,
  title,
  headerExtra,
  searchPlaceholder,
  searchValue,
  onSearch,
  onRefresh,
  extra,
  onRow,
  scroll,
  bordered = false,
  size = "middle",
  tableClassName,
  cardClassName,
  cardStyle,
  rowSelection,
  components,
  noCard = false,
  paginationShowTotal,
}: DataTableProps<T>) {
  const { t } = useLocale();

  const tablePagination: TablePaginationConfig | false = useMemo(() => {
    if (pagination === false) return false;
    if (!pagination) return false;

    const defaultShowTotal = (total: number, range: [number, number]) =>
      t("table.showTotal", {
        from: range[0],
        to: range[1],
        total,
      });

    return {
      current: pagination.current,
      pageSize: pagination.pageSize,
      total: pagination.total,
      showSizeChanger: pagination.showSizeChanger ?? false,
      pageSizeOptions: pagination.pageSizeOptions,
      onChange: pagination.onChange,
      showTotal: paginationShowTotal ?? defaultShowTotal,
      style: { padding: "12px 0", margin: 0 },
    };
  }, [pagination, t, paginationShowTotal]);

  const toolbar = (onSearch || onRefresh || extra) && (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <div>
        {onSearch && (
          <Input
            prefix={<SearchOutlined style={{ color: "#999" }} />}
            placeholder={searchPlaceholder || t("common.search")}
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            allowClear
            style={{ width: 320 }}
          />
        )}
      </div>
      <Space>
        {onRefresh && <Button icon={<ReloadOutlined />} onClick={onRefresh} />}
        {extra}
      </Space>
    </div>
  );

  const tableEl = (
    <Table
      className={tableClassName}
      columns={columns}
      dataSource={dataSource}
      rowKey={rowKey}
      loading={loading}
      pagination={tablePagination}
      rowSelection={rowSelection}
      components={components}
      onRow={onRow}
      scroll={scroll || { x: 800 }}
      bordered={bordered}
      size={size}
      locale={{
        emptyText: (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t("table.noData")}
          />
        ),
      }}
    />
  );

  if (noCard) {
    return (
      <>
        {toolbar}
        {tableEl}
      </>
    );
  }

  return (
    <Card
      className={cardClassName}
      title={title}
      extra={headerExtra}
      styles={
        title
          ? { header: { borderBottom: "1px solid #f0f0f0", fontWeight: 600 } }
          : undefined
      }
      style={{ borderRadius: 8, ...cardStyle }}
    >
      {toolbar}
      {tableEl}
    </Card>
  );
}
