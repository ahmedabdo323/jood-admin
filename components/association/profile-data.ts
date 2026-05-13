export type ProfileMode = "view" | "edit";

export type BasicInfoField = {
  key: string;
  labelKey: string;
  value: string;
};

export type ContactCard = {
  key: string;
  roleKey: string;
  name: string;
  phone: string;
  email?: string;
  emails?: string[];
  iban?: string;
  bankTransferEnabled?: boolean;
  cashTransferEnabled?: boolean;
};

export type BankAccountRow = {
  id: number;
  bank: string;
  account: string;
  iban: string;
};

export type BillingOtherRow = {
  id: number;
  name: string;
  address: string;
  taxNumber: string;
};

export type DonationSectionRow = {
  id: number;
  name: string;
  showInHome: boolean;
  showInQuickDonate: boolean;
  showInDonorCampaigns: boolean;
  externalLink?: string;
  sortOrder: number;
  active: boolean;
};

export type BillingData = {
  invoiceLabel: string;
  associationName: string;
  nationalLicenseImageLabel: string;
  nationalAddress: string;
  nationalAddressDocumentLabel: string;
  unifiedNumber700: string;
  unifiedNumberDocumentLabel: string;
  hasNoTaxRegistration: boolean;
  taxRegistrationNumber: string;
  taxRegistrationDocumentLabel: string;
};

type TFn = (key: string, params?: Record<string, string | number>) => string;

type BasicInfoRowDef =
  | { key: string; labelKey: string; kind: "t"; valueKey: string }
  | { key: string; labelKey: string; kind: "literal"; value: string };

const BASIC_INFO_ROW_DEFS: BasicInfoRowDef[] = [
  {
    key: "associationName",
    labelKey: "association.profile.fields.associationName",
    kind: "t",
    valueKey: "association.profile.mock.associationName",
  },
  {
    key: "licenseNumber",
    labelKey: "association.profile.fields.licenseNumber",
    kind: "literal",
    value: "362",
  },
  {
    key: "commercialRegister",
    labelKey: "association.profile.fields.commercialRegister",
    kind: "literal",
    value: "2045000123",
  },
  {
    key: "entityType",
    labelKey: "association.profile.fields.entityType",
    kind: "t",
    valueKey: "association.profile.mock.entityType",
  },
  {
    key: "classification",
    labelKey: "association.profile.fields.classification",
    kind: "t",
    valueKey: "association.profile.mock.classification",
  },
  {
    key: "establishedAt",
    labelKey: "association.profile.fields.establishedAt",
    kind: "literal",
    value: "19/10/2020",
  },
  {
    key: "city",
    labelKey: "association.profile.fields.city",
    kind: "t",
    valueKey: "association.profile.mock.city",
  },
  {
    key: "district",
    labelKey: "association.profile.fields.district",
    kind: "t",
    valueKey: "association.profile.mock.district",
  },
  {
    key: "nationalAddress",
    labelKey: "association.profile.fields.nationalAddress",
    kind: "t",
    valueKey: "association.profile.mock.nationalAddress",
  },
  {
    key: "email",
    labelKey: "association.profile.fields.email",
    kind: "literal",
    value: "best@jood.fund",
  },
  {
    key: "mobile",
    labelKey: "association.profile.fields.mobile",
    kind: "literal",
    value: "050189560",
  },
  {
    key: "phone",
    labelKey: "association.profile.fields.phone",
    kind: "literal",
    value: "0110000000",
  },
  {
    key: "website",
    labelKey: "association.profile.fields.website",
    kind: "literal",
    value: "https://jood.fund",
  },
  {
    key: "responsibleName",
    labelKey: "association.profile.fields.responsibleName",
    kind: "t",
    valueKey: "association.profile.mock.responsiblePersonName",
  },
  {
    key: "iban",
    labelKey: "association.profile.fields.iban",
    kind: "literal",
    value: "SA038000059760801022406",
  },
  {
    key: "summary",
    labelKey: "association.profile.fields.summary",
    kind: "t",
    valueKey: "association.profile.mock.summary",
  },
];

export function buildBasicInfoFields(t: TFn): BasicInfoField[] {
  return BASIC_INFO_ROW_DEFS.map((row) => ({
    key: row.key,
    labelKey: row.labelKey,
    value: row.kind === "t" ? t(row.valueKey) : row.value,
  }));
}

export function buildContactCards(t: TFn): ContactCard[] {
  return [
    {
      key: "site-manager",
      roleKey: "association.profile.roles.siteManager",
      name: t("association.profile.mock.contactSiteManagerName"),
      phone: "050189560",
      email: "test@jood.fund",
      iban: "05XXXXXXXX",
      bankTransferEnabled: true,
      cashTransferEnabled: true,
    },
    {
      key: "executive-manager",
      roleKey: "association.profile.roles.executiveManager",
      name: t("association.profile.mock.contactExecutiveName"),
      phone: "050189560",
      email: "",
    },
    {
      key: "technical-manager",
      roleKey: "association.profile.roles.technicalManager",
      name: t("association.profile.mock.contactTechnicalName"),
      phone: "050189560",
      email: "",
    },
    {
      key: "social-accounts",
      roleKey: "association.profile.roles.marketingAccounts",
      name: "",
      phone: "",
      emails: ["", "", ""],
    },
  ];
}

export function buildBankAccounts(t: TFn): BankAccountRow[] {
  return [
    {
      id: 1,
      bank: t("association.profile.mock.bank1"),
      account: t("association.profile.mock.bankAccountProjects"),
      iban: "SA038000059760801022406",
    },
    {
      id: 2,
      bank: t("association.profile.mock.bank2"),
      account: t("association.profile.mock.bankAccountZakat"),
      iban: "SA1234567891012345678901",
    },
    {
      id: 3,
      bank: t("association.profile.mock.bank3"),
      account: t("association.profile.mock.bankAccountWaqf"),
      iban: "SA1234567891012345678901",
    },
  ];
}

const DONATION_NAME_KEYS = [
  "association.profile.mock.donation.kafala",
  "association.profile.mock.donation.medical",
  "association.profile.mock.donation.orphanKafala",
  "association.profile.mock.donation.waqf",
  "association.profile.mock.donation.housing",
  "association.profile.mock.donation.mosques",
  "association.profile.mock.donation.general",
] as const;

export function buildDonationSections(t: TFn): DonationSectionRow[] {
  return [
    {
      id: 1,
      name: t(DONATION_NAME_KEYS[0]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: false,
      sortOrder: 7,
      active: true,
    },
    {
      id: 2,
      name: t(DONATION_NAME_KEYS[1]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: false,
      sortOrder: 6,
      active: true,
    },
    {
      id: 3,
      name: t(DONATION_NAME_KEYS[2]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: false,
      sortOrder: 5,
      active: true,
    },
    {
      id: 4,
      name: t(DONATION_NAME_KEYS[3]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: true,
      sortOrder: 4,
      active: true,
    },
    {
      id: 5,
      name: t(DONATION_NAME_KEYS[4]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: false,
      sortOrder: 3,
      active: true,
    },
    {
      id: 6,
      name: t(DONATION_NAME_KEYS[5]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: false,
      sortOrder: 2,
      active: true,
    },
    {
      id: 7,
      name: t(DONATION_NAME_KEYS[6]),
      showInHome: true,
      showInQuickDonate: true,
      showInDonorCampaigns: false,
      externalLink: "https://www.example.com/ar",
      sortOrder: 1,
      active: true,
    },
  ];
}

export function buildBillingInitialValues(t: TFn): BillingData {
  return {
    invoiceLabel: t("association.profile.mock.billing.invoiceLabel"),
    associationName: t("association.profile.mock.billing.associationName"),
    nationalLicenseImageLabel: t(
      "association.profile.mock.billing.licenseImageLabel",
    ),
    nationalAddress: t("association.profile.mock.billing.nationalAddress"),
    nationalAddressDocumentLabel: t(
      "association.profile.mock.billing.addressDocLabel",
    ),
    unifiedNumber700: "7070008695",
    unifiedNumberDocumentLabel: t(
      "association.profile.mock.billing.unifiedDocLabel",
    ),
    hasNoTaxRegistration: true,
    taxRegistrationNumber: t("association.profile.mock.billing.taxNumber"),
    taxRegistrationDocumentLabel: t(
      "association.profile.mock.billing.taxDocLabel",
    ),
  };
}

export const billingOtherRowsInitialValues: BillingOtherRow[] = [];
