export type DonationStatus = "accepted" | "pending" | "rejected";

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

const MOCK_DONATIONS: Omit<DonationRow, "id">[] = [
  {
    transaction_id: "192052669812",
    donor_name: "Fathi fayez fathi",
    phone: "96658888888",
    amount: 1000,
    donation_method: "بطاقة الائتمان",
    date: "2026-04-27",
    status: "accepted",
    card_type: "creditcard - visa",
    receipt_url: "#",
  },
  {
    transaction_id: "192052669813",
    donor_name: "أحمد محمد علي",
    phone: "96655123456",
    amount: 500,
    donation_method: "تحويل بنكي",
    date: "2026-04-26",
    status: "accepted",
    card_type: "bank_transfer",
    receipt_url: "#",
  },
  {
    transaction_id: "192052669814",
    donor_name: "سارة خالد",
    phone: "96650987654",
    amount: 2500,
    donation_method: "بطاقة الائتمان",
    date: "2026-04-25",
    status: "pending",
    card_type: "creditcard - mastercard",
    receipt_url: "#",
  },
  {
    transaction_id: "192052669815",
    donor_name: "عبدالله سعيد",
    phone: "96655678901",
    amount: 750,
    donation_method: "بطاقة الائتمان",
    date: "2026-04-24",
    status: "accepted",
    card_type: "creditcard - visa",
    receipt_url: "#",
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

const MOCK_DETAILED: Omit<DetailedDonationRow, "id">[] = [
  {
    transaction_id: "192052669812",
    donor_name: "Fathi fayez fathi",
    phone: "96658888888",
    project_title: "صحة بلا حدود",
    classification: "إسكان",
    category: "1000",
    shares: 1,
    amount: 1000,
    donation_method: "بطاقة الائتمان",
    bank_account: "",
    date: "16:03:44 2026-04-27",
  },
  {
    transaction_id: "192052669816",
    donor_name: "أحمد محمد علي",
    phone: "96655123456",
    project_title: "كفالة أيتام",
    classification: "كفالة",
    category: "500",
    shares: 2,
    amount: 1000,
    donation_method: "تحويل بنكي",
    bank_account: "SA123456789",
    date: "14:20:00 2026-04-26",
  },
  {
    transaction_id: "192052669817",
    donor_name: "سارة خالد",
    phone: "96650987654",
    project_title: "بناء مسجد",
    classification: "بناء المساجد",
    category: "2500",
    shares: 1,
    amount: 2500,
    donation_method: "بطاقة الائتمان",
    bank_account: "",
    date: "09:15:00 2026-04-25",
  },
];

export function buildDetailedDonations(): DetailedDonationRow[] {
  return MOCK_DETAILED.map((row, i) => ({
    ...row,
    id: `detail-${i + 1}`,
  }));
}

export type DeductionActivation = "active" | "paused";

export type CurrentDeductionRow = {
  id: string;
  serial: number;
  project_title: string;
  donor_name: string;
  phone: string;
  start_date: string;
  end_date: string;
  next_payment: string;
  activation: DeductionActivation;
};

const MOCK_CURRENT_DEDUCTIONS: Omit<CurrentDeductionRow, "id" | "serial">[] = [
  {
    project_title: "أبار مياه عميقة في قلب أفريقيا",
    donor_name: "fathi fayez",
    phone: "+201550395384",
    start_date: "2025-01-10",
    end_date: "2026-12-31",
    next_payment: "2026-05-15",
    activation: "active",
  },
  {
    project_title: "كفالة طالب علم",
    donor_name: "test test2",
    phone: "+966501235555",
    start_date: "2025-03-01",
    end_date: "2026-06-30",
    next_payment: "2026-05-01",
    activation: "active",
  },
  {
    project_title: "إفطار صائم",
    donor_name: "حازم حسني",
    phone: "+966501112233",
    start_date: "2025-02-20",
    end_date: "2026-02-20",
    next_payment: "2026-05-20",
    activation: "active",
  },
  {
    project_title: "كفالة أيتام",
    donor_name: "سارة خالد",
    phone: "+96650987654",
    start_date: "2024-11-01",
    end_date: "2027-11-01",
    next_payment: "2026-05-10",
    activation: "paused",
  },
  {
    project_title: "بناء مسجد",
    donor_name: "أحمد محمد علي",
    phone: "+96655123456",
    start_date: "2025-04-15",
    end_date: "2026-04-15",
    next_payment: "2026-05-15",
    activation: "active",
  },
  {
    project_title: "صحة بلا حدود",
    donor_name: "عبدالله سعيد",
    phone: "+96655678901",
    start_date: "2025-01-01",
    end_date: "2026-01-01",
    next_payment: "2026-05-01",
    activation: "active",
  },
  {
    project_title: "سقيا ماء",
    donor_name: "محمود علي",
    phone: "+201122334455",
    start_date: "2025-06-01",
    end_date: "2026-12-01",
    next_payment: "2026-05-25",
    activation: "active",
  },
  {
    project_title: "كسوة عيد",
    donor_name: "فاطمة أحمد",
    phone: "+966554443322",
    start_date: "2025-02-01",
    end_date: "2026-02-28",
    next_payment: "2026-05-05",
    activation: "paused",
  },
  {
    project_title: "حفر بئر",
    donor_name: "خالد يوسف",
    phone: "+966507778899",
    start_date: "2024-09-01",
    end_date: "2026-09-01",
    next_payment: "2026-05-12",
    activation: "active",
  },
  {
    project_title: "إغاثة منكوبين",
    donor_name: "نورة سعد",
    phone: "+966501998877",
    start_date: "2025-03-20",
    end_date: "2026-03-20",
    next_payment: "2026-05-18",
    activation: "active",
  },
  {
    project_title: "كفالة يتيم",
    donor_name: "عمر حسن",
    phone: "+966502211334",
    start_date: "2025-05-01",
    end_date: "2027-05-01",
    next_payment: "2026-05-01",
    activation: "active",
  },
  {
    project_title: "تأهيل معاق",
    donor_name: "ليلى محمود",
    phone: "+966503344556",
    start_date: "2025-01-15",
    end_date: "2026-07-15",
    next_payment: "2026-05-22",
    activation: "active",
  },
  {
    project_title: "توزيع مصاحف",
    donor_name: "ياسر إبراهيم",
    phone: "+201099887766",
    start_date: "2024-12-01",
    end_date: "2026-12-01",
    next_payment: "2026-05-08",
    activation: "paused",
  },
  {
    project_title: "إطعام مسكين",
    donor_name: "هند عبدالرحمن",
    phone: "+966505566778",
    start_date: "2025-02-10",
    end_date: "2026-08-10",
    next_payment: "2026-05-28",
    activation: "active",
  },
  {
    project_title: "علاج مرضى",
    donor_name: "رامي صالح",
    phone: "+966506677889",
    start_date: "2025-04-01",
    end_date: "2026-10-01",
    next_payment: "2026-05-14",
    activation: "active",
  },
  {
    project_title: "ترميم منزل",
    donor_name: "دينا كمال",
    phone: "+966507788990",
    start_date: "2025-03-05",
    end_date: "2026-03-05",
    next_payment: "2026-05-05",
    activation: "active",
  },
  {
    project_title: "دعم تعليم",
    donor_name: "طارق منير",
    phone: "+966508899001",
    start_date: "2025-07-01",
    end_date: "2027-07-01",
    next_payment: "2026-05-30",
    activation: "active",
  },
  {
    project_title: "حماية البيئة",
    donor_name: "سلمى فهد",
    phone: "+966509900112",
    start_date: "2025-01-20",
    end_date: "2026-06-20",
    next_payment: "2026-05-20",
    activation: "active",
  },
];

export function buildCurrentDeductions(): CurrentDeductionRow[] {
  return MOCK_CURRENT_DEDUCTIONS.map((row, i) => ({
    ...row,
    id: `deduction-${i + 1}`,
    serial: 241 - i,
  }));
}

export type RequiredReportStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export type RequiredReportRow = {
  id: string;
  serial: number;
  report_type: string;
  status: RequiredReportStatus;
  created_at: string | null;
  completed_at: string | null;
  entries_count: number;
  file_name: string;
  file_size: string;
  created_by: string;
};

const MOCK_REQUIRED_REPORTS: Omit<RequiredReportRow, "id" | "serial">[] = [];

export function buildRequiredReports(): RequiredReportRow[] {
  return MOCK_REQUIRED_REPORTS.map((row, i) => ({
    ...row,
    id: `required-report-${i + 1}`,
    serial: i + 1,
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

const MOCK_SUPERVISOR_PROJECTS: Omit<SupervisorProjectRow, "id">[] = [
  {
    project_name: "صحة بلا حدود",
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
