'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  Zap, FileText, Users, TrendingUp, Globe, Moon, ChevronRight,
  CheckCircle, ArrowRight, Star, Shield
} from 'lucide-react';

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: FileText, title: 'Smart Invoicing', desc: 'Create professional invoices in seconds with auto-numbering, tax calculations, and multi-currency support.', accent: '#a78bfa' },
    { icon: Users, title: 'Client Management', desc: 'Keep all your clients organized in one place. Store contacts, billing info, and history effortlessly.', accent: '#34d399' },
    { icon: TrendingUp, title: 'Revenue Analytics', desc: 'Track your earnings, pending payments, and overdue invoices with beautiful real-time dashboards.', accent: '#fb923c' },
    { icon: Globe, title: 'Multi-Currency', desc: 'Invoice clients worldwide in MAD, USD, EUR, AED, GBP and more — all in one place.', accent: '#38bdf8' },
    { icon: Shield, title: 'PDF Export', desc: 'Generate pixel-perfect PDF invoices with your logo, bank details and custom notes.', accent: '#f472b6' },
    { icon: Moon, title: 'Dark Mode', desc: 'Work comfortably day or night. InvoiceFlow adapts to your environment automatically.', accent: '#facc15' },
  ];

  const steps = [
    { num: '01', title: 'Add Your Company', desc: 'Set up your brand: logo, address, tax ID, and bank account.' },
    { num: '02', title: 'Add Clients', desc: 'Import or manually add your clients in seconds.' },
    { num: '03', title: 'Create Invoices', desc: 'Fill in items, set taxes and discounts, choose currency.' },
    { num: '04', title: 'Export & Send', desc: 'Download a beautiful PDF and send it to your client.' },
  ];

  const testimonials = [
    { name: 'Youssef B.', role: 'Freelance Designer', text: 'I used to spend 30 min on each invoice. Now it takes 2 minutes. Incredible.', stars: 5 },
    { name: 'Salma K.', role: 'Marketing Consultant', text: 'The MAD currency support is a game changer for working with Moroccan clients.', stars: 5 },
    { name: 'Omar A.', role: 'Web Developer', text: 'Clean, fast, and exactly what I needed. No login, no subscription. Just works.', stars: 5 },
  ];

  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: '#0a0a0f' }}>
      {/* Animated background grid */}
      <div className="fixed inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(139,92,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        transform: `translateY(${scrollY * 0.1}px)`,
      }} />
      <div className="fixed top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)' }} />
      <div className="fixed bottom-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(52,211,153,0.08) 0%, transparent 70%)' }} />

      {/* NAV */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #a78bfa)' }}>
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ fontFamily: 'var(--font-playfair)' }}>InvoiceFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how" className="hover:text-white transition-colors">How it works</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
        </div>
        <Link href="/dashboard" className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 text-white" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', boxShadow: '0 0 30px rgba(124,58,237,0.4)' }}>
          Get Started <ChevronRight className="w-4 h-4" />
        </Link>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border" style={{ background: 'rgba(139,92,246,0.1)', borderColor: 'rgba(139,92,246,0.3)', color: '#a78bfa' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          No account needed · Free forever · Works offline
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
          Invoicing that<br />
          <span style={{ background: 'linear-gradient(135deg, #a78bfa 0%, #34d399 50%, #fb923c 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            just works.
          </span>
        </h1>

        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Create professional invoices in seconds. Manage clients, track payments, export PDFs — all without signing up or paying a subscription.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard" className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-bold transition-all duration-300 hover:scale-105 text-white" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', boxShadow: '0 0 50px rgba(124,58,237,0.5)' }}>
            Get Started — It&apos;s Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#features" className="flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-medium border transition-all duration-200" style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
            See Features
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-16" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {[{ val: '10+', label: 'Currencies' }, { val: '0s', label: 'Setup time' }, { val: '100%', label: 'Free' }, { val: '∞', label: 'Invoices' }].map(({ val, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#a78bfa' }}>{val}</p>
              <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Dashboard mockup */}
        <div className="relative mt-20 max-w-5xl mx-auto">
          <div className="rounded-3xl overflow-hidden border" style={{ borderColor: 'rgba(139,92,246,0.2)', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)', boxShadow: '0 0 100px rgba(124,58,237,0.2), inset 0 1px 0 rgba(255,255,255,0.05)' }}>
            <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(239,68,68,0.6)' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(234,179,8,0.6)' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(34,197,94,0.6)' }} />
              <div className="flex-1 mx-4 h-6 rounded-lg flex items-center px-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>invoiceflow.app/dashboard</span>
              </div>
            </div>
            <div className="p-6 flex gap-4" style={{ minHeight: '280px' }}>
              <div className="w-36 flex-shrink-0 space-y-1.5">
                {['Dashboard','Invoices','Clients','New Invoice','Settings'].map((item, i) => (
                  <div key={item} className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs" style={{ background: i === 0 ? 'rgba(139,92,246,0.3)' : 'transparent', color: i === 0 ? '#a78bfa' : 'rgba(255,255,255,0.25)' }}>
                    <div className="w-3 h-3 rounded" style={{ background: 'currentColor', opacity: 0.6 }} />
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-4 gap-3">
                  {[{ label: 'Revenue', val: '$24,500', color: '#34d399' }, { label: 'Invoices', val: '48', color: '#38bdf8' }, { label: 'Clients', val: '12', color: '#a78bfa' }, { label: 'Pending', val: '5', color: '#fb923c' }].map(({ label, val, color }) => (
                    <div key={label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
                      <p className="text-base font-bold mt-1" style={{ color }}>{val}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  {[{ inv: 'INV-2025-0042', client: 'Mehdi Corp', status: 'paid', amt: '$1,200' }, { inv: 'INV-2025-0041', client: 'Sara Design', status: 'sent', amt: '$850' }, { inv: 'INV-2025-0040', client: 'Atlas Agency', status: 'draft', amt: '$3,400' }].map(({ inv, client, status, amt }) => (
                    <div key={inv} className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>{inv}</span>
                      <span className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{client}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: status === 'paid' ? 'rgba(52,211,153,0.15)' : status === 'sent' ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.07)', color: status === 'paid' ? '#34d399' : status === 'sent' ? '#38bdf8' : 'rgba(255,255,255,0.3)' }}>{status}</span>
                      <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.7)' }}>{amt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 blur-3xl opacity-30 rounded-full" style={{ background: 'linear-gradient(90deg, #7c3aed, #34d399)' }} />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase mb-4" style={{ color: '#a78bfa' }}>Everything you need</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Built for professionals</h2>
          <p className="mt-4 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>All the features you need to run your freelance or small business invoicing.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc, accent }) => (
            <div key={title} className="group relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 cursor-default" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.06)' }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: `${accent}18` }}>
                <Icon className="w-5 h-5" style={{ color: accent }} />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
              <div className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase mb-4" style={{ color: '#34d399' }}>Simple process</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Up and running in minutes</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ num, title, desc }, i) => (
            <div key={num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px z-0" style={{ background: 'linear-gradient(90deg, rgba(139,92,246,0.3), transparent)' }} />
              )}
              <div className="relative z-10">
                <p className="text-5xl font-bold mb-4 leading-none" style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(139,92,246,0.3)' }}>{num}</p>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase mb-4" style={{ color: '#fb923c' }}>What people say</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>Loved by freelancers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map(({ name, role, text, stars }) => (
            <div key={name} className="rounded-2xl p-6 border" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.06)' }}>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.6)' }}>&ldquo;{text}&rdquo;</p>
              <div>
                <p className="font-semibold text-white text-sm">{name}</p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>{role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-16 mb-16">
        <div className="rounded-3xl p-12 md:p-16 text-center relative overflow-hidden border" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(52,211,153,0.05) 100%)', borderColor: 'rgba(139,92,246,0.2)' }}>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }} />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-6 border" style={{ background: 'rgba(139,92,246,0.1)', borderColor: 'rgba(139,92,246,0.3)', color: '#a78bfa' }}>
              <CheckCircle className="w-3.5 h-3.5" /> Free forever · No credit card · No account
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Ready to get paid?</h2>
            <p className="max-w-lg mx-auto mb-10 text-lg" style={{ color: 'rgba(255,255,255,0.4)' }}>Join thousands of freelancers and small businesses who invoice smarter.</p>
            <Link href="/dashboard" className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-105 text-white" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', boxShadow: '0 0 60px rgba(124,58,237,0.6)' }}>
              Start Invoicing Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 px-8 py-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #a78bfa)' }}>
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sm" style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(255,255,255,0.7)' }}>InvoiceFlow</span>
        </div>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>© {new Date().getFullYear()} InvoiceFlow · Built for professionals</p>
        <div className="flex gap-6 text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
          <a href="#features" className="hover:text-white transition-colors" style={{ color: 'inherit' }}>Features</a>
          <a href="#how" className="hover:text-white transition-colors" style={{ color: 'inherit' }}>How it works</a>
          <Link href="/dashboard" className="hover:text-white transition-colors" style={{ color: 'inherit' }}>Dashboard</Link>
        </div>
      </footer>
    </div>
  );
}
