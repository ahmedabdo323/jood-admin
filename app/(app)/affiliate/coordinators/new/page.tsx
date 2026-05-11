"use client";

import React, { useMemo } from "react";
import { App } from "antd";
import { useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import { CoordinatorForm } from "@/components/affiliate";
import {
  emptyCoordinatorFormValues,
  type CoordinatorFormValues,
} from "@/lib/affiliate-coordinators-mock";
import { useLocale } from "@/providers/locale-provider";

async function submitCoordinator(_body: CoordinatorFormValues): Promise<void> {
  await Promise.resolve();
}

export default function AffiliateCoordinatorNewPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  const initialValues = useMemo(() => emptyCoordinatorFormValues(), []);

  return (
    <div>
      <PageBreadcrumb
        title={t("affiliate.coordinators.form.titleAdd")}
        items={[
          { label: t("sidebar.adLinks") },
          {
            label: t("sidebar.adLinksCoordinators"),
            href: "/affiliate/coordinators",
          },
          { label: t("affiliate.coordinators.form.breadcrumbAdd") },
        ]}
      />

      <CoordinatorForm
        mode="add"
        initialValues={initialValues}
        onBack={() => router.push("/affiliate/coordinators")}
        onSubmit={async (values) => {
          await submitCoordinator(values);
          message.success(t("common.save"));
          router.push("/affiliate/coordinators");
        }}
      />
    </div>
  );
}
