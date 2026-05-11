"use client";

import React, { useMemo, useState } from "react";
import { Button, Dropdown, Space, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { ExportOutlined, MenuOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import "dayjs/locale/ar";
import { CurrencySAR } from "@/components/icons/CurrencySAR";
import { DataTable } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";
import {
  getProjectDonationsByProjectId,
  type ProjectDonationRow,
} from "@/lib/current-projects-mock";

const tealMenuBtn: React.CSSProperties = {
  width: 40,
  height: 40,
  minWidth: 40,
  padding: 0,
  borderRadius: 8,
  background: "#00838f",
  borderColor: "#00838f",
  color: "#fff",
};

const secondaryBtnStyle: React.CSSProperties = {
  borderColor: "#b2ebf2",
  color: "#00838f",
  background: "#e0f7fa",
};

function formatDonationDate(iso: string, locale: "en" | "ar") {
  const d = dayjs(iso);
  return locale === "ar"
    ? d.locale("ar").format("hh:mm A DD/MM/YYYY")
    : d.format("hh:mm A DD/MM/YYYY");
}

function paymentMethodLabel(
  t: (k: string) => string,
  key: ProjectDonationRow["payment_method_key"],
) {
  if (key === "credit_card")
    return t("projects.current.donations.paymentMethodCreditCard");
  return key;
}

export function ProjectDonationsSection({ projectId }: { projectId: string }) {
  const { t, locale } = useLocale();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allRows = useMemo(
    () => getProjectDonationsByProjectId(projectId),
    [projectId],
  );

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const columns: ColumnsType<ProjectDonationRow> = useMemo(
    () => [
      {
        title: t("projects.current.donations.transactionId"),
        dataIndex: "transaction_id",
        key: "transaction_id",
        width: 280,
        ellipsis: true,
      },
      {
        title: t("projects.current.donations.type"),
        dataIndex: "category",
        key: "category",
        width: 120,
        sorter: (a, b) => a.category.localeCompare(b.category, "ar"),
      },
      {
        title: t("projects.current.donations.shares"),
        dataIndex: "shares",
        key: "shares",
        width: 110,
        sorter: (a, b) => a.shares - b.shares,
      },
      {
        title: t("projects.current.donations.donorName"),
        dataIndex: "donor_name",
        key: "donor_name",
        width: 200,
        ellipsis: true,
        sorter: (a, b) => a.donor_name.localeCompare(b.donor_name, "ar"),
      },
      {
        title: t("projects.current.donations.phone"),
        dataIndex: "phone",
        key: "phone",
        width: 150,
      },
      {
        title: t("projects.current.donations.amount"),
        dataIndex: "amount",
        key: "amount",
        width: 130,
        render: (amount: number) => (
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <Typography.Text>
              {amount.toLocaleString(locale === "ar" ? "ar-SA" : "en-US")}
            </Typography.Text>
            <CurrencySAR size={14} style={{ color: "rgba(0,0,0,0.45)" }} />
          </span>
        ),
      },
      {
        title: t("projects.current.donations.paymentMethod"),
        dataIndex: "payment_method_key",
        key: "payment_method_key",
        width: 150,
        render: (key: ProjectDonationRow["payment_method_key"]) =>
          paymentMethodLabel(t, key),
      },
      {
        title: t("projects.current.donations.date"),
        dataIndex: "created_at",
        key: "created_at",
        width: 170,
        render: (iso: string) => formatDonationDate(iso, locale),
      },
      {
        title: t("projects.current.donations.receipt"),
        key: "receipt",
        width: 130,
        render: (_: unknown, row) => (
          <Typography.Link
            href={row.receipt_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("projects.current.donations.receipt")}
          </Typography.Link>
        ),
      },
    ],
    [t, locale],
  );

  const columnMenu = (
    <div style={{ padding: 8, minWidth: 160 }}>
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
        {t("common.actions")}
      </Typography.Text>
    </div>
  );

  const headerExtra = (
    <Space wrap size={8}>
      <Dropdown
        dropdownRender={() => columnMenu}
        trigger={["click"]}
        placement="bottomLeft"
      >
        <Button icon={<MenuOutlined />} style={tealMenuBtn} />
      </Dropdown>
      <Button icon={<ExportOutlined />} style={secondaryBtnStyle}>
        {t("projects.current.donations.exportExcel")}
      </Button>
    </Space>
  );

  return (
    <DataTable<ProjectDonationRow>
      tableId="project-donations"
      cardClassName="project-donations-section"
      cardStyle={{ borderRadius: 12 }}
      tableClassName="project-donations-table"
      title={t("projects.current.detailSectionDonations")}
      headerExtra={headerExtra}
      columns={columns}
      dataSource={pagedData}
      rowKey="id"
      scroll={{ x: 1200 }}
      pagination={{
        current: page,
        pageSize,
        total: allRows.length,
        showSizeChanger: true,
        pageSizeOptions: [10, 25, 50],
        onChange: (p, ps) => {
          setPage(p);
          setPageSize(ps);
        },
      }}
    />
  );
}
