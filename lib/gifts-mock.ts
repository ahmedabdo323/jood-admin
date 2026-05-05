export type GiftStatus = 'active' | 'inactive';

export type GiftRow = {
  id: string;
  thumbColor: string;
  code: number;
  name: string;
  categories: string;
  requiredAmount: number;
  totalAmount: number;
  donorCount: number;
  achievementPercent: number;
  status: GiftStatus;
  donationType: string;
};

const MOCK_TEMPLATE: GiftRow[] = [
  {
    id: 'g1',
    thumbColor: '#5dbebd',
    code: 48531,
    name: 'وقفية تعليمية',
    categories: 'وقف خيري',
    requiredAmount: 5000,
    totalAmount: 3200,
    donorCount: 18,
    achievementPercent: 64,
    status: 'active',
    donationType: 'فئات',
  },
  {
    id: 'g2',
    thumbColor: '#6366f1',
    code: 48532,
    name: 'إسكان عائلات',
    categories: 'إسكان',
    requiredAmount: 20000,
    totalAmount: 20000,
    donorCount: 42,
    achievementPercent: 100,
    status: 'active',
    donationType: 'فئات',
  },
  {
    id: 'g3',
    thumbColor: '#ea580c',
    code: 48533,
    name: 'كفالة يتيم',
    categories: 'كفالة',
    requiredAmount: 12000,
    totalAmount: 4500,
    donorCount: 9,
    achievementPercent: 38,
    status: 'inactive',
    donationType: 'فئات',
  },
  {
    id: 'g4',
    thumbColor: '#16a34a',
    code: 48534,
    name: 'مياه آمنة',
    categories: 'مياه',
    requiredAmount: 15000,
    totalAmount: 11200,
    donorCount: 31,
    achievementPercent: 75,
    status: 'active',
    donationType: 'فئات',
  },
  {
    id: 'g5',
    thumbColor: '#9333ea',
    code: 48535,
    name: 'وجبات رمضان',
    categories: 'غذاء',
    requiredAmount: 8000,
    totalAmount: 8000,
    donorCount: 56,
    achievementPercent: 100,
    status: 'active',
    donationType: 'فئات',
  },
];

export function buildCurrentGifts(): GiftRow[] {
  return Array.from({ length: 19 }, (_, i) => {
    const base = MOCK_TEMPLATE[i % MOCK_TEMPLATE.length];
    return {
      ...base,
      id: `gift-${i + 1}`,
      code: 48531 + i,
    };
  });
}

export function findGiftById(id: string): GiftRow | undefined {
  return buildCurrentGifts().find((g) => g.id === id);
}

export type ArchivedGiftStatus = 'completed' | 'suspended' | 'merged';

export type ArchivedGiftRow = Omit<GiftRow, 'status'> & {
  archiveStatus: ArchivedGiftStatus;
  sourceGiftId: string;
};

export function buildArchivedGifts(): ArchivedGiftRow[] {
  const current = buildCurrentGifts();
  const picked = current.filter((_, i) => i % 2 === 0);
  const cycle: ArchivedGiftStatus[] = ['completed', 'suspended', 'merged'];
  return picked.map((row, i) => {
    const { status: _status, ...rest } = row;
    return {
      ...rest,
      id: `archive-gift-${row.id}`,
      sourceGiftId: row.id,
      archiveStatus: cycle[i % cycle.length],
      code: 800000 + i,
    };
  });
}

export function findArchivedGiftById(id: string): ArchivedGiftRow | undefined {
  return buildArchivedGifts().find((g) => g.id === id);
}
