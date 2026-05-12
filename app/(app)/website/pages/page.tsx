"use client";

import React, { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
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
import { App, Button, Card, Space, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CaretRightOutlined,
  EditOutlined,
  MenuOutlined,
  PauseOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DragHandle,
  DraggableRow,
  SecondaryActionButton,
} from "@/components/table";
import {
  buildWebsitePagesRows,
  type WebsitePageRow,
} from "@/lib/website-pages-mock";
import { useLocale } from "@/providers/locale-provider";

export default function WebsitePagesPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allRows, setAllRows] = useState<WebsitePageRow[]>(() =>
    buildWebsitePagesRows(),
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
      setAllRows((rows) => {
        const next = arrayMove(rows, oldIdx, newIdx);
        return next.map((r, i) => ({ ...r, order: i }));
      });
    },
    [page, pageSize, pagedData],
  );

  const columns = useMemo<ColumnsType<WebsitePageRow>>(
    () => [
      {
        key: "drag",
        width: 48,
        align: "center",
        render: () => <DragHandle />,
      },
      {
        title: "#",
        dataIndex: "id",
        width: 70,
      },
      {
        title: t("websitePages.table.order"),
        dataIndex: "order",
        width: 120,
      },
      {
        title: t("websitePages.table.pageTitle"),
        dataIndex: "title",
      },
      {
        title: t("websitePages.table.options"),
        key: "actions",
        width: 160,
        render: (_, record) => (
          <Space size={8}>
            <CircleIconActionButton
              icon={record.active ? <PauseOutlined /> : <CaretRightOutlined />}
              color="#ca8a04"
              title={t("websitePages.actions.toggle")}
              onClick={() => message.info(t("settings.comingSoon"))}
            />
            <CircleIconActionButton
              icon={<EditOutlined />}
              color="#13b8bc"
              title={t("common.edit")}
              onClick={() => router.push(`/website/pages/${record.id}/edit`)}
            />
          </Space>
        ),
      },
    ],
    [t, message, router],
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.websitePages")}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.websitePages") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 14 } }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 14,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("sidebar.websitePages")}
          </Typography.Title>
          <Space wrap>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{
                background: "#13b8bc",
                borderColor: "#13b8bc",
                minWidth: 120,
              }}
              onClick={() => router.push("/website/pages/add")}
            >
              {t("websitePages.addPage")}
            </Button>
          </Space>
        </div>

        <DndContext
          sensors={sensors}
          modifiers={[restrictToVerticalAxis]}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={sortableIds}
            strategy={verticalListSortingStrategy}
          >
            <Table<WebsitePageRow>
              rowKey="id"
              columns={columns}
              dataSource={pagedData}
              components={{ body: { row: DraggableRow } }}
              pagination={{
                current: page,
                pageSize,
                total,
                showSizeChanger: false,
                onChange: (p, ps) => {
                  setPage(p);
                  setPageSize(ps);
                },
                showTotal: (tot, range) =>
                  t("news.paginationTotal", {
                    from: range[0],
                    to: range[1],
                    total: tot,
                  }),
              }}
              scroll={{ x: 908 }}
            />
          </SortableContext>
        </DndContext>
      </Card>
    </div>
  );
}
