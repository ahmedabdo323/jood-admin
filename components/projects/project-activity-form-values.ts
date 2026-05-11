import type { UploadFile } from "antd/es/upload/interface";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import type { ProjectRow } from "@/lib/current-projects-mock";

export type Lang = "ar" | "en" | "fr";

export type CreateProjectFormValues = {
  translations: Record<
    Lang,
    {
      title_on_page: string;
      project_name: string;
      project_brief: string;
      project_details: string;
    }
  >;
  symbolic_image?: UploadFile[];
  project_link: string;
  required_amount: string;
  category: string;
  project_type: string;
  start_date?: Dayjs;
  end_date?: Dayjs;
  minimum_donation: number;
  max_previous_donations: number;
  project_status_start: string;
  show_open_projects_on_completion: string;
  national_center_donation_redirect_link: string;
  show_on_home_page: boolean;
  hide_project_from_store: boolean;
  show_achievement_indicator: boolean;
  project_completion_alert: boolean;
  copy_project: boolean;
  show_endowment_certificate: boolean;
  show_in_quick_donation_list: boolean;
  seo_title: string;
  seo_keywords: string;
  seo_description: string;
  custom_link: string;
  endowment_certificate_images: Record<Lang, UploadFile[]>;
};

export type CreateProjectSubmitBody = Omit<
  CreateProjectFormValues,
  "start_date" | "end_date" | "symbolic_image" | "endowment_certificate_images"
> & {
  start_date: string | null;
  end_date: string | null;
  symbolic_image: string[];
  endowment_certificate_images: Record<Lang, string[]>;
};

export const CREATE_PROJECT_DEFAULT_INITIAL_VALUES: CreateProjectFormValues = {
  translations: {
    ar: {
      title_on_page: "",
      project_name: "",
      project_brief: "",
      project_details: "",
    },
    en: {
      title_on_page: "",
      project_name: "",
      project_brief: "",
      project_details: "",
    },
    fr: {
      title_on_page: "",
      project_name: "",
      project_brief: "",
      project_details: "",
    },
  },
  symbolic_image: [],
  project_link: "https://2030.jood.fund/p/0",
  required_amount: "",
  category: "",
  project_type: "other",
  minimum_donation: 0,
  max_previous_donations: 0,
  project_status_start: "other",
  show_open_projects_on_completion: "yes",
  national_center_donation_redirect_link: "",
  show_on_home_page: false,
  hide_project_from_store: false,
  show_achievement_indicator: false,
  project_completion_alert: false,
  copy_project: false,
  show_endowment_certificate: false,
  show_in_quick_donation_list: false,
  seo_title: "",
  seo_keywords: "",
  seo_description: "",
  custom_link: "",
  endowment_certificate_images: {
    ar: [],
    en: [],
    fr: [],
  },
};

export function normFile(e: { fileList?: UploadFile[] } | UploadFile[]) {
  if (Array.isArray(e)) return e;
  return e?.fileList ?? [];
}

export function serializeProjectFormValues(
  values: CreateProjectFormValues,
): CreateProjectSubmitBody {
  return {
    ...values,
    start_date: values.start_date
      ? dayjs(values.start_date).format("YYYY-MM-DD")
      : null,
    end_date: values.end_date
      ? dayjs(values.end_date).format("YYYY-MM-DD")
      : null,
    symbolic_image:
      values.symbolic_image?.map((f) => f.name).filter(Boolean) ?? [],
    endowment_certificate_images: {
      ar:
        values.endowment_certificate_images.ar
          ?.map((f) => f.name)
          .filter(Boolean) ?? [],
      en:
        values.endowment_certificate_images.en
          ?.map((f) => f.name)
          .filter(Boolean) ?? [],
      fr:
        values.endowment_certificate_images.fr
          ?.map((f) => f.name)
          .filter(Boolean) ?? [],
    },
  };
}

function translationBlock(name: string) {
  return {
    title_on_page: name,
    project_name: name,
    project_brief: "",
    project_details: "",
  };
}

export function projectRowToCreateProjectFormValues(
  row: ProjectRow,
): CreateProjectFormValues {
  return {
    ...CREATE_PROJECT_DEFAULT_INITIAL_VALUES,
    translations: {
      ar: translationBlock(row.name),
      en: translationBlock(row.name),
      fr: translationBlock(row.name),
    },
    required_amount: String(row.requiredAmount),
    category: row.categories,
    show_on_home_page: row.status === "active",
    show_achievement_indicator: row.verificationPercent >= 50,
    seo_title: row.name,
    seo_description: `${row.name} — ${row.categories}`,
  };
}
