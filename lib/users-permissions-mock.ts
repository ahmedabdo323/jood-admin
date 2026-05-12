import type { UserPermissionId } from "@/lib/user-permission-options";
import { USER_PERMISSION_IDS } from "@/lib/user-permission-options";

export interface UsersPermissionsRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  loggedIn: boolean;
  permissions: UserPermissionId[];
}

export const USERS_PERMISSIONS_MOCK_ROWS: UsersPermissionsRow[] = [
  {
    id: "1",
    name: "عبدالله العتيبي",
    email: "Abdallah@test.com",
    phone: "+966501234567",
    loggedIn: true,
    permissions: USER_PERMISSION_IDS.slice(0, 12) as UserPermissionId[],
  },
  {
    id: "2",
    name: "Admin 692",
    email: "admin@jood692.local",
    phone: "+966509999999",
    loggedIn: true,
    permissions: USER_PERMISSION_IDS.slice(12, 24) as UserPermissionId[],
  },
];

export function getUsersPermissionsRowById(
  id: string,
): UsersPermissionsRow | undefined {
  return USERS_PERMISSIONS_MOCK_ROWS.find((r) => r.id === id);
}
