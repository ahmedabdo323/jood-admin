export type ComplaintMessageType = "complaint" | "suggestion";

export interface ComplaintRow {
  id: string;
  messageNumber: string;
  mobile: string;
  messageType: ComplaintMessageType;
  title: string;
  sendDate: string;
  status: "new";
}

export const COMPLAINTS_MOCK_ROWS: ComplaintRow[] = [
  {
    id: "1",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "test image",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "2",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "عنوان شكوى تجريبية",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "3",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "suggestion",
    title: "test image",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "4",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "عنوان شكوى تجريبية",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "5",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "test image",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "6",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "suggestion",
    title: "عنوان شكوى تجريبية",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "7",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "test image",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "8",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "عنوان شكوى تجريبية",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "9",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "suggestion",
    title: "test image",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "10",
    messageNumber: "+966501235555",
    mobile: "+966501235555",
    messageType: "complaint",
    title: "عنوان شكوى تجريبية",
    sendDate: "PM 03:30 05/05/2026",
    status: "new",
  },
  {
    id: "11",
    messageNumber: "+966501111222",
    mobile: "+966501111222",
    messageType: "complaint",
    title: "test image",
    sendDate: "AM 10:15 04/05/2026",
    status: "new",
  },
  {
    id: "12",
    messageNumber: "+966502222333",
    mobile: "+966502222333",
    messageType: "suggestion",
    title: "اقتراح تحسين الخدمة",
    sendDate: "PM 01:00 03/05/2026",
    status: "new",
  },
  {
    id: "13",
    messageNumber: "+966503333444",
    mobile: "+966503333444",
    messageType: "complaint",
    title: "استفسار بخصوص التبرع",
    sendDate: "PM 08:45 02/05/2026",
    status: "new",
  },
];
