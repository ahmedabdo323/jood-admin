export type ProjectStatus = 'active' | 'inactive';

export type ProjectRow = {
  id: string;
  thumbColor: string;
  code: number;
  name: string;
  categories: string;
  requiredAmount: number;
  totalAmount: number;
  donationCount: number;
  verificationPercent: number;
  status: ProjectStatus;
  donationType: string;
};

const MOCK_TEMPLATE: ProjectRow[] = [
  {
    id: 't1',
    thumbColor: '#5dbebd',
    code: 48623,
    name: 'مشروع إسكان عائلات',
    categories: 'إسكان',
    requiredAmount: 500000,
    totalAmount: 320000,
    donationCount: 42,
    verificationPercent: 78,
    status: 'active',
    donationType: 'عام',
  },
  {
    id: 't2',
    thumbColor: '#6366f1',
    code: 48624,
    name: 'كفالة أيتام',
    categories: 'كفالة الأيتام',
    requiredAmount: 120000,
    totalAmount: 120000,
    donationCount: 88,
    verificationPercent: 100,
    status: 'active',
    donationType: 'كفالة',
  },
  {
    id: 't3',
    thumbColor: '#ea580c',
    code: 48625,
    name: 'رعاية طبية',
    categories: 'رعاية طبية',
    requiredAmount: 200000,
    totalAmount: 45000,
    donationCount: 12,
    verificationPercent: 45,
    status: 'inactive',
    donationType: 'عام',
  },
  {
    id: 't4',
    thumbColor: '#16a34a',
    code: 48626,
    name: 'بناء مسجد',
    categories: 'بناء المساجد',
    requiredAmount: 800000,
    totalAmount: 610000,
    donationCount: 120,
    verificationPercent: 92,
    status: 'active',
    donationType: 'عام',
  },
  {
    id: 't5',
    thumbColor: '#9333ea',
    code: 48627,
    name: 'وقف خيري',
    categories: 'الوقف الخيري',
    requiredAmount: 300000,
    totalAmount: 90000,
    donationCount: 30,
    verificationPercent: 60,
    status: 'active',
    donationType: 'وقف',
  },
];

export function buildCurrentProjects(): ProjectRow[] {
  return Array.from({ length: 19 }, (_, i) => {
    const base = MOCK_TEMPLATE[i % MOCK_TEMPLATE.length];
    return {
      ...base,
      id: `r-${i + 1}`,
      code: 48623 + i,
    };
  });
}

export function findCurrentProjectById(id: string): ProjectRow | undefined {
  return buildCurrentProjects().find((p) => p.id === id);
}

export type ArchivedProjectStatus = 'completed' | 'suspended' | 'merged';

export type ArchivedProjectRow = Omit<ProjectRow, 'status'> & {
  archiveStatus: ArchivedProjectStatus;
  /** Original mock id for detail / edit routes under current projects. */
  sourceProjectId: string;
};

export function buildArchivedProjects(): ArchivedProjectRow[] {
  const current = buildCurrentProjects();
  const picked = current.filter((_, i) => i % 2 === 1);
  const cycle: ArchivedProjectStatus[] = ['completed', 'suspended', 'merged'];
  return picked.map((row, i) => {
    const { status: _status, ...rest } = row;
    return {
      ...rest,
      id: `archive-${row.id}`,
      sourceProjectId: row.id,
      archiveStatus: cycle[i % cycle.length],
      code: 700000 + i,
    };
  });
}

export function findArchivedProjectById(id: string): ArchivedProjectRow | undefined {
  return buildArchivedProjects().find((p) => p.id === id);
}

export type ProjectDonationRow = {
  id: string;
  transaction_id: string;
  category: string;
  shares: number;
  donor_name: string;
  phone: string;
  amount: number;
  payment_method_key: 'credit_card';
  created_at: string;
  receipt_url: string;
};

const MOCK_PROJECT_DONATIONS_TEMPLATE: Omit<ProjectDonationRow, 'id'>[] = [
  {
    transaction_id: '5adb2dc1-e6ea-45ec-85f1-e19f124b675c',
    category: 'فئة 10',
    shares: 1,
    donor_name: 'test test2',
    phone: '+966501235555',
    amount: 10,
    payment_method_key: 'credit_card',
    created_at: '2026-04-21T16:10:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '6bce3ed2-f7fb-56fd-96f2-f20f235c786d',
    category: 'فئة 10',
    shares: 4,
    donor_name: 'User +966501231214',
    phone: '+966501231214',
    amount: 40,
    payment_method_key: 'credit_card',
    created_at: '2026-04-21T15:45:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '7cdf4fe3-a8bc-67de-a7c3-a31b346d897e',
    category: 'فئة 10',
    shares: 1,
    donor_name: 'test test2',
    phone: '+966501235555',
    amount: 10,
    payment_method_key: 'credit_card',
    created_at: '2026-04-20T12:00:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '8def5ab4-c9de-78ef-b8d4-c42d457e908f',
    category: 'فئة 10',
    shares: 2,
    donor_name: 'User +966501231214',
    phone: '+966501231214',
    amount: 20,
    payment_method_key: 'credit_card',
    created_at: '2026-04-19T09:30:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '9efa6bc5-d0ef-89ab-c9e5-d53e568f019a',
    category: 'فئة 10',
    shares: 1,
    donor_name: 'test test2',
    phone: '+966501235555',
    amount: 10,
    payment_method_key: 'credit_card',
    created_at: '2026-04-18T14:20:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '0fab7cd6-e1fa-90bc-d0f6-e64f679a120b',
    category: 'فئة 10',
    shares: 3,
    donor_name: 'User +966501231214',
    phone: '+966501231214',
    amount: 30,
    payment_method_key: 'credit_card',
    created_at: '2026-04-17T11:11:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '1abc8de7-f2ab-01cd-e1a7-f75a780b231c',
    category: 'فئة 10',
    shares: 1,
    donor_name: 'test test2',
    phone: '+966501235555',
    amount: 10,
    payment_method_key: 'credit_card',
    created_at: '2026-04-16T08:00:00.000Z',
    receipt_url: '#',
  },
  {
    transaction_id: '2bcd9ef8-a3bc-12de-f2b8-a86b891c342d',
    category: 'فئة 10',
    shares: 2,
    donor_name: 'User +966501231214',
    phone: '+966501231214',
    amount: 20,
    payment_method_key: 'credit_card',
    created_at: '2026-04-15T19:45:00.000Z',
    receipt_url: '#',
  },
];

export function getProjectDonationsByProjectId(projectId: string): ProjectDonationRow[] {
  return MOCK_PROJECT_DONATIONS_TEMPLATE.map((row, i) => ({
    ...row,
    id: `${projectId}-donation-${i + 1}`,
  }));
}
