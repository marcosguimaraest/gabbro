"use client";

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { FileText } from 'lucide-react';
import { Invoice, InvoiceStats } from '@/types/invoice';
import InvoiceStatsComponent from '@/components/invoice/invoice-stats';
import InvoiceFilters from '@/components/invoice/invoice-filters';
import AddInvoiceDialog from '@/components/invoice/add-invoice-dialog';
import InvoiceList from '@/components/invoice/invoice-list';

export default function InvoiceManager() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [filteredInvoices, setFilteredInvoices] = useState<Invoice[]>([]);
  const [selectedInvoices, setSelectedInvoices] = useState<Set<string>>(new Set());
  const [lastSelectedInvoiceId, setLastSelectedInvoiceId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Sample data
  useEffect(() => {
    const sampleInvoices: Invoice[] = [
      {
        id: '1',
        title: 'Conta de Luz - Janeiro',
        description: 'Fatura de energia elétrica referente ao mês de janeiro',
        amount: 245.50,
        dueDate: new Date('2025-02-15'),
        status: 'review',
        category: 'Utilities',
        address: 'Rua das Flores, 123 - Centro - São Paulo/SP',
        companyName: 'Eletropaulo Metropolitana',
        payeeName: 'João Silva Santos',
        createdAt: new Date('2025-01-15')
      },
      {
        id: '2',
        title: 'Internet Fibra',
        description: 'Mensalidade do plano de internet 500MB',
        amount: 89.90,
        dueDate: new Date('2025-02-10'),
        status: 'paid',
        category: 'Internet',
        address: 'Av. Paulista, 1000 - Bela Vista - São Paulo/SP',
        companyName: 'Vivo Fibra',
        bank: 'Banco do Brasil',
        accountNumber: '12345-6',
        createdAt: new Date('2025-01-10')
      },
      {
        id: '3',
        title: 'Aluguel Apartamento',
        description: 'Mensalidade do aluguel do apartamento',
        amount: 1800.00,
        dueDate: new Date('2025-02-05'),
        status: 'waiting_receipt',
        category: 'Rent',
        address: 'Rua Augusta, 500 - Consolação - São Paulo/SP',
        payeeName: 'Maria Oliveira',
        iban: 'BR1800000000141455957010154',
        createdAt: new Date('2025-01-05')
      },
      {
        id: '4',
        title: 'Cartão de Crédito',
        description: 'Fatura do cartão de crédito Visa',
        amount: 1250.00,
        dueDate: new Date('2025-01-20'),
        status: 'overdue',
        category: 'Credit Card',
        address: 'Rua Oscar Freire, 200 - Jardins - São Paulo/SP',
        companyName: 'Banco Itaú',
        bank: 'Itaú Unibanco',
        accountNumber: '98765-4',
        createdAt: new Date('2025-01-01')
      },
      {
        id: '5',
        title: 'Seguro Veículo',
        description: 'Parcela mensal do seguro do veículo',
        amount: 320.50,
        dueDate: new Date('2025-02-20'),
        status: 'pending',
        category: 'Insurance',
        address: 'Alameda Santos, 800 - Cerqueira César - São Paulo/SP',
        companyName: 'Porto Seguro',
        payeeName: 'Carlos Roberto Silva',
        createdAt: new Date('2025-01-20')
      }
    ];
    setInvoices(sampleInvoices);
    setFilteredInvoices(sampleInvoices);
  }, []);

  // Filter invoices
  useEffect(() => {
    let filtered = invoices;

    if (searchTerm) {
      filtered = filtered.filter(invoice =>
        invoice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(invoice => invoice.status === statusFilter);
    }

    setFilteredInvoices(filtered);
  }, [invoices, searchTerm, statusFilter]);

  const handleAddInvoice = (newInvoice: Invoice) => {
    setInvoices(prev => [newInvoice, ...prev]);
    toast.success('Fatura adicionada com sucesso!');
  };

  const toggleInvoiceSelection = (id: string, event?: React.MouseEvent) => {
    setSelectedInvoices(prev => {
      const newSet = new Set(prev);
      
      // Handle range selection with Shift key
      if (event?.shiftKey && lastSelectedInvoiceId) {
        const currentIndex = filteredInvoices.findIndex(invoice => invoice.id === id);
        const lastIndex = filteredInvoices.findIndex(invoice => invoice.id === lastSelectedInvoiceId);
        
        if (currentIndex !== -1 && lastIndex !== -1) {
          const startIndex = Math.min(currentIndex, lastIndex);
          const endIndex = Math.max(currentIndex, lastIndex);
          
          // Select all invoices in the range
          for (let i = startIndex; i <= endIndex; i++) {
            newSet.add(filteredInvoices[i].id);
          }
        }
      }
      // Handle individual toggle with Ctrl/Cmd key
      else if (event?.ctrlKey || event?.metaKey) {
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
      }
      // Handle single selection - if already selected alone, deselect it
      else {
        // If this is the only selected item, deselect it
        if (newSet.size === 1 && newSet.has(id)) {
          newSet.clear();
        } else {
          // Otherwise, clear others and select this one
          newSet.clear();
          newSet.add(id);
        }
      }
      
      return newSet;
    });
    
    setLastSelectedInvoiceId(id);
  };

  const toggleSelectAll = () => {
    if (selectedInvoices.size === filteredInvoices.length) {
      setSelectedInvoices(new Set());
    } else {
      setSelectedInvoices(new Set(filteredInvoices.map(invoice => invoice.id)));
    }
  };

  const deleteInvoice = (id: string) => {
    setInvoices(prev => prev.filter(invoice => invoice.id !== id));
    setSelectedInvoices(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
    toast.success('Fatura excluída com sucesso!');
  };

  const stats: InvoiceStats = {
    total: invoices.length,
    review: invoices.filter(i => i.status === 'review').length,
    waitingReceipt: invoices.filter(i => i.status === 'waiting_receipt').length,
    pending: invoices.filter(i => i.status === 'pending').length,
    paid: invoices.filter(i => i.status === 'paid').length,
    overdue: invoices.filter(i => i.status === 'overdue').length,
    totalAmount: invoices.reduce((sum, i) => sum + i.amount, 0),
    pendingAmount: invoices.filter(i => i.status === 'pending' || i.status === 'review' || i.status === 'waiting_receipt').reduce((sum, i) => sum + i.amount, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <FileText className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-semibold text-gray-900">
                Gerenciador de Faturas
              </h1>
            </div>
            
            <AddInvoiceDialog onAddInvoice={handleAddInvoice} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Cards */}
        <InvoiceStatsComponent stats={stats} />

        {/* Filters */}
        <InvoiceFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        <InvoiceList
          invoices={filteredInvoices}
          selectedInvoices={selectedInvoices}
          onToggleSelection={toggleInvoiceSelection}
          onToggleSelectAll={toggleSelectAll}
          onDeleteInvoice={deleteInvoice}
          onAddInvoice={() => {}} // This will be handled by the AddInvoiceDialog component
          searchTerm={searchTerm}
          statusFilter={statusFilter}
        />
      </main>
    </div>
  );
}