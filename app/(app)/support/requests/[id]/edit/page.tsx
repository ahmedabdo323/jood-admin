"use client";

import React, { useMemo } from "react";
import { App, Empty, Button } from "antd";
import { useParams, useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  SupportRequestForm,
  supportRequestRowToFormValues,
  type SupportRequestFormValues,
} from "@/components/support";
import { getSupportRequestById } from "@/lib/support-mock";
import { useLocale } from "@/providers/locale-provider";

export default function SupportRequestsEditPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const params = useParams();
  const id =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
        ? params.id[0]
        : "";

  const row = useMemo(() => (id ? getSupportRequestById(id) : undefined), [id]);

  if (!row) {
    return (
      <div>
        <PageBreadcrumb
          title={t("support.requests.editBreadcrumb")}
          items={[
            {
              label: t("support.requests.pageTitle"),
              href: "/support/requests",
            },
            { label: t("support.requests.editBreadcrumb") },
          ]}
        />
        <Empty description={t("common.noData")}>
          <Button
            type="primary"
            onClick={() => router.push("/support/requests")}
          >
            {t("common.back")}
          </Button>
        </Empty>
      </div>
    );
  }

  const initialValues = useMemo(
    () => supportRequestRowToFormValues(row),
    [row],
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("support.requests.form.pageTitle")}
        items={[
          { label: t("support.requests.pageTitle"), href: "/support/requests" },
          { label: t("support.requests.editBreadcrumb") },
        ]}
      />

      <SupportRequestForm
        formKey={`support-request-edit-${row.id}`}
        initialValues={initialValues}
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
