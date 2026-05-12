"use client";

import { App } from "antd";
import { useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  DEFAULT_POPUP_FORM_VALUES,
  PopupForm,
  type PopupFormSubmitBody,
} from "@/components/website-popups";
import { useLocale } from "@/providers/locale-provider";

async function submitPopup(_body: PopupFormSubmitBody): Promise<void> {
  await Promise.resolve();
}

export default function WebsitePopupsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("popups.addTitle")}
        items={[
          { label: t("sidebar.website") },
          { label: t("sidebar.popupWindows"), href: "/website/popups" },
          { label: t("popups.addTitle") },
        ]}
      />

      <PopupForm
        formKey="create"
        initialValues={DEFAULT_POPUP_FORM_VALUES}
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
