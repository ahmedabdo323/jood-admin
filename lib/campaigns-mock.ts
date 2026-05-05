export type CampaignStatus = 'under_review' | 'approved' | 'rejected';

export type CampaignRow = {
  id: string;
  code: string;
  title: string;
  classification: string;
  phone: string;
  targetAmount: number;
  totalDonations: number;
  status: CampaignStatus;
  date: string;
  showInInitiatives: boolean;
};

const MOCK_TEMPLATE: CampaignRow[] = [
  {
    id: 'c1',
    code: 'CR-692-27',
    title: 'تست حملة',
    classification: 'الوقف الخيري',
    phone: '96655250190',
    targetAmount: 1000,
    totalDonations: 0,
    status: 'under_review',
    date: '27/03/2026 AM:05:06',
    showInInitiatives: true,
  },
  {
    id: 'c2',
    code: 'CR-692-26',
    title: 'حملة تجريبية',
    classification: 'الوقف الخيري',
    phone: '96650061467',
    targetAmount: 1000,
    totalDonations: 0,
    status: 'under_review',
    date: '27/03/2026 AM:05:04',
    showInInitiatives: true,
  },
  {
    id: 'c3',
    code: 'CR-692-25',
    title: 'مسجد العائلة',
    classification: 'الوقف الخيري',
    phone: '966501189560',
    targetAmount: 10000,
    totalDonations: 0,
    status: 'approved',
    date: '21/02/2026 PM:08:38',
    showInInitiatives: false,
  },
  {
    id: 'c4',
    code: 'CR-692-24',
    title: 'حملة رقم 1',
    classification: 'الوقف الخيري',
    phone: '050234567',
    targetAmount: 500,
    totalDonations: 0,
    status: 'approved',
    date: '14/02/2026 PM:01:52',
    showInInitiatives: false,
  },
];

export function buildCampaigns(): CampaignRow[] {
  return MOCK_TEMPLATE.map((row, i) => ({
    ...row,
    id: `campaign-${i + 1}`,
  }));
}

export function findCampaignById(id: string): CampaignRow | undefined {
  return buildCampaigns().find((c) => c.id === id);
}
