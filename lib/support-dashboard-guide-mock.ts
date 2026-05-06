import type { SupportGuideSection } from "@/components/support";

export const SUPPORT_DASHBOARD_GUIDE_SECTIONS: SupportGuideSection[] = [
  {
    id: "section-1",
    order: "1",
    title: "اقسام التبرعات",
    items: [
      { id: "section-1-item-1", order: "1.1", label: "التبرع المفتوح" },
      { id: "section-1-item-2", order: "1.2", label: "التبرع بالإستقطاع" },
      { id: "section-1-item-3", order: "1.3", label: "اهداء التبرع" },
    ],
  },
  {
    id: "section-2",
    order: "2",
    title: "الدليل التدريبي",
    items: [
      { id: "section-2-item-1", order: "2.1", label: "تفاصيل 2" },
      { id: "section-2-item-2", order: "2.2", label: "الدليل التدريبي للادمن" },
      {
        id: "section-2-item-3",
        order: "2.3",
        label: "الدليل التدريبي للمتبرع",
      },
    ],
  },
  {
    id: "section-3",
    order: "3",
    title: "الاعدادات",
    items: [
      { id: "section-3-item-1", order: "3.1", label: "تفاصيل" },
      { id: "section-3-item-2", order: "3.2", label: "تفاصيل3" },
    ],
  },
  {
    id: "section-4",
    order: "4",
    title: "طرق الدفع",
    items: [
      { id: "section-4-item-1", order: "4.0", label: "التحويل البنكي" },
      { id: "section-4-item-2", order: "4.1", label: "الفيزا" },
    ],
  },
];
