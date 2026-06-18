import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  LayoutGrid, Watch, Heart, Settings, LogOut, ChevronRight,
  Package, Bell, BarChart2, Headphones, Shield, Wrench, Calendar,
  Star, MapPin, CreditCard, User, Phone, Mail, Clock, CheckCircle,
  AlertCircle, Truck, X, Plus, Eye
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { useGlobalState } from '@/context/GlobalStateContext';
import { GoldButton } from '@/components/common/GoldButton';
import { GhostButton } from '@/components/common/GhostButton';
import { WATCHES, formatPrice } from '@/services/data';
import { toast } from 'sonner';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_CUSTOMER = {
  name: 'Alexandre Dubois',
  email: 'alexandre@dbgroup.ch',
  phone: '+41 79 123 4567',
  memberSince: 'March 2019',
  tier: 'Platinum' as const,
  loyaltyPoints: 48750,
  tierProgress: 87,
  nextTier: null,
  director: { name: 'Marie Rousseau', title: 'Personal Director', initial: 'M' },
};

const TIER_COLORS: Record<string, string> = {
  Bronze: '#CD7F32',
  Silver: '#C0C0C0',
  Gold: '#C9A84C',
  Platinum: '#E8E8F0',
};

const ORDERS = [
  {
    id: 'VH-2025-0047',
    watch: 'Forêt Perpetuelle',
    collection: 'Masterpiece',
    date: '14 May 2025',
    amount: 98500,
    status: 'delivered' as const,
    tracking: 100,
    image: '/images/watch1.png',
  },
  {
    id: 'VH-2025-0031',
    watch: 'Alpine Sport Titanium',
    collection: 'Sport',
    date: '02 Apr 2025',
    amount: 35000,
    status: 'delivered' as const,
    tracking: 100,
    image: '/images/watch3.png',
  },
  {
    id: 'VH-2025-0018',
    watch: 'Noir Classique',
    collection: 'Dress',
    date: '19 Feb 2025',
    amount: 42000,
    status: 'in_transit' as const,
    tracking: 65,
    image: '/images/watch2.png',
  },
  {
    id: 'VH-2024-0093',
    watch: 'Glacier Tourbillon',
    collection: 'Haute Horlogerie',
    date: '07 Nov 2024',
    amount: 145000,
    status: 'delivered' as const,
    tracking: 100,
    image: '/images/watch4.png',
  },
  {
    id: 'VH-2024-0071',
    watch: 'Soleil Perpétuel',
    collection: 'Limited Edition',
    date: '22 Aug 2024',
    amount: 67500,
    status: 'bespoke' as const,
    tracking: 40,
    image: '/images/watch5.png',
  },
];

const WISHLIST_ITEMS = [
  { id: 'foret-perpetuelle', name: 'Forêt Perpetuelle', collection: 'Masterpiece', price: 98500, image: '/images/watch1.png' },
  { id: 'noir-classique', name: 'Noir Classique', collection: 'Dress', price: 42000, image: '/images/watch2.png' },
  { id: 'alpine-sport', name: 'Alpine Sport', collection: 'Sport', price: 35000, image: '/images/watch3.png' },
  { id: 'glacier-tourbillon', name: 'Glacier Tourbillon', collection: 'Haute Horlogerie', price: 145000, image: '/images/watch4.png' },
];

const SPENDING_DATA = [
  { month: 'Jan', amount: 0 },
  { month: 'Feb', amount: 42000 },
  { month: 'Mar', amount: 0 },
  { month: 'Apr', amount: 35000 },
  { month: 'May', amount: 98500 },
  { month: 'Jun', amount: 0 },
];

const COLLECTION_VALUE = [
  { year: '2019', value: 98500 },
  { year: '2020', value: 145000 },
  { year: '2021', value: 210000 },
  { year: '2022', value: 298500 },
  { year: '2023', value: 387000 },
  { year: '2024', value: 465000 },
  { year: '2025', value: 542500 },
];

const CATEGORY_DATA = [
  { name: 'Masterpiece', value: 40, color: '#C9A84C' },
  { name: 'Sport', value: 25, color: '#1B3A2D' },
  { name: 'Dress', value: 20, color: '#2D5A3D' },
  { name: 'Limited', value: 15, color: '#8B7355' },
];

const APPOINTMENTS = [
  { type: 'Private Viewing', date: '28 Jun 2025', time: '14:00', boutique: 'Geneva', status: 'confirmed' },
  { type: 'Watch Servicing', date: '15 Jul 2025', time: '10:00', boutique: 'London', status: 'pending' },
];

const WATCH_CARE = [
  { watch: 'Forêt Perpetuelle', lastService: 'Nov 2022', nextService: 'Nov 2025', warranty: 'Valid until 2027', status: 'due_soon' as const },
  { watch: 'Alpine Sport', lastService: 'Mar 2023', nextService: 'Mar 2026', warranty: 'Valid until 2028', status: 'ok' as const },
  { watch: 'Glacier Tourbillon', lastService: 'May 2024', nextService: 'May 2027', warranty: 'Valid until 2029', status: 'ok' as const },
];

const STATUS_CONFIG = {
  delivered: { label: 'Delivered', color: '#4CAF82', bg: 'rgba(76,175,130,0.12)', icon: CheckCircle },
  in_transit: { label: 'In Transit', color: '#C9A84C', bg: 'rgba(201,168,76,0.12)', icon: Truck },
  bespoke: { label: 'Bespoke — In Atelier', color: '#9B8EDE', bg: 'rgba(155,142,222,0.12)', icon: Clock },
};

// ─── Sidebar Nav ──────────────────────────────────────────────────────────────

type Section = 'overview' | 'orders' | 'wishlist' | 'analytics' | 'concierge' | 'settings';

const NAV_ITEMS: { id: Section; icon: React.ReactNode; label: string }[] = [
  { id: 'overview', icon: <LayoutGrid size={15} />, label: 'Overview' },
  { id: 'orders', icon: <Package size={15} />, label: 'Orders' },
  { id: 'wishlist', icon: <Heart size={15} />, label: 'Wishlist' },
  { id: 'analytics', icon: <BarChart2 size={15} />, label: 'Analytics' },
  { id: 'concierge', icon: <Headphones size={15} />, label: 'Concierge' },
  { id: 'settings', icon: <Settings size={15} />, label: 'Settings' },
];

// ─── Reusable card ────────────────────────────────────────────────────────────

const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`border border-[rgba(201,168,76,0.15)] bg-[rgba(10,26,16,0.6)] backdrop-blur-sm ${className}`}>
    {children}
  </div>
);

const StatCard: React.FC<{ label: string; value: string | number; sub?: string; accent?: boolean }> = ({ label, value, sub, accent }) => (
  <GlassCard className="p-6">
    <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.45)] mb-3">{label}</p>
    <p className={`font-serif text-[32px] leading-none ${accent ? 'text-[#C9A84C]' : 'text-[#F5F0E8]'}`}>{value}</p>
    {sub && <p className="font-sans text-[11px] text-[rgba(245,240,232,0.4)] mt-2">{sub}</p>}
  </GlassCard>
);

// ─── Section: Overview ────────────────────────────────────────────────────────

const OverviewSection: React.FC<{ currency: string; rates: Record<string, number>; setSection: (s: Section) => void }> = ({ currency, rates, setSection }) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div>
      {/* Welcome */}
      <div className="mb-10">
        <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-[#C9A84C] mb-2">{greeting}</p>
        <h1 className="font-serif text-[48px] font-light text-[#F5F0E8] leading-tight mb-1">
          {MOCK_CUSTOMER.name}
        </h1>
        <div className="flex items-center gap-3 mt-3">
          <span
            className="font-sans text-[10px] tracking-[0.3em] uppercase px-3 py-1 border"
            style={{ color: TIER_COLORS[MOCK_CUSTOMER.tier], borderColor: `${TIER_COLORS[MOCK_CUSTOMER.tier]}40` }}
          >
            {MOCK_CUSTOMER.tier} Member
          </span>
          <span className="font-sans text-[11px] text-[rgba(245,240,232,0.4)]">Member since {MOCK_CUSTOMER.memberSince}</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Orders" value={ORDERS.length} sub="All time" />
        <StatCard label="Total Spent" value={formatPrice(388000, currency, rates[currency] ?? 1)} accent sub="Across all orders" />
        <StatCard label="Loyalty Points" value={MOCK_CUSTOMER.loyaltyPoints.toLocaleString()} sub={`${MOCK_CUSTOMER.tierProgress}% to next milestone`} />
        <StatCard label="Collection Value" value={formatPrice(542500, currency, rates[currency] ?? 1)} sub="Est. current value" accent />
      </div>

      {/* Loyalty progress */}
      <GlassCard className="p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.45)] mb-1">Platinum Tier Progress</p>
            <p className="font-sans text-[12px] text-[rgba(245,240,232,0.6)]">{MOCK_CUSTOMER.tierProgress}% — 6,250 points to Diamond tier</p>
          </div>
          <Star size={16} className="text-[#C9A84C]" />
        </div>
        <div className="h-1 bg-[rgba(255,255,255,0.08)] w-full">
          <div
            className="h-full bg-gradient-to-r from-[#C9A84C] to-[#e8c96a] transition-all duration-700"
            style={{ width: `${MOCK_CUSTOMER.tierProgress}%` }}
          />
        </div>
      </GlassCard>

      {/* Recent orders mini */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-[26px] font-light text-[#F5F0E8]">Recent Orders</h2>
          <button onClick={() => setSection('orders')} className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9A84C] hover:opacity-70 transition-opacity flex items-center gap-1">
            View All <ChevronRight size={13} />
          </button>
        </div>
        <div className="space-y-3">
          {ORDERS.slice(0, 3).map(order => {
            const cfg = STATUS_CONFIG[order.status];
            const Icon = cfg.icon;
            return (
              <GlassCard key={order.id} className="flex items-center gap-5 p-4">
                <img src={order.image} alt={order.watch} className="w-14 h-14 object-cover grayscale opacity-80 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-[15px] text-[#F5F0E8] truncate">{order.watch}</p>
                  <p className="font-sans text-[11px] text-[rgba(245,240,232,0.45)]">{order.id} · {order.date}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0" style={{ color: cfg.color }}>
                  <Icon size={13} />
                  <span className="font-sans text-[11px] tracking-[0.05em]">{cfg.label}</span>
                </div>
                <p className="font-serif text-[15px] text-[#C9A84C] flex-shrink-0">{formatPrice(order.amount, currency, rates[currency] ?? 1)}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* Concierge */}
      <GlassCard className="p-8 border-[rgba(201,168,76,0.25)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[rgba(201,168,76,0.15)] flex items-center justify-center">
              <span className="font-serif text-[15px] text-[#C9A84C]">{MOCK_CUSTOMER.director.initial}</span>
            </div>
            <div>
              <p className="font-serif text-[16px] text-[#F5F0E8]">{MOCK_CUSTOMER.director.name}</p>
              <p className="font-sans text-[11px] text-[rgba(245,240,232,0.45)]">{MOCK_CUSTOMER.director.title} · Available now</p>
            </div>
          </div>
          <GoldButton onClick={() => { setSection('concierge'); }}>Contact Director</GoldButton>
        </div>
      </GlassCard>
    </div>
  );
};

// ─── Section: Orders ──────────────────────────────────────────────────────────

const OrdersSection: React.FC<{ currency: string; rates: Record<string, number> }> = ({ currency, rates }) => {
  const [filter, setFilter] = useState<'all' | 'delivered' | 'in_transit' | 'bespoke'>('all');
  const filters = [
    { id: 'all', label: 'All Orders' },
    { id: 'delivered', label: 'Delivered' },
    { id: 'in_transit', label: 'In Transit' },
    { id: 'bespoke', label: 'Bespoke' },
  ] as const;
  const filtered = filter === 'all' ? ORDERS : ORDERS.filter(o => o.status === filter);

  return (
    <div>
      <h2 className="font-serif text-[38px] font-light text-[#F5F0E8] mb-8">Order History</h2>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8 border-b border-[rgba(201,168,76,0.1)] pb-4">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`font-sans text-[11px] tracking-[0.2em] uppercase px-5 py-2 transition-all ${
              filter === f.id
                ? 'text-[#0F2318] bg-[#C9A84C]'
                : 'text-[rgba(245,240,232,0.5)] hover:text-[#C9A84C] border border-[rgba(201,168,76,0.2)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {filtered.map(order => {
          const cfg = STATUS_CONFIG[order.status];
          const Icon = cfg.icon;
          return (
            <GlassCard key={order.id} className="p-6">
              <div className="flex items-start gap-6">
                <img src={order.image} alt={order.watch} className="w-20 h-20 object-cover grayscale opacity-75 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.4)] mb-1">{order.collection} · {order.id}</p>
                      <p className="font-serif text-[22px] text-[#F5F0E8]">{order.watch}</p>
                      <p className="font-sans text-[12px] text-[rgba(245,240,232,0.45)] mt-1">Ordered {order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-[22px] text-[#C9A84C]">{formatPrice(order.amount, currency, rates[currency] ?? 1)}</p>
                      <div className="flex items-center justify-end gap-2 mt-1" style={{ color: cfg.color }}>
                        <Icon size={12} />
                        <span className="font-sans text-[11px]">{cfg.label}</span>
                      </div>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.35)]">Delivery Progress</span>
                      <span className="font-sans text-[10px] text-[rgba(245,240,232,0.35)]">{order.tracking}%</span>
                    </div>
                    <div className="h-[2px] bg-[rgba(255,255,255,0.07)]">
                      <div
                        className="h-full transition-all duration-700"
                        style={{ width: `${order.tracking}%`, backgroundColor: cfg.color }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-5 pt-5 border-t border-[rgba(201,168,76,0.08)]">
                <GhostButton href={`/product/${order.id.split('-')[2]}`}>View Reference</GhostButton>
                {order.status === 'delivered' && (
                  <GhostButton onClick={() => toast.info('Service booking coming soon.')}>Book Servicing</GhostButton>
                )}
                {order.status !== 'delivered' && (
                  <GhostButton href="/order-tracking">Track Order</GhostButton>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};

// ─── Section: Wishlist ────────────────────────────────────────────────────────

const WishlistSection: React.FC<{ currency: string; rates: Record<string, number> }> = ({ currency, rates }) => {
  const [items, setItems] = useState(WISHLIST_ITEMS);
  const remove = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    toast.success('Removed from wishlist.');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-[38px] font-light text-[#F5F0E8]">Wishlist</h2>
        <p className="font-sans text-[12px] text-[rgba(245,240,232,0.4)]">{items.length} timepieces saved</p>
      </div>
      {items.length === 0 ? (
        <GlassCard className="p-16 text-center">
          <Heart size={32} className="text-[rgba(201,168,76,0.3)] mx-auto mb-4" />
          <p className="font-serif text-[24px] text-[rgba(245,240,232,0.35)] mb-6">Your wishlist is empty.</p>
          <GoldButton href="/collections">Explore Collections</GoldButton>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map(item => (
            <GlassCard key={item.id} className="group overflow-hidden">
              <div className="relative">
                <img src={item.image} alt={item.name} className="w-full h-52 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                <button
                  onClick={() => remove(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 bg-[rgba(10,26,16,0.8)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-400"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="p-5">
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.4)] mb-1">{item.collection}</p>
                <p className="font-serif text-[20px] text-[#F5F0E8] mb-1">{item.name}</p>
                <p className="font-serif text-[18px] text-[#C9A84C] mb-4">{formatPrice(item.price, currency, rates[currency] ?? 1)}</p>
                <div className="flex gap-3">
                  <GhostButton href={`/product/${item.id}`} className="flex-1 text-center">View</GhostButton>
                  <GoldButton
                    onClick={() => toast.success(`${item.name} — enquiry sent to your director.`)}
                    className="flex-1"
                  >
                    Enquire
                  </GoldButton>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Section: Analytics ───────────────────────────────────────────────────────

const tooltipStyle = {
  contentStyle: { background: '#0A1A10', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 0, fontFamily: 'Inter, sans-serif', fontSize: 11 },
  labelStyle: { color: '#C9A84C', letterSpacing: '0.1em', textTransform: 'uppercase' as const },
  itemStyle: { color: '#F5F0E8' },
};

const AnalyticsSection: React.FC<{ currency: string; rates: Record<string, number> }> = ({ currency, rates }) => (
  <div>
    <h2 className="font-serif text-[38px] font-light text-[#F5F0E8] mb-8">Analytics</h2>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard label="Collection Value" value={formatPrice(542500, currency, rates[currency] ?? 1)} accent sub="Est. current value" />
      <StatCard label="Total Invested" value={formatPrice(388000, currency, rates[currency] ?? 1)} sub="All time spend" />
      <StatCard label="Value Growth" value="+39.8%" accent sub="Since first purchase" />
      <StatCard label="Timepieces" value={5} sub="In collection" />
    </div>

    {/* Spending chart */}
    <GlassCard className="p-6 mb-6">
      <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.45)] mb-6">Monthly Spend 2025</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={SPENDING_DATA} barSize={28}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,232,0.05)" />
          <XAxis dataKey="month" tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 11, fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10, fontFamily: 'Inter' }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `${v / 1000}k` : v} />
          <Tooltip {...tooltipStyle} formatter={(v: number) => [formatPrice(v, currency, rates[currency] ?? 1), 'Spent']} />
          <Bar dataKey="amount" fill="#C9A84C" opacity={0.85} />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Collection value over time */}
      <GlassCard className="p-6">
        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.45)] mb-6">Collection Value History</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={COLLECTION_VALUE}>
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,232,0.05)" />
            <XAxis dataKey="year" tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 11, fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(245,240,232,0.4)', fontSize: 10, fontFamily: 'Inter' }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
            <Tooltip {...tooltipStyle} formatter={(v: number) => [formatPrice(v, currency, rates[currency] ?? 1), 'Est. Value']} />
            <Area type="monotone" dataKey="value" stroke="#C9A84C" strokeWidth={1.5} fill="url(#goldGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Category breakdown */}
      <GlassCard className="p-6">
        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[rgba(245,240,232,0.45)] mb-6">Collection by Category</p>
        <div className="flex items-center gap-6">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" strokeWidth={0}>
                {CATEGORY_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {CATEGORY_DATA.map(cat => (
              <div key={cat.name} className="flex items-center gap-3">
                <div className="w-2 h-2 flex-shrink-0" style={{ backgroundColor: cat.color }} />
                <p className="font-sans text-[12px] text-[rgba(245,240,232,0.6)]">{cat.name}</p>
                <p className="font-sans text-[12px] text-[#C9A84C] ml-auto">{cat.value}%</p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  </div>
);

// ─── Section: Concierge ───────────────────────────────────────────────────────

const ConciergeSection: React.FC = () => {
  const [form, setForm] = useState({ type: 'Private Viewing', date: '', time: '', notes: '' });
  const handleBook = () => {
    if (!form.date || !form.time) { toast.error('Please select a date and time.'); return; }
    toast.success('Appointment request sent to your director.');
    setForm({ type: 'Private Viewing', date: '', time: '', notes: '' });
  };

  return (
    <div>
      <h2 className="font-serif text-[38px] font-light text-[#F5F0E8] mb-8">Luxury Concierge</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Book appointment */}
        <GlassCard className="p-7">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-5">Schedule an Appointment</p>
          <div className="space-y-4">
            <div>
              <label className="block font-sans text-[11px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.45)] mb-2">Appointment Type</label>
              <select
                value={form.type}
                onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.2)] text-[#F5F0E8] font-sans text-[13px] px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
              >
                <option>Private Viewing</option>
                <option>Watch Consultation</option>
                <option>Bespoke Design Session</option>
                <option>Watch Servicing Drop-off</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-sans text-[11px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.45)] mb-2">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                  className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.2)] text-[#F5F0E8] font-sans text-[13px] px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
                />
              </div>
              <div>
                <label className="block font-sans text-[11px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.45)] mb-2">Time</label>
                <input
                  type="time"
                  value={form.time}
                  onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                  className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.2)] text-[#F5F0E8] font-sans text-[13px] px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
                />
              </div>
            </div>
            <div>
              <label className="block font-sans text-[11px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.45)] mb-2">Notes (Optional)</label>
              <textarea
                value={form.notes}
                onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                rows={3}
                placeholder="References of interest, special requirements…"
                className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.2)] text-[#F5F0E8] font-sans text-[13px] px-4 py-3 focus:outline-none focus:border-[#C9A84C] placeholder-[rgba(245,240,232,0.2)] resize-none"
              />
            </div>
            <GoldButton onClick={handleBook} className="w-full">Request Appointment</GoldButton>
          </div>
        </GlassCard>

        {/* Existing appointments */}
        <div className="space-y-4">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[rgba(245,240,232,0.45)]">Upcoming Appointments</p>
          {APPOINTMENTS.map((appt, i) => (
            <GlassCard key={i} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-serif text-[17px] text-[#F5F0E8] mb-1">{appt.type}</p>
                  <div className="flex items-center gap-3 text-[rgba(245,240,232,0.45)] font-sans text-[11px]">
                    <span className="flex items-center gap-1"><Calendar size={11} /> {appt.date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {appt.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} /> {appt.boutique}</span>
                  </div>
                </div>
                <span
                  className={`font-sans text-[10px] tracking-[0.2em] uppercase px-3 py-1 ${
                    appt.status === 'confirmed'
                      ? 'text-[#4CAF82] bg-[rgba(76,175,130,0.1)] border border-[rgba(76,175,130,0.2)]'
                      : 'text-[#C9A84C] bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)]'
                  }`}
                >
                  {appt.status}
                </span>
              </div>
            </GlassCard>
          ))}

          {/* Director card */}
          <GlassCard className="p-5 border-[rgba(201,168,76,0.25)]">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-[rgba(201,168,76,0.15)] flex items-center justify-center">
                <span className="font-serif text-[15px] text-[#C9A84C]">M</span>
              </div>
              <div>
                <p className="font-serif text-[15px] text-[#F5F0E8]">Marie Rousseau</p>
                <p className="font-sans text-[11px] text-[rgba(245,240,232,0.45)]">Your Personal Director</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => toast.info('Calling your director…')} className="flex-1 flex items-center justify-center gap-2 border border-[rgba(201,168,76,0.2)] py-2 font-sans text-[11px] tracking-[0.1em] uppercase text-[rgba(245,240,232,0.6)] hover:text-[#C9A84C] transition-colors">
                <Phone size={12} /> Call
              </button>
              <button onClick={() => toast.info('Opening secure message…')} className="flex-1 flex items-center justify-center gap-2 border border-[rgba(201,168,76,0.2)] py-2 font-sans text-[11px] tracking-[0.1em] uppercase text-[rgba(245,240,232,0.6)] hover:text-[#C9A84C] transition-colors">
                <Mail size={12} /> Message
              </button>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Watch care */}
      <div>
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[rgba(245,240,232,0.45)] mb-5">Watch Care Schedule</p>
        <div className="space-y-4">
          {WATCH_CARE.map((w, i) => (
            <GlassCard key={i} className="p-5 flex items-center gap-6">
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center border border-[rgba(201,168,76,0.2)]">
                <Wrench size={14} className="text-[rgba(245,240,232,0.4)]" />
              </div>
              <div className="flex-1">
                <p className="font-serif text-[16px] text-[#F5F0E8] mb-1">{w.watch}</p>
                <p className="font-sans text-[11px] text-[rgba(245,240,232,0.4)]">
                  Last service: {w.lastService} · Next recommended: {w.nextService}
                </p>
                <p className="font-sans text-[11px] text-[rgba(245,240,232,0.4)]">{w.warranty}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {w.status === 'due_soon' ? (
                  <>
                    <AlertCircle size={13} className="text-amber-400" />
                    <span className="font-sans text-[11px] text-amber-400">Service Due Soon</span>
                  </>
                ) : (
                  <>
                    <CheckCircle size={13} className="text-[#4CAF82]" />
                    <span className="font-sans text-[11px] text-[#4CAF82]">Up to Date</span>
                  </>
                )}
              </div>
              <GhostButton onClick={() => toast.info('Service request sent.')} className="flex-shrink-0">Book</GhostButton>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Section: Settings ────────────────────────────────────────────────────────

const SettingsSection: React.FC = () => {
  const { user } = useGlobalState();
  const [name, setName] = useState(user.name || MOCK_CUSTOMER.name);
  const [email, setEmail] = useState(user.email || MOCK_CUSTOMER.email);
  const [phone, setPhone] = useState(MOCK_CUSTOMER.phone);
  const [notifications, setNotifications] = useState({
    newArrivals: true, bespokeUpdates: true, limitedEditions: true, serviceReminders: true, marketingEmails: false,
  });

  const inputClass = "w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(201,168,76,0.2)] text-[#F5F0E8] font-sans text-[13px] px-4 py-3 focus:outline-none focus:border-[#C9A84C]";
  const labelClass = "block font-sans text-[11px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.45)] mb-2";

  return (
    <div>
      <h2 className="font-serif text-[38px] font-light text-[#F5F0E8] mb-8">Account Settings</h2>
      <div className="space-y-6">

        {/* Personal details */}
        <GlassCard className="p-7">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-6 flex items-center gap-2">
            <User size={12} /> Personal Details
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className={labelClass}>Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Email Address</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Phone Number</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Member Since</label>
              <input value={MOCK_CUSTOMER.memberSince} readOnly className={`${inputClass} opacity-40 cursor-not-allowed`} />
            </div>
          </div>
          <GoldButton onClick={() => toast.success('Profile updated successfully.')}>Save Changes</GoldButton>
        </GlassCard>

        {/* Saved addresses */}
        <GlassCard className="p-7">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-6 flex items-center gap-2">
            <MapPin size={12} /> Saved Addresses
          </p>
          <div className="space-y-3 mb-5">
            {[
              { label: 'Primary Residence', address: 'Route de Chêne 30, 1208 Geneva, Switzerland' },
              { label: 'Office', address: '1 Rue du Rhône, 1204 Geneva, Switzerland' },
            ].map((addr, i) => (
              <div key={i} className="flex items-center justify-between border border-[rgba(201,168,76,0.1)] px-5 py-4">
                <div>
                  <p className="font-sans text-[11px] tracking-[0.15em] uppercase text-[rgba(245,240,232,0.4)] mb-1">{addr.label}</p>
                  <p className="font-sans text-[13px] text-[#F5F0E8]">{addr.address}</p>
                </div>
                <button onClick={() => toast.info('Edit address coming soon.')} className="font-sans text-[11px] tracking-[0.1em] uppercase text-[rgba(245,240,232,0.35)] hover:text-[#C9A84C] transition-colors ml-4">Edit</button>
              </div>
            ))}
          </div>
          <button onClick={() => toast.info('Add address coming soon.')} className="flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase text-[rgba(245,240,232,0.45)] hover:text-[#C9A84C] transition-colors">
            <Plus size={13} /> Add New Address
          </button>
        </GlassCard>

        {/* Payment methods */}
        <GlassCard className="p-7">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-6 flex items-center gap-2">
            <CreditCard size={12} /> Payment Methods
          </p>
          <div className="space-y-3 mb-5">
            {[
              { type: 'Visa', last4: '4291', expires: '09/27' },
              { type: 'Amex', last4: '3782', expires: '11/26' },
            ].map((card, i) => (
              <div key={i} className="flex items-center justify-between border border-[rgba(201,168,76,0.1)] px-5 py-4">
                <div className="flex items-center gap-4">
                  <CreditCard size={18} className="text-[rgba(245,240,232,0.4)]" />
                  <div>
                    <p className="font-sans text-[13px] text-[#F5F0E8]">{card.type} •••• {card.last4}</p>
                    <p className="font-sans text-[11px] text-[rgba(245,240,232,0.4)]">Expires {card.expires}</p>
                  </div>
                </div>
                {i === 0 && <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#4CAF82] border border-[rgba(76,175,130,0.2)] px-2 py-1">Default</span>}
              </div>
            ))}
          </div>
          <button onClick={() => toast.info('Add payment method coming soon.')} className="flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase text-[rgba(245,240,232,0.45)] hover:text-[#C9A84C] transition-colors">
            <Plus size={13} /> Add Payment Method
          </button>
        </GlassCard>

        {/* Notifications */}
        <GlassCard className="p-7">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-6 flex items-center gap-2">
            <Bell size={12} /> Notification Preferences
          </p>
          <div className="space-y-4">
            {(Object.entries(notifications) as [keyof typeof notifications, boolean][]).map(([key, val]) => {
              const labels: Record<string, string> = {
                newArrivals: 'New Arrivals & Collections',
                bespokeUpdates: 'Bespoke Commission Updates',
                limitedEditions: 'Limited Edition Allocations',
                serviceReminders: 'Watch Service Reminders',
                marketingEmails: 'Marketing & Newsletters',
              };
              return (
                <div key={key} className="flex items-center justify-between py-3 border-b border-[rgba(201,168,76,0.07)]">
                  <p className="font-sans text-[13px] text-[rgba(245,240,232,0.7)]">{labels[key]}</p>
                  <button
                    onClick={() => setNotifications(p => ({ ...p, [key]: !p[key] }))}
                    className={`w-10 h-5 rounded-full transition-colors relative flex-shrink-0 ${val ? 'bg-[#C9A84C]' : 'bg-[rgba(255,255,255,0.1)]'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${val ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-5">
            <GoldButton onClick={() => toast.success('Notification preferences saved.')}>Save Preferences</GoldButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const CustomerDashboard: React.FC = () => {
  const [, navigate] = useLocation();
  const { user, currency, currencyRates, logout } = useGlobalState();
  const [section, setSection] = useState<Section>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user.isLoggedIn) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    toast.success('You have been signed out.');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-[#0A1810]">
      {/* Sidebar */}
      <aside className={`w-60 fixed left-0 top-20 h-[calc(100vh-80px)] bg-[#060F09] border-r border-[rgba(201,168,76,0.12)] flex flex-col z-50 transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* Profile block */}
        <div className="p-7 border-b border-[rgba(201,168,76,0.08)]">
          <div className="w-11 h-11 rounded-full bg-[#C9A84C] flex items-center justify-center mb-4">
            <span className="font-serif text-[18px] text-[#0A1810] font-semibold">
              {(user.name || MOCK_CUSTOMER.name)[0].toUpperCase()}
            </span>
          </div>
          <p className="font-serif text-[15px] text-[#F5F0E8] mb-0.5">{user.name || MOCK_CUSTOMER.name}</p>
          <span
            className="font-sans text-[9px] tracking-[0.3em] uppercase px-2 py-0.5 inline-block border"
            style={{ color: TIER_COLORS[MOCK_CUSTOMER.tier], borderColor: `${TIER_COLORS[MOCK_CUSTOMER.tier]}30` }}
          >
            {MOCK_CUSTOMER.tier}
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => { setSection(item.id); setMobileOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 font-sans text-[11px] tracking-[0.12em] uppercase transition-all text-left ${
                section === item.id
                  ? 'text-[#0F2318] bg-[#C9A84C]'
                  : 'text-[rgba(245,240,232,0.55)] hover:text-[#C9A84C] hover:bg-[rgba(201,168,76,0.05)]'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Director + logout */}
        <div className="p-5 border-t border-[rgba(201,168,76,0.08)]">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-7 h-7 rounded-full bg-[rgba(201,168,76,0.15)] flex items-center justify-center flex-shrink-0">
              <span className="font-serif text-[11px] text-[#C9A84C]">M</span>
            </div>
            <div className="min-w-0">
              <p className="font-sans text-[11px] text-[#F5F0E8] truncate">{MOCK_CUSTOMER.director.name}</p>
              <p className="font-sans text-[10px] text-[rgba(245,240,232,0.35)] truncate">{MOCK_CUSTOMER.director.title}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 font-sans text-[11px] tracking-[0.1em] uppercase text-[rgba(245,240,232,0.35)] hover:text-red-400 transition-colors"
          >
            <LogOut size={13} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main */}
      <main className="lg:ml-60 flex-1 p-6 lg:p-10 min-w-0">
        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden mb-6 flex items-center gap-2 font-sans text-[11px] tracking-[0.2em] uppercase text-[rgba(245,240,232,0.5)] border border-[rgba(201,168,76,0.2)] px-4 py-2"
        >
          <LayoutGrid size={13} /> Menu
        </button>

        {section === 'overview' && <OverviewSection currency={currency} rates={currencyRates} setSection={setSection} />}
        {section === 'orders' && <OrdersSection currency={currency} rates={currencyRates} />}
        {section === 'wishlist' && <WishlistSection currency={currency} rates={currencyRates} />}
        {section === 'analytics' && <AnalyticsSection currency={currency} rates={currencyRates} />}
        {section === 'concierge' && <ConciergeSection />}
        {section === 'settings' && <SettingsSection />}
      </main>
    </div>
  );
};

export default CustomerDashboard;
