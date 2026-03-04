'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Users,
  PlusCircle,
  Settings,
  Zap,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/invoices', label: 'Invoices', icon: FileText },
  { href: '/clients', label: 'Clients', icon: Users },
  { href: '/new-invoice', label: 'New Invoice', icon: PlusCircle },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-stone-100 flex flex-col py-6 px-4 fixed top-0 left-0 z-30">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 mb-8">
        <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="font-bold text-stone-900 text-sm leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            InvoiceFlow
          </p>
          <p className="text-stone-400 text-xs">Professional</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/dashboard' && href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom hint */}
      <div className="mt-auto px-3 py-3 bg-stone-50 rounded-xl border border-stone-100">
        <p className="text-xs text-stone-500 leading-relaxed">
          💡 Tip: Upload your company logo in{' '}
          <Link href="/settings" className="text-stone-700 underline underline-offset-2">Settings</Link>
        </p>
      </div>
    </aside>
  );
}
