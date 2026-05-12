"use client";

import React, { useMemo } from "react";
import { App, Button, Empty } from "antd";
import { useParams, useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  UserPermissionForm,
  usersPermissionsRowToFormValues,
  type UserAccountFormValues,
} from "@/components/users-permissions";
import { getUsersPermissionsRowById } from "@/lib/users-permissions-mock";
import { useLocale } from "@/providers/locale-provider";

export default function UsersPermissionsEditPage() {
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

  const row = useMemo(
    () => (id ? getUsersPermissionsRowById(id) : undefined),
    [id],
  );

  if (!row) {
    return (
      <div>
        <PageBreadcrumb
          title={t("usersPermissions.form.titleEdit")}
          items={[
            {
              label: t("sidebar.usersPermissions"),
              href: "/users-permissions",
            },
            { label: t("usersPermissions.editBreadcrumb") },
          ]}
        />
        <Empty description={t("common.noData")}>
          <Button
            type="primary"
            onClick={() => router.push("/users-permissions")}
          >
            {t("common.back")}
          </Button>
        </Empty>
      </div>
    );
  }

  const initialValues = useMemo(
    () => usersPermissionsRowToFormValues(row),
    [row],
  );

  return (
    <div>
      <PageBreadcrumb
        title={t("usersPermissions.form.titleEdit")}
        items={[
          {
            label: t("sidebar.usersPermissions"),
            href: "/users-permissions",
          },
          { label: t("usersPermissions.editBreadcrumb") },
        ]}
      />

      <UserPermissionForm
        mode="edit"
        formKey={`user-edit-${row.id}`}
        initialValues={initialValues}
        onBack={() => router.push("/users-permissions")}
        onSubmit={async (_values: UserAccountFormValues) => {
          await Promise.resolve();
          message.success(t("usersPermissions.form.saveSuccess"));
          router.push("/users-permissions");
        }}
      />
    </div>
  );
}
