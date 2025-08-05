"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, FileText, Save } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Invoice } from '@/types/invoice';
import InvoiceForm from '@/components/invoice/invoice-form';
import DocumentViewer from '@/components/invoice/document-viewer';

interface InvoiceDetailClientProps {
  invoiceId: string;
}

export default function InvoiceDetailClient({ invoiceId }: InvoiceDetailClientProps) {
  const router = useRouter();
  
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    dueDate: new Date(),
    category: '',
    address: '',
    companyName: '',
    payeeName: '',
    bank: '',
    accountNumber: '',
    iban: '',
    cpfCnpj: '',
    documentNumber: ''
  });

  // Original data for comparison
  const [originalData, setOriginalData] = useState({
    title: '',
    description: '',
    amount: '',
    dueDate: new Date(),
    category: '',
    address: '',
    companyName: '',
    payeeName: '',
    bank: '',
    accountNumber: '',
    iban: '',
    cpfCnpj: '',
    documentNumber: ''
  });

  // Sample data - In a real app, this would come from an API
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
        cpfCnpj: '123.456.789-00',
        documentNumber: 'DOC-2025-001',
        fileUrl: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=800',
        fileType: 'image',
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
        cpfCnpj: '12.345.678/0001-90',
        documentNumber: 'DOC-2025-002',
        fileUrl: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=800',
        fileType: 'image',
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
        cpfCnpj: '987.654.321-00',
        documentNumber: 'DOC-2025-003',
        fileUrl: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=800',
        fileType: 'image',
        createdAt: new Date('2025-01-05')
      }
    ];

    const foundInvoice = sampleInvoices.find(inv => inv.id === invoiceId);
    if (foundInvoice) {
      setInvoice(foundInvoice);
      const initialData = {
        title: foundInvoice.title,
        description: foundInvoice.description,
        amount: foundInvoice.amount.toString(),
        dueDate: foundInvoice.dueDate,
        category: foundInvoice.category,
        address: foundInvoice.address,
        companyName: foundInvoice.companyName || '',
        payeeName: foundInvoice.payeeName || '',
        bank: foundInvoice.bank || '',
        accountNumber: foundInvoice.accountNumber || '',
        iban: foundInvoice.iban || '',
        cpfCnpj: foundInvoice.cpfCnpj || '',
        documentNumber: foundInvoice.documentNumber || ''
      };
      setFormData(initialData);
      setOriginalData(initialData);
    }
  }, [invoiceId]);

  // Check for changes
  useEffect(() => {
    const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(originalData);
    setHasChanges(hasFormChanges);
  }, [formData, originalData]);

  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isFieldModified = (field: string, value: any) => {
    return JSON.stringify(originalData[field as keyof typeof originalData]) !== JSON.stringify(value);
  };

  const handleSave = () => {
    if (!invoice) return;
    
    // In a real app, this would make an API call
    const updatedInvoice = {
      ...invoice,
      title: formData.title,
      description: formData.description,
      amount: parseFloat(formData.amount),
      dueDate: formData.dueDate,
      address: formData.address,
      companyName: formData.companyName,
      payeeName: formData.payeeName,
      bank: formData.bank,
      accountNumber: formData.accountNumber,
      iban: formData.iban,
      cpfCnpj: formData.cpfCnpj,
      documentNumber: formData.documentNumber,
    };
    
    setInvoice(updatedInvoice);
    setOriginalData(formData);
    setHasChanges(false);
    toast.success('Fatura atualizada com sucesso!');
  };

  const getStatusBadge = (status: Invoice['status']) => {
    const variants = {
      review: { variant: 'outline' as const, text: 'Em Review', color: 'text-blue-600 border-blue-200 bg-blue-50' },
      waiting_receipt: { variant: 'secondary' as const, text: 'Espera de Comprovante', color: 'text-orange-600 border-orange-200 bg-orange-50' },
      paid: { variant: 'default' as const, text: 'Pago', color: 'text-green-600 border-green-200 bg-green-50' },
      pending: { variant: 'secondary' as const, text: 'Pendente', color: 'text-yellow-600 border-yellow-200 bg-yellow-50' },
      overdue: { variant: 'destructive' as const, text: 'Vencido', color: 'text-red-600 border-red-200 bg-red-50' }
    };
    
    const { text, color } = variants[status];
    
    return (
      <Badge className={`${color} border`}>
        {text}
      </Badge>
    );
  };

  if (!invoice) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Fatura não encontrada</h2>
          <p className="text-gray-600 mb-4">A fatura solicitada não existe ou foi removida.</p>
          <Button onClick={() => router.push('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Lista
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Fatura #{invoice.id}
                </h1>
                <p className="text-sm text-gray-500">
                  Criada em {format(invoice.createdAt, "dd/MM/yyyy", { locale: ptBR })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {getStatusBadge(invoice.status)}
              {invoice.status === 'review' && hasChanges && (
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Alterações
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Side - Editable Attributes */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Informações da Fatura
                </CardTitle>
                <CardDescription>
                  {invoice.status === 'review' 
                    ? 'Edite as informações da fatura conforme necessário'
                    : 'Visualize as informações da fatura (somente leitura)'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <InvoiceForm
                  formData={formData}
                  originalData={originalData}
                  isEditable={invoice.status === 'review'}
                  onFormChange={handleFormChange}
                />
              </CardContent>
            </Card>

            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle>Resumo</CardTitle>
                {invoice.status === 'review' && hasChanges && (
                  <CardDescription className="text-blue-600 font-medium">
                    ⚠️ Existem alterações não salvas
                  </CardDescription>
                )}
                {invoice.status !== 'review' && (
                  <CardDescription className="text-gray-600">
                    Esta fatura está em modo somente leitura
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Valor Total:</span>
                    <span className="text-lg font-semibold">
                      {parseFloat(formData.amount || '0').toLocaleString('pt-BR', { 
                        style: 'currency', 
                        currency: 'BRL' 
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Vencimento:</span>
                    <span className="text-sm font-medium">
                      {format(formData.dueDate, "dd/MM/yyyy", { locale: ptBR })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Status:</span>
                    {getStatusBadge(invoice.status)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Document Viewer */}
          <div className="lg:col-span-3">
            <DocumentViewer
              fileUrl={invoice.fileUrl}
              fileName={invoice.fileName}
              fileType={invoice.fileType}
              invoiceId={invoice.id}
            />
          </div>
        </div>
      </main>
    </div>
  );
}