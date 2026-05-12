export interface SupportUpdateRow {
  id: string;
  /** Short title shown in list and as notification heading on the detail page. */
  alert: string;
  /** Full body shown on the detail page. */
  details: string;
  addedDate: string;
}

export const SUPPORT_UPDATES_MOCK_ROWS: SupportUpdateRow[] = [
  {
    id: "1",
    alert: "تم إضافة رد على طلب الدعم الفني رقم 47",
    details: "تم إضافة رد على طلب الدعم الفني رقم 47",
    addedDate: "26/02/2025",
  },
  {
    id: "2",
    alert:
      "طلب استفسار مقدم من: جود للتبرعات الإلكترونية - نسخة تجريبية طلب 24",
    details:
      "تم استلام طلب الاستفسار وسيتم الرد عليك من فريق الدعم في أقرب وقت.",
    addedDate: "06/02/2025",
  },
];

export function getSupportUpdateById(id: string): SupportUpdateRow | undefined {
  return SUPPORT_UPDATES_MOCK_ROWS.find((r) => r.id === id);
}
