export interface Invoice {
  id: string;
  title: string;
  description: string;
  amount: number;
  dueDate: Date;
  status: 'review' | 'waiting_receipt' | 'paid' | 'pending' | 'overdue';
  category: string;
  address: string;
  companyName?: string;
  payeeName?: string;
  bank?: string;
  accountNumber?: string;
  iban?: string;
  cpfCnpj?: string;
  documentNumber?: string;
  fileName?: string;
  fileUrl?: string;
  fileType?: 'pdf' | 'image';
  createdAt: Date;
}

export interface InvoiceStats {
  total: number;
  review: number;
  waitingReceipt: number;
  pending: number;
  paid: number;
  overdue: number;
  totalAmount: number;
  pendingAmount: number;
}