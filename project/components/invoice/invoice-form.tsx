"use client";

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface InvoiceFormData {
  title: string;
  description: string;
  amount: string;
  dueDate: Date;
  address: string;
  companyName: string;
  payeeName: string;
  bank: string;
  accountNumber: string;
  iban: string;
  cpfCnpj: string;
  documentNumber: string;
}

interface InvoiceFormProps {
  formData: InvoiceFormData;
  originalData: InvoiceFormData;
  isEditable: boolean;
  onFormChange: (field: string, value: any) => void;
}

export default function InvoiceForm({ 
  formData, 
  originalData, 
  isEditable, 
  onFormChange 
}: InvoiceFormProps) {
  const isFieldModified = (field: string, value: any) => {
    return JSON.stringify(originalData[field as keyof typeof originalData]) !== JSON.stringify(value);
  };

  const getFieldClassName = (field: string, value: any, baseClassName: string = '') => {
    const isModified = isFieldModified(field, value);
    return cn(
      baseClassName,
      isModified && isEditable && "border-blue-500 bg-blue-50 ring-1 ring-blue-500 ring-opacity-20"
    );
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="address" className={cn(
          isEditable && isFieldModified('address', formData.address) && "text-blue-600 font-medium"
        )}>
          Endereço *
          {isEditable && isFieldModified('address', formData.address) && (
            <span className="ml-1 text-xs text-blue-500">• editado</span>
          )}
        </Label>
        <Input
          id="address"
          placeholder="Ex: Rua das Flores, 123 - Centro - São Paulo/SP"
          value={formData.address}
          onChange={(e) => onFormChange('address', e.target.value)}
          className={isEditable ? getFieldClassName('address', formData.address) : ''}
          disabled={!isEditable}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cpfCnpj" className={cn(
            isEditable && isFieldModified('cpfCnpj', formData.cpfCnpj) && "text-blue-600 font-medium"
          )}>
            CPF/CNPJ
            {isEditable && isFieldModified('cpfCnpj', formData.cpfCnpj) && (
              <span className="ml-1 text-xs text-blue-500">• editado</span>
            )}
          </Label>
          <Input
            id="cpfCnpj"
            placeholder="000.000.000-00 ou 00.000.000/0001-00"
            value={formData.cpfCnpj}
            onChange={(e) => onFormChange('cpfCnpj', e.target.value)}
            className={isEditable ? getFieldClassName('cpfCnpj', formData.cpfCnpj) : ''}
            disabled={!isEditable}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="documentNumber" className={cn(
            isEditable && isFieldModified('documentNumber', formData.documentNumber) && "text-blue-600 font-medium"
          )}>
            Número do Documento
            {isEditable && isFieldModified('documentNumber', formData.documentNumber) && (
              <span className="ml-1 text-xs text-blue-500">• editado</span>
            )}
          </Label>
          <Input
            id="documentNumber"
            placeholder="Ex: DOC-2025-001"
            value={formData.documentNumber}
            onChange={(e) => onFormChange('documentNumber', e.target.value)}
            className={isEditable ? getFieldClassName('documentNumber', formData.documentNumber) : ''}
            disabled={!isEditable}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="companyName" className={cn(
            isEditable && isFieldModified('companyName', formData.companyName) && "text-blue-600 font-medium"
          )}>
            Nome da Empresa
            {isEditable && isFieldModified('companyName', formData.companyName) && (
              <span className="ml-1 text-xs text-blue-500">• editado</span>
            )}
          </Label>
          <Input
            id="companyName"
            placeholder="Ex: Eletropaulo Metropolitana"
            value={formData.companyName}
            onChange={(e) => onFormChange('companyName', e.target.value)}
            className={isEditable ? getFieldClassName('companyName', formData.companyName) : ''}
            disabled={!isEditable}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="payeeName" className={cn(
            isEditable && isFieldModified('payeeName', formData.payeeName) && "text-blue-600 font-medium"
          )}>
            Nome do Beneficiário
            {isEditable && isFieldModified('payeeName', formData.payeeName) && (
              <span className="ml-1 text-xs text-blue-500">• editado</span>
            )}
          </Label>
          <Input
            id="payeeName"
            placeholder="Ex: João Silva Santos"
            value={formData.payeeName}
            onChange={(e) => onFormChange('payeeName', e.target.value)}
            className={isEditable ? getFieldClassName('payeeName', formData.payeeName) : ''}
            disabled={!isEditable}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="bank" className={cn(
            isEditable && isFieldModified('bank', formData.bank) && "text-blue-600 font-medium"
          )}>
            Banco
            {isEditable && isFieldModified('bank', formData.bank) && (
              <span className="ml-1 text-xs text-blue-500">• editado</span>
            )}
          </Label>
          <Input
            id="bank"
            placeholder="Ex: Banco do Brasil"
            value={formData.bank}
            onChange={(e) => onFormChange('bank', e.target.value)}
            className={isEditable ? getFieldClassName('bank', formData.bank) : ''}
            disabled={!isEditable}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="accountNumber" className={cn(
            isEditable && isFieldModified('accountNumber', formData.accountNumber) && "text-blue-600 font-medium"
          )}>
            Número da Conta
            {isEditable && isFieldModified('accountNumber', formData.accountNumber) && (
              <span className="ml-1 text-xs text-blue-500">• editado</span>
            )}
          </Label>
          <Input
            id="accountNumber"
            placeholder="Ex: 12345-6"
            value={formData.accountNumber}
            onChange={(e) => onFormChange('accountNumber', e.target.value)}
            className={isEditable ? getFieldClassName('accountNumber', formData.accountNumber) : ''}
            disabled={!isEditable}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="iban" className={cn(
          isEditable && isFieldModified('iban', formData.iban) && "text-blue-600 font-medium"
        )}>
          IBAN
          {isEditable && isFieldModified('iban', formData.iban) && (
            <span className="ml-1 text-xs text-blue-500">• editado</span>
          )}
        </Label>
        <Input
          id="iban"
          placeholder="Ex: BR1800000000141455957010154"
          value={formData.iban}
          onChange={(e) => onFormChange('iban', e.target.value)}
          className={isEditable ? getFieldClassName('iban', formData.iban) : ''}
          disabled={!isEditable}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="title" className={cn(
          isEditable && isFieldModified('title', formData.title) && "text-blue-600 font-medium"
        )}>
          Título
          {isEditable && isFieldModified('title', formData.title) && (
            <span className="ml-1 text-xs text-blue-500">• editado</span>
          )}
        </Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => onFormChange('title', e.target.value)}
          className={isEditable ? getFieldClassName('title', formData.title) : ''}
          disabled={!isEditable}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className={cn(
          isEditable && isFieldModified('description', formData.description) && "text-blue-600 font-medium"
        )}>
          Descrição
          {isEditable && isFieldModified('description', formData.description) && (
            <span className="ml-1 text-xs text-blue-500">• editado</span>
          )}
        </Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => onFormChange('description', e.target.value)}
          rows={3}
          className={isEditable ? getFieldClassName('description', formData.description) : ''}
          disabled={!isEditable}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount" className={cn(
          isEditable && isFieldModified('amount', formData.amount) && "text-blue-600 font-medium"
        )}>
          Valor
          {isEditable && isFieldModified('amount', formData.amount) && (
            <span className="ml-1 text-xs text-blue-500">• editado</span>
          )}
        </Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          value={formData.amount}
          onChange={(e) => onFormChange('amount', e.target.value)}
          className={isEditable ? getFieldClassName('amount', formData.amount) : ''}
          disabled={!isEditable}
        />
      </div>

      <div className="space-y-2">
        <Label className={cn(
          isEditable && isFieldModified('dueDate', formData.dueDate) && "text-blue-600 font-medium"
        )}>
          Data de Vencimento
          {isEditable && isFieldModified('dueDate', formData.dueDate) && (
            <span className="ml-1 text-xs text-blue-500">• editado</span>
          )}
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              disabled={!isEditable}
              className={cn(
                "w-full justify-start text-left font-normal",
                !formData.dueDate && "text-muted-foreground",
                isEditable ? getFieldClassName('dueDate', formData.dueDate) : ''
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {formData.dueDate ? (
                format(formData.dueDate, "PPP", { locale: ptBR })
              ) : (
                <span>Selecionar data</span>
              )}
            </Button>
          </PopoverTrigger>
          {isEditable && (
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.dueDate}
                onSelect={(date) => date && onFormChange('dueDate', date)}
                initialFocus
              />
            </PopoverContent>
          )}
        </Popover>
      </div>
    </div>
  );
}