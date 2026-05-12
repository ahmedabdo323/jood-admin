/** Permission keys and labels (en/ar) kept here to avoid huge locale tables. */

export const USER_PERMISSION_IDS = [
  "donations",
  "edit_association_data",
  "donors",
  "edit_products",
  "message_balance",
  "edit_main_banner",
  "view_complaints_suggestions",
  "view_project_requests",
  "arrange_home_elements",
  "our_partners",
  "customer_comments",
  "donate_sms",
  "project_tagging",
  "ad_coordinators",
  "abandoned_carts",
  "language_inputs",
  "transfer_management",
  "dashboard",
  "view_projects",
  "view_dedications",
  "edit_dedications",
  "product_shipping_requests",
  "view_site_pages",
  "permissions_admin",
  "maintenance_mode",
  "mobile_message_nature",
  "popups",
  "financial_supervisor_report",
  "view_system_updates",
  "surveys",
  "coordinator_link_donations",
  "export_data",
  "news_categories",
  "association_data",
  "edit_projects",
  "view_products",
  "send_message",
  "view_main_banner",
  "edit_site_pages",
  "home_settings",
  "view_volunteer_forms",
  "statistics",
  "platform_statistics",
  "ratings",
  "what_they_said_about_us",
  "ad_links",
  "settings",
  "technical_support_requests",
  "news",
] as const;

export type UserPermissionId = (typeof USER_PERMISSION_IDS)[number];

export const USER_PERMISSION_LABELS: Record<
  UserPermissionId,
  { en: string; ar: string }
> = {
  donations: { en: "Donations", ar: "التبرعات" },
  edit_association_data: {
    en: "Edit association data",
    ar: "تعديل بيانات الجمعية",
  },
  donors: { en: "Donors", ar: "المتبرعين" },
  edit_products: { en: "Edit products", ar: "تعديل المنتجات" },
  message_balance: { en: "Message balance", ar: "رصيد الرسائل" },
  edit_main_banner: {
    en: "Edit main banner",
    ar: "تعديل البانر الرئيسي",
  },
  view_complaints_suggestions: {
    en: "View complaints and suggestions",
    ar: "عرض الشكاوي و الاقتراحات",
  },
  view_project_requests: {
    en: "View project requests",
    ar: "عرض طلبات المشاريع",
  },
  arrange_home_elements: {
    en: "Arrange home elements",
    ar: "ترتيب عناصر الرئيسية",
  },
  our_partners: { en: "Our partners", ar: "شركاؤنا" },
  customer_comments: {
    en: "Customer comments",
    ar: "تعليقات العملاء",
  },
  donate_sms: {
    en: "Donate via SMS",
    ar: "التبرع بالرسائل النصية",
  },
  project_tagging: {
    en: "Project tagging",
    ar: "وسم المشاريع",
  },
  ad_coordinators: {
    en: "Ad coordinators",
    ar: "منسقين الإعلانات",
  },
  abandoned_carts: {
    en: "Abandoned carts",
    ar: "السلات المتروكة",
  },
  language_inputs: {
    en: "Language inputs",
    ar: "مدخلات اللغة",
  },
  transfer_management: {
    en: "Transfer management",
    ar: "إدارة التحويلات",
  },
  dashboard: { en: "Dashboard", ar: "لوحة المعلومات" },
  view_projects: { en: "View projects", ar: "عرض المشاريع" },
  view_dedications: {
    en: "View dedications",
    ar: "عرض الإهداءات",
  },
  edit_dedications: {
    en: "Edit dedications",
    ar: "تعديل الإهداءات",
  },
  product_shipping_requests: {
    en: "Product shipping requests",
    ar: "طلبات شحن المنتجات",
  },
  view_site_pages: {
    en: "View site pages",
    ar: "عرض صفحات الموقع",
  },
  permissions_admin: {
    en: "Permissions",
    ar: "الصلاحيات",
  },
  maintenance_mode: {
    en: "Maintenance mode",
    ar: "وضع الصيانة",
  },
  mobile_message_nature: {
    en: "Mobile message nature",
    ar: "طبيعة رسائل الجوال",
  },
  popups: { en: "Pop-ups", ar: "النوافذ المنبثقة" },
  financial_supervisor_report: {
    en: "Financial supervisor report",
    ar: "تقرير المشرف المالي",
  },
  view_system_updates: {
    en: "View system updates",
    ar: "عرض تحديثات النظام",
  },
  surveys: { en: "Surveys", ar: "الاستطلاعات" },
  coordinator_link_donations: {
    en: "Coordinator link donations",
    ar: "تبرعات روابط المنسقين",
  },
  export_data: { en: "Export data", ar: "تصدير البيانات" },
  news_categories: {
    en: "News categories",
    ar: "تصنيفات الأخبار",
  },
  association_data: {
    en: "Association data",
    ar: "بيانات الجمعية",
  },
  edit_projects: { en: "Edit projects", ar: "تعديل المشاريع" },
  view_products: { en: "View products", ar: "عرض المنتجات" },
  send_message: { en: "Send message", ar: "ارسال رسالة" },
  view_main_banner: {
    en: "View main banner",
    ar: "عرض البانر الرئيسي",
  },
  edit_site_pages: {
    en: "Edit site pages",
    ar: "تعديل صفحات الموقع",
  },
  home_settings: {
    en: "Home settings",
    ar: "اعدادات الرئيسية",
  },
  view_volunteer_forms: {
    en: "View volunteer forms",
    ar: "عرض استمارات التطوع",
  },
  statistics: { en: "Statistics", ar: "الإحصاءات" },
  platform_statistics: {
    en: "Platform statistics",
    ar: "احصائيات المنصة",
  },
  ratings: { en: "Ratings", ar: "التقييمات" },
  what_they_said_about_us: {
    en: "What they said about us",
    ar: "قالوا عنا",
  },
  ad_links: { en: "Ad links", ar: "روابط الإعلانات" },
  settings: { en: "Settings", ar: "الإعدادات" },
  technical_support_requests: {
    en: "Technical support requests",
    ar: "طلبات الدعم الفني",
  },
  news: { en: "News", ar: "الأخبار" },
};

export function splitPermissionIdsIntoColumns(): [
  UserPermissionId[],
  UserPermissionId[],
  UserPermissionId[],
] {
  const ids = [...USER_PERMISSION_IDS];
  const c = Math.ceil(ids.length / 3);
  return [ids.slice(0, c), ids.slice(c, 2 * c), ids.slice(2 * c)];
}

export function permissionLabel(
  id: UserPermissionId,
  locale: "en" | "ar",
): string {
  const row = USER_PERMISSION_LABELS[id];
  return locale === "ar" ? row.ar : row.en;
}
