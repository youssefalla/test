'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import { storage } from '@/lib/storage';
import { Invoice, Client } from '@/types';
import { calculateInvoiceTotals, formatCurrency } from '@/lib/calculations';
import { CURRENCIES } from '@/types';
import { FileText, Users, TrendingUp, Clock, PlusCircle, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    setInvoices(storage.getInvoices());
    setClients(storage.getClients());
  }, []);

  const totalRevenue = invoices
    .filter(i => i.status === 'paid')
    .reduce((sum, inv) => {
      const { total } = calculateInvoiceTotals(inv.items, inv.discount);
      return sum + total;
    }, 0);

  const pending = invoices.filter(i => i.status === 'sent' || i.status === 'draft').length;
  const overdue = invoices.filter(i => i.status === 'overdue').length;

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const stats = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Total Invoices',
      value: invoices.length,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Clients',
      value: clients.length,
      icon: Users,
      color: 'text-violet-600',
      bg: 'bg-violet-50',
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
  ];

  return (
    <div className="flex min-h-screen bg-stone-50">
      <Sidebar />
      <main className="flex-1 ml-60 p-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-stone-900" style={{ fontFamily: 'var(--font-playfair)' }}>
              Dashboard
            </h1>
            <p className="text-stone-500 text-sm mt-1">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Link href="/new-invoice" className="btn-primary">
            <PlusCircle className="w-4 h-4" />
            New Invoice
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="card p-5">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 ${bg} ${color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-stone-900">{value}</p>
              <p className="text-stone-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Recent Invoices + Quick Actions */}
        <div className="grid grid-cols-3 gap-6">
          {/* Recent Invoices */}
          <div className="card col-span-2">
            <div className="flex items-center justify-between p-5 border-b border-stone-100">
              <h2 className="font-semibold text-stone-900">Recent Invoices</h2>
              <Link href="/invoices" className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1 transition-colors">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-stone-50">
              {recentInvoices.length === 0 ? (
                <div className="p-8 text-center">
                  <FileText className="w-8 h-8 text-stone-300 mx-auto mb-2" />
                  <p className="text-stone-400 text-sm">No invoices yet</p>
                  <Link href="/new-invoice" className="text-xs text-stone-600 underline underline-offset-2 mt-1 inline-block">
                    Create your first invoice
                  </Link>
                </div>
              ) : recentInvoices.map(invoice => {
                const { total } = calculateInvoiceTotals(invoice.items, invoice.discount);
                const currency = CURRENCIES.find(c => c.code === invoice.currency);
                return (
                  <Link key={invoice.id} href={`/invoices/${invoice.id}`}
                    className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-stone-100 rounded-lg flex items-center justify-center group-hover:bg-stone-200 transition-colors">
                        <FileText className="w-4 h-4 text-stone-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-stone-900">{invoice.invoiceNumber}</p>
                        <p className="text-xs text-stone-400">{invoice.client.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`status-badge status-${invoice.status}`}>
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </span>
                      <p className="text-sm font-semibold text-stone-900">
                        {formatCurrency(total, currency?.symbol || '$')}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-4">
            <div className="card p-5">
              <h2 className="font-semibold text-stone-900 mb-4">Quick Actions</h2>
              <div className="flex flex-col gap-2">
                <Link href="/new-invoice" className="btn-primary justify-center">
                  <PlusCircle className="w-4 h-4" /> New Invoice
                </Link>
                <Link href="/clients" className="btn-secondary justify-center">
                  <Users className="w-4 h-4" /> Manage Clients
                </Link>
                <Link href="/settings" className="btn-secondary justify-center">
                  <FileText className="w-4 h-4" /> Company Settings
                </Link>
              </div>
            </div>

            {overdue > 0 && (
              <div className="card p-5 border-red-100 bg-red-50">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-red-500" />
                  <p className="font-semibold text-red-700 text-sm">Overdue Invoices</p>
                </div>
                <p className="text-red-600 text-sm">You have <strong>{overdue}</strong> overdue invoice{overdue > 1 ? 's' : ''}.</p>
                <Link href="/invoices?filter=overdue" className="text-xs text-red-700 underline underline-offset-2 mt-2 inline-block">
                  View overdue →
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
