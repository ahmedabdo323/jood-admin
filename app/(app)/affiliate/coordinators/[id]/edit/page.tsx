"use client";

import React, { useMemo } from "react";
import { App, Button, Card, Empty } from "antd";
import { useParams, useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import { CoordinatorForm } from "@/components/affiliate";
import {
  coordinatorDetailToFormValues,
  findCoordinatorById,
  type CoordinatorFormValues,
} from "@/lib/affiliate-coordinators-mock";
import { useLocale } from "@/providers/locale-provider";

async function submitCoordinator(
  _id: string,
  _body: CoordinatorFormValues,
): Promise<void> {
  await Promise.resolve();
}

export default function AffiliateCoordinatorEditPage() {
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

  const coordinator = useMemo(
    () => (id ? findCoordinatorById(id) : undefined),
    [id],
  );
  const initialValues = useMemo(
    () =>
      coordinator ? coordinatorDetailToFormValues(coordinator) : undefined,
    [coordinator],
  );

  if (!coordinator || !initialValues) {
    return (
      <div>
        <PageBreadcrumb
          title={t("affiliate.coordinators.detail.notFound")}
          items={[
            { label: t("sidebar.adLinks") },
            {
              label: t("sidebar.adLinksCoordinators"),
              href: "/affiliate/coordinators",
            },
            { label: id || "—" },
            { label: t("affiliate.coordinators.form.breadcrumbEdit") },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t("affiliate.coordinators.detail.notFound")}>
            <Button
              type="primary"
              onClick={() => router.push("/affiliate/coordinators")}
            >
              {t("affiliate.coordinators.detail.backToList")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageBreadcrumb
        title={t("affiliate.coordinators.form.titleEdit")}
        items={[
          { label: t("sidebar.adLinks") },
          {
            label: t("sidebar.adLinksCoordinators"),
            href: "/affiliate/coordinators",
          },
          {
            label: coordinator.name,
            href: `/affiliate/coordinators/${encodeURIComponent(id)}`,
          },
          { label: t("affiliate.coordinators.form.breadcrumbEdit") },
        ]}
      />

      <CoordinatorForm
        key={coordinator.id}
        mode="edit"
        initialValues={initialValues}
        onBack={() =>
          router.push(`/affiliate/coordinators/${encodeURIComponent(id)}`)
        }
        onSubmit={async (values) => {
          await submitCoordinator(id, values);
          message.success(t("common.save"));
          router.push(`/affiliate/coordinators/${encodeURIComponent(id)}`);
        }}
      />
    </div>
  );
}
