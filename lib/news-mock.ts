export type NewsStatus = "active" | "inactive";
export type NewsType = "general" | "urgent";

export interface NewsRow {
  id: string;
  title: string;
  type: NewsType;
  status: NewsStatus;
}

export function findNewsById(id: string): NewsRow | undefined {
  return buildNewsRows().find((row) => row.id === id);
}

export function buildNewsRows(): NewsRow[] {
  return [
    {
      id: "1",
      title: "أخبار عامة 1",
      type: "general",
      status: "inactive",
    },
    {
      id: "2",
      title: "حملة الشتاء بدأت بتبرعات",
      type: "general",
      status: "active",
    },
    {
      id: "3",
      title: "♡ متجركم الخيري الموثوق - كل تبرع يصنع فرقًا",
      type: "urgent",
      status: "active",
    },
  ];
}
