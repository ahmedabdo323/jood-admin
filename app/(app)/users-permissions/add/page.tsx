"use client";

import { App } from "antd";
import { useRouter } from "next/navigation";
import { PageBreadcrumb } from "@/components/layout";
import {
  DEFAULT_USER_ACCOUNT_FORM_VALUES,
  UserPermissionForm,
  type UserAccountFormValues,
} from "@/components/users-permissions";
import { useLocale } from "@/providers/locale-provider";

export default function UsersPermissionsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  return (
    <div>
      <PageBreadcrumb
        title={t("usersPermissions.form.titleAdd")}
        items={[
          {
            label: t("sidebar.usersPermissions"),
            href: "/users-permissions",
          },
          { label: t("usersPermissions.addBreadcrumb") },
        ]}
      />

      <UserPermissionForm
        mode="add"
        formKey="user-add"
        initialValues={DEFAULT_USER_ACCOUNT_FORM_VALUES}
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
