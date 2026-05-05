export type ProductStatus = 'active' | 'inactive';

export type ProductRow = {
  id: string;
  thumbColor: string;
  code: number;
  name: string;
  price: number;
  stockCount: number;
  /** Total sales amount shown in “product total” summary */
  salesTotal: number;
  purchaseCount: number;
  status: ProductStatus;
};

const MOCK_TEMPLATE: ProductRow[] = [
  {
    id: 'p1',
    thumbColor: '#c4a574',
    code: 48545,
    name: 'درع شرفي للوالدين - 1',
    price: 2000,
    stockCount: 600,
    salesTotal: 120000,
    purchaseCount: 48,
    status: 'inactive',
  },
  {
    id: 'p2',
    thumbColor: '#94a3b8',
    code: 48542,
    name: 'درع تذكاري فضي',
    price: 100,
    stockCount: 1000,
    salesTotal: 1000,
    purchaseCount: 1,
    status: 'active',
  },
  {
    id: 'p3',
    thumbColor: '#b45309',
    code: 48543,
    name: 'ميدالية تقدير',
    price: 150,
    stockCount: 250,
    salesTotal: 4500,
    purchaseCount: 30,
    status: 'active',
  },
  {
    id: 'p4',
    thumbColor: '#4c1d95',
    code: 48544,
    name: 'لوحة شكر وتقدير',
    price: 350,
    stockCount: 80,
    salesTotal: 7000,
    purchaseCount: 20,
    status: 'inactive',
  },
];

export function buildCurrentProducts(): ProductRow[] {
  return Array.from({ length: 17 }, (_, i) => {
    const base = MOCK_TEMPLATE[i % MOCK_TEMPLATE.length];
    return {
      ...base,
      id: `prod-${i + 1}`,
      code: 48540 + i,
    };
  });
}

export function findProductById(id: string): ProductRow | undefined {
  return buildCurrentProducts().find((p) => p.id === id);
}
