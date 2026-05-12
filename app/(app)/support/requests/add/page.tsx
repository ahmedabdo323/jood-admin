"use client";

import { App } from "antd";
import { useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  DEFAULT_SUPPORT_REQUEST_FORM_VALUES,
  SupportRequestForm,
  type SupportRequestFormValues,
} from "@/components/support";
import { useLocale } from "@/providers/locale-provider";

export default function SupportRequestsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("support.requests.form.pageTitle")}
        items={[
          { label: t("support.requests.pageTitle"), href: "/support/requests" },
          { label: t("support.requests.addBreadcrumb") },
        ]}
      />

      <SupportRequestForm
        formKey="support-request-add"
        initialValues={DEFAULT_SUPPORT_REQUEST_FORM_VALUES}
        onBack={() => router.push("/support/requests")}
        onSubmit={async (_values: SupportRequestFormValues) => {
          await Promise.resolve();
          message.success(t("support.requests.form.submitSuccess"));
          router.push("/support/requests");
        }}
      />
    </div>
  );
}
