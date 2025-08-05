import InvoiceDetailClient from './invoice-detail-client';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' }
  ];
}

interface PageProps {
  params: {
    id: string;
  };
}

export default function InvoiceDetailPage({ params }: PageProps) {
  return <InvoiceDetailClient invoiceId={params.id} />;
}