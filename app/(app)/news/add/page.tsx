"use client";

import { App } from "antd";
import { useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  DEFAULT_NEWS_FORM_VALUES,
  NewsForm,
  type NewsFormSubmitBody,
} from "@/components/news";
import { useLocale } from "@/providers/locale-provider";

async function submitNews(_body: NewsFormSubmitBody): Promise<void> {
  await Promise.resolve();
}

export default function NewsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("news.add")}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.news"), href: "/news" },
          { label: t("news.add") },
        ]}
      />

      <NewsForm
        formKey="create"
        initialValues={DEFAULT_NEWS_FORM_VALUES}
        previewFallbackId="0"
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
