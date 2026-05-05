"use client";

import React, { useMemo, useState } from "react";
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
  const [rows] = useState<WebsitePageRow[]>(() => buildWebsitePagesRows());

  const columns = useMemo<ColumnsType<WebsitePageRow>>(
    () => [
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
              onClick={() => message.info(t("settings.comingSoon"))}
            />
          </Space>
        ),
      },
    ],
    [t, message],
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.websitePages")}
        items={[
          { label: t("common.home"), href: "/dashboard" },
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
              onClick={() => message.info(t("settings.comingSoon"))}
            >
              {t("websitePages.addPage")}
            </Button>
            <SecondaryActionButton icon={<MenuOutlined />}>
              {t("websitePages.sortPages")}
            </SecondaryActionButton>
          </Space>
        </div>

        <Table<WebsitePageRow>
          rowKey="id"
          columns={columns}
          dataSource={rows}
          pagination={{
            current: 1,
            pageSize: 20,
            total: rows.length,
            showSizeChanger: false,
            showTotal: (total, range) =>
              t("news.paginationTotal", {
                from: range[0],
                to: range[1],
                total,
              }),
          }}
          scroll={{ x: 860 }}
        />
      </Card>
    </div>
  );
}
