"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Eye, Upload, CheckCircle, Clock, AlertTriangle, Trash2, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Invoice {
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
  fileName?: string;
  fileUrl?: string;
  fileType?: 'pdf' | 'image';
  createdAt: Date;
}

interface InvoiceListProps {
  invoices: Invoice[];
  selectedInvoices: Set<string>;
  onToggleSelection: (id: string, event?: React.MouseEvent) => void;
  onToggleSelectAll: () => void;
  onDeleteInvoice: (id: string) => void;
  onAddInvoice: () => void;
  searchTerm: string;
  statusFilter: string;
}

export default function InvoiceList({
  invoices,
  selectedInvoices,
  onToggleSelection,
  onToggleSelectAll,
  onDeleteInvoice,
  onAddInvoice,
  searchTerm,
  statusFilter
}: InvoiceListProps) {
  const router = useRouter();

  const getStatusBadge = (status: Invoice['status']) => {
    const variants = {
      review: { variant: 'outline' as const, icon: Eye, text: 'Em Review' },
      waiting_receipt: { variant: 'secondary' as const, icon: Upload, text: 'Espera de Comprovante' },
      paid: { variant: 'default' as const, icon: CheckCircle, text: 'Pago' },
      pending: { variant: 'secondary' as const, icon: Clock, text: 'Pendente' },
      overdue: { variant: 'destructive' as const, icon: AlertTriangle, text: 'Vencido' }
    };
    
    const { variant, icon: Icon, text } = variants[status];
    
    return (
      <Badge variant={variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {text}
      </Badge>
    );
  };

  if (invoices.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Lista de Faturas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || statusFilter !== 'all' ? 'Nenhuma fatura encontrada' : 'Nenhuma fatura cadastrada'}
            </h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Tente ajustar os filtros de busca'
                : 'Comece adicionando sua primeira fatura'
              }
            </p>
            {(!searchTerm && statusFilter === 'all') && (
              <Button onClick={onAddInvoice}>
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Fatura
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Lista de Faturas</CardTitle>
          {selectedInvoices.size > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {selectedInvoices.size} selecionada(s)
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  selectedInvoices.forEach(id => onDeleteInvoice(id));
                }}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Excluir Selecionadas
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-200">
          {/* Header */}
          <div className="p-4 bg-gray-100 border-b rounded-t-lg">
            <div className="flex items-center">
              <div className="flex items-center space-x-3 flex-1">
                <input
                  type="checkbox"
                  checked={selectedInvoices.size === invoices.length && invoices.length > 0}
                  onChange={onToggleSelectAll}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <div className="grid grid-cols-12 gap-4 w-full text-sm font-medium text-gray-700">
                  <div className="col-span-2">ID da Fatura</div>
                  <div className="col-span-3">Título</div>
                  <div className="col-span-2">Valor</div>
                  <div className="col-span-2">Vencimento</div>
                  <div className="col-span-2">Status</div>
                  <div className="col-span-1">Ações</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Invoice Rows */}
          {invoices.map((invoice) => (
            <div
              key={invoice.id}
              className={`py-3 px-4 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer select-none ${
                selectedInvoices.has(invoice.id) ? 'bg-blue-50' : ''
              }`}
              onClick={(e) => {
                // Prevent navigation when clicking on action buttons
                if ((e.target as HTMLElement).closest('button')) {
                  return;
                }
                onToggleSelection(invoice.id, e);
              }}
            >
              <div className="flex items-center">
                <div className="flex items-center space-x-3 flex-1">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.has(invoice.id)}
                    onChange={() => {}} // Controlled by row click
                    onClick={(e) => e.stopPropagation()} // Prevent double handling
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <div className="grid grid-cols-12 gap-4 w-full items-center">
                    <div className="col-span-2">
                      <span className="text-sm font-mono text-gray-600">#{invoice.id}</span>
                    </div>
                    <div className="col-span-3">
                      <div className="space-y-1">
                        <button
                          onClick={() => router.push(`/invoice/${invoice.id}`)}
                          className="text-left text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent row selection when clicking title
                            router.push(`/invoice/${invoice.id}`);
                          }}
                        >
                          {invoice.title}
                        </button>
                        {invoice.description && (
                          <p className="text-xs text-gray-500 truncate">{invoice.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <span className="text-sm font-semibold text-gray-900">
                        {invoice.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-sm text-gray-600">
                        {format(invoice.dueDate, "dd/MM/yyyy", { locale: ptBR })}
                      </span>
                    </div>
                    <div className="col-span-2">
                      {getStatusBadge(invoice.status)}
                    </div>
                    <div className="col-span-1">
                      <div className="flex items-center space-x-1">
                        {invoice.fileUrl && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 w-8 p-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteInvoice(invoice.id);
                          }}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}