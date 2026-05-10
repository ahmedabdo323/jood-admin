"use client";

import React, { useCallback, useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Dropdown,
  Input,
  Row,
  Select,
  Space,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DownOutlined,
  FilterOutlined,
  FileExcelOutlined,
  SortAscendingOutlined,
  MenuOutlined,
  ExportOutlined,
  SearchOutlined,
  EditOutlined,
  EyeOutlined,
  DeleteOutlined,
  RollbackOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  DataTable,
  DragHandle,
  DraggableRow,
  ListActionToolbar,
} from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  buildArchivedProjects,
  type ArchivedProjectRow,
  type ArchivedProjectStatus,
} from "@/lib/current-projects-mock";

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

function archiveStatusTag(
  t: (k: string) => string,
  status: ArchivedProjectStatus,
) {
  const styles: Record<
    ArchivedProjectStatus,
    { border: string; color: string; bg: string; key: string }
  > = {
    completed: {
      border: "#bbf7d0",
      color: "#15803d",
      bg: "#f0fdf4",
      key: "projects.archived.status.completed",
    },
    suspended: {
      border: "#fed7aa",
      color: "#c2410c",
      bg: "#fff7ed",
      key: "projects.archived.status.suspended",
    },
    merged: {
      border: "#c4b5fd",
      color: "#5b21b6",
      bg: "#f5f3ff",
      key: "projects.archived.status.merged",
    },
  };
  const cfg = styles[status];
  return (
    <Tag
      style={{
        margin: 0,
        borderRadius: 999,
        borderColor: cfg.border,
        color: cfg.color,
        background: cfg.bg,
      }}
    >
      {t(cfg.key)}
    </Tag>
  );
}

export default function ProjectsArchivedPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const [allRows, setAllRows] = useState<ArchivedProjectRow[]>(() =>
    buildArchivedProjects(),
  );

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const total = allRows.length;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 1 } }),
  );

  const sortableIds = useMemo(() => pagedData.map((r) => r.id), [pagedData]);

  const onDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      if (!over || active.id === over.id) return;
      const offset = (page - 1) * pageSize;
      const activeId = String(active.id);
      const overId = String(over.id);
      const oldLocal = pagedData.findIndex((r) => r.id === activeId);
      const newLocal = pagedData.findIndex((r) => r.id === overId);
      if (oldLocal < 0 || newLocal < 0) return;
      const oldIdx = offset + oldLocal;
      const newIdx = offset + newLocal;
      setAllRows((rows) => arrayMove(rows, oldIdx, newIdx));
    },
    [page, pageSize, pagedData],
  );

  const actionMenuItems: { key: string; label: string; danger?: boolean }[] = [
    {
      key: "restore",
      label: t("projects.archived.actionsMenu.restoreToCurrent"),
    },
    { key: "export", label: t("projects.archived.actionsMenu.exportList") },
    {
      key: "delete",
      label: t("projects.archived.actionsMenu.permanentDelete"),
      danger: true,
    },
  ];

  const columns: ColumnsType<ArchivedProjectRow> = [
    {
      key: "drag",
      width: 48,
      align: "center",
      render: () => <DragHandle />,
    },
    {
      title: t("projects.current.table.image"),
      dataIndex: "thumbColor",
      width: 72,
      render: (color: string, row: ArchivedProjectRow) => (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 6,
            background: color,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {row.name.charAt(0)}
        </div>
      ),
    },
    {
      title: t("projects.current.table.code"),
      dataIndex: "code",
      width: 88,
    },
    {
      title: t("projects.current.table.name"),
      dataIndex: "name",
      render: (name: string, row: ArchivedProjectRow) => (
        <Link
          href={`/projects-activities/current/${encodeURIComponent(row.sourceProjectId)}`}
          onClick={(e) => e.stopPropagation()}
        >
          {name}
        </Link>
      ),
    },
    {
      title: t("projects.current.table.categories"),
      dataIndex: "categories",
      width: 140,
    },
    {
      title: t("projects.current.table.requiredAmount"),
      dataIndex: "requiredAmount",
      width: 120,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("projects.current.table.totalAmount"),
      dataIndex: "totalAmount",
      width: 120,
      render: (v: number) => v.toLocaleString("ar-SA"),
    },
    {
      title: t("projects.current.table.donationCount"),
      dataIndex: "donationCount",
      width: 100,
    },
    {
      title: t("projects.current.table.verificationPercent"),
      dataIndex: "verificationPercent",
      width: 110,
      render: (v: number) => `${v}%`,
    },
    {
      title: t("projects.archived.table.libraryStatus"),
      dataIndex: "archiveStatus",
      width: 120,
      render: (status: ArchivedProjectStatus) => archiveStatusTag(t, status),
    },
    {
      title: t("projects.current.table.donationType"),
      dataIndex: "donationType",
      width: 100,
    },
    {
      title: t("projects.current.table.options"),
      key: "options",
      width: 140,
      render: (_: unknown, row: ArchivedProjectRow) => (
        <Space size={6} wrap>
          {circleAction(<EditOutlined />, "#0284c7", t("common.edit"), () =>
            router.push(
              `/projects-activities/current/${encodeURIComponent(row.sourceProjectId)}/edit`,
            ),
          )}
          {circleAction(
            <EyeOutlined />,
            "#7c3aed",
            t("projects.current.view"),
            () =>
              router.push(
                `/projects-activities/current/${encodeURIComponent(row.sourceProjectId)}`,
              ),
          )}
          {circleAction(
            <DeleteOutlined />,
            "#dc2626",
            t("projects.archived.permanentDeleteTitle"),
          )}
        </Space>
      ),
    },
    {
      title: t("projects.archived.table.restore"),
      key: "restore",
      width: 96,
      render: (_: unknown, row: ArchivedProjectRow) => (
        <Button
          type="text"
          size="small"
          icon={<RollbackOutlined />}
          title={t("projects.archived.restoreTitle")}
          onClick={(e) => {
            e.stopPropagation();
            router.push("/projects-activities/current");
          }}
          style={{
            color: "#059669",
            border: "1px solid #a7f3d0",
            borderRadius: "50%",
            width: 36,
            height: 36,
          }}
        />
      ),
    },
  ];

  const actionsDropdown = (
    <div
      style={{
        width: 280,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
        overflow: "hidden",
        border: "1px solid #f0f0f0",
      }}
    >
      <div style={{ padding: 8, background: "#f5f5f5" }}>
        <Input
          prefix={<SearchOutlined style={{ color: "#999" }} />}
          allowClear
        />
      </div>
      <div
        style={{
          background: "#5dbebd",
          color: "#fff",
          padding: "10px 16px",
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {t("projects.archived.actions")}
      </div>
      <div style={{ padding: "4px 0" }}>
        {actionMenuItems.map((item) => (
          <div
            key={item.key}
            role="button"
            tabIndex={0}
            className="projects-actions-menu-item"
            style={{
              padding: "10px 16px",
              cursor: "pointer",
              color: item.danger ? "#cf1322" : undefined,
            }}
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.projectsArchived")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("common.dashboard"), href: "/dashboard" },
          { label: t("sidebar.projectsActivities") },
          { label: t("sidebar.projectsArchived") },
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
            {t("sidebar.projectsArchived")}
          </Typography.Title>
          <Space wrap size={8}>
            <Button icon={<FileExcelOutlined />} style={secondaryBtnStyle}>
              {t("projects.current.importExcel")}
            </Button>
            <Button
              icon={<FilterOutlined />}
              style={
                filterOpen
                  ? { ...secondaryBtnStyle, borderColor: "#00838f" }
                  : secondaryBtnStyle
              }
              onClick={() => setFilterOpen((o) => !o)}
            >
              {t("projects.current.filterResults")}
            </Button>

            <Dropdown
              dropdownRender={() => actionsDropdown}
              trigger={["click"]}
              placement="bottomLeft"
            >
              <Button style={{ minWidth: 110 }}>
                {t("projects.archived.actions")} <DownOutlined />
              </Button>
            </Dropdown>
          </Space>
        </div>

        <ListActionToolbar filterOpen={filterOpen} justifyContent="flex-end">
          <Space wrap size={8}>
            <Button icon={<ExportOutlined />}>
              {t("projects.archived.actionsMenu.exportList")}
            </Button>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              size="small"
              style={{ minWidth: 36 }}
            />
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
              <Col xs={24} sm={12} md={8} lg={4}>
                <Input
                  placeholder={t("projects.current.filter.keyword")}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Select
                  placeholder={t("projects.current.filter.categories")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Select
                  placeholder={t("projects.current.filter.donationType")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Select
                  placeholder={t("projects.current.filter.donationStatus")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Select
                  placeholder={t("projects.current.filter.projectStatus")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Select
                  placeholder={t("projects.current.filter.platformStatus")}
                  allowClear
                  style={{ width: "100%" }}
                />
              </Col>
            </Row>
            <Row gutter={[12, 12]} style={{ marginTop: 12 }}>
              <Col xs={24} sm={12} md={8} lg={4}>
                <DatePicker
                  placeholder={t("projects.current.filter.fromDate")}
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <DatePicker
                  placeholder={t("projects.current.filter.toDate")}
                  style={{ width: "100%" }}
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Input
                  placeholder={t("projects.current.filter.amountFrom")}
                  inputMode="numeric"
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Input
                  placeholder={t("projects.current.filter.amountTo")}
                  inputMode="numeric"
                />
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <Button
                  type="primary"
                  icon={<SearchOutlined />}
                  style={{ background: "#1e40af", width: "100%" }}
                >
                  {t("projects.current.filter.search")}
                </Button>
              </Col>
            </Row>
          </Card>
        )}

        <DndContext
          sensors={sensors}
          modifiers={[restrictToVerticalAxis]}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={sortableIds}
            strategy={verticalListSortingStrategy}
          >
            <DataTable<ArchivedProjectRow>
              noCard
              rowKey="id"
              size="middle"
              components={{ body: { row: DraggableRow } }}
              rowSelection={{
                selectedRowKeys,
                onChange: setSelectedRowKeys,
              }}
              columns={columns}
              dataSource={pagedData}
              scroll={{ x: 1448 }}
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
                t("projects.current.paginationTotal", {
                  from: range[0],
                  to: range[1],
                  total: tot,
                })
              }
              onRow={(record) => ({
                onClick: (e) => {
                  const el = e.target as HTMLElement;
                  if (
                    el.closest(
                      "a, button, .ant-checkbox-wrapper, label, [data-drag-handle]",
                    )
                  ) {
                    return;
                  }
                  router.push(
                    `/projects-activities/current/${encodeURIComponent(record.sourceProjectId)}`,
                  );
                },
                style: { cursor: "pointer" },
              })}
            />
          </SortableContext>
        </DndContext>
      </Card>
    </div>
  );
}
