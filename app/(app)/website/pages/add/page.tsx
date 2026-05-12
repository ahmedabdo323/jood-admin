"use client";

import { App } from "antd";
import { useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  DEFAULT_WEBSITE_PAGE_FORM_VALUES,
  PageForm,
  type WebsitePageFormSubmitBody,
} from "@/components/website";
import { useLocale } from "@/providers/locale-provider";

async function submitWebsitePage(
  _body: WebsitePageFormSubmitBody,
): Promise<void> {
  await Promise.resolve();
}

export default function WebsitePagesAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("websitePages.addTitle")}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.websitePages"), href: "/website/pages" },
          { label: t("websitePages.addTitle") },
        ]}
      />

      <PageForm
        formKey="create"
        initialValues={DEFAULT_WEBSITE_PAGE_FORM_VALUES}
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
