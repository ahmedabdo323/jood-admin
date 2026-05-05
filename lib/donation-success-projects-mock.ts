export const DONATION_SUCCESS_PROJECT_IDS = [
  "wessal",
  "mosques",
  "ramadan",
  "distress_relief",
  "orphan_joy",
  "orphan_housing",
  "training_center",
  "mushafs_1000",
] as const;

export type DonationSuccessProjectId =
  (typeof DONATION_SUCCESS_PROJECT_IDS)[number];
