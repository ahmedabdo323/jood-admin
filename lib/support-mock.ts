export interface SupportRequestRow {
  id: string;
  requestNumber: number;
  requestTitle: string;
  requestType: "technical-support";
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
    updateDate: "23/01/2026",
    updateTime: "AM 11:55",
    status: "under-review",
    requestDate: "09/01/2026",
    requestTime: "PM 03:32",
  },
];
