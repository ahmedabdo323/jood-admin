"use client";

import React, { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { App, Button, Card, Empty } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import {
  PageForm,
  websitePageRowToFormValues,
  type WebsitePageFormSubmitBody,
} from "@/components/website";
import { useLocale } from "@/providers/locale-provider";
import { findWebsitePageById } from "@/lib/website-pages-mock";

async function submitWebsitePage(
  _body: WebsitePageFormSubmitBody,
): Promise<void> {
  await Promise.resolve();
}

export default function WebsitePagesEditPage() {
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

  const row = useMemo(() => (id ? findWebsitePageById(id) : undefined), [id]);

  if (!row) {
    return (
      <div>
        <PageBreadcrumb
          title={t("websitePages.editTitle")}
          items={[
            { label: t("sidebar.website") },
            { label: t("sidebar.websitePages"), href: "/website/pages" },
            { label: id || "—" },
            { label: t("websitePages.editTitle") },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t("websitePages.editNotFound")}>
            <Button
              type="primary"
              onClick={() => router.push("/website/pages")}
            >
              {t("common.back")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const initialValues = useMemo(() => websitePageRowToFormValues(row), [row]);

  return (
    <div>
      <PageBreadcrumb
        title={t("websitePages.editTitle")}
        subtitle={row.title}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.websitePages"), href: "/website/pages" },
          { label: row.title },
          { label: t("websitePages.editTitle") },
        ]}
      />

      <PageForm
        key={row.id}
        formKey="edit"
        initialValues={initialValues}
        submitLabel={t("common.save")}
        onBack={() => router.push("/website/pages")}
        onSubmit={async (body) => {
          await submitWebsitePage(body);
          message.success(t("common.save"));
          router.push("/website/pages");
        }}
      />
    </div>
  );
}
