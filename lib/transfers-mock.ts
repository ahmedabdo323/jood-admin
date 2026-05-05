export type TransferRow = {
  id: string;
  transfer_operation_id: string;
  transfer_reference: string;
  transfer_date: string;
  amount: number;
  bank_fees: number;
  operations_count: number;
};

export function buildTransfers(): TransferRow[] {
  return [];
}
