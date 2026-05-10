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
  PlusOutlined,
  MenuOutlined,
  ExportOutlined,
  SearchOutlined,
  EditOutlined,
  EyeOutlined,
  PauseCircleOutlined,
  DeleteOutlined,
  FolderOutlined,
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
  buildCurrentProjects,
  type ProjectRow,
  type ProjectStatus,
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

export default function ProjectsCurrentPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const [allRows, setAllRows] = useState<ProjectRow[]>(() =>
    buildCurrentProjects(),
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
    { key: "hide", label: t("projects.current.actionsMenu.hideFromStore") },
    {
      key: "archive",
      label: t("projects.current.actionsMenu.archiveProjects"),
    },
    { key: "activate", label: t("projects.current.actionsMenu.activate") },
    { key: "deactivate", label: t("projects.current.actionsMenu.deactivate") },
    {
      key: "delete",
      label: t("projects.current.actionsMenu.delete"),
      danger: true,
    },
  ];

  const columns: ColumnsType<ProjectRow> = [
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
      render: (color: string, row: ProjectRow) => (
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
      render: (name: string, row: ProjectRow) => (
        <Link
          href={`/projects-activities/current/${encodeURIComponent(row.id)}`}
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
      title: t("projects.current.table.status"),
      dataIndex: "status",
      width: 100,
      render: (status: ProjectStatus) =>
        status === "active" ? (
          <Tag
            style={{
              margin: 0,
              borderRadius: 999,
              borderColor: "#bbf7d0",
              color: "#15803d",
              background: "#f0fdf4",
            }}
          >
            {t("projects.current.statusActive")}
          </Tag>
        ) : (
          <Tag
            style={{
              margin: 0,
              borderRadius: 999,
              borderColor: "#fecaca",
              color: "#b91c1c",
              background: "#fef2f2",
            }}
          >
            {t("projects.current.statusInactive")}
          </Tag>
        ),
    },
    {
      title: t("projects.current.table.donationType"),
      dataIndex: "donationType",
      width: 100,
    },
    {
      title: t("projects.current.table.options"),
      key: "options",
      width: 180,
      render: (_: unknown, row: ProjectRow) => (
        <Space size={6} wrap>
          {circleAction(<EditOutlined />, "#0284c7", t("common.edit"), () =>
            router.push(
              `/projects-activities/current/${encodeURIComponent(row.id)}/edit`,
            ),
          )}
          {circleAction(
            <EyeOutlined />,
            "#7c3aed",
            t("projects.current.view"),
            () =>
              router.push(
                `/projects-activities/current/${encodeURIComponent(row.id)}`,
              ),
          )}
          {circleAction(
            <PauseCircleOutlined />,
            "#ea580c",
            t("common.pending"),
          )}
          {circleAction(<DeleteOutlined />, "#dc2626", t("common.delete"))}
        </Space>
      ),
    },
    {
      title: t("projects.current.table.archive"),
      key: "archive",
      width: 96,
      render: () => (
        <Button
          type="text"
          size="small"
          icon={<FolderOutlined />}
          onClick={(e) => e.stopPropagation()}
          style={{
            color: "#0284c7",
            border: "1px solid #bae6fd",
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
        {t("projects.current.actions")}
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
        title={t("sidebar.projectsCurrent")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("sidebar.projectsActivities") },
          { label: t("sidebar.projectsCurrent") },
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
            {t("sidebar.projectsCurrent")}
          </Typography.Title>
          <Space wrap size={8}>
            <Link
              href="/projects-activities/add"
              style={{ display: "inline-flex" }}
            >
              <Button type="primary" icon={<PlusOutlined />}>
                {t("projects.current.addProject")}
              </Button>
            </Link>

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
                {t("projects.current.actions")} <DownOutlined />
              </Button>
            </Dropdown>
          </Space>
        </div>

        <ListActionToolbar filterOpen={filterOpen} justifyContent="flex-end">
          <Space wrap size={8}>
            <Button icon={<ExportOutlined />}>
              {t("projects.current.exportExcel")}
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
            <DataTable<ProjectRow>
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
                    `/projects-activities/current/${encodeURIComponent(record.id)}`,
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
