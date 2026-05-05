export type StatsSummary = {
  totalDonations: number;
  donationOperations: number;
  donorsCount: number;
  averageDonation: number;
};

export type TopDayRow = {
  id: string;
  day: string;
  requests: number;
};

export type TopHourRow = {
  id: string;
  hour: string;
  requests: number;
};

export type TopProjectRow = {
  id: string;
  project: string;
  totalAmount: number;
};

export type TopDonorByAmountRow = {
  id: string;
  phone: string;
  totalAmount: number;
};

export type TopDonorByRequestsRow = {
  id: string;
  phone: string;
  requests: number;
};

export function buildStatsSummary(): StatsSummary {
  return {
    totalDonations: 1000,
    donationOperations: 9,
    donorsCount: 3,
    averageDonation: 111,
  };
}

export function buildTopDays(): TopDayRow[] {
  return [
    { id: 'd1', day: 'الأحد - 26 أبريل 2026', requests: 4 },
  ];
}

export function buildTopHours(): TopHourRow[] {
  return [
    { id: 'h1', hour: '12 - مساء', requests: 8 },
  ];
}

export function buildTopProjects(): TopProjectRow[] {
  return [
    { id: 'p1', project: 'صحة بلا حدود', totalAmount: 1000 },
    { id: 'p2', project: 'دفء الشتاء', totalAmount: 0 },
    { id: 'p3', project: 'آبار مياه عميقة في قلب أفريقيا', totalAmount: 0 },
    { id: 'p4', project: 'تحية', totalAmount: 0 },
  ];
}

export function buildTopDonorsByAmount(): TopDonorByAmountRow[] {
  return [
    { id: 'da1', phone: '96658888888', totalAmount: 1000 },
    { id: 'da2', phone: '+201550395384', totalAmount: 0 },
    { id: 'da3', phone: '+966501235555', totalAmount: 0 },
  ];
}

export function buildTopDonorsByRequests(): TopDonorByRequestsRow[] {
  return [
    { id: 'dr1', phone: '+201550395384', requests: 4 },
    { id: 'dr2', phone: '+966501235555', requests: 1 },
    { id: 'dr3', phone: '96658888888', requests: 1 },
  ];
}
