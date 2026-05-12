"use client";

import React, { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { App, Button, Card, Empty } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import {
  PopupForm,
  popupRowToFormValues,
  type PopupFormSubmitBody,
} from "@/components/website-popups";
import { useLocale } from "@/providers/locale-provider";
import { findPopupWindowById } from "@/lib/popup-windows-mock";

async function submitPopup(_body: PopupFormSubmitBody): Promise<void> {
  await Promise.resolve();
}

export default function WebsitePopupsEditPage() {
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

  const row = useMemo(() => (id ? findPopupWindowById(id) : undefined), [id]);

  if (!row) {
    return (
      <div>
        <PageBreadcrumb
          title={t("popups.editTitle")}
          items={[
            { label: t("sidebar.website") },
            { label: t("sidebar.popupWindows"), href: "/website/popups" },
            { label: id || "—" },
            { label: t("popups.editTitle") },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t("popups.editNotFound")}>
            <Button
              type="primary"
              onClick={() => router.push("/website/popups")}
            >
              {t("common.back")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const initialValues = useMemo(() => popupRowToFormValues(row), [row]);

  return (
    <div>
      <PageBreadcrumb
        title={t("popups.editTitle")}
        subtitle={row.title}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.popupWindows"), href: "/website/popups" },
          { label: row.title },
          { label: t("popups.editTitle") },
        ]}
      />

      <PopupForm
        key={row.id}
        formKey="edit"
        initialValues={initialValues}
        submitLabel={t("common.save")}
        onBack={() => router.push("/website/popups")}
        onSubmit={async (body) => {
          await submitPopup(body);
          message.success(t("common.save"));
          router.push("/website/popups");
        }}
      />
    </div>
  );
}
