"use client";

import React from "react";
import Link from "next/link";
import { Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FilterOutlined } from "@ant-design/icons";
import { SecondaryActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  SUPPORT_UPDATES_MOCK_ROWS,
  type SupportUpdateRow,
} from "@/lib/support-updates-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SupportSystemUpdatesPage() {
  const { t } = useLocale();

  const columns: ColumnsType<SupportUpdateRow> = [
    {
      title: t("support.systemUpdates.table.alert"),
      dataIndex: "alert",
      sorter: (a, b) => a.alert.localeCompare(b.alert),
      render: (_: unknown, record) => (
        <Link
          href={`/support/system-updates/${record.id}`}
          style={{ color: "#2c6ea3" }}
        >
          {record.alert}
        </Link>
      ),
    },
    {
      title: t("support.systemUpdates.table.addedDate"),
      dataIndex: "addedDate",
      width: 190,
      sorter: (a, b) => a.addedDate.localeCompare(b.addedDate),
    },
  ];

  return (
    <RequestsListPage<SupportUpdateRow>
      title={t("support.systemUpdates.pageTitle")}
      breadcrumbLabel={t("support.systemUpdates.pageTitle")}
      columns={columns}
      rows={SUPPORT_UPDATES_MOCK_ROWS}
      rowKey="id"
      scrollX={900}
      tableId="support-system-updates"
      menuButtonStyle={{ background: "#13b8bc" }}
      headerActions={
        <Button
          icon={<FilterOutlined />}
          style={{
            borderColor: "#b2ebf2",
            color: "#13b8bc",
            background: "#e0f7fa",
          }}
        >
          {t("support.list.filterResults")}
        </Button>
      }
    />
  );
}
