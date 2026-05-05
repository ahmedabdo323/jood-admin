export interface NewsCategoryRow {
  id: string;
  title: string;
  status: "active" | "inactive";
}

export function buildNewsCategoryRows(): NewsCategoryRow[] {
  return [
    { id: "1", title: "أخبار عاجلة", status: "active" },
    { id: "2", title: "أخبار هامة", status: "active" },
  ];
}
