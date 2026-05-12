export type SupportRequestTypeKey =
  | "technical-support"
  | "billing-inquiry"
  | "feature-suggestion";

export interface SupportRequestRow {
  id: string;
  requestNumber: number;
  requestTitle: string;
  requestType: SupportRequestTypeKey;
  /** Long description (edit form). */
  details?: string;
  updateDate: string;
  updateTime: string;
  status: "under-review";
  requestDate: string;
  requestTime: string;
}

export const SUPPORT_REQUESTS_MOCK_ROWS: SupportRequestRow[] = [
  {
    id: "1",
    requestNumber: 47,
    requestTitle: "تغير رقم الواتساب",
    requestType: "technical-support",
    details: "أرغب في تحديث رقم الواتساب المرتبط بالحساب.",
    updateDate: "23/01/2026",
    updateTime: "AM 11:55",
    status: "under-review",
    requestDate: "09/01/2026",
    requestTime: "PM 03:32",
  },
];

export function getSupportRequestById(
  id: string,
): SupportRequestRow | undefined {
  return SUPPORT_REQUESTS_MOCK_ROWS.find((r) => r.id === id);
}
