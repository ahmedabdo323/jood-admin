export interface CorrespondenceSingleHistoryRow {
  id: string;
  sentAt: string;
  content: string;
  mobile: string;
  sendStatus: string;
  resendCount: number;
  supportedCount: number;
}

export interface CorrespondenceBulkHistoryRow {
  id: string;
  sentAt: string;
  content: string;
  recipientsCount: number;
  sentTodayCount: number;
  supportedCount: number;
}

export function buildSingleCorrespondenceHistory(): CorrespondenceSingleHistoryRow[] {
  return [
    {
      id: "1",
      sentAt: "PM 04:04:43 04/24/2026",
      content: "نشكرك على تبرعك، بارك الله فيك.",
      mobile: "966588880000",
      sendStatus: "تم بنجاح",
      resendCount: 1,
      supportedCount: 1,
    },
    {
      id: "2",
      sentAt: "PM 03:12:02 04/24/2026",
      content: "تم استلام تبرعك بنجاح، شكراً لدعمك.",
      mobile: "966501223666",
      sendStatus: "تم بنجاح",
      resendCount: 1,
      supportedCount: 1,
    },
    {
      id: "3",
      sentAt: "PM 07:25:40 04/23/2026",
      content: "يرجى إكمال التبرع عبر الرابط المرسل.",
      mobile: "966507135555",
      sendStatus: "تم بنجاح",
      resendCount: 3,
      supportedCount: 3,
    },
    {
      id: "4",
      sentAt: "PM 02:55:50 04/23/2026",
      content: "تم تحديث حالة طلبكم، نشكر تعاونكم.",
      mobile: "966501335555",
      sendStatus: "تم بنجاح",
      resendCount: 3,
      supportedCount: 3,
    },
  ];
}

export function buildBulkCorrespondenceHistory(): CorrespondenceBulkHistoryRow[] {
  return [];
}
