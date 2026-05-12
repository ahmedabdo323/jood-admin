"use client";

import React, { useMemo, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Col,
  Input,
  Row,
  Select,
  Space,
  Typography,
  Upload,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  FileExcelOutlined,
  MenuOutlined,
  PercentageOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { DataTable, SecondaryActionButton } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

interface StorePointsRequestRow {
  id: string;
  date: string;
  associationName: string;
  status: string;
  paymentStatus: string;
  requiredCount: number;
  requiredAmount: string;
}

export function StoreServicePointsPanel() {
  const { t } = useLocale();
  const [requiredCount, setRequiredCount] = useState("0");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const requestedRows = useMemo<StorePointsRequestRow[]>(() => [], []);

  const requiredAmount = Number(requiredCount || 0) * 1;

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return requestedRows.slice(start, start + pageSize);
  }, [requestedRows, page, pageSize]);

  const columns: ColumnsType<StorePointsRequestRow> = [
    {
      title: t("correspondence.storePoints.table.date"),
      dataIndex: "date",
      width: 140,
      sorter: true,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.storePoints.table.associationName"),
      dataIndex: "associationName",
      width: 180,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.storePoints.table.status"),
      dataIndex: "status",
      width: 120,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.storePoints.table.paymentStatus"),
      dataIndex: "paymentStatus",
      width: 140,
      render: (v: string) => v || "—",
    },
    {
      title: t("correspondence.storePoints.table.requiredCount"),
      dataIndex: "requiredCount",
      width: 130,
      render: (v: number) => v ?? "—",
    },
    {
      title: t("correspondence.storePoints.table.requiredAmount"),
      dataIndex: "requiredAmount",
      width: 150,
      render: (v: string) => v || "—",
    },
    {
      title: t("common.delete"),
      key: "delete",
      width: 90,
      render: () => "—",
    },
  ];

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card
            style={{ borderRadius: 12 }}
            styles={{ body: { padding: "18px 20px" } }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <Typography.Text>
                  {t("correspondence.storePoints.balanceLabel")}
                </Typography.Text>
                <Typography.Title level={3} style={{ margin: "4px 0 0" }}>
                  0
                </Typography.Title>
              </div>
              <PercentageOutlined style={{ fontSize: 42, color: "#13b8bc" }} />
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            style={{ borderRadius: 12 }}
            styles={{ body: { padding: "18px 20px" } }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <Typography.Text>
                  {t("correspondence.storePoints.senderLabel")}
                </Typography.Text>
                <Typography.Title level={3} style={{ margin: "4px 0 0" }}>
                  Jood
                </Typography.Title>
              </div>
              <PercentageOutlined style={{ fontSize: 42, color: "#13b8bc" }} />
            </div>
          </Card>
        </Col>
      </Row>

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <Typography.Title level={4} style={{ marginTop: 0 }}>
          {t("correspondence.storePoints.requestTitle")}
        </Typography.Title>

        <Alert
          type="warning"
          showIcon={false}
          style={{ marginBottom: 16, borderRadius: 10 }}
          message={
            <div>
              <div>{t("correspondence.storePoints.bankTransferHint")}</div>
              <strong>SA1505000068203709682000</strong>
            </div>
          }
        />

        <Typography.Text className="space-under-label">
          {t("correspondence.storePoints.requiredCount")}
        </Typography.Text>
        <Row gutter={[12, 12]} align="middle" style={{ marginBottom: 12 }}>
          <Col xs={24} md={12}>
            <Input
              value={requiredCount}
              onChange={(event) =>
                setRequiredCount(event.target.value.replace(/[^\d]/g, ""))
              }
            />
          </Col>
          <Col xs={24} md={12}>
            <Typography.Text>
              {t("correspondence.storePoints.requiredAmount")} {requiredAmount}{" "}
              {t("correspondence.storePoints.currency")}
            </Typography.Text>
          </Col>
        </Row>

        <div style={{ marginBottom: 14 }}>
          <Typography.Text strong style={{ display: "block", marginBottom: 8 }}>
            {t("correspondence.storePoints.transferProof")}
          </Typography.Text>
          <Upload.Dragger
            beforeUpload={() => false}
            maxCount={1}
            showUploadList={false}
            style={{ borderRadius: 10, background: "#fafafa" }}
          >
            <Space direction="vertical" align="center" size={8}>
              <UploadOutlined style={{ fontSize: 28, color: "#8c8c8c" }} />
              <Button size="small">{t("settings.general.upload")}</Button>
            </Space>
          </Upload.Dragger>
        </div>

        <Alert
          type="error"
          showIcon={false}
          style={{ borderRadius: 10, marginBottom: 14 }}
          message={
            <div>
              <strong>{t("correspondence.storePoints.noteTitle")}</strong>
              <div>{t("correspondence.storePoints.noteBody")}</div>
            </div>
          }
        />

        <Button
          type="primary"
          size="large"
          style={{ borderRadius: 999, minWidth: 116 }}
        >
          {t("correspondence.storePoints.submitRequest")}
        </Button>

        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
            <Space wrap size={8}>
              <SecondaryActionButton>CSV</SecondaryActionButton>
              <SecondaryActionButton icon={<FileExcelOutlined />}>
                {t("transfers.exportExcel")}
              </SecondaryActionButton>
            </Space>
          </div>
     

          <DataTable<StorePointsRequestRow>
            noCard
            tableId="correspondence-store-service-points"
            rowKey="id"
            size="middle"
            columns={columns}
            dataSource={pagedRows}
            scroll={{ x: 1000 }}
            pagination={{
              current: page,
              pageSize,
              total: requestedRows.length,
              showSizeChanger: false,
              onChange: (nextPage, nextPageSize) => {
                setPage(nextPage);
                setPageSize(nextPageSize);
              },
            }}
            paginationShowTotal={(total, range) =>
              t("transfers.paginationTotal", {
                from: range[0],
                to: range[1],
                total,
              })
            }
          />
        </div>
      </Card>
    </Space>
  );
}
