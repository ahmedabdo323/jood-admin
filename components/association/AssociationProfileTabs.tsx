"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  App,
  Avatar,
  Button,
  Card,
  Checkbox,
  Descriptions,
  Input,
  InputNumber,
  Space,
  Table,
  Tabs,
  Tag,
  Typography,
} from "antd";
import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  LinkOutlined,
  MailOutlined,
  PauseOutlined,
  PhoneOutlined,
  PlusOutlined,
  SaveOutlined,
  UpOutlined,
  UploadOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { InterfaceThemeTab } from "@/components/association/InterfaceThemeTab";
import {
  DEFAULT_ASSOCIATION_THEME,
  loadAssociationTheme,
  THEME_UPDATE_EVENT,
  type AssociationTheme,
} from "@/lib/association-theme";
import {
  basicInfoInitialValues,
  bankAccountsInitialValues,
  billingInitialValues,
  billingOtherRowsInitialValues,
  contactCardsInitialValues,
  donationSectionsInitialValues,
  type BankAccountRow,
  type BillingData,
  type BillingOtherRow,
  type ContactCard,
  type DonationSectionRow,
  type ProfileMode,
} from "@/components/association/profile-data";

type AssociationProfileTabsProps = {
  mode: ProfileMode;
};

type EditRowProps = {
  label: string;
  control: React.ReactNode;
  hint?: React.ReactNode;
};

function sectionTitle(text: string) {
  return (
    <Typography.Text
      style={{
        color: "#13b8bc",
        fontWeight: 700,
        fontSize: 28,
        lineHeight: 1.3,
      }}
    >
      {text}
    </Typography.Text>
  );
}

function saveButton(onClick: () => void) {
  return (
    <Button
      type="primary"
      icon={<SaveOutlined />}
      style={{
        borderRadius: 999,
        minWidth: 96,
        background: "#0b63c9",
        borderColor: "#0b63c9",
      }}
      onClick={onClick}
    >
      حفظ
    </Button>
  );
}

function EditRow({ label, control, hint }: EditRowProps) {
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(230px, 280px) minmax(280px, 420px)",
          gap: 16,
          alignItems: "center",
          width: "100%",
        }}
      >
        <Typography.Text
          style={{ color: "#556070", fontWeight: 600, textAlign: "start" }}
        >
          {label}
        </Typography.Text>
        <div style={{ width: "100%" }}>{control}</div>
      </div>
      {hint ? (
        <div style={{ marginTop: 6 }}>
          <Typography.Text style={{ color: "#ef4444", fontSize: 12 }}>
            {hint}
          </Typography.Text>
        </div>
      ) : null}
    </div>
  );
}

function uploadActions(previewLabel: string) {
  return (
    <Space size={10} wrap>
      <div
        style={{
          width: 110,
          height: 66,
          borderRadius: 8,
          border: "1px solid #e5e7eb",
          background: "#f9fafb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          color: "#9ca3af",
        }}
      >
        {previewLabel}
      </div>
      <Button icon={<UploadOutlined />} style={{ color: "#2563eb" }}>
        تحميل
      </Button>
      <Button danger icon={<DeleteOutlined />}>
        حذف
      </Button>
    </Space>
  );
}

function actionIconButton(
  icon: React.ReactNode,
  color: "danger" | "primary" | "warning",
) {
  const palette = {
    danger: { border: "#fecaca", background: "#fff1f2", color: "#dc2626" },
    primary: { border: "#bae6fd", background: "#ecfeff", color: "#0891b2" },
    warning: { border: "#fde68a", background: "#fffbeb", color: "#b45309" },
  } as const;
  return (
    <Button
      type="default"
      icon={icon}
      style={{
        width: 34,
        height: 30,
        borderRadius: 6,
        paddingInline: 0,
        borderColor: palette[color].border,
        background: palette[color].background,
        color: palette[color].color,
      }}
    />
  );
}

function tableHeaderCell(props: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      {...props}
      style={{
        ...(props.style as object),
        background: "#13b8bc",
        color: "#fff",
        fontWeight: 700,
      }}
    />
  );
}

function booleanIcon(value: boolean) {
  return value ? (
    <CheckOutlined style={{ color: "#16a34a" }} />
  ) : (
    <CloseOutlined style={{ color: "#dc2626" }} />
  );
}

function ThemeReadonlySummary() {
  const [theme, setTheme] = useState<AssociationTheme>(
    DEFAULT_ASSOCIATION_THEME,
  );

  useEffect(() => {
    setTheme(loadAssociationTheme());
    const sync = () => setTheme(loadAssociationTheme());
    window.addEventListener(THEME_UPDATE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(THEME_UPDATE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const colorSwatch = (label: string, value: string) => (
    <Space size={8}>
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          border: "1px solid #d1d5db",
          background: value,
          display: "inline-block",
        }}
      />
      <Typography.Text>
        {label}: {value}
      </Typography.Text>
    </Space>
  );

  return (
    <Card bordered={false} styles={{ body: { padding: 0 } }}>
      <Space direction="vertical" size={14} style={{ width: "100%" }}>
        <Typography.Text style={{ color: "#13b8bc", fontWeight: 600 }}>
          الواجهة
        </Typography.Text>
        <Typography.Text type="secondary">
          هذه الصفحة للعرض فقط. يمكن تعديل ألوان الواجهة من صفحة تعديل بيانات
          الجمعية.
        </Typography.Text>
        <Space wrap size={[14, 10]}>
          {colorSwatch("لوحة المعلومات", theme.dashboardPrimary)}
          {colorSwatch("الموقع - أساسي", theme.websitePrimary)}
          {colorSwatch("الموقع - ثانوي", theme.websiteSecondary)}
          {colorSwatch("الموقع - مميز", theme.websiteAccent)}
          {colorSwatch("القائمة - خلفية", theme.sidebarBackground)}
          {colorSwatch("القائمة - تمييز", theme.sidebarAccent)}
        </Space>
      </Space>
    </Card>
  );
}

export function AssociationProfileTabs({ mode }: AssociationProfileTabsProps) {
  const isEdit = mode === "edit";
  const { message } = App.useApp();

  const [basicInfo, setBasicInfo] = useState(basicInfoInitialValues);
  const [contacts, setContacts] = useState<ContactCard[]>(
    contactCardsInitialValues,
  );
  const [bankRows, setBankRows] = useState<BankAccountRow[]>(
    bankAccountsInitialValues,
  );
  const [billingData, setBillingData] =
    useState<BillingData>(billingInitialValues);
  const [billingOtherRows, setBillingOtherRows] = useState<BillingOtherRow[]>(
    billingOtherRowsInitialValues,
  );
  const [donationSections, setDonationSections] = useState<
    DonationSectionRow[]
  >(donationSectionsInitialValues);

  const saveTab = (tabLabel: string) => {
    message.success(`تم حفظ ${tabLabel} بنجاح`);
  };

  const basicInfoItems = useMemo(
    () =>
      basicInfo.map((item) => ({
        key: item.key,
        label: item.label,
        children: item.value || "—",
      })),
    [basicInfo],
  );

  const billingInfoItems = useMemo(
    () => [
      {
        key: "invoiceLabel",
        label: "بيانات الفوترة الافتراضية",
        children: billingData.invoiceLabel || "—",
      },
      {
        key: "associationName",
        label: "اسم الجمعية (مطابق لترخيص الجمعية)",
        children: billingData.associationName || "—",
      },
      {
        key: "licenseImage",
        label: "صورة ترخيص المتجر من المركز الوطني",
        children: uploadActions(billingData.nationalLicenseImageLabel),
      },
      {
        key: "address",
        label: "العنوان الوطني",
        children: billingData.nationalAddress || "—",
      },
      {
        key: "addressDoc",
        label: "مستند العنوان الوطني",
        children: uploadActions(billingData.nationalAddressDocumentLabel),
      },
      {
        key: "noTax",
        label: "لا يوجد شهادة تسجيل ضريبي",
        children: (
          <Checkbox checked={billingData.hasNoTaxRegistration} disabled />
        ),
      },
      {
        key: "unified700",
        label: "الرقم الوطني الموحد 700",
        children: billingData.unifiedNumber700 || "—",
      },
      {
        key: "unified700Doc",
        label: "مستند الرقم الوطني الموحد 700",
        children: uploadActions(billingData.unifiedNumberDocumentLabel),
      },
    ],
    [billingData],
  );

  const updateBasicInfo = (key: string, value: string) => {
    setBasicInfo((prev) =>
      prev.map((field) => (field.key === key ? { ...field, value } : field)),
    );
  };

  const updateContact = (key: string, patch: Partial<ContactCard>) => {
    setContacts((prev) =>
      prev.map((item) => (item.key === key ? { ...item, ...patch } : item)),
    );
  };

  const updateBank = (id: number, patch: Partial<BankAccountRow>) => {
    setBankRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  };

  const updateBilling = <K extends keyof BillingData>(
    key: K,
    value: BillingData[K],
  ) => {
    setBillingData((prev) => ({ ...prev, [key]: value }));
  };

  const updateDonationSection = (
    id: number,
    patch: Partial<DonationSectionRow>,
  ) => {
    setDonationSections((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  };

  const tabsItems = [
    {
      key: "basic",
      label: "البيانات الأساسية",
      children: isEdit ? (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={14} style={{ width: "100%" }}>
            {sectionTitle("بيانات الجمعية")}
            {basicInfo.map((field) => (
              <EditRow
                key={field.key}
                label={field.label}
                control={
                  field.key === "summary" ? (
                    <Input.TextArea
                      value={field.value}
                      onChange={(e) =>
                        updateBasicInfo(field.key, e.target.value)
                      }
                      rows={4}
                      style={{ borderRadius: 8 }}
                    />
                  ) : (
                    <Input
                      value={field.value}
                      onChange={(e) =>
                        updateBasicInfo(field.key, e.target.value)
                      }
                      style={{ borderRadius: 8 }}
                    />
                  )
                }
              />
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 12,
              }}
            >
              {saveButton(() => saveTab("البيانات الأساسية"))}
            </div>
          </Space>
        </Card>
      ) : (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Descriptions
            column={1}
            bordered
            size="middle"
            items={basicInfoItems}
            labelStyle={{ width: 240, fontWeight: 600 }}
            contentStyle={{ background: "#fff" }}
          />
        </Card>
      ),
    },
    {
      key: "contact",
      label: "بيانات التواصل",
      children: isEdit ? (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={22} style={{ width: "100%" }}>
            {contacts.map((contact) => (
              <Space
                key={contact.key}
                direction="vertical"
                size={12}
                style={{ width: "100%" }}
              >
                {sectionTitle(contact.role)}
                <EditRow
                  label={
                    contact.role === "حسابات شركات التسويق"
                      ? "اسم المسؤول"
                      : `اسم ${contact.role}`
                  }
                  control={
                    <Input
                      value={contact.name}
                      onChange={(e) =>
                        updateContact(contact.key, { name: e.target.value })
                      }
                      style={{ borderRadius: 8 }}
                    />
                  }
                />
                {contact.role !== "حسابات شركات التسويق" ? (
                  <>
                    <EditRow
                      label={`جوال ${contact.role}`}
                      control={
                        <Input
                          value={contact.phone}
                          onChange={(e) =>
                            updateContact(contact.key, {
                              phone: e.target.value,
                            })
                          }
                          style={{ borderRadius: 8 }}
                        />
                      }
                    />
                    <EditRow
                      label={`البريد الإلكتروني ${contact.role}`}
                      control={
                        <Input
                          value={contact.email ?? ""}
                          onChange={(e) =>
                            updateContact(contact.key, {
                              email: e.target.value,
                            })
                          }
                          style={{ borderRadius: 8 }}
                        />
                      }
                    />
                  </>
                ) : null}
                {contact.key === "site-manager" ? (
                  <>
                    <EditRow
                      label="جوال التبرعات"
                      control={
                        <Input
                          value={contact.iban ?? ""}
                          onChange={(e) =>
                            updateContact(contact.key, { iban: e.target.value })
                          }
                          style={{ borderRadius: 8 }}
                        />
                      }
                    />
                    <EditRow
                      label="تفعيل استثمار التحويل البنكي"
                      control={
                        <Checkbox
                          checked={Boolean(contact.bankTransferEnabled)}
                          onChange={(e) =>
                            updateContact(contact.key, {
                              bankTransferEnabled: e.target.checked,
                            })
                          }
                        >
                          نعم
                        </Checkbox>
                      }
                    />
                    <EditRow
                      label="تفعيل استثمار عمليات المتجر"
                      control={
                        <Checkbox
                          checked={Boolean(contact.cashTransferEnabled)}
                          onChange={(e) =>
                            updateContact(contact.key, {
                              cashTransferEnabled: e.target.checked,
                            })
                          }
                        >
                          نعم
                        </Checkbox>
                      }
                    />
                  </>
                ) : null}
                {contact.role === "حسابات شركات التسويق"
                  ? (contact.emails ?? []).map((mail, idx) => (
                      <EditRow
                        key={`${contact.key}-email-${idx}`}
                        label="البريد الإلكتروني للحساب التسويقي"
                        control={
                          <Input
                            value={mail}
                            style={{ borderRadius: 8 }}
                            onChange={(e) => {
                              const nextEmails = [...(contact.emails ?? [])];
                              nextEmails[idx] = e.target.value;
                              updateContact(contact.key, {
                                emails: nextEmails,
                              });
                            }}
                          />
                        }
                        hint="صاحب الحساب ملزم بإضافة بريد يتبع بالمعرفات الخاصة بالجمعية"
                      />
                    ))
                  : null}
              </Space>
            ))}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              {saveButton(() => saveTab("بيانات التواصل"))}
            </div>
          </Space>
        </Card>
      ) : (
        <Space direction="vertical" size={12} style={{ width: "100%" }}>
          {contacts.map((contact) => (
            <Card key={contact.key} size="small" style={{ borderRadius: 10 }}>
              <Space
                style={{ width: "100%", justifyContent: "flex-start" }}
                align="start"
              >
                <Avatar
                  size={44}
                  icon={<UserOutlined />}
                  style={{
                    color: "#13b8bc",
                    background: "#ecfeff",
                    border: "1px solid #99f6e4",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <Typography.Text strong>
                    {contact.role} : {contact.name || "—"}
                  </Typography.Text>
                  <div style={{ marginTop: 8, color: "#64748b" }}>
                    <Space wrap size={18}>
                      {contact.phone ? (
                        <Typography.Text type="secondary">
                          <PhoneOutlined /> {contact.phone}
                        </Typography.Text>
                      ) : null}
                      {contact.email ? (
                        <Typography.Text type="secondary">
                          <MailOutlined /> {contact.email}
                        </Typography.Text>
                      ) : null}
                      {(contact.emails ?? []).map((mail, idx) =>
                        mail ? (
                          <Typography.Text
                            key={`${contact.key}-mail-${idx}`}
                            type="secondary"
                          >
                            <MailOutlined /> {mail}
                          </Typography.Text>
                        ) : null,
                      )}
                    </Space>
                  </div>
                </div>
              </Space>
            </Card>
          ))}
        </Space>
      ),
    },
    {
      key: "bank",
      label: "الحسابات البنكية",
      children: (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={12} style={{ width: "100%" }}>
            {sectionTitle("الحسابات البنكية")}
            {isEdit ? (
              <Button
                type="default"
                icon={<PlusOutlined />}
                style={{ borderRadius: 8, color: "#13b8bc" }}
                onClick={() =>
                  setBankRows((prev) => [
                    ...prev,
                    {
                      id: (prev.at(-1)?.id ?? 0) + 1,
                      bank: "",
                      account: "",
                      iban: "",
                    },
                  ])
                }
              >
                اضافة حساب بنكي جديد
              </Button>
            ) : null}
            <Table
              rowKey="id"
              pagination={false}
              size="middle"
              components={{ header: { cell: tableHeaderCell } }}
              columns={[
                { title: "#", dataIndex: "id", width: 64 },
                {
                  title: "البنك",
                  dataIndex: "bank",
                  render: (_value: string, row: BankAccountRow) =>
                    isEdit ? (
                      <Input
                        value={row.bank}
                        onChange={(e) =>
                          updateBank(row.id, { bank: e.target.value })
                        }
                      />
                    ) : (
                      row.bank
                    ),
                },
                {
                  title: "الحساب",
                  dataIndex: "account",
                  render: (_value: string, row: BankAccountRow) =>
                    isEdit ? (
                      <Input
                        value={row.account}
                        onChange={(e) =>
                          updateBank(row.id, { account: e.target.value })
                        }
                      />
                    ) : (
                      row.account
                    ),
                },
                {
                  title: "IBAN",
                  dataIndex: "iban",
                  render: (_value: string, row: BankAccountRow) =>
                    isEdit ? (
                      <Input
                        value={row.iban}
                        onChange={(e) =>
                          updateBank(row.id, { iban: e.target.value })
                        }
                      />
                    ) : (
                      row.iban
                    ),
                },
                ...(isEdit
                  ? [
                      {
                        title: "الخيارات",
                        key: "actions",
                        width: 120,
                        render: (_: unknown, row: BankAccountRow) => (
                          <Space size={8}>
                            <span
                              onClick={() =>
                                setBankRows((prev) =>
                                  prev.filter((item) => item.id !== row.id),
                                )
                              }
                            >
                              {actionIconButton(<DeleteOutlined />, "danger")}
                            </span>
                            {actionIconButton(<EditOutlined />, "primary")}
                          </Space>
                        ),
                      },
                    ]
                  : []),
              ]}
              dataSource={bankRows}
            />
            {isEdit ? (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                {saveButton(() => saveTab("الحسابات البنكية"))}
              </div>
            ) : null}
          </Space>
        </Card>
      ),
    },
    {
      key: "billing",
      label: "بيانات الفوترة",
      children: isEdit ? (
        <Space direction="vertical" size={20} style={{ width: "100%" }}>
          <Card bordered={false} styles={{ body: { padding: 0 } }}>
            <Space direction="vertical" size={12} style={{ width: "100%" }}>
              {sectionTitle("بيانات الفوترة")}
              <EditRow
                label="بيانات الفوترة الافتراضية"
                control={
                  <Input
                    value={billingData.invoiceLabel}
                    onChange={(e) =>
                      updateBilling("invoiceLabel", e.target.value)
                    }
                    style={{ borderRadius: 8 }}
                  />
                }
              />
              <EditRow
                label="اسم الجمعية (مطابق لترخيص الجمعية)"
                control={
                  <Input
                    value={billingData.associationName}
                    onChange={(e) =>
                      updateBilling("associationName", e.target.value)
                    }
                    style={{ borderRadius: 8 }}
                  />
                }
              />
              <EditRow
                label="صورة الترخيص"
                control={uploadActions(billingData.nationalLicenseImageLabel)}
              />
              <EditRow
                label="العنوان الوطني"
                control={
                  <Input
                    value={billingData.nationalAddress}
                    onChange={(e) =>
                      updateBilling("nationalAddress", e.target.value)
                    }
                    style={{ borderRadius: 8 }}
                  />
                }
              />
              <EditRow
                label="مستند العنوان الوطني"
                control={uploadActions(
                  billingData.nationalAddressDocumentLabel,
                )}
              />
              <EditRow
                label="الرقم الوطني الموحد 700"
                control={
                  <Input
                    value={billingData.unifiedNumber700}
                    onChange={(e) =>
                      updateBilling("unifiedNumber700", e.target.value)
                    }
                    style={{ borderRadius: 8 }}
                  />
                }
              />
              <EditRow
                label="مستند الرقم الوطني الموحد 700"
                control={uploadActions(billingData.unifiedNumberDocumentLabel)}
              />
              <EditRow
                label="لا يوجد شهادة تسجيل ضريبي"
                control={
                  <Checkbox
                    checked={billingData.hasNoTaxRegistration}
                    onChange={(e) =>
                      updateBilling("hasNoTaxRegistration", e.target.checked)
                    }
                  />
                }
              />
              {!billingData.hasNoTaxRegistration ? (
                <>
                  <EditRow
                    label="رقم التسجيل الضريبي"
                    control={
                      <Input
                        value={billingData.taxRegistrationNumber}
                        onChange={(e) =>
                          updateBilling("taxRegistrationNumber", e.target.value)
                        }
                        style={{ borderRadius: 8 }}
                      />
                    }
                  />
                  <EditRow
                    label="شهادة التسجيل الضريبي"
                    control={uploadActions(
                      billingData.taxRegistrationDocumentLabel,
                    )}
                  />
                </>
              ) : null}
            </Space>
          </Card>

          <Card
            title={
              <Typography.Text
                style={{ color: "#13b8bc", fontWeight: 700, fontSize: 24 }}
              >
                بيانات فوترة أخرى
              </Typography.Text>
            }
          >
            <Table
              rowKey="id"
              pagination={false}
              size="middle"
              components={{ header: { cell: tableHeaderCell } }}
              columns={[
                {
                  title: "الاسم",
                  dataIndex: "name",
                  render: (_value: string, row: BillingOtherRow) => (
                    <Input
                      value={row.name}
                      onChange={(e) =>
                        setBillingOtherRows((prev) =>
                          prev.map((item) =>
                            item.id === row.id
                              ? { ...item, name: e.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                  ),
                },
                {
                  title: "العنوان الوطني",
                  dataIndex: "address",
                  render: (_value: string, row: BillingOtherRow) => (
                    <Input
                      value={row.address}
                      onChange={(e) =>
                        setBillingOtherRows((prev) =>
                          prev.map((item) =>
                            item.id === row.id
                              ? { ...item, address: e.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                  ),
                },
                {
                  title: "رقم التسجيل الضريبي",
                  dataIndex: "taxNumber",
                  render: (_value: string, row: BillingOtherRow) => (
                    <Input
                      value={row.taxNumber}
                      onChange={(e) =>
                        setBillingOtherRows((prev) =>
                          prev.map((item) =>
                            item.id === row.id
                              ? { ...item, taxNumber: e.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                  ),
                },
                {
                  title: "إجراءات",
                  key: "actions",
                  width: 90,
                  render: (_: unknown, row: BillingOtherRow) => (
                    <span
                      onClick={() =>
                        setBillingOtherRows((prev) =>
                          prev.filter((item) => item.id !== row.id),
                        )
                      }
                    >
                      {actionIconButton(<DeleteOutlined />, "danger")}
                    </span>
                  ),
                },
              ]}
              dataSource={billingOtherRows}
              locale={{ emptyText: "لا توجد بيانات" }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 14,
              }}
            >
              <Button
                type="default"
                icon={<PlusOutlined />}
                style={{ borderRadius: 8, color: "#13b8bc" }}
                onClick={() =>
                  setBillingOtherRows((prev) => [
                    ...prev,
                    {
                      id: (prev.at(-1)?.id ?? 0) + 1,
                      name: "",
                      address: "",
                      taxNumber: "",
                    },
                  ])
                }
              >
                اضافة
              </Button>
              {saveButton(() => saveTab("بيانات الفوترة"))}
            </div>
          </Card>
        </Space>
      ) : (
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          <Card bordered={false} styles={{ body: { padding: 0 } }}>
            <Typography.Text style={{ color: "#13b8bc", fontWeight: 600 }}>
              بيانات الفوترة
            </Typography.Text>
            <Descriptions
              style={{ marginTop: 12 }}
              column={1}
              bordered
              size="middle"
              items={billingInfoItems}
              labelStyle={{ width: 290, fontWeight: 600 }}
              contentStyle={{ background: "#fff" }}
            />
          </Card>
          <Card
            title={
              <Typography.Text style={{ color: "#13b8bc", fontWeight: 600 }}>
                بيانات فوترة أخرى
              </Typography.Text>
            }
            styles={{ body: { padding: 0 } }}
          >
            <Table
              rowKey="id"
              pagination={false}
              size="middle"
              locale={{ emptyText: "—" }}
              components={{ header: { cell: tableHeaderCell } }}
              columns={[
                { title: "الاسم", dataIndex: "name" },
                { title: "العنوان الوطني", dataIndex: "address" },
                { title: "رقم التسجيل الضريبي", dataIndex: "taxNumber" },
              ]}
              dataSource={billingOtherRows}
            />
          </Card>
        </Space>
      ),
    },
    {
      key: "donationSections",
      label: "أقسام التبرعات",
      children: (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={12} style={{ width: "100%" }}>
            {sectionTitle("أقسام التبرعات")}
            {isEdit ? (
              <Button
                type="default"
                icon={<PlusOutlined />}
                style={{ borderRadius: 8, color: "#13b8bc" }}
                onClick={() =>
                  setDonationSections((prev) => [
                    ...prev,
                    {
                      id: (prev.at(-1)?.id ?? 0) + 1,
                      name: "",
                      showInHome: true,
                      showInQuickDonate: true,
                      showInDonorCampaigns: false,
                      sortOrder: 1,
                      active: true,
                    },
                  ])
                }
              >
                اضافة
              </Button>
            ) : null}
            <Table
              rowKey="id"
              pagination={false}
              size="middle"
              components={{ header: { cell: tableHeaderCell } }}
              columns={[
                { title: "#", dataIndex: "id", width: 55 },
                {
                  title: "الاسم",
                  dataIndex: "name",
                  render: (_value: string, row: DonationSectionRow) =>
                    isEdit ? (
                      <Input
                        value={row.name}
                        onChange={(e) =>
                          updateDonationSection(row.id, {
                            name: e.target.value,
                          })
                        }
                      />
                    ) : (
                      row.name
                    ),
                },
                {
                  title: "عرضه في الصفحة الرئيسية",
                  dataIndex: "showInHome",
                  render: (value: boolean, row: DonationSectionRow) =>
                    isEdit ? (
                      <Checkbox
                        checked={value}
                        onChange={(e) =>
                          updateDonationSection(row.id, {
                            showInHome: e.target.checked,
                          })
                        }
                      />
                    ) : (
                      booleanIcon(value)
                    ),
                },
                {
                  title: "عرضه في التبرع السريع",
                  dataIndex: "showInQuickDonate",
                  render: (value: boolean, row: DonationSectionRow) =>
                    isEdit ? (
                      <Checkbox
                        checked={value}
                        onChange={(e) =>
                          updateDonationSection(row.id, {
                            showInQuickDonate: e.target.checked,
                          })
                        }
                      />
                    ) : (
                      booleanIcon(value)
                    ),
                },
                {
                  title: "عرضه في حملات المتبرعين",
                  dataIndex: "showInDonorCampaigns",
                  render: (value: boolean, row: DonationSectionRow) =>
                    isEdit ? (
                      <Checkbox
                        checked={value}
                        onChange={(e) =>
                          updateDonationSection(row.id, {
                            showInDonorCampaigns: e.target.checked,
                          })
                        }
                      />
                    ) : (
                      booleanIcon(value)
                    ),
                },
                {
                  title: "رابط خارجي",
                  dataIndex: "externalLink",
                  render: (
                    value: string | undefined,
                    row: DonationSectionRow,
                  ) =>
                    isEdit ? (
                      <Input
                        value={value}
                        onChange={(e) =>
                          updateDonationSection(row.id, {
                            externalLink: e.target.value,
                          })
                        }
                      />
                    ) : value ? (
                      <Typography.Link
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        اضغط هنا
                      </Typography.Link>
                    ) : (
                      "—"
                    ),
                },
                {
                  title: "الترتيب",
                  dataIndex: "sortOrder",
                  width: 92,
                  render: (value: number, row: DonationSectionRow) =>
                    isEdit ? (
                      <InputNumber
                        min={1}
                        value={value}
                        onChange={(next) =>
                          updateDonationSection(row.id, {
                            sortOrder: Number(next ?? 1),
                          })
                        }
                        style={{ width: 70 }}
                      />
                    ) : (
                      value
                    ),
                },
                {
                  title: "الحالة",
                  dataIndex: "active",
                  width: 98,
                  render: (value: boolean, row: DonationSectionRow) =>
                    isEdit ? (
                      <Checkbox
                        checked={value}
                        onChange={(e) =>
                          updateDonationSection(row.id, {
                            active: e.target.checked,
                          })
                        }
                      />
                    ) : (
                      <Tag
                        style={{
                          margin: 0,
                          borderRadius: 999,
                          borderColor: value ? "#bbf7d0" : "#e5e7eb",
                          color: value ? "#15803d" : "#64748b",
                          background: value ? "#f0fdf4" : "#f9fafb",
                        }}
                      >
                        {value ? "مفعل" : "غير مفعل"}
                      </Tag>
                    ),
                },
                ...(isEdit
                  ? [
                      {
                        title: "الخيارات",
                        key: "actions",
                        width: 210,
                        render: (_: unknown, row: DonationSectionRow) => (
                          <Space size={8}>
                            <span
                              onClick={() =>
                                setDonationSections((prev) =>
                                  prev.filter((item) => item.id !== row.id),
                                )
                              }
                            >
                              {actionIconButton(<DeleteOutlined />, "danger")}
                            </span>
                            {actionIconButton(<PauseOutlined />, "warning")}
                            {actionIconButton(<EditOutlined />, "primary")}
                            {actionIconButton(<UpOutlined />, "warning")}
                            {actionIconButton(<LinkOutlined />, "primary")}
                          </Space>
                        ),
                      },
                    ]
                  : []),
              ]}
              dataSource={donationSections}
            />
            {isEdit ? (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                {saveButton(() => saveTab("أقسام التبرعات"))}
              </div>
            ) : null}
          </Space>
        </Card>
      ),
    },
    {
      key: "interface",
      label: "الواجهة",
      children: isEdit ? <InterfaceThemeTab /> : <ThemeReadonlySummary />,
    },
  ];

  return (
    <Tabs
      tabPosition="right"
      items={tabsItems}
      defaultActiveKey="basic"
      style={{ minHeight: 480 }}
    />
  );
}
