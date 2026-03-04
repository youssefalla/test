'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import { storage } from '@/lib/storage';
import { Invoice } from '@/types';
import { calculateInvoiceTotals, formatCurrency } from '@/lib/calculations';
import { CURRENCIES } from '@/types';
import { FileText, Plus, Search, Trash2, Eye, Download } from 'lucide-react';
import { format } from 'date-fns';

type FilterStatus = 'all' | 'draft' | 'sent' | 'paid' | 'overdue';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');

  useEffect(() => {
    setInvoices(storage.getInvoices());
  }, []);

  const filtered = invoices
    .filter(inv => filter === 'all' || inv.status === filter)
    .filter(inv =>
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.client.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleDelete = (id: string) => {
    if (confirm('Delete this invoice?')) {
      storage.deleteInvoice(id);
      setInvoices(storage.getInvoices());
    }
  };

  const statusFilters: { label: string; value: FilterStatus }[] = [
    { label: 'All', value: 'all' },
    { label: 'Draft', value: 'draft' },
    { label: 'Sent', value: 'sent' },
    { label: 'Paid', value: 'paid' },
    { label: 'Overdue', value: 'overdue' },
  ];

  return (
    <div className="flex min-h-screen bg-stone-50">
      <Sidebar />
      <main className="flex-1 ml-60 p-8 animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-stone-900" style={{ fontFamily: 'var(--font-playfair)' }}>
              Invoices
            </h1>
            <p className="text-stone-500 text-sm mt-1">{invoices.length} total invoices</p>
          </div>
          <Link href="/new-invoice" className="btn-primary">
            <Plus className="w-4 h-4" /> New Invoice
          </Link>
        </div>

        {/* Filters + Search */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              className="input pl-9"
              placeholder="Search by number or client..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-1 bg-white rounded-xl border border-stone-200 p-1">
            {statusFilters.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  filter === value
                    ? 'bg-stone-900 text-white'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-100">
                <th className="text-left text-xs font-medium text-stone-400 uppercase tracking-wide px-5 py-3.5">Invoice</th>
                <th className="text-left text-xs font-medium text-stone-400 uppercase tracking-wide px-5 py-3.5">Client</th>
                <th className="text-left text-xs font-medium text-stone-400 uppercase tracking-wide px-5 py-3.5">Issue Date</th>
                <th className="text-left text-xs font-medium text-stone-400 uppercase tracking-wide px-5 py-3.5">Due Date</th>
                <th className="text-left text-xs font-medium text-stone-400 uppercase tracking-wide px-5 py-3.5">Status</th>
                <th className="text-right text-xs font-medium text-stone-400 uppercase tracking-wide px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <FileText className="w-8 h-8 text-stone-300 mx-auto mb-2" />
                    <p className="text-stone-400 text-sm">No invoices found</p>
                  </td>
                </tr>
              ) : filtered.map(invoice => {
                const { total } = calculateInvoiceTotals(invoice.items, invoice.discount);
                const currency = CURRENCIES.find(c => c.code === invoice.currency);
                return (
                  <tr key={invoice.id} className="hover:bg-stone-50 transition-colors group">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-stone-900">{invoice.invoiceNumber}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-stone-700">{invoice.client.name}</p>
                      <p className="text-xs text-stone-400">{invoice.client.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-stone-600">
                        {format(new Date(invoice.issueDate), 'MMM d, yyyy')}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-stone-600">
                        {format(new Date(invoice.dueDate), 'MMM d, yyyy')}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`status-badge status-${invoice.status}`}>
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <p className="text-sm font-semibold text-stone-900">
                        {formatCurrency(total, currency?.symbol || '$')}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          href={`/invoices/${invoice.id}`}
                          className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 hover:text-stone-800 transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(invoice.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-stone-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
