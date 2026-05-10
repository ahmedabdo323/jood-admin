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
import { App, Button, Card, Select, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, MenuOutlined, PlusOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  DragHandle,
  DraggableRow,
  ListActionToolbar,
  SecondaryActionButton,
} from "@/components/table";
import {
  buildProjectReports,
  type ProjectReportRow,
} from "@/lib/project-reports-mock";
import { useLocale } from "@/providers/locale-provider";

export default function ProjectsReportsPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [allRows, setAllRows] = useState<ProjectReportRow[]>(() =>
    buildProjectReports(),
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

  const columns: ColumnsType<ProjectReportRow> = [
    {
      key: "drag",
      width: 48,
      align: "center",
      render: () => <DragHandle />,
    },
    {
      title: t("projects.reports.table.reportName"),
      dataIndex: "reportName",
      ellipsis: true,
      sorter: (a, b) => a.reportName.localeCompare(b.reportName),
    },
    {
      title: t("projects.reports.table.project"),
      dataIndex: "projectName",
      ellipsis: true,
      sorter: (a, b) => a.projectName.localeCompare(b.projectName),
    },
    {
      title: t("projects.reports.table.period"),
      key: "period",
      width: 140,
      sorter: (a, b) =>
        `${a.periodFrom} ${a.periodTo}`.localeCompare(
          `${b.periodFrom} ${b.periodTo}`,
        ),
      render: (_: unknown, row: ProjectReportRow) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            fontSize: 13,
            lineHeight: 1.35,
          }}
        >
          <span>
            {t("projects.reports.table.periodFrom")}
            {row.periodFrom ? `: ${row.periodFrom}` : ""}
          </span>
          <span>
            {t("projects.reports.table.periodTo")}
            {row.periodTo ? `: ${row.periodTo}` : ""}
          </span>
        </div>
      ),
    },
    {
      title: t("projects.reports.table.dateAdded"),
      dataIndex: "dateAdded",
      width: 130,
      sorter: (a, b) => a.dateAdded.localeCompare(b.dateAdded),
    },
    {
      title: t("projects.reports.table.publishDate"),
      dataIndex: "publishDate",
      width: 130,
      sorter: (a, b) => a.publishDate.localeCompare(b.publishDate),
      render: (v: string) => v || "—",
    },
    {
      title: t("projects.current.table.options"),
      key: "options",
      width: 88,
      align: "center",
      render: () => (
        <CircleIconActionButton
          icon={<EditOutlined />}
          color="#0284c7"
          title={t("common.edit")}
          onClick={() => message.info(t("settings.comingSoon"))}
        />
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.projectsReports")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("common.dashboard"), href: "/dashboard" },
          { label: t("sidebar.projectsActivities") },
          { label: t("sidebar.projectsReports") },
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
            {t("sidebar.projectsReports")}
          </Typography.Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => message.info(t("settings.comingSoon"))}
          >
            {t("projects.reports.addReport")}
          </Button>
        </div>

        <ListActionToolbar justifyContent="flex-end">
          <Space wrap size={8}>
            <SecondaryActionButton
              onClick={() => message.info(t("settings.comingSoon"))}
            >
              {t("projects.current.exportExcel")}
            </SecondaryActionButton>
            <SecondaryActionButton
              onClick={() => message.info(t("settings.comingSoon"))}
            >
              {t("comments.exportCSV")}
            </SecondaryActionButton>

            <Button
              type="primary"
              icon={<MenuOutlined />}
              size="small"
              style={{ minWidth: 36 }}
            />
          </Space>
        </ListActionToolbar>

        <DndContext
          sensors={sensors}
          modifiers={[restrictToVerticalAxis]}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={sortableIds}
            strategy={verticalListSortingStrategy}
          >
            <DataTable<ProjectReportRow>
              noCard
              rowKey="id"
              size="middle"
              components={{ body: { row: DraggableRow } }}
              columns={columns}
              dataSource={pagedData}
              scroll={{ x: 960 }}
              pagination={{
                current: page,
                pageSize,
                total,
                showSizeChanger: false,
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
            />
          </SortableContext>
        </DndContext>
      </Card>
    </div>
  );
}
