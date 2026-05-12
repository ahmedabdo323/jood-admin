"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { App, Button, Card, Space, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CaretRightOutlined,
  DeleteOutlined,
  EditOutlined,
  PauseOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { CircleIconActionButton } from "@/components/table";
import {
  buildPopupWindowsRows,
  type PopupWindowRow,
} from "@/lib/popup-windows-mock";
import { useLocale } from "@/providers/locale-provider";

export default function WebsitePopupsPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const [rows] = useState<PopupWindowRow[]>(() => buildPopupWindowsRows());

  const columns = useMemo<ColumnsType<PopupWindowRow>>(
    () => [
      {
        title: "#",
        dataIndex: "id",
        width: 70,
      },
      {
        title: t("popups.table.title"),
        dataIndex: "title",
      },
      {
        title: t("popups.table.displayLocation"),
        dataIndex: "locationKey",
        width: 160,
        render: (key: string) => {
          if (key === "home") return t("popups.displayLocation.home");
          return key;
        },
      },
      {
        title: t("popups.table.options"),
        key: "actions",
        width: 160,
        render: (_, record) => (
          <Space size={8}>
            <CircleIconActionButton
              icon={<EditOutlined />}
              color="#13b8bc"
              title={t("common.edit")}
              onClick={() => router.push(`/website/popups/${record.id}/edit`)}
            />
            <CircleIconActionButton
              icon={record.active ? <PauseOutlined /> : <CaretRightOutlined />}
              color="#ca8a04"
              title={t("popups.actions.toggle")}
              onClick={() => message.info(t("settings.comingSoon"))}
            />
            <CircleIconActionButton
              icon={<DeleteOutlined />}
              color="#e11d48"
              title={t("common.delete")}
              onClick={() => message.info(t("settings.comingSoon"))}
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
        title={t("sidebar.popupWindows")}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.popupWindows") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 16,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("sidebar.popupWindows")}
          </Typography.Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{ background: "#13b8bc", borderColor: "#13b8bc" }}
            onClick={() => router.push("/website/popups/add")}
          >
            {t("popups.add")}
          </Button>
        </div>

        <Table<PopupWindowRow>
          rowKey="id"
          columns={columns}
          dataSource={rows}
          pagination={{
            current: 1,
            pageSize: 10,
            total: rows.length,
            showSizeChanger: false,
            showTotal: (total, range) =>
              t("news.paginationTotal", {
                from: range[0],
                to: range[1],
                total,
              }),
          }}
          scroll={{ x: 720 }}
        />
      </Card>
    </div>
  );
}
