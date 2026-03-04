'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import { storage } from '@/lib/storage';
import { Invoice, CompanyInfo, CURRENCIES } from '@/types';
import { calculateInvoiceTotals, calculateItemSubtotal, calculateItemTax, formatCurrency } from '@/lib/calculations';
import { format } from 'date-fns';
import { ArrowLeft, Printer, Edit, Trash2, CheckCircle } from 'lucide-react';

export default function InvoiceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [company, setCompany] = useState<CompanyInfo | null>(null);

  useEffect(() => {
    const inv = storage.getInvoice(id as string);
    if (!inv) { router.push('/invoices'); return; }
    setInvoice(inv);
    setCompany(storage.getCompany());
  }, [id]);

  const handlePrint = () => window.print();

  const handleMarkPaid = () => {
    if (!invoice) return;
    const updated = { ...invoice, status: 'paid' as const, updatedAt: new Date().toISOString() };
    storage.updateInvoice(updated);
    setInvoice(updated);
  };

  const handleDelete = () => {
    if (!confirm('Delete this invoice?')) return;
    storage.deleteInvoice(id as string);
    router.push('/invoices');
  };

  if (!invoice) return null;

  const { subtotal, totalTax, discountAmount, total } = calculateInvoiceTotals(invoice.items, invoice.discount);
  const currency = CURRENCIES.find(c => c.code === invoice.currency) || CURRENCIES[0];
  const fmt = (n: number) => formatCurrency(n, currency.symbol);

  return (
    <div className="flex min-h-screen bg-stone-50">
      <div className="no-print">
        <Sidebar />
      </div>
      <main className="flex-1 ml-60 p-8 animate-fade-in no-print-offset">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 no-print">
          <Link href="/invoices" className="btn-secondary">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="flex gap-2">
            {invoice.status !== 'paid' && (
              <button onClick={handleMarkPaid} className="btn-secondary">
                <CheckCircle className="w-4 h-4 text-emerald-500" /> Mark as Paid
              </button>
            )}
            <Link href={`/invoices/${id}/edit`} className="btn-secondary">
              <Edit className="w-4 h-4" /> Edit
            </Link>
            <button onClick={handlePrint} className="btn-primary">
              <Printer className="w-4 h-4" /> Print / PDF
            </button>
            <button onClick={handleDelete} className="btn-danger">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice Document */}
        <div className="card max-w-3xl mx-auto p-10 print:shadow-none print:border-none" id="invoice-print">
          {/* Header */}
          <div className="flex justify-between items-start mb-10">
            <div>
              {company?.logo && (
                <img src={company.logo} alt="Logo" className="h-14 w-auto object-contain mb-3" />
              )}
              <h2 className="font-bold text-stone-900 text-lg">{company?.name || 'Your Company'}</h2>
              <p className="text-stone-500 text-sm mt-1">{company?.address}</p>
              <p className="text-stone-500 text-sm">{company?.city}, {company?.country}</p>
              {company?.email && <p className="text-stone-500 text-sm">{company?.email}</p>}
              {company?.taxId && <p className="text-stone-500 text-sm">Tax ID: {company?.taxId}</p>}
            </div>
            <div className="text-right">
              <h1 className="text-3xl font-bold text-stone-900 mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>
                INVOICE
              </h1>
              <p className="text-stone-500 text-sm font-medium">{invoice.invoiceNumber}</p>
              <span className={`status-badge status-${invoice.status} mt-2 inline-flex`}>
                {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
              </span>
            </div>
          </div>

          {/* Dates + Client */}
          <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b border-stone-100">
            <div>
              <p className="label">Bill To</p>
              <p className="text-stone-900 font-semibold text-sm">{invoice.client.name}</p>
              <p className="text-stone-500 text-sm">{invoice.client.email}</p>
              <p className="text-stone-500 text-sm">{invoice.client.address}</p>
              <p className="text-stone-500 text-sm">{invoice.client.city}, {invoice.client.country}</p>
              {invoice.client.taxId && <p className="text-stone-500 text-sm">Tax ID: {invoice.client.taxId}</p>}
            </div>
            <div>
              <p className="label">Issue Date</p>
              <p className="text-stone-900 text-sm font-medium">
                {format(new Date(invoice.issueDate), 'MMMM d, yyyy')}
              </p>
            </div>
            <div>
              <p className="label">Due Date</p>
              <p className="text-stone-900 text-sm font-medium">
                {format(new Date(invoice.dueDate), 'MMMM d, yyyy')}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full mb-6">
            <thead>
              <tr className="border-b-2 border-stone-900">
                <th className="text-left text-xs font-semibold text-stone-600 uppercase tracking-wide pb-2">Description</th>
                <th className="text-right text-xs font-semibold text-stone-600 uppercase tracking-wide pb-2">Qty</th>
                <th className="text-right text-xs font-semibold text-stone-600 uppercase tracking-wide pb-2">Unit Price</th>
                <th className="text-right text-xs font-semibold text-stone-600 uppercase tracking-wide pb-2">Tax</th>
                <th className="text-right text-xs font-semibold text-stone-600 uppercase tracking-wide pb-2">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {invoice.items.map(item => (
                <tr key={item.id}>
                  <td className="py-3 text-sm text-stone-800">{item.description}</td>
                  <td className="py-3 text-sm text-stone-600 text-right">{item.quantity}</td>
                  <td className="py-3 text-sm text-stone-600 text-right">{fmt(item.unitPrice)}</td>
                  <td className="py-3 text-sm text-stone-600 text-right">{item.taxRate}%</td>
                  <td className="py-3 text-sm font-medium text-stone-900 text-right">
                    {fmt(calculateItemSubtotal(item) + calculateItemTax(item))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-56 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Subtotal</span>
                <span className="text-stone-800">{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Tax</span>
                <span className="text-stone-800">{fmt(totalTax)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-stone-500">Discount ({invoice.discount}%)</span>
                  <span className="text-red-500">-{fmt(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t-2 border-stone-900">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="border-t border-stone-100 pt-6">
              <p className="label">Notes</p>
              <p className="text-stone-600 text-sm leading-relaxed">{invoice.notes}</p>
            </div>
          )}

          {/* Bank Info */}
          {company?.bankAccount && (
            <div className="mt-6 pt-6 border-t border-stone-100">
              <p className="label">Payment Information</p>
              <p className="text-stone-600 text-sm">{company.bankAccount}</p>
              {company.iban && <p className="text-stone-600 text-sm">IBAN: {company.iban}</p>}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
