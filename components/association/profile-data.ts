export type ProfileMode = "view" | "edit";

export type BasicInfoField = {
  key: string;
  label: string;
  value: string;
};

export type ContactCard = {
  key: string;
  role: string;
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

export const basicInfoInitialValues: BasicInfoField[] = [
  { key: "associationName", label: "اسم الجمعية", value: "متبرع جديد تجريبي" },
  { key: "licenseNumber", label: "رقم الترخيص", value: "362" },
  { key: "commercialRegister", label: "رقم السجل", value: "2045000123" },
  { key: "entityType", label: "الكيان", value: "جمعية أهلية" },
  { key: "classification", label: "التصنيف", value: "خدمات اجتماعية" },
  { key: "establishedAt", label: "تاريخ التأسيس", value: "19/10/2020" },
  { key: "city", label: "المدينة", value: "الرياض" },
  { key: "district", label: "الحي", value: "اليرموك" },
  {
    key: "nationalAddress",
    label: "العنوان الوطني",
    value: "حي الندى - الرياض - المملكة العربية السعودية",
  },
  { key: "email", label: "البريد الإلكتروني", value: "best@jood.fund" },
  { key: "mobile", label: "رقم الجوال", value: "050189560" },
  { key: "phone", label: "الهاتف", value: "0110000000" },
  { key: "website", label: "الموقع الإلكتروني", value: "https://jood.fund" },
  { key: "responsibleName", label: "اسم المسؤول", value: "محمد صالح" },
  { key: "iban", label: "رقم حساب الآيبان", value: "SA038000059760801022406" },
  {
    key: "summary",
    label: "نبذة تعريفية",
    value:
      "جمعية غير ربحية تهدف إلى دعم الأسر وتمكين المستفيدين عبر برامج تنموية مستدامة.",
  },
];

export const contactCardsInitialValues: ContactCard[] = [
  {
    key: "site-manager",
    role: "مدير الموقع",
    name: "متبرع جديد تجريبي",
    phone: "050189560",
    email: "test@jood.fund",
    iban: "05XXXXXXXX",
    bankTransferEnabled: true,
    cashTransferEnabled: true,
  },
  {
    key: "executive-manager",
    role: "المدير التنفيذي",
    name: "م. محمد صالح",
    phone: "050189560",
    email: "",
  },
  {
    key: "technical-manager",
    role: "المسؤول الفني",
    name: "م. محمد الهاشمي",
    phone: "050189560",
    email: "",
  },
  {
    key: "social-accounts",
    role: "حسابات شركات التسويق",
    name: "",
    phone: "",
    emails: ["", "", ""],
  },
];

export const bankAccountsInitialValues: BankAccountRow[] = [
  {
    id: 1,
    bank: "البنك الأهلي السعودي",
    account: "حساب مشاريع",
    iban: "SA038000059760801022406",
  },
  {
    id: 2,
    bank: "البنك العربي الوطني",
    account: "حساب الزكاة",
    iban: "SA1234567891012345678901",
  },
  {
    id: 3,
    bank: "مصرف الراجحي",
    account: "حساب الوقف",
    iban: "SA1234567891012345678901",
  },
];

export const donationSectionsInitialValues: DonationSectionRow[] = [
  {
    id: 1,
    name: "كفالة",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: false,
    sortOrder: 7,
    active: true,
  },
  {
    id: 2,
    name: "رعاية طبية",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: false,
    sortOrder: 6,
    active: true,
  },
  {
    id: 3,
    name: "كفالة الأيتام",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: false,
    sortOrder: 5,
    active: true,
  },
  {
    id: 4,
    name: "الوقف الخيري",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: true,
    sortOrder: 4,
    active: true,
  },
  {
    id: 5,
    name: "إسكان",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: false,
    sortOrder: 3,
    active: true,
  },
  {
    id: 6,
    name: "بناء المساجد",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: false,
    sortOrder: 2,
    active: true,
  },
  {
    id: 7,
    name: "تبرع عام",
    showInHome: true,
    showInQuickDonate: true,
    showInDonorCampaigns: false,
    externalLink: "https://www.example.com/ar",
    sortOrder: 1,
    active: true,
  },
];

export const billingInitialValues: BillingData = {
  invoiceLabel: "جود للتبرعات الإلكترونية",
  associationName: "جود للتبرعات الإلكترونية",
  nationalLicenseImageLabel: "صورة الترخيص",
  nationalAddress: "مدينة الرياض، شارع السلام، منطقة 1، حي الحمام، 211.",
  nationalAddressDocumentLabel: "مستند العنوان الوطني",
  unifiedNumber700: "7070008695",
  unifiedNumberDocumentLabel: "مستند الرقم الوطني الموحد 700",
  hasNoTaxRegistration: true,
  taxRegistrationNumber: "رقم الشهادة الضريبية",
  taxRegistrationDocumentLabel: "شهادة التسجيل الضريبي",
};

export const billingOtherRowsInitialValues: BillingOtherRow[] = [];
