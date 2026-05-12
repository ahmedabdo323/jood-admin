import type { UploadFile } from "antd/es/upload/interface";
import type {
  SupportRequestRow,
  SupportRequestTypeKey,
} from "@/lib/support-mock";

export type SupportRequestFormValues = {
  requestType: SupportRequestTypeKey | undefined;
  requestTitle: string;
  details: string;
  attachments: UploadFile[];
};

export const SUPPORT_REQUEST_TYPE_OPTIONS: {
  value: SupportRequestTypeKey;
}[] = [
  { value: "technical-support" },
  { value: "billing-inquiry" },
  { value: "feature-suggestion" },
];

export const DEFAULT_SUPPORT_REQUEST_FORM_VALUES: SupportRequestFormValues = {
  requestType: undefined,
  requestTitle: "",
  details: "",
  attachments: [],
};

export function supportRequestRowToFormValues(
  row: SupportRequestRow,
): SupportRequestFormValues {
  return {
    requestType: row.requestType,
    requestTitle: row.requestTitle,
    details: row.details ?? "",
    attachments: [],
  };
}
