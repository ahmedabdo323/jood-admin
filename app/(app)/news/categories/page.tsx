"use client";

import React, { useMemo, useState } from "react";
import {
  App,
  Button,
  Card,
  Form,
  Input,
  Modal,
  Space,
  Tabs,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  DeleteOutlined,
  EditOutlined,
  PauseOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { CircleIconActionButton, DataTable } from "@/components/table";
import {
  buildNewsCategoryRows,
  type NewsCategoryRow,
} from "@/lib/news-categories-mock";
import { useLocale } from "@/providers/locale-provider";

type CategoryLang = "ar" | "en" | "fr";

type CategoryFormValues = {
  titles: Record<CategoryLang, string>;
};

const emptyCategoryTitles: CategoryFormValues["titles"] = {
  ar: "",
  en: "",
  fr: "",
};

export default function NewsCategoriesPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm<CategoryFormValues>();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState<NewsCategoryRow[]>(() =>
    buildNewsCategoryRows(),
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<NewsCategoryRow | null>(null);
  const [activeLang, setActiveLang] = useState<CategoryLang>("ar");

  const langTabs = useMemo(
    () => [
      { key: "ar", label: `${t("news.form.lang.ar")} 🇸🇦` },
      { key: "en", label: `${t("news.form.lang.en")} 🇺🇸` },
      { key: "fr", label: `${t("news.form.lang.fr")} 🇫🇷` },
    ],
    [t],
  );

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  }, [rows, page, pageSize]);

  const openCategoryModal = (category?: NewsCategoryRow) => {
    setEditingCategory(category ?? null);
    setActiveLang("ar");
    form.setFieldsValue({
      titles: category
        ? { ...emptyCategoryTitles, ar: category.title }
        : emptyCategoryTitles,
    });
    setModalOpen(true);
  };

  const closeCategoryModal = () => {
    setModalOpen(false);
    setEditingCategory(null);
    form.resetFields();
  };

  const handleSaveCategory = (values: CategoryFormValues) => {
    const title = values.titles.ar.trim();

    if (editingCategory) {
      setRows((currentRows) =>
        currentRows.map((row) =>
          row.id === editingCategory.id ? { ...row, title } : row,
        ),
      );
    } else {
      setRows((currentRows) => [
        {
          id: `${Date.now()}`,
          title,
          status: "active",
        },
        ...currentRows,
      ]);
      setPage(1);
    }

    message.success(t("common.save"));
    closeCategoryModal();
  };

  const columns: ColumnsType<NewsCategoryRow> = [
    {
      title: t("news.categories.table.title"),
      dataIndex: "title",
      width: 380,
    },
    {
      title: t("common.status"),
      dataIndex: "status",
      width: 170,
      render: (status: NewsCategoryRow["status"]) => (
        <Tag
          style={{
            margin: 0,
            borderRadius: 8,
            borderColor: status === "active" ? "#bbf7d0" : "#fecaca",
            color: status === "active" ? "#15803d" : "#b91c1c",
            background: status === "active" ? "#f0fdf4" : "#fef2f2",
            paddingInline: 10,
          }}
        >
          {status === "active"
            ? t("news.status.active")
            : t("news.status.inactive")}
        </Tag>
      ),
    },
    {
      title: t("news.table.options"),
      key: "actions",
      width: 170,
      render: (_value, record) => (
        <Space size={8}>
          <CircleIconActionButton
            icon={<DeleteOutlined />}
            color="#e11d48"
            title={t("common.delete")}
          />
          <CircleIconActionButton
            icon={<PauseOutlined />}
            color="#ca8a04"
            title={t("news.actions.toggle")}
          />
          <CircleIconActionButton
            icon={<EditOutlined />}
            color="#13b8bc"
            title={t("common.edit")}
            onClick={() => openCategoryModal(record)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.newsCategories")}
        items={[
          { label: t("sidebar.news"), href: "/news" },
          { label: t("sidebar.newsCategories") },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t("sidebar.newsCategories")}
          </Typography.Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{
              background: "#1d6fd8",
              borderColor: "#1d6fd8",
              minWidth: 98,
            }}
            onClick={() => openCategoryModal()}
          >
            {t("common.add")}
          </Button>
        </div>

        <DataTable<NewsCategoryRow>
          noCard
          tableId="news-categories"
          lockedColumnKeys={["actions"]}
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={pagedRows}
          scroll={{ x: 860 }}
          pagination={{
            current: page,
            pageSize,
            total: rows.length,
            showSizeChanger: false,
            onChange: (nextPage, nextPageSize) => {
              setPage(nextPage);
              setPageSize(nextPageSize);
            },
          }}
          paginationShowTotal={(total, range) =>
            t("news.paginationTotal", {
              from: range[0],
              to: range[1],
              total,
            })
          }
        />
      </Card>

      <Modal
        title={t("news.categories.modalTitle")}
        open={modalOpen}
        onCancel={closeCategoryModal}
        footer={null}
        centered
        width={750}
        styles={{
          header: {
            borderBottom: "1px solid #f0f0f0",
            marginBottom: 0,
            padding: "24px 28px",
          },
          body: {
            padding: "26px 28px",
          },
          content: {
            borderRadius: 4,
            padding: 0,
          },
        }}
      >
        <Form<CategoryFormValues>
          form={form}
          initialValues={{ titles: emptyCategoryTitles }}
          onFinish={handleSaveCategory}
        >
          <Tabs
            activeKey={activeLang}
            onChange={(key) => setActiveLang(key as CategoryLang)}
            items={langTabs}
            style={{ marginBottom: 24 }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 24,
              marginBottom: 28,
            }}
          >
            <Typography.Text strong type="secondary" style={{ paddingTop: 10 }}>
              {t("news.form.title")}
            </Typography.Text>

            <div style={{ flex: "0 1 500px" }}>
              {(["ar", "en", "fr"] as CategoryLang[]).map((lang) => (
                <Form.Item
                  key={lang}
                  name={["titles", lang]}
                  style={{
                    display: activeLang === lang ? "block" : "none",
                    marginBottom: 0,
                  }}
                  rules={
                    lang === "ar"
                      ? [
                          {
                            required: true,
                            whitespace: true,
                            message: t("news.form.fieldRequired"),
                          },
                        ]
                      : []
                  }
                >
                  <Input
                    size="large"
                    style={{ height: 68, borderRadius: 12 }}
                  />
                </Form.Item>
              ))}
            </div>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            style={{
              minWidth: 176,
              height: 66,
              borderRadius: 32,
              background: "#1d6fd8",
              borderColor: "#1d6fd8",
              fontWeight: 700,
            }}
          >
            {t("common.save")}
          </Button>
        </Form>
      </Modal>
    </div>
  );
}
