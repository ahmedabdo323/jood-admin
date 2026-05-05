export type DonationStatus = 'accepted' | 'pending' | 'rejected';

export type DonationRow = {
  id: string;
  transaction_id: string;
  donor_name: string;
  phone: string;
  amount: number;
  donation_method: string;
  date: string;
  status: DonationStatus;
  card_type: string;
  receipt_url: string;
};

const MOCK_DONATIONS: Omit<DonationRow, 'id'>[] = [
  {
    transaction_id: '192052669812',
    donor_name: 'Fathi fayez fathi',
    phone: '96658888888',
    amount: 1000,
    donation_method: 'بطاقة الائتمان',
    date: '2026-04-27',
    status: 'accepted',
    card_type: 'creditcard - visa',
    receipt_url: '#',
  },
  {
    transaction_id: '192052669813',
    donor_name: 'أحمد محمد علي',
    phone: '96655123456',
    amount: 500,
    donation_method: 'تحويل بنكي',
    date: '2026-04-26',
    status: 'accepted',
    card_type: 'bank_transfer',
    receipt_url: '#',
  },
  {
    transaction_id: '192052669814',
    donor_name: 'سارة خالد',
    phone: '96650987654',
    amount: 2500,
    donation_method: 'بطاقة الائتمان',
    date: '2026-04-25',
    status: 'pending',
    card_type: 'creditcard - mastercard',
    receipt_url: '#',
  },
  {
    transaction_id: '192052669815',
    donor_name: 'عبدالله سعيد',
    phone: '96655678901',
    amount: 750,
    donation_method: 'بطاقة الائتمان',
    date: '2026-04-24',
    status: 'accepted',
    card_type: 'creditcard - visa',
    receipt_url: '#',
  },
];

export function buildDonations(): DonationRow[] {
  return MOCK_DONATIONS.map((row, i) => ({
    ...row,
    id: `donation-${i + 1}`,
  }));
}

export type DetailedDonationRow = {
  id: string;
  transaction_id: string;
  donor_name: string;
  phone: string;
  project_title: string;
  classification: string;
  category: string;
  shares: number;
  amount: number;
  donation_method: string;
  bank_account: string;
  date: string;
};

const MOCK_DETAILED: Omit<DetailedDonationRow, 'id'>[] = [
  {
    transaction_id: '192052669812',
    donor_name: 'Fathi fayez fathi',
    phone: '96658888888',
    project_title: 'صحة بلا حدود',
    classification: 'إسكان',
    category: '1000',
    shares: 1,
    amount: 1000,
    donation_method: 'بطاقة الائتمان',
    bank_account: '',
    date: '16:03:44 2026-04-27',
  },
  {
    transaction_id: '192052669816',
    donor_name: 'أحمد محمد علي',
    phone: '96655123456',
    project_title: 'كفالة أيتام',
    classification: 'كفالة',
    category: '500',
    shares: 2,
    amount: 1000,
    donation_method: 'تحويل بنكي',
    bank_account: 'SA123456789',
    date: '14:20:00 2026-04-26',
  },
  {
    transaction_id: '192052669817',
    donor_name: 'سارة خالد',
    phone: '96650987654',
    project_title: 'بناء مسجد',
    classification: 'بناء المساجد',
    category: '2500',
    shares: 1,
    amount: 2500,
    donation_method: 'بطاقة الائتمان',
    bank_account: '',
    date: '09:15:00 2026-04-25',
  },
];

export function buildDetailedDonations(): DetailedDonationRow[] {
  return MOCK_DETAILED.map((row, i) => ({
    ...row,
    id: `detail-${i + 1}`,
  }));
}

export type SupervisorProjectRow = {
  id: string;
  project_name: string;
  credit_card: number;
  bank_transfer: number;
  branches_bank_transfer: number;
  branches_pos: number;
  branches_bank_check: number;
  total: number;
};

export type SupervisorSummary = {
  total_store: number;
  total_credit_card: number;
  total_bank_transfer: number;
  total_branches_transfer: number;
  total_branches_pos: number;
  total_branches_check: number;
};

const MOCK_SUPERVISOR_PROJECTS: Omit<SupervisorProjectRow, 'id'>[] = [
  {
    project_name: 'صحة بلا حدود',
    credit_card: 1000,
    bank_transfer: 0,
    branches_bank_transfer: 0,
    branches_pos: 0,
    branches_bank_check: 0,
    total: 1000,
  },
];

export function buildSupervisorProjects(): SupervisorProjectRow[] {
  return MOCK_SUPERVISOR_PROJECTS.map((row, i) => ({
    ...row,
    id: `sp-${i + 1}`,
  }));
}

export function buildSupervisorSummary(): SupervisorSummary {
  return {
    total_store: 1000,
    total_credit_card: 1000,
    total_bank_transfer: 0,
    total_branches_transfer: 0,
    total_branches_pos: 0,
    total_branches_check: 0,
  };
}
