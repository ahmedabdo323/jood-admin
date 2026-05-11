"use client";

import React from "react";
import type { ColumnsType } from "antd/es/table";
import { EyeOutlined } from "@ant-design/icons";
import { CircleIconActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  VOLUNTEER_FORMS_MOCK_ROWS,
  type VolunteerFormRow,
} from "@/lib/requests-pages-mock";
import { useLocale } from "@/providers/locale-provider";

export default function RequestsVolunteerFormsPage() {
  const { t } = useLocale();
  const columns: ColumnsType<VolunteerFormRow> = [
    {
      title: t("requests.volunteerForms.table.fullName"),
      dataIndex: "fullName",
      width: 190,
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: t("requests.volunteerForms.table.birthDate"),
      dataIndex: "birthDate",
      width: 130,
      sorter: (a, b) => a.birthDate.localeCompare(b.birthDate),
    },
    {
      title: t("requests.volunteerForms.table.qualification"),
      dataIndex: "qualification",
      width: 180,
      sorter: (a, b) => a.qualification.localeCompare(b.qualification),
    },
    {
      title: t("requests.volunteerForms.table.organization"),
      dataIndex: "organization",
      width: 170,
      sorter: (a, b) => a.organization.localeCompare(b.organization),
    },
    {
      title: t("requests.volunteerForms.table.email"),
      dataIndex: "email",
      width: 210,
      sorter: (a, b) => a.email.localeCompare(b.email),
    },
    {
      title: t("requests.volunteerForms.table.phone"),
      dataIndex: "phone",
      width: 130,
      sorter: (a, b) => a.phone.localeCompare(b.phone),
    },
    {
      title: t("requests.volunteerForms.table.requestDate"),
      dataIndex: "requestDate",
      width: 130,
      sorter: (a, b) => a.requestDate.localeCompare(b.requestDate),
    },
    {
      title: t("requests.volunteerForms.table.view"),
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
    <RequestsListPage<VolunteerFormRow>
      title={t("requests.volunteerForms.pageTitle")}
      breadcrumbLabel={t("requests.volunteerForms.breadcrumbView")}
      columns={columns}
      rows={VOLUNTEER_FORMS_MOCK_ROWS}
      rowKey="id"
      showCsv
      scrollX={1320}
      tableId="requests-volunteer-forms"
      lockedColumnKeys={["actions"]}
    />
  );
}
