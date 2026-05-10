export type ProjectReportRow = {
  id: string;
  reportName: string;
  projectName: string;
  periodFrom: string;
  periodTo: string;
  dateAdded: string;
  publishDate: string;
};

export function buildProjectReports(): ProjectReportRow[] {
  return [
    {
      id: "1",
      reportName: "test",
      projectName: "درع تذكاري - 1",
      periodFrom: "",
      periodTo: "",
      dateAdded: "04/26/2026",
      publishDate: "",
    },
    {
      id: "2",
      reportName: "تقرير ربع سنوي",
      projectName: "مشروع الإسكان الخيري",
      periodFrom: "01/01/2026",
      periodTo: "31/03/2026",
      dateAdded: "03/15/2026",
      publishDate: "03/20/2026",
    },
    {
      id: "3",
      reportName: "ملخص التبرعات",
      projectName: "كفالة أيتام",
      periodFrom: "",
      periodTo: "",
      dateAdded: "02/01/2026",
      publishDate: "",
    },
  ];
}
