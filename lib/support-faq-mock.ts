import type { SupportFaqItem } from "@/components/support";

type TFn = (key: string, params?: Record<string, string | number>) => string;

export function buildSupportFaqMockRows(t: TFn): SupportFaqItem[] {
  const date = t("support.faq.mock.date");
  return [
    {
      id: "1",
      question: t("support.faq.mock.q1"),
      answer: t("support.faq.mock.a1"),
      updatedAt: date,
    },
    {
      id: "2",
      question: t("support.faq.mock.q2"),
      answer: t("support.faq.mock.a2"),
      updatedAt: date,
    },
    {
      id: "3",
      question: t("support.faq.mock.q3"),
      answer: t("support.faq.mock.a3"),
      updatedAt: date,
    },
    {
      id: "4",
      question: t("support.faq.mock.q4"),
      answer: t("support.faq.mock.a4"),
      updatedAt: date,
    },
  ];
}
