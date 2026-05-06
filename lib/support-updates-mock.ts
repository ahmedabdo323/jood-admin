export interface SupportUpdateRow {
  id: string;
  alert: string;
  addedDate: string;
}

export const SUPPORT_UPDATES_MOCK_ROWS: SupportUpdateRow[] = [
  {
    id: "1",
    alert: "تم اضافة رد على طلب الشراء للمتبرع رقم 26",
    addedDate: "26/02/2025",
  },
  {
    id: "2",
    alert:
      "طلب استفسار مقدم من: جود للتبرعات الإلكترونية - نسخة تجريبية طلب 24",
    addedDate: "06/02/2025",
  },
];
