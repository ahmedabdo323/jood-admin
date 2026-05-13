export type HeaderNotification = {
  id: string;
  titleKey: string;
  subtitleKey: string;
};

export const HEADER_NOTIFICATIONS_MOCK: HeaderNotification[] = [
  {
    id: "1",
    titleKey: "notifications.mock.inquiryTitle",
    subtitleKey: "notifications.mock.inquirySubtitle",
  },
];
