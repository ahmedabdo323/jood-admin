"use client";

import React, { useMemo, useState } from "react";
import { Button, Modal, Typography, Input } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EyeOutlined } from "@ant-design/icons";
import { CircleIconActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  PROJECT_REQUESTS_MOCK_ROWS,
  type ProjectRequestRow,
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
      <div style={{ flex: "1 1 320px", maxWidth: 380, minWidth: 0 }}>
        {children}
      </div>
    </div>
  );
}

export default function RequestsProjectsPage() {
  const { t } = useLocale();
  const [detailRow, setDetailRow] = useState<ProjectRequestRow | null>(null);

  const columns: ColumnsType<ProjectRequestRow> = useMemo(
    () => [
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
    <RequestsListPage<ProjectRequestRow>
      title={t("requests.projects.pageTitle")}
      breadcrumbLabel={t("requests.projects.breadcrumbView")}
      columns={columns}
      rows={PROJECT_REQUESTS_MOCK_ROWS}
      rowKey="id"
      scrollX={1180}
      tableId="requests-projects"
      lockedColumnKeys={["actions"]}
      extra={
        <Modal
          title={t("requests.projects.modal.title")}
          open={detailRow != null}
          onCancel={() => setDetailRow(null)}
          footer={null}
          centered
          width={560}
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
              <DetailRow label={t("requests.projects.table.fullName")}>
                <Input
                  readOnly
                  value={detailRow.fullName}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.projects.table.phone")}>
                <Input
                  readOnly
                  value={detailRow.phone}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.projects.table.city")}>
                <Input
                  readOnly
                  value={detailRow.city}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.projects.table.projectDomain")}>
                <Input
                  readOnly
                  value={detailRow.projectDomain}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.projects.table.projectValue")}>
                <Input
                  readOnly
                  value={String(detailRow.projectValue)}
                  style={{ ...readOnlySurface }}
                />
              </DetailRow>
              <DetailRow label={t("requests.projects.table.projectDuration")}>
                <Input.TextArea
                  readOnly
                  value={detailRow.projectDuration}
                  rows={3}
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
