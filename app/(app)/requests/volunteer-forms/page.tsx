"use client";

import React, { useMemo, useState } from "react";
import { Button, Input, Modal, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EyeOutlined } from "@ant-design/icons";
import { CircleIconActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  VOLUNTEER_FORMS_MOCK_ROWS,
  type VolunteerFormRow,
} from "@/lib/requests-pages-mock";
import { useLocale } from "@/providers/locale-provider";

const readOnlySurface: React.CSSProperties = {
  backgroundColor: "#f5f5f5",
  borderRadius: 8,
};

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 14,
      }}
    >
      <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
        {label}
      </Typography.Text>
      <div style={{ flex: "1 1 320px", maxWidth: 420, minWidth: 0 }}>
        {children}
      </div>
    </div>
  );
}

export default function RequestsVolunteerFormsPage() {
  const { t } = useLocale();
  const [detailRow, setDetailRow] = useState<VolunteerFormRow | null>(null);

  const columns: ColumnsType<VolunteerFormRow> = useMemo(
    () => [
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
        render: (_: unknown, record) => (
          <CircleIconActionButton
            icon={<EyeOutlined />}
            color="#7f8cfa"
            title={t("requests.list.view")}
            onClick={() => setDetailRow(record)}
          />
        ),
      },
    ],
    [t],
  );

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
      extra={
        <Modal
          title={t("requests.volunteerForms.modal.title")}
          open={detailRow != null}
          onCancel={() => setDetailRow(null)}
          footer={null}
          centered
          width={640}
          destroyOnClose
          styles={{
            header: {
              borderBottom: "1px solid #f0f0f0",
              marginBottom: 0,
              padding: "16px 20px",
            },
            body: { padding: "20px 20px 8px" },
            content: { borderRadius: 12, padding: 0 },
          }}
        >
          {detailRow ? (
            <>
              <DetailRow label={t("requests.volunteerForms.table.fullName")}>
                <Input
                  readOnly
                  value={detailRow.fullName}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.volunteerForms.table.birthDate")}>
                <Input
                  readOnly
                  value={detailRow.birthDate}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow
                label={t("requests.volunteerForms.table.qualification")}
              >
                <Input
                  readOnly
                  value={detailRow.qualification}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow
                label={t("requests.volunteerForms.table.organization")}
              >
                <Input
                  readOnly
                  value={detailRow.organization}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.volunteerForms.table.email")}>
                <Input
                  readOnly
                  value={detailRow.email}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.volunteerForms.table.phone")}>
                <Input
                  readOnly
                  value={detailRow.phone}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow
                label={t("requests.volunteerForms.modal.previousVolunteer")}
              >
                <Typography.Text style={{ paddingTop: 8, display: "block" }}>
                  {detailRow.previousVolunteer
                    ? t("common.yes")
                    : t("common.no")}
                </Typography.Text>
              </DetailRow>
              <DetailRow
                label={t("requests.volunteerForms.modal.otherInterests")}
              >
                <Input.TextArea
                  readOnly
                  value={detailRow.otherInterests ?? ""}
                  rows={4}
                  style={{
                    ...readOnlySurface,
                    resize: "vertical",
                  }}
                />
              </DetailRow>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  paddingTop: 12,
                  borderTop: "1px solid #f0f0f0",
                }}
              >
                <Button
                  size="large"
                  onClick={() => setDetailRow(null)}
                  style={{
                    minWidth: 120,
                    borderRadius: 24,
                    background: "#f0f0f0",
                    borderColor: "#d9d9d9",
                    color: "rgba(0,0,0,0.88)",
                  }}
                >
                  {t("common.close")}
                </Button>
              </div>
            </>
          ) : null}
        </Modal>
      }
    />
  );
}
