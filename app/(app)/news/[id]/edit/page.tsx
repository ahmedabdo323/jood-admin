"use client";

import React, { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { App, Button, Card, Empty } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import {
  NewsForm,
  newsRowToFormValues,
  type NewsFormSubmitBody,
} from "@/components/news";
import { useLocale } from "@/providers/locale-provider";
import { findNewsById } from "@/lib/news-mock";

async function submitNews(_body: NewsFormSubmitBody): Promise<void> {
  await Promise.resolve();
}

export default function NewsEditPage() {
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

  const row = useMemo(() => (id ? findNewsById(id) : undefined), [id]);

  if (!row) {
    return (
      <div>
        <PageBreadcrumb
          title={t("news.editTitle")}
          items={[
            { label: t("sidebar.website") },
            { label: t("sidebar.news"), href: "/news" },
            { label: id || "—" },
            { label: t("news.editTitle") },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t("news.editNotFound")}>
            <Button type="primary" onClick={() => router.push("/news")}>
              {t("common.back")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const initialValues = useMemo(() => newsRowToFormValues(row), [row]);

  return (
    <div>
      <PageBreadcrumb
        title={t("news.editTitle")}
        subtitle={row.title}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.news"), href: "/news" },
          { label: row.title },
          { label: t("news.editTitle") },
        ]}
      />

      <NewsForm
        key={row.id}
        formKey="edit"
        initialValues={initialValues}
        previewFallbackId={row.id}
        submitLabel={t("common.save")}
        onBack={() => router.push("/news")}
        onSubmit={async (body) => {
          await submitNews(body);
          message.success(t("common.save"));
          router.push("/news");
        }}
      />
    </div>
  );
}
