"use client";

import React, { useMemo, useState } from "react";
import {
  App,
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  Modal,
  Space,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  CircleIconActionButton,
  DataTable,
  SecondaryActionButton,
} from "@/components/table";
import {
  COMPLAINTS_MOCK_ROWS,
  type ComplaintRow,
} from "@/lib/requests-complaints-mock";
import { useLocale } from "@/providers/locale-provider";

const readOnlySurface: React.CSSProperties = {
  backgroundColor: "#f5f5f5",
  borderRadius: 8,
};

type DetailFormValues = {
  notifyDonor: boolean;
  reply: string;
};

export default function RequestsComplaintsPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm<DetailFormValues>();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [detailRow, setDetailRow] = useState<ComplaintRow | null>(null);

  const allRows = useMemo(() => COMPLAINTS_MOCK_ROWS, []);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allRows.slice(start, start + pageSize);
  }, [allRows, page, pageSize]);

  const openDetail = (row: ComplaintRow) => {
    setDetailRow(row);
    form.setFieldsValue({ notifyDonor: false, reply: "" });
  };

  const closeDetail = () => {
    setDetailRow(null);
    form.resetFields();
  };

  const messageTypeLabel = (row: ComplaintRow) =>
    row.messageType === "complaint"
      ? t("requests.complaints.type.complaint")
      : t("requests.complaints.type.suggestion");

  const handleStatus = (kind: "underStudy" | "closed") => {
    if (kind === "underStudy") {
      message.success(t("requests.complaints.modal.markedUnderStudy"));
    } else {
      message.success(t("requests.complaints.modal.markedClosed"));
    }
    closeDetail();
  };

  const columns: ColumnsType<ComplaintRow> = [
    {
      title: t("requests.complaints.table.messageNumber"),
      dataIndex: "messageNumber",
      width: 140,
      sorter: (a, b) => a.messageNumber.localeCompare(b.messageNumber),
    },
    {
      title: t("requests.complaints.table.mobile"),
      dataIndex: "mobile",
      width: 140,
      sorter: (a, b) => a.mobile.localeCompare(b.mobile),
    },
    {
      title: t("requests.complaints.table.messageType"),
      dataIndex: "messageType",
      width: 120,
      sorter: (a, b) => a.messageType.localeCompare(b.messageType),
      render: (_: unknown, record) => messageTypeLabel(record),
    },
    {
      title: t("requests.complaints.table.title"),
      dataIndex: "title",
      ellipsis: true,
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: t("requests.complaints.table.sendDate"),
      dataIndex: "sendDate",
      width: 170,
      sorter: (a, b) => a.sendDate.localeCompare(b.sendDate),
    },
    {
      title: t("requests.complaints.table.status"),
      dataIndex: "status",
      width: 100,
      sorter: (a, b) => a.status.localeCompare(b.status),
      render: () => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 999,
            borderColor: "#b2ebf2",
            color: "#006064",
            background: "#e0f7fa",
          }}
        >
          {t("requests.complaints.status.new")}
        </Tag>
      ),
    },
    {
      title: t("requests.complaints.table.options"),
      key: "actions",
      width: 88,
      render: (_: unknown, record) => (
        <CircleIconActionButton
          icon={<EditOutlined />}
          color="#13b8bc"
          title={t("common.edit")}
          onClick={() => openDetail(record)}
        />
      ),
    },
  ];

  const bodyText = detailRow ? (detailRow.content ?? detailRow.title) : "";
  const ticket = detailRow?.ticketNumber ?? "";
  const imageUrl = detailRow?.imageUrl;

  return (
    <div>
      <PageBreadcrumb
        title={t("requests.complaints.pageTitle")}
        items={[{ label: t("requests.complaints.breadcrumbView") }]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("requests.complaints.pageTitle")}
          </Typography.Title>
          <SecondaryActionButton>
            {t("requests.list.exportExcel")}
          </SecondaryActionButton>
        </div>

        <DataTable<ComplaintRow>
          noCard
          tableId="requests-complaints"
          lockedColumnKeys={["actions"]}
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 1100 }}
          pagination={{
            current: page,
            pageSize,
            total: allRows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setPage(nextPage);
              setPageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(tot, range) =>
            t("requests.list.paginationTotal", {
              from: range[0],
              to: range[1],
              total: tot,
            })
          }
        />
      </Card>

      <Modal
        title={t("requests.complaints.modal.title")}
        open={detailRow != null}
        onCancel={closeDetail}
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
          <Form<DetailFormValues>
            form={form}
            layout="vertical"
            requiredMark={false}
          >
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
                {t("requests.complaints.table.messageNumber")}
              </Typography.Text>
              <Input
                readOnly
                value={ticket}
                style={{ ...readOnlySurface, flex: "1 1 320px", maxWidth: 360 }}
              />
            </div>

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
                {t("requests.complaints.table.mobile")}
              </Typography.Text>
              <Input
                readOnly
                value={detailRow.mobile}
                style={{ ...readOnlySurface, flex: "1 1 320px", maxWidth: 360 }}
              />
            </div>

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
                {t("requests.complaints.table.messageType")}
              </Typography.Text>
              <Input
                readOnly
                value={messageTypeLabel(detailRow)}
                style={{ ...readOnlySurface, flex: "1 1 320px", maxWidth: 360 }}
              />
            </div>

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
                {t("requests.complaints.table.title")}
              </Typography.Text>
              <Input
                readOnly
                value={detailRow.title}
                style={{ ...readOnlySurface, flex: "1 1 320px", maxWidth: 360 }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                marginBottom: 14,
              }}
            >
              <Typography.Text style={{ flex: 1 }}>
                {t("requests.complaints.modal.sendToDonorWithReply")}
              </Typography.Text>
              <Form.Item name="notifyDonor" valuePropName="checked" noStyle>
                <Checkbox />
              </Form.Item>
            </div>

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
                {t("requests.complaints.modal.messageContent")}
              </Typography.Text>
              <Input.TextArea
                readOnly
                autoSize={{ minRows: 3, maxRows: 8 }}
                value={bodyText}
                style={{ ...readOnlySurface, flex: "1 1 320px", maxWidth: 360 }}
              />
            </div>

            <Form.Item
              name="reply"
              label={t("requests.complaints.modal.reply")}
              style={{ marginBottom: imageUrl ? 14 : 20 }}
            >
              <Input.TextArea
                rows={4}
                placeholder=""
                style={{ borderRadius: 8 }}
              />
            </Form.Item>

            {imageUrl ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 16,
                  marginBottom: 20,
                }}
              >
                <Typography.Text style={{ paddingTop: 8, flexShrink: 0 }}>
                  {t("requests.complaints.modal.image")}
                </Typography.Text>
                <div style={{ flex: "1 1 320px", maxWidth: 360 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt=""
                    style={{
                      maxWidth: "100%",
                      height: "auto",
                      borderRadius: 8,
                      display: "block",
                    }}
                  />
                </div>
              </div>
            ) : null}

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 12,
                paddingTop: 8,
                borderTop: "1px solid #f0f0f0",
              }}
            >
              <Button
                type="primary"
                size="large"
                style={{
                  minWidth: 140,
                  borderRadius: 24,
                  background: "#1d6fd8",
                  borderColor: "#1d6fd8",
                }}
                onClick={() => handleStatus("underStudy")}
              >
                {t("requests.complaints.modal.underStudy")}
              </Button>
              <Button
                danger
                type="primary"
                size="large"
                style={{ minWidth: 120, borderRadius: 24 }}
                onClick={() => handleStatus("closed")}
              >
                {t("requests.complaints.modal.closed")}
              </Button>
            </div>
          </Form>
        ) : null}
      </Modal>
    </div>
  );
}
