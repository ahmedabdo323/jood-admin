export interface UsersPermissionsRow {
  id: string;
  name: string;
  email: string;
  loggedIn: boolean;
}

export const USERS_PERMISSIONS_MOCK_ROWS: UsersPermissionsRow[] = [
  {
    id: "1",
    name: "عبدالله العتيبي",
    email: "Abdallah@test.com",
    loggedIn: true,
  },
  {
    id: "2",
    name: "Admin 692",
    email: "admin@jood692.local",
    loggedIn: true,
  },
];
