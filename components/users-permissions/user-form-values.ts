import type { UsersPermissionsRow } from "@/lib/users-permissions-mock";
import type { UserPermissionId } from "@/lib/user-permission-options";

export type UserAccountFormValues = {
  name: string;
  phone: string;
  email: string;
  password?: string;
  permissions: UserPermissionId[];
};

export const DEFAULT_USER_ACCOUNT_FORM_VALUES: UserAccountFormValues = {
  name: "",
  phone: "",
  email: "",
  password: "",
  permissions: [],
};

export function usersPermissionsRowToFormValues(
  row: UsersPermissionsRow,
): UserAccountFormValues {
  return {
    name: row.name,
    phone: row.phone,
    email: row.email,
    password: "",
    permissions: [...row.permissions],
  };
}
