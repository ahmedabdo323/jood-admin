import type { SupportGuideSection } from "@/components/support";

type TFn = (key: string, params?: Record<string, string | number>) => string;

export function buildSupportDashboardGuideSections(
  t: TFn,
): SupportGuideSection[] {
  return [
    {
      id: "section-1",
      order: "1",
      title: t("support.dashboardGuide.s1.title"),
      items: [
        {
          id: "section-1-item-1",
          order: "1.1",
          label: t("support.dashboardGuide.s1.i1"),
        },
        {
          id: "section-1-item-2",
          order: "1.2",
          label: t("support.dashboardGuide.s1.i2"),
        },
        {
          id: "section-1-item-3",
          order: "1.3",
          label: t("support.dashboardGuide.s1.i3"),
        },
      ],
    },
    {
      id: "section-2",
      order: "2",
      title: t("support.dashboardGuide.s2.title"),
      items: [
        {
          id: "section-2-item-1",
          order: "2.1",
          label: t("support.dashboardGuide.s2.i1"),
        },
        {
          id: "section-2-item-2",
          order: "2.2",
          label: t("support.dashboardGuide.s2.i2"),
        },
        {
          id: "section-2-item-3",
          order: "2.3",
          label: t("support.dashboardGuide.s2.i3"),
        },
      ],
    },
    {
      id: "section-3",
      order: "3",
      title: t("support.dashboardGuide.s3.title"),
      items: [
        {
          id: "section-3-item-1",
          order: "3.1",
          label: t("support.dashboardGuide.s3.i1"),
        },
        {
          id: "section-3-item-2",
          order: "3.2",
          label: t("support.dashboardGuide.s3.i2"),
        },
      ],
    },
    {
      id: "section-4",
      order: "4",
      title: t("support.dashboardGuide.s4.title"),
      items: [
        {
          id: "section-4-item-1",
          order: "4.0",
          label: t("support.dashboardGuide.s4.i1"),
        },
        {
          id: "section-4-item-2",
          order: "4.1",
          label: t("support.dashboardGuide.s4.i2"),
        },
      ],
    },
  ];
}
