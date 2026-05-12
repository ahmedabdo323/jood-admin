export interface WebsitePageRow {
  id: string;
  title: string;
  order: number;
  active: boolean;
}

export function findWebsitePageById(id: string): WebsitePageRow | undefined {
  return buildWebsitePagesRows().find((r) => r.id === id);
}

export function buildWebsitePagesRows(): WebsitePageRow[] {
  return [
    { id: "1", title: "حالات التبرع", order: 0, active: true },
    { id: "2", title: "تجريبي", order: 0, active: false },
    { id: "3", title: "حملات المتبرعين", order: 0, active: true },
    { id: "4", title: "الإهداءات", order: 1, active: true },
    { id: "5", title: "المنتجات", order: 2, active: false },
    { id: "6", title: "الأخبار", order: 3, active: true },
    { id: "7", title: "تراخيص الجمعية", order: 4, active: true },
    { id: "8", title: "حاسبة الزكاة", order: 5, active: true },
    { id: "9", title: "استمارة تطوع", order: 6, active: false },
    { id: "10", title: "اتصل بنا", order: 7, active: true },
    { id: "11", title: "قطاف", order: 8, active: false },
    { id: "12", title: "سلة التبرعات", order: 9, active: true },
    { id: "13", title: "إدارة حسابي", order: 10, active: true },
    { id: "14", title: "الحسابات البنكية", order: 11, active: true },
    { id: "15", title: "سياسة الخصوصية", order: 12, active: true },
    { id: "16", title: "شروط الاستخدام", order: 13, active: true },
    { id: "17", title: "طلب مشروع", order: 14, active: true },
    { id: "18", title: "تست", order: 17, active: false },
  ];
}
