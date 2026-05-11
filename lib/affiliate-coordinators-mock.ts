export interface CoordinatorDetail {
  id: string;
  name: string;
  phone: string;
  email: string;
  referralLink: string;
  stats: {
    visits: number;
    newDonors: number;
    donationTransactions: number;
    totalDonations: number;
  };
}

const MOCK: CoordinatorDetail[] = [
  {
    id: "1",
    name: "محمد السباعي",
    phone: "966520000001",
    email: "mohamed@test.com",
    referralLink: "association.sabat.io/?a=",
    stats: {
      visits: 0,
      newDonors: 0,
      donationTransactions: 0,
      totalDonations: 0,
    },
  },
  {
    id: "2",
    name: "عمر عبدالرحمن",
    phone: "966520000002",
    email: "omar@test.com",
    referralLink: "association.sabat.io/?a=omar",
    stats: {
      visits: 12,
      newDonors: 3,
      donationTransactions: 8,
      totalDonations: 4500,
    },
  },
];

export function findCoordinatorById(id: string): CoordinatorDetail | undefined {
  return MOCK.find((c) => c.id === id);
}

export interface CoordinatorFormValues {
  name: string;
  email: string;
  phone: string;
  referralLink: string;
}

export function coordinatorDetailToFormValues(
  d: CoordinatorDetail,
): CoordinatorFormValues {
  return {
    name: d.name,
    email: d.email,
    phone: d.phone,
    referralLink: d.referralLink,
  };
}

export const emptyCoordinatorFormValues = (): CoordinatorFormValues => ({
  name: "",
  email: "",
  phone: "",
  referralLink: "",
});
