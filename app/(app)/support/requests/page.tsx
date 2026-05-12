"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Space, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FilterOutlined, PlusOutlined } from "@ant-design/icons";
import { SecondaryActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  SUPPORT_REQUESTS_MOCK_ROWS,
  type SupportRequestRow,
  type SupportRequestTypeKey,
} from "@/lib/support-mock";
import { useLocale } from "@/providers/locale-provider";

function requestTypeLocaleKey(type: SupportRequestTypeKey): string {
  const map: Record<SupportRequestTypeKey, string> = {
    "technical-support": "support.requests.type.technicalSupport",
    "billing-inquiry": "support.requests.type.billingInquiry",
    "feature-suggestion": "support.requests.type.featureSuggestion",
  };
  return map[type];
}

function DateTimeCell({ date, time }: { date: string; time: string }) {
  return (
    <div>
      <div>{date}</div>
      <div style={{ marginTop: 2, color: "#6b7280", fontSize: 12 }}>{time}</div>
    </div>
  );
}

export default function SupportRequestsPage() {
  const { t } = useLocale();
  const router = useRouter();

  const columns: ColumnsType<SupportRequestRow> = [
    {
      title: t("support.requests.table.requestNumber"),
      dataIndex: "requestNumber",
      width: 120,
      sorter: (a, b) => a.requestNumber - b.requestNumber,
    },
    {
      title: t("support.requests.table.requestTitle"),
      dataIndex: "requestTitle",
      width: 220,
      sorter: (a, b) => a.requestTitle.localeCompare(b.requestTitle),
      render: (text: string, record) => (
        <Link
          href={`/support/requests/${record.id}/edit`}
          style={{ color: "#2c6ea3" }}
        >
          {text}
        </Link>
      ),
    },
    {
      title: t("support.requests.table.requestType"),
      dataIndex: "requestType",
      width: 140,
      sorter: (a, b) => a.requestType.localeCompare(b.requestType),
      render: (_, record) => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 999,
            borderColor: "#fecaca",
            color: "#b91c1c",
            background: "#fee2e2",
          }}
        >
          {t(requestTypeLocaleKey(record.requestType))}
        </Tag>
      ),
    },
    {
      title: t("support.requests.table.updateDate"),
      key: "updateDate",
      width: 140,
      sorter: (a, b) =>
        `${a.updateDate} ${a.updateTime}`.localeCompare(
          `${b.updateDate} ${b.updateTime}`,
        ),
      render: (_, record) => (
        <DateTimeCell date={record.updateDate} time={record.updateTime} />
      ),
    },
    {
      title: t("support.requests.table.status"),
      dataIndex: "status",
      width: 130,
      sorter: (a, b) => a.status.localeCompare(b.status),
      render: () => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 999,
            borderColor: "#fde68a",
            color: "#92400e",
            background: "#fef3c7",
          }}
        >
          {t("support.requests.status.underReview")}
        </Tag>
      ),
    },
    {
      title: t("support.requests.table.requestDate"),
      key: "requestDate",
      width: 140,
      sorter: (a, b) =>
        `${a.requestDate} ${a.requestTime}`.localeCompare(
          `${b.requestDate} ${b.requestTime}`,
        ),
      render: (_, record) => (
        <DateTimeCell date={record.requestDate} time={record.requestTime} />
      ),
    },
  ];

  return (
    <RequestsListPage<SupportRequestRow>
      title={t("support.requests.pageTitle")}
      breadcrumbLabel={t("support.requests.breadcrumbView")}
      columns={columns}
      rows={SUPPORT_REQUESTS_MOCK_ROWS}
      rowKey="id"
      scrollX={1120}
      tableId="support-requests"
      listKeyPrefix="support.list"
      headerActions={
        <Space wrap size={8}>
          <SecondaryActionButton icon={<FilterOutlined />}>
            {t("support.list.filterResults")}
          </SecondaryActionButton>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{ background: "#13b8bc" }}
            onClick={() => router.push("/support/requests/add")}
          >
            {t("support.list.addRequest")}
          </Button>
        </Space>
      }
    />
  );
}
