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
import { useLocale } from "@/providers/locale-provider";
import {
  DEFAULT_ASSOCIATION_THEME,
  loadAssociationTheme,
  THEME_UPDATE_EVENT,
  type AssociationTheme,
} from "@/lib/association-theme";
import {
  buildBankAccounts,
  buildBasicInfoFields,
  buildBillingInitialValues,
  buildContactCards,
  buildDonationSections,
  billingOtherRowsInitialValues,
  type BankAccountRow,
  type BillingData,
  type BillingOtherRow,
  type ContactCard,
  type DonationSectionRow,
  type ProfileMode,
} from "@/components/association/profile-data";

type TFn = (key: string, params?: Record<string, string | number>) => string;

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

function saveButton(onClick: () => void, label: string) {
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
      {label}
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

function uploadActions(t: TFn, previewLabel: string) {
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
        {t("association.profile.upload.load")}
      </Button>
      <Button danger icon={<DeleteOutlined />}>
        {t("association.profile.upload.remove")}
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
  const { t } = useLocale();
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
          {t("association.profile.theme.title")}
        </Typography.Text>
        <Typography.Text type="secondary">
          {t("association.profile.theme.readonlyIntro")}
        </Typography.Text>
        <Space wrap size={[14, 10]}>
          {colorSwatch(
            t("association.profile.theme.swatch.dashboard"),
            theme.dashboardPrimary,
          )}
          {colorSwatch(
            t("association.profile.theme.swatch.websitePrimary"),
            theme.websitePrimary,
          )}
          {colorSwatch(
            t("association.profile.theme.swatch.websiteSecondary"),
            theme.websiteSecondary,
          )}
          {colorSwatch(
            t("association.profile.theme.swatch.websiteAccent"),
            theme.websiteAccent,
          )}
          {colorSwatch(
            t("association.profile.theme.swatch.sidebarBg"),
            theme.sidebarBackground,
          )}
          {colorSwatch(
            t("association.profile.theme.swatch.sidebarAccent"),
            theme.sidebarAccent,
          )}
        </Space>
      </Space>
    </Card>
  );
}

export function AssociationProfileTabs({ mode }: AssociationProfileTabsProps) {
  const isEdit = mode === "edit";
  const { t, locale, direction } = useLocale();
  const { message } = App.useApp();

  const [basicInfo, setBasicInfo] = useState(() => buildBasicInfoFields(t));
  const [contacts, setContacts] = useState<ContactCard[]>(() =>
    buildContactCards(t),
  );
  const [bankRows, setBankRows] = useState<BankAccountRow[]>(() =>
    buildBankAccounts(t),
  );
  const [billingData, setBillingData] = useState<BillingData>(() =>
    buildBillingInitialValues(t),
  );
  const [billingOtherRows, setBillingOtherRows] = useState<BillingOtherRow[]>(
    billingOtherRowsInitialValues,
  );
  const [donationSections, setDonationSections] = useState<
    DonationSectionRow[]
  >(() => buildDonationSections(t));

  useEffect(() => {
    setBasicInfo(buildBasicInfoFields(t));
    setContacts(buildContactCards(t));
    setBankRows(buildBankAccounts(t));
    setBillingData(buildBillingInitialValues(t));
    setBillingOtherRows(billingOtherRowsInitialValues);
    setDonationSections(buildDonationSections(t));
  }, [locale, t]);

  const saveTab = (tabMessageKey: string) => {
    message.success(
      t("association.profile.message.saved", { tab: t(tabMessageKey) }),
    );
  };

  const basicInfoItems = useMemo(
    () =>
      basicInfo.map((item) => ({
        key: item.key,
        label: t(item.labelKey),
        children: item.value || "—",
      })),
    [basicInfo, t],
  );

  const billingInfoItems = useMemo(
    () => [
      {
        key: "invoiceLabel",
        label: t("association.profile.billing.defaultInvoice"),
        children: billingData.invoiceLabel || "—",
      },
      {
        key: "associationName",
        label: t("association.profile.billing.associationNameLicense"),
        children: billingData.associationName || "—",
      },
      {
        key: "licenseImage",
        label: t("association.profile.billing.nationalCenterLicenseImage"),
        children: uploadActions(t, billingData.nationalLicenseImageLabel),
      },
      {
        key: "address",
        label: t("association.profile.billing.nationalAddress"),
        children: billingData.nationalAddress || "—",
      },
      {
        key: "addressDoc",
        label: t("association.profile.billing.nationalAddressDoc"),
        children: uploadActions(t, billingData.nationalAddressDocumentLabel),
      },
      {
        key: "noTax",
        label: t("association.profile.billing.noTaxCert"),
        children: (
          <Checkbox checked={billingData.hasNoTaxRegistration} disabled />
        ),
      },
      {
        key: "unified700",
        label: t("association.profile.billing.unified700"),
        children: billingData.unifiedNumber700 || "—",
      },
      {
        key: "unified700Doc",
        label: t("association.profile.billing.unified700Doc"),
        children: uploadActions(t, billingData.unifiedNumberDocumentLabel),
      },
    ],
    [billingData, t],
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
      label: t("association.profile.tabs.basic"),
      children: isEdit ? (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={14} style={{ width: "100%" }}>
            {sectionTitle(t("association.profile.sections.associationDetails"))}
            {basicInfo.map((field) => (
              <EditRow
                key={field.key}
                label={t(field.labelKey)}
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
              {saveButton(
                () => saveTab("association.profile.saveTab.basic"),
                t("common.save"),
              )}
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
      label: t("association.profile.tabs.contact"),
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
                {sectionTitle(t(contact.roleKey))}
                <EditRow
                  label={
                    contact.key === "social-accounts"
                      ? t("association.profile.contact.responsibleName")
                      : t("association.profile.contact.nameForRole", {
                          role: t(contact.roleKey),
                        })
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
                {contact.key !== "social-accounts" ? (
                  <>
                    <EditRow
                      label={t("association.profile.contact.mobileForRole", {
                        role: t(contact.roleKey),
                      })}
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
                      label={t("association.profile.contact.emailForRole", {
                        role: t(contact.roleKey),
                      })}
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
                      label={t("association.profile.contact.donationsMobile")}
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
                      label={t(
                        "association.profile.contact.enableBankTransfer",
                      )}
                      control={
                        <Checkbox
                          checked={Boolean(contact.bankTransferEnabled)}
                          onChange={(e) =>
                            updateContact(contact.key, {
                              bankTransferEnabled: e.target.checked,
                            })
                          }
                        >
                          {t("common.yes")}
                        </Checkbox>
                      }
                    />
                    <EditRow
                      label={t("association.profile.contact.enableStoreOps")}
                      control={
                        <Checkbox
                          checked={Boolean(contact.cashTransferEnabled)}
                          onChange={(e) =>
                            updateContact(contact.key, {
                              cashTransferEnabled: e.target.checked,
                            })
                          }
                        >
                          {t("common.yes")}
                        </Checkbox>
                      }
                    />
                  </>
                ) : null}
                {contact.key === "social-accounts"
                  ? (contact.emails ?? []).map((mail, idx) => (
                      <EditRow
                        key={`${contact.key}-email-${idx}`}
                        label={t("association.profile.contact.marketingEmail")}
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
                        hint={t(
                          "association.profile.contact.marketingEmailHint",
                        )}
                      />
                    ))
                  : null}
              </Space>
            ))}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              {saveButton(
                () => saveTab("association.profile.saveTab.contact"),
                t("common.save"),
              )}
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
                    {t(contact.roleKey)} : {contact.name || "—"}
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
      label: t("association.profile.tabs.bank"),
      children: (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={12} style={{ width: "100%" }}>
            {sectionTitle(t("association.profile.sections.bankAccounts"))}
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
                {t("association.profile.addBankAccount")}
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
                  title: t("association.profile.table.bank"),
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
                  title: t("association.profile.table.account"),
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
                  title: t("association.profile.table.iban"),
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
                        title: t("association.profile.table.options"),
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
                {saveButton(
                  () => saveTab("association.profile.saveTab.bank"),
                  t("common.save"),
                )}
              </div>
            ) : null}
          </Space>
        </Card>
      ),
    },
    {
      key: "billing",
      label: t("association.profile.tabs.billing"),
      children: isEdit ? (
        <Space direction="vertical" size={20} style={{ width: "100%" }}>
          <Card bordered={false} styles={{ body: { padding: 0 } }}>
            <Space direction="vertical" size={12} style={{ width: "100%" }}>
              {sectionTitle(t("association.profile.sections.billing"))}
              <EditRow
                label={t("association.profile.billing.defaultInvoice")}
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
                label={t("association.profile.billing.associationNameLicense")}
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
                label={t("association.profile.billing.licenseImage")}
                control={uploadActions(
                  t,
                  billingData.nationalLicenseImageLabel,
                )}
              />
              <EditRow
                label={t("association.profile.billing.nationalAddress")}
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
                label={t("association.profile.billing.nationalAddressDoc")}
                control={uploadActions(
                  t,
                  billingData.nationalAddressDocumentLabel,
                )}
              />
              <EditRow
                label={t("association.profile.billing.unified700")}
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
                label={t("association.profile.billing.unified700Doc")}
                control={uploadActions(
                  t,
                  billingData.unifiedNumberDocumentLabel,
                )}
              />
              <EditRow
                label={t("association.profile.billing.noTaxCert")}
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
                    label={t("association.profile.billing.taxNumber")}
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
                    label={t("association.profile.billing.taxCert")}
                    control={uploadActions(
                      t,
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
                {t("association.profile.sections.otherBilling")}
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
                  title: t("association.profile.table.name"),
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
                  title: t("association.profile.billing.nationalAddress"),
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
                  title: t("association.profile.billing.taxNumber"),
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
                  title: t("association.profile.table.actions"),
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
              locale={{ emptyText: t("common.noData") }}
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
                {t("association.profile.add")}
              </Button>
              {saveButton(
                () => saveTab("association.profile.saveTab.billing"),
                t("common.save"),
              )}
            </div>
          </Card>
        </Space>
      ) : (
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          <Card bordered={false} styles={{ body: { padding: 0 } }}>
            <Typography.Text style={{ color: "#13b8bc", fontWeight: 600 }}>
              {t("association.profile.sections.billing")}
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
                {t("association.profile.sections.otherBilling")}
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
                {
                  title: t("association.profile.table.name"),
                  dataIndex: "name",
                },
                {
                  title: t("association.profile.billing.nationalAddress"),
                  dataIndex: "address",
                },
                {
                  title: t("association.profile.billing.taxNumber"),
                  dataIndex: "taxNumber",
                },
              ]}
              dataSource={billingOtherRows}
            />
          </Card>
        </Space>
      ),
    },
    {
      key: "donationSections",
      label: t("association.profile.tabs.donationSections"),
      children: (
        <Card bordered={false} styles={{ body: { padding: 0 } }}>
          <Space direction="vertical" size={12} style={{ width: "100%" }}>
            {sectionTitle(t("association.profile.sections.donationSections"))}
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
                {t("association.profile.add")}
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
                  title: t("association.profile.table.name"),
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
                  title: t("association.profile.table.showOnHome"),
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
                  title: t("association.profile.table.showQuickDonate"),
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
                  title: t("association.profile.table.showDonorCampaigns"),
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
                  title: t("association.profile.table.externalLink"),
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
                        {t("association.profile.link.clickHere")}
                      </Typography.Link>
                    ) : (
                      "—"
                    ),
                },
                {
                  title: t("association.profile.table.sortOrder"),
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
                  title: t("association.profile.table.status"),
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
                        {value
                          ? t("association.profile.tag.active")
                          : t("association.profile.tag.inactive")}
                      </Tag>
                    ),
                },
                ...(isEdit
                  ? [
                      {
                        title: t("association.profile.table.options"),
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
                {saveButton(
                  () => saveTab("association.profile.saveTab.donations"),
                  t("common.save"),
                )}
              </div>
            ) : null}
          </Space>
        </Card>
      ),
    },
    {
      key: "interface",
      label: t("association.profile.tabs.interface"),
      children: isEdit ? <InterfaceThemeTab /> : <ThemeReadonlySummary />,
    },
  ];

  return (
    <Tabs
      tabPosition={direction === "rtl" ? "right" : "left"}
      items={tabsItems}
      defaultActiveKey="basic"
      style={{ minHeight: 480 }}
    />
  );
}
