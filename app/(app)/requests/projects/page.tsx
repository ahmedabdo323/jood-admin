"use client";

import React from "react";
import type { ColumnsType } from "antd/es/table";
import { EyeOutlined } from "@ant-design/icons";
import { CircleIconActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  PROJECT_REQUESTS_MOCK_ROWS,
  type ProjectRequestRow,
} from "@/lib/requests-pages-mock";
import { useLocale } from "@/providers/locale-provider";

export default function RequestsProjectsPage() {
  const { t } = useLocale();
  const columns: ColumnsType<ProjectRequestRow> = [
    {
      title: t("requests.projects.table.fullName"),
      dataIndex: "fullName",
      width: 180,
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: t("requests.projects.table.phone"),
      dataIndex: "phone",
      width: 140,
      sorter: (a, b) => a.phone.localeCompare(b.phone),
    },
    {
      title: t("requests.projects.table.city"),
      dataIndex: "city",
      width: 120,
      sorter: (a, b) => a.city.localeCompare(b.city),
    },
    {
      title: t("requests.projects.table.projectDomain"),
      dataIndex: "projectDomain",
      width: 150,
      sorter: (a, b) => a.projectDomain.localeCompare(b.projectDomain),
    },
    {
      title: t("requests.projects.table.projectValue"),
      dataIndex: "projectValue",
      width: 120,
      sorter: (a, b) => a.projectValue - b.projectValue,
    },
    {
      title: t("requests.projects.table.projectDuration"),
      dataIndex: "projectDuration",
      width: 120,
      sorter: (a, b) => a.projectDuration.localeCompare(b.projectDuration),
    },
    {
      title: t("requests.projects.table.requestDate"),
      dataIndex: "requestDate",
      width: 130,
      sorter: (a, b) => a.requestDate.localeCompare(b.requestDate),
    },
    {
      title: t("requests.projects.table.view"),
      key: "actions",
      width: 86,
      render: () => (
        <CircleIconActionButton
          icon={<EyeOutlined />}
          color="#7f8cfa"
          title={t("requests.list.view")}
        />
      ),
    },
  ];

  return (
    <RequestsListPage<ProjectRequestRow>
      title={t("requests.projects.pageTitle")}
      breadcrumbLabel={t("requests.projects.breadcrumbView")}
      columns={columns}
      rows={PROJECT_REQUESTS_MOCK_ROWS}
      rowKey="id"
      scrollX={1180}
      tableId="requests-projects"
      lockedColumnKeys={["actions"]}
    />
  );
}
