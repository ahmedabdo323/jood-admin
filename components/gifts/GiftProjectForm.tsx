"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  Checkbox,
  Col,
  Collapse,
  DatePicker,
  Divider,
  Form,
  Input,
  InputNumber,
  Radio,
  Row,
  Segmented,
  Space,
  Table,
  Typography,
  Upload,
} from "antd";
import {
  DeleteOutlined,
  PlusOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import type { FormInstance } from "antd/es/form";
import type { ColumnsType } from "antd/es/table";
import type { UploadFile } from "antd/es/upload/interface";
import type { Dayjs } from "dayjs";
import { MaintenanceRichText } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";
import type { GiftRow } from "@/lib/gifts-mock";

type Lang = "ar" | "en" | "fr";

export type GiftCategoryFormRow = {
  category_name: string;
  amount: number;
  sort_order: number;
  horizontal_image?: UploadFile[];
  gift_image?: UploadFile[];
};

export type GiftProjectFormValues = {
  translations: Record<
    Lang,
    {
      gift_name: string;
      title_on_platform: string;
      gift_brief: string;
      gift_details: string;
    }
  >;
  main_image?: UploadFile[];
  category: string;
  gift_categories: GiftCategoryFormRow[];
  default_category_index: number;
  gift_public_base: string;
  start_date?: Dayjs;
  end_date?: Dayjs;
  required_amount: string;
  minimum_donation: number;
  fixed_donation_amounts: number;
  show_on_home_page: boolean;
  copy_gift: boolean;
  show_progress_indicator: boolean;
  hide_from_store: boolean;
  seo_title: string;
  seo_keywords: string;
  seo_description: string;
  custom_link: string;
};

const normFile = (e: { fileList?: UploadFile[] } | UploadFile[]) => {
  if (Array.isArray(e)) return e;
  return e?.fileList ?? [];
};

export function buildDefaultGiftFormValues(): GiftProjectFormValues {
  return {
    translations: {
      ar: {
        gift_name: "",
        title_on_platform: "",
        gift_brief: "",
        gift_details: "",
      },
      en: {
        gift_name: "",
        title_on_platform: "",
        gift_brief: "",
        gift_details: "",
      },
      fr: {
        gift_name: "",
        title_on_platform: "",
        gift_brief: "",
        gift_details: "",
      },
    },
    main_image: [],
    category: "",
    gift_categories: [
      {
        category_name: "",
        amount: 0,
        sort_order: 0,
        horizontal_image: [],
        gift_image: [],
      },
    ],
    default_category_index: 0,
    gift_public_base: "https://2030.jood.fund/g/0",
    required_amount: "",
    minimum_donation: 0,
    fixed_donation_amounts: 0,
    show_on_home_page: false,
    copy_gift: false,
    show_progress_indicator: false,
    hide_from_store: false,
    seo_title: "",
    seo_keywords: "",
    seo_description: "",
    custom_link: "",
  };
}

export function giftRowToFormValues(gift: GiftRow): GiftProjectFormValues {
  const base = buildDefaultGiftFormValues();
  return {
    ...base,
    translations: {
      ar: {
        gift_name: gift.name,
        title_on_platform: gift.name,
        gift_brief: "",
        gift_details: "",
      },
      en: {
        gift_name: "",
        title_on_platform: "",
        gift_brief: "",
        gift_details: "",
      },
      fr: {
        gift_name: "",
        title_on_platform: "",
        gift_brief: "",
        gift_details: "",
      },
    },
    category: gift.categories,
    gift_categories: [
      {
        category_name: gift.categories,
        amount: gift.requiredAmount,
        sort_order: 0,
        horizontal_image: [],
        gift_image: [],
      },
    ],
    default_category_index: 0,
    required_amount: String(gift.requiredAmount),
  };
}

type GiftProjectFormProps = {
  form?: FormInstance<GiftProjectFormValues>;
  initialValues?: Partial<GiftProjectFormValues>;
  onFinish: (values: GiftProjectFormValues) => void | Promise<void>;
  submitLabelKey?: string;
};

export function GiftProjectForm({
  form: formProp,
  initialValues,
  onFinish,
  submitLabelKey = "gifts.form.saveGift",
}: GiftProjectFormProps) {
  const { t } = useLocale();
  const [internalForm] = Form.useForm<GiftProjectFormValues>();
  const form = formProp ?? internalForm;
  const [infoLang, setInfoLang] = useState<Lang>("ar");
  const [contentLang, setContentLang] = useState<Lang>("ar");

  const mergedInitial = useMemo(
    () => ({ ...buildDefaultGiftFormValues(), ...initialValues }),
    [initialValues],
  );

  const giftPublicBase = Form.useWatch("gift_public_base", form);
  const customLink = Form.useWatch("custom_link", form);

  const previewUrl = useMemo(() => {
    const base = (giftPublicBase || "").replace(/\/$/, "");
    const slug = customLink?.trim();
    if (!base) return "";
    if (!slug) return base;
    return `${base}/${slug.replace(/^\//, "")}`;
  }, [giftPublicBase, customLink]);

  const langSegOptions = useMemo(
    () => [
      { label: t("projects.create.lang.ar"), value: "ar" as const },
      { label: t("projects.create.lang.en"), value: "en" as const },
      { label: t("projects.create.lang.fr"), value: "fr" as const },
    ],
    [t],
  );

  const defaultCategoryIndex =
    Form.useWatch("default_category_index", form) ?? 0;

  return (
    <Form<GiftProjectFormValues>
      form={form}
      layout="vertical"
      scrollToFirstError
      initialValues={mergedInitial}
      onFinish={onFinish}
    >
      <Collapse
        accordion
        defaultActiveKey="general"
        style={{
          marginBottom: 16,
          borderRadius: 12,
          overflow: "hidden",
          background: "var(--ant-color-bg-container, #fff)",
        }}
        items={[
          {
            key: "general",
            label: t("gifts.form.sectionGeneral"),
            children: (
              <Space
                direction="vertical"
                size="large"
                style={{ width: "100%" }}
              >
                <div>
                  <Typography.Text
                    type="secondary"
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    {t("projects.create.lang.ar")} /{" "}
                    {t("projects.create.lang.en")} /{" "}
                    {t("projects.create.lang.fr")}
                  </Typography.Text>
                  <Segmented
                    options={langSegOptions}
                    value={infoLang}
                    onChange={(v) => setInfoLang(v as Lang)}
                  />
                </div>

                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("gifts.form.giftName")}
                      name={["translations", infoLang, "gift_name"]}
                      rules={
                        infoLang === "ar"
                          ? [
                              {
                                required: true,
                                message: t("projects.create.fieldRequired"),
                              },
                            ]
                          : []
                      }
                    >
                      <Input />
                    </Form.Item>
                    <Form.Item
                      label={t("gifts.form.titleOnPlatform")}
                      name={["translations", infoLang, "title_on_platform"]}
                      rules={
                        infoLang === "ar"
                          ? [
                              {
                                required: true,
                                message: t("projects.create.fieldRequired"),
                              },
                            ]
                          : []
                      }
                    >
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("gifts.form.mainImage")}
                      name="main_image"
                      valuePropName="fileList"
                      getValueFromEvent={normFile}
                    >
                      <Upload
                        listType="picture-card"
                        maxCount={1}
                        beforeUpload={() => false}
                      >
                        <div>
                          <UploadOutlined />
                          <div style={{ marginTop: 8 }}>
                            {t("gifts.form.upload")}
                          </div>
                        </div>
                      </Upload>
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item label={t("gifts.form.category")} name="category">
                  <Input />
                </Form.Item>

                <Divider style={{ margin: "8px 0" }} />

                <div>
                  <Typography.Text
                    type="secondary"
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    {t("gifts.form.giftBrief")} / {t("gifts.form.giftDetails")}
                  </Typography.Text>
                  <Segmented
                    options={langSegOptions}
                    value={contentLang}
                    onChange={(v) => setContentLang(v as Lang)}
                  />
                </div>

                <Form.Item
                  label={t("gifts.form.giftBrief")}
                  name={["translations", contentLang, "gift_brief"]}
                >
                  <Input.TextArea rows={4} />
                </Form.Item>
                <Form.Item
                  label={t("gifts.form.giftDetails")}
                  name={["translations", contentLang, "gift_details"]}
                  getValueFromEvent={(html: string) => html}
                >
                  <MaintenanceRichText />
                </Form.Item>

                <Typography.Title
                  level={5}
                  style={{ marginTop: 8, marginBottom: 0 }}
                >
                  {t("gifts.form.giftCategories")}
                </Typography.Title>

                <Form.List name="gift_categories">
                  {(fields, { add, remove }) => {
                    const columns: ColumnsType<(typeof fields)[number]> = [
                      {
                        title: t("gifts.form.categoryNameCol"),
                        key: "name",
                        width: 180,
                        render: (_, field) => (
                          <Form.Item
                            name={[field.name, "category_name"]}
                            style={{ marginBottom: 0 }}
                          >
                            <Input />
                          </Form.Item>
                        ),
                      },
                      {
                        title: t("gifts.form.amountCol"),
                        key: "amount",
                        width: 120,
                        render: (_, field) => (
                          <Form.Item
                            name={[field.name, "amount"]}
                            style={{ marginBottom: 0 }}
                          >
                            <InputNumber min={0} style={{ width: "100%" }} />
                          </Form.Item>
                        ),
                      },
                      {
                        title: t("gifts.form.orderCol"),
                        key: "order",
                        width: 100,
                        render: (_, field) => (
                          <Form.Item
                            name={[field.name, "sort_order"]}
                            style={{ marginBottom: 0 }}
                          >
                            <InputNumber min={0} style={{ width: "100%" }} />
                          </Form.Item>
                        ),
                      },
                      {
                        title: t("gifts.form.horizontalImageCol"),
                        key: "hi",
                        width: 140,
                        render: (_, field) => (
                          <Form.Item
                            name={[field.name, "horizontal_image"]}
                            valuePropName="fileList"
                            getValueFromEvent={normFile}
                            style={{ marginBottom: 0 }}
                          >
                            <Upload maxCount={1} beforeUpload={() => false}>
                              <Button size="small" icon={<UploadOutlined />}>
                                {t("gifts.form.upload")}
                              </Button>
                            </Upload>
                          </Form.Item>
                        ),
                      },
                      {
                        title: t("gifts.form.giftImageCol"),
                        key: "gi",
                        width: 140,
                        render: (_, field) => (
                          <Form.Item
                            name={[field.name, "gift_image"]}
                            valuePropName="fileList"
                            getValueFromEvent={normFile}
                            style={{ marginBottom: 0 }}
                          >
                            <Upload maxCount={1} beforeUpload={() => false}>
                              <Button size="small" icon={<UploadOutlined />}>
                                {t("gifts.form.upload")}
                              </Button>
                            </Upload>
                          </Form.Item>
                        ),
                      },
                      {
                        title: t("gifts.form.defaultTypeCol"),
                        key: "def",
                        width: 90,
                        render: (_, field) => (
                          <Radio
                            checked={defaultCategoryIndex === field.name}
                            onChange={() =>
                              form.setFieldValue(
                                "default_category_index",
                                field.name,
                              )
                            }
                          />
                        ),
                      },
                      {
                        title: t("common.actions"),
                        key: "act",
                        width: 88,
                        render: (_, field) => (
                          <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            disabled={fields.length <= 1}
                            onClick={() => {
                              remove(field.name);
                              if (defaultCategoryIndex === field.name) {
                                form.setFieldValue("default_category_index", 0);
                              }
                            }}
                          />
                        ),
                      },
                    ];

                    return (
                      <Space
                        direction="vertical"
                        style={{ width: "100%" }}
                        size={12}
                      >
                        <Table
                          size="small"
                          pagination={false}
                          rowKey="key"
                          dataSource={fields}
                          columns={columns}
                          scroll={{ x: 900 }}
                        />
                        <Button
                          type="primary"
                          icon={<PlusOutlined />}
                          onClick={() =>
                            add({
                              category_name: "",
                              amount: 0,
                              sort_order: fields.length,
                              horizontal_image: [],
                              gift_image: [],
                            })
                          }
                        >
                          {t("gifts.form.addRow")}
                        </Button>
                      </Space>
                    );
                  }}
                </Form.List>
              </Space>
            ),
          },
          {
            key: "settings",
            label: t("gifts.form.sectionSettings"),
            children: (
              <Space
                direction="vertical"
                size="large"
                style={{ width: "100%" }}
              >
                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("gifts.form.startDate")}
                      name="start_date"
                    >
                      <DatePicker
                        style={{ width: "100%" }}
                        format="YYYY-MM-DD"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label={t("gifts.form.endDate")} name="end_date">
                      <DatePicker
                        style={{ width: "100%" }}
                        format="YYYY-MM-DD"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      label={t("gifts.form.requiredAmount")}
                      name="required_amount"
                    >
                      <Input inputMode="decimal" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      label={t("gifts.form.minimumDonation")}
                      name="minimum_donation"
                    >
                      <InputNumber min={0} style={{ width: "100%" }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      label={t("gifts.form.fixedDonationAmounts")}
                      name="fixed_donation_amounts"
                    >
                      <InputNumber min={0} style={{ width: "100%" }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Divider />

                <Space direction="vertical" size={10} style={{ width: "100%" }}>
                  <Form.Item
                    name="show_on_home_page"
                    valuePropName="checked"
                    style={{ marginBottom: 0 }}
                  >
                    <Checkbox>{t("gifts.form.showOnHomePage")}</Checkbox>
                  </Form.Item>
                  <Form.Item
                    name="copy_gift"
                    valuePropName="checked"
                    style={{ marginBottom: 0 }}
                  >
                    <Checkbox>{t("gifts.form.copyGift")}</Checkbox>
                  </Form.Item>
                  <Form.Item
                    name="show_progress_indicator"
                    valuePropName="checked"
                    style={{ marginBottom: 0 }}
                  >
                    <Checkbox>{t("gifts.form.showProgressIndicator")}</Checkbox>
                  </Form.Item>
                  <Form.Item
                    name="hide_from_store"
                    valuePropName="checked"
                    style={{ marginBottom: 0 }}
                  >
                    <Checkbox>{t("gifts.form.hideFromStore")}</Checkbox>
                  </Form.Item>
                </Space>
              </Space>
            ),
          },
          {
            key: "seo",
            label: t("gifts.form.sectionSeo"),
            children: (
              <>
                <Form.Item label={t("gifts.form.seoTitle")} name="seo_title">
                  <Input.TextArea rows={2} />
                </Form.Item>
                <Form.Item
                  label={t("gifts.form.seoKeywords")}
                  name="seo_keywords"
                  extra={t("gifts.form.seoKeywordsHint")}
                >
                  <Input.TextArea rows={3} />
                </Form.Item>
                <Form.Item
                  label={t("gifts.form.seoDescription")}
                  name="seo_description"
                >
                  <Input.TextArea rows={5} />
                </Form.Item>
                <Form.Item
                  label={t("gifts.form.customLink")}
                  name="custom_link"
                >
                  <Input placeholder={t("gifts.form.slugPlaceholder")} />
                </Form.Item>
                {previewUrl ? (
                  <Typography.Paragraph
                    type="secondary"
                    style={{ marginTop: -8 }}
                  >
                    {t("gifts.form.linkPreview")}:{" "}
                    <Typography.Text code>{previewUrl}</Typography.Text>
                  </Typography.Paragraph>
                ) : null}
              </>
            ),
          },
        ]}
      />

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button type="primary" htmlType="submit" size="large">
          {t(submitLabelKey)}
        </Button>
      </div>
    </Form>
  );
}
