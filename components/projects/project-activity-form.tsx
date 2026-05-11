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
  Row,
  Segmented,
  Select,
  Space,
  Tabs,
  Typography,
  Upload,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { MaintenanceRichText } from "@/components/settings";
import { useLocale } from "@/providers/locale-provider";
import {
  type CreateProjectFormValues,
  type CreateProjectSubmitBody,
  type Lang,
  normFile,
  serializeProjectFormValues,
} from "./project-activity-form-values";

export type {
  CreateProjectFormValues,
  CreateProjectSubmitBody,
  Lang,
} from "./project-activity-form-values";
export {
  CREATE_PROJECT_DEFAULT_INITIAL_VALUES,
  projectRowToCreateProjectFormValues,
} from "./project-activity-form-values";

export type ProjectActivityFormProps = {
  formKey?: string;
  initialValues: CreateProjectFormValues;
  onSubmit: (body: CreateProjectSubmitBody) => Promise<void>;
  submitLabel: React.ReactNode;
};

export function ProjectActivityForm({
  formKey = "default",
  initialValues,
  onSubmit,
  submitLabel,
}: ProjectActivityFormProps) {
  const { t } = useLocale();
  const [form] = Form.useForm<CreateProjectFormValues>();
  const [infoLang, setInfoLang] = useState<Lang>("ar");
  const [contentLang, setContentLang] = useState<Lang>("ar");

  const projectLink = Form.useWatch("project_link", form);
  const customLink = Form.useWatch("custom_link", form);
  const showEndowmentCertificate = Form.useWatch(
    "show_endowment_certificate",
    form,
  );

  const previewUrl = useMemo(() => {
    const base = (projectLink || "").replace(/\/$/, "");
    const slug = customLink?.trim();
    if (!base) return "";
    if (!slug) return base;
    return `${base}/${slug.replace(/^\//, "")}`;
  }, [projectLink, customLink]);

  const typeOptions = useMemo(
    () => [
      { value: "other", label: t("projects.create.typeOther") },
      { value: "housing", label: t("projects.create.typeHousing") },
      { value: "sponsorship", label: t("projects.create.typeSponsorship") },
    ],
    [t],
  );

  const langSegOptions = useMemo(
    () => [
      { label: t("projects.create.lang.ar"), value: "ar" as const },
      { label: t("projects.create.lang.en"), value: "en" as const },
      { label: t("projects.create.lang.fr"), value: "fr" as const },
    ],
    [t],
  );

  const endowmentCertificateTabItems = useMemo(
    () =>
      (["ar", "en", "fr"] as const).map((lang) => ({
        key: lang,
        label: (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 18, lineHeight: 1 }} aria-hidden>
              {lang === "ar" ? "🇸🇦" : lang === "en" ? "🇺🇸" : "🇫🇷"}
            </span>
            {t(`projects.create.lang.${lang}`)}
          </span>
        ),
        children: (
          <Form.Item
            label={t("projects.create.endowmentCertificateImage")}
            name={["endowment_certificate_images", lang]}
            valuePropName="fileList"
            getValueFromEvent={normFile}
            required={showEndowmentCertificate && lang === "ar"}
            dependencies={["show_endowment_certificate"]}
            rules={[
              {
                validator: (_, fileList) => {
                  const enabled = form.getFieldValue(
                    "show_endowment_certificate",
                  );
                  if (!enabled || lang !== "ar") return Promise.resolve();
                  if (!fileList?.length) {
                    return Promise.reject(
                      new Error(t("projects.create.fieldRequired")),
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <Upload
              listType="picture-card"
              maxCount={1}
              beforeUpload={() => false}
            >
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>
                  {t("projects.create.upload")}
                </div>
              </div>
            </Upload>
          </Form.Item>
        ),
      })),
    [form, showEndowmentCertificate, t],
  );

  const handleFinish = async (values: CreateProjectFormValues) => {
    await onSubmit(serializeProjectFormValues(values));
  };

  return (
    <Form<CreateProjectFormValues>
      key={formKey}
      form={form}
      layout="vertical"
      scrollToFirstError
      initialValues={initialValues}
      onFinish={handleFinish}
    >
      <Collapse
        accordion
        defaultActiveKey="info"
        style={{
          marginBottom: 16,
          borderRadius: 12,
          overflow: "hidden",
          background: "var(--ant-color-bg-container, #fff)",
        }}
        items={[
          {
            key: "info",
            label: t("projects.create.sectionInfo"),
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
                      label={t("projects.create.titleOnPage")}
                      name={["translations", infoLang, "title_on_page"]}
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
                      label={t("projects.create.projectName")}
                      name={["translations", infoLang, "project_name"]}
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
                      label={t("projects.create.symbolicImage")}
                      name="symbolic_image"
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
                            {t("projects.create.upload")}
                          </div>
                        </div>
                      </Upload>
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.projectLink")}
                      name="project_link"
                    >
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={6}>
                    <Form.Item
                      label={t("projects.create.requiredAmount")}
                      name="required_amount"
                    >
                      <Input inputMode="decimal" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={6}>
                    <Form.Item
                      label={t("projects.create.category")}
                      name="category"
                    >
                      <Input />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.projectType")}
                      name="project_type"
                    >
                      <Select options={typeOptions} />
                    </Form.Item>
                  </Col>
                </Row>

                <Divider style={{ margin: "8px 0" }} />

                <div>
                  <Typography.Text
                    type="secondary"
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    {t("projects.create.projectBrief")} /{" "}
                    {t("projects.create.projectDetails")}
                  </Typography.Text>
                  <Segmented
                    options={langSegOptions}
                    value={contentLang}
                    onChange={(v) => setContentLang(v as Lang)}
                  />
                </div>

                <Form.Item
                  label={t("projects.create.projectBrief")}
                  name={["translations", contentLang, "project_brief"]}
                >
                  <Input.TextArea rows={4} />
                </Form.Item>
                <Form.Item
                  label={t("projects.create.projectDetails")}
                  name={["translations", contentLang, "project_details"]}
                  getValueFromEvent={(html: string) => html}
                >
                  <MaintenanceRichText />
                </Form.Item>
              </Space>
            ),
          },
          {
            key: "settings",
            label: t("projects.create.sectionSettings"),
            children: (
              <Space
                direction="vertical"
                size="large"
                style={{ width: "100%" }}
              >
                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.startDate")}
                      name="start_date"
                    >
                      <DatePicker
                        style={{ width: "100%" }}
                        format="YYYY-MM-DD"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.endDate")}
                      name="end_date"
                    >
                      <DatePicker
                        style={{ width: "100%" }}
                        format="YYYY-MM-DD"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.minimumDonation")}
                      name="minimum_donation"
                    >
                      <InputNumber min={0} style={{ width: "100%" }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.maxPreviousDonations")}
                      name="max_previous_donations"
                    >
                      <InputNumber min={0} style={{ width: "100%" }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.projectStatusStart")}
                      name="project_status_start"
                    >
                      <Select options={typeOptions} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label={t("projects.create.showOpenProjectsOnCompletion")}
                      name="show_open_projects_on_completion"
                    >
                      <Select
                        options={[
                          { value: "yes", label: t("common.yes") },
                          { value: "no", label: t("common.no") },
                        ]}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label={t("projects.create.nationalCenterRedirectLink")}
                      name="national_center_donation_redirect_link"
                    >
                      <Input />
                    </Form.Item>
                  </Col>
                </Row>

                <Divider />

                <Row gutter={[16, 8]}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="show_on_home_page"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>{t("projects.create.showOnHomePage")}</Checkbox>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="hide_project_from_store"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("projects.create.hideProjectFromStore")}
                      </Checkbox>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="show_achievement_indicator"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("projects.create.showAchievementIndicator")}
                      </Checkbox>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="project_completion_alert"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("projects.create.projectCompletionAlert")}
                      </Checkbox>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="copy_project"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>{t("projects.create.copyProject")}</Checkbox>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="show_endowment_certificate"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("projects.create.showEndowmentCertificate")}
                      </Checkbox>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="show_in_quick_donation_list"
                      valuePropName="checked"
                      style={{ marginBottom: 0 }}
                    >
                      <Checkbox>
                        {t("projects.create.showInQuickDonationList")}
                      </Checkbox>
                    </Form.Item>
                  </Col>
                  {showEndowmentCertificate ? (
                    <Col span={24}>
                      <Tabs
                        type="card"
                        defaultActiveKey="ar"
                        items={endowmentCertificateTabItems}
                      />
                    </Col>
                  ) : null}
                </Row>
              </Space>
            ),
          },
          {
            key: "seo",
            label: t("projects.create.sectionSeo"),
            children: (
              <Space
                direction="vertical"
                size="middle"
                style={{ width: "100%" }}
              >
                <Form.Item
                  label={t("projects.create.seoTitle")}
                  name="seo_title"
                >
                  <Input.TextArea rows={2} />
                </Form.Item>
                <Form.Item
                  label={t("projects.create.seoKeywords")}
                  name="seo_keywords"
                  extra={t("projects.create.seoKeywordsHint")}
                >
                  <Input.TextArea rows={3} />
                </Form.Item>
                <Form.Item
                  label={t("projects.create.seoDescription")}
                  name="seo_description"
                >
                  <Input.TextArea rows={5} />
                </Form.Item>
                <Form.Item
                  label={t("projects.create.customLink")}
                  name="custom_link"
                >
                  <Input placeholder="slug" />
                </Form.Item>
                {previewUrl ? (
                  <Typography.Paragraph
                    type="secondary"
                    style={{ marginTop: -8 }}
                  >
                    {t("projects.create.linkPreview")}:{" "}
                    <Typography.Text code>{previewUrl}</Typography.Text>
                  </Typography.Paragraph>
                ) : null}
              </Space>
            ),
          },
        ]}
      />

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button type="primary" htmlType="submit" size="large">
          {submitLabel}
        </Button>
      </div>
    </Form>
  );
}
