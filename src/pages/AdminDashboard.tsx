import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Users, Package, Eye, EyeOff, LogOut, Plus, Pencil, Trash2 } from 'lucide-react';
import { WATCHES } from '../services/data';
import { useGlobalState } from '../context/GlobalStateContext';
import { toast } from 'sonner';

const ADMIN_EMAIL = 'admin@verde.com';
const ADMIN_PASSWORD = 'admin1234';

interface RegisteredUser {
  name: string;
  email: string;
  password: string;
}

const AdminDashboard: React.FC = () => {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'watches' | 'users'>('overview');
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>([]);
  const { cart, wishlist } = useGlobalState();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (authed) {
      try {
        const users = JSON.parse(localStorage.getItem('verde_registered_users') || '[]');
        setRegisteredUsers(users);
      } catch { setRegisteredUsers([]); }
    }
  }, [authed]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError('');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  const comingSoon = () => toast.info('Available after backend setup.');

  if (!authed) {
    return (
      <div className="w-full min-h-screen bg-[#0F2318] flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-12">
            <span className="font-serif text-[32px] text-[#C9A84C]">VÉRDE</span>
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[rgba(245,240,232,0.5)] mt-1">Admin Access</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-[rgba(201,168,76,0.3)] px-4 py-3 font-sans text-[14px] text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] placeholder:text-[rgba(245,240,232,0.3)]"
            />
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-[rgba(201,168,76,0.3)] px-4 py-3 font-sans text-[14px] text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] placeholder:text-[rgba(245,240,232,0.3)]"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(245,240,232,0.4)]">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && <p className="font-sans text-[12px] text-red-400">{error}</p>}
            <button type="submit" className="w-full bg-[#C9A84C] text-[#0F2318] font-sans text-[11px] tracking-[0.2em] uppercase py-4 hover:bg-[#b8943d] transition-colors">
              Enter Dashboard
            </button>
          </form>
          <button onClick={() => setLocation('/')} className="w-full text-center mt-6 font-sans text-[11px] text-[rgba(245,240,232,0.4)] hover:text-[#C9A84C]">
            ← Back to Site
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: 'overview', label: 'Overview', icon: <Package size={16} /> },
    { key: 'watches', label: 'Watches', icon: <Package size={16} /> },
    { key: 'users', label: 'Users', icon: <Users size={16} /> },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0F2318] pt-8 pb-24 px-6">
      <div className="container mx-auto max-w-6xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="font-serif text-[28px] text-[#C9A84C]">VÉRDE</span>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[rgba(245,240,232,0.4)]">Admin Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setLocation('/')} className="font-sans text-[11px] tracking-widest uppercase text-[rgba(245,240,232,0.5)] hover:text-[#C9A84C]">
              View Site
            </button>
            <button onClick={() => setAuthed(false)} className="flex items-center gap-2 font-sans text-[11px] tracking-widest uppercase text-[rgba(245,240,232,0.5)] hover:text-red-400">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-12 border-b border-[rgba(201,168,76,0.1)]">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-6 py-3 font-sans text-[11px] tracking-[0.2em] uppercase transition-colors ${
                activeTab === tab.key
                  ? 'text-[#C9A84C] border-b-2 border-[#C9A84C]'
                  : 'text-[rgba(245,240,232,0.5)] hover:text-[#F5F0E8]'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Watches', value: WATCHES.length },
                { label: 'Registered Users', value: registeredUsers.length },
                { label: 'Items in Carts', value: cart.reduce((s, i) => s + i.quantity, 0) },
                { label: 'Wishlisted Items', value: wishlist.length },
              ].map(stat => (
                <div key={stat.label} className="bg-[#1B3A2D] border border-[rgba(201,168,76,0.1)] p-6">
                  <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[rgba(245,240,232,0.5)] mb-3">{stat.label}</p>
                  <p className="font-serif text-[42px] text-[#C9A84C]">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#1B3A2D] border border-[rgba(201,168,76,0.1)] p-8">
              <h3 className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9A84C] mb-6">Recent Registrations</h3>
              {registeredUsers.length === 0 ? (
                <p className="font-sans text-[13px] text-[rgba(245,240,232,0.4)]">No users registered yet.</p>
              ) : (
                <div className="space-y-3">
                  {registeredUsers.slice(-5).reverse().map((u, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-[rgba(201,168,76,0.08)]">
                      <div>
                        <p className="font-sans text-[13px] text-[#F5F0E8]">{u.name}</p>
                        <p className="font-sans text-[11px] text-[rgba(245,240,232,0.4)]">{u.email}</p>
                      </div>
                      <span className="font-sans text-[10px] tracking-widest uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.3)] px-3 py-1">Member</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Watches Tab */}
        {activeTab === 'watches' && (
          <div className="bg-[#1B3A2D] border border-[rgba(201,168,76,0.1)]">
            <div className="p-6 border-b border-[rgba(201,168,76,0.1)] flex items-center justify-between">
              <h3 className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9A84C]">All Watches ({WATCHES.length})</h3>
              <button
                onClick={comingSoon}
                className="flex items-center gap-2 px-4 py-2 bg-[#C9A84C] text-[#0F2318] font-sans text-[10px] tracking-widest uppercase hover:bg-[#b8943d] transition-colors"
              >
                <Plus size={14} /> Add Watch
              </button>
            </div>
            <div className="divide-y divide-[rgba(201,168,76,0.08)]">
              {WATCHES.map(watch => (
                <div key={watch.id} className="flex items-center gap-6 p-6">
                  <img src={watch.images[0]} alt={watch.name} className="w-16 h-16 object-cover grayscale shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-sans text-[10px] uppercase tracking-widest text-[rgba(245,240,232,0.4)] mb-1">{watch.collection}</p>
                    <p className="font-serif text-[18px] text-[#F5F0E8]">{watch.name}</p>
                    <p className="font-sans text-[11px] text-[rgba(245,240,232,0.5)]">{watch.category} · {watch.specs.caseSize}</p>
                  </div>
                  <div className="text-right shrink-0 mr-4">
                    <p className="font-sans text-[14px] text-[#C9A84C]">CHF {watch.price.toLocaleString()}</p>
                    {watch.limited && (
                      <span className="font-sans text-[9px] tracking-widest uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.3)] px-2 py-0.5 mt-1 inline-block">Limited</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={comingSoon} className="w-8 h-8 flex items-center justify-center border border-[rgba(201,168,76,0.2)] text-[rgba(245,240,232,0.5)] hover:text-[#C9A84C] hover:border-[#C9A84C] transition-colors">
                      <Pencil size={13} />
                    </button>
                    <button onClick={comingSoon} className="w-8 h-8 flex items-center justify-center border border-[rgba(201,168,76,0.2)] text-[rgba(245,240,232,0.5)] hover:text-red-400 hover:border-red-400 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-[#1B3A2D] border border-[rgba(201,168,76,0.1)]">
            <div className="p-6 border-b border-[rgba(201,168,76,0.1)] flex items-center justify-between">
              <h3 className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9A84C]">Registered Users ({registeredUsers.length})</h3>
              <button
                onClick={comingSoon}
                className="flex items-center gap-2 px-4 py-2 bg-[#C9A84C] text-[#0F2318] font-sans text-[10px] tracking-widest uppercase hover:bg-[#b8943d] transition-colors"
              >
                <Plus size={14} /> Add User
              </button>
            </div>
            {registeredUsers.length === 0 ? (
              <p className="font-sans text-[13px] text-[rgba(245,240,232,0.4)] p-8">No users registered yet.</p>
            ) : (
              <div className="divide-y divide-[rgba(201,168,76,0.08)]">
                {registeredUsers.map((u, i) => (
                  <div key={i} className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#0F2318] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
                        <span className="font-serif text-[14px] text-[#C9A84C]">
                          {u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-sans text-[13px] text-[#F5F0E8]">{u.name}</p>
                        <p className="font-sans text-[11px] text-[rgba(245,240,232,0.4)]">{u.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-[10px] tracking-widest uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.3)] px-3 py-1">Member</span>
                      <button onClick={comingSoon} className="w-8 h-8 flex items-center justify-center border border-[rgba(201,168,76,0.2)] text-[rgba(245,240,232,0.5)] hover:text-[#C9A84C] hover:border-[#C9A84C] transition-colors">
                        <Pencil size={13} />
                      </button>
                      <button onClick={comingSoon} className="w-8 h-8 flex items-center justify-center border border-[rgba(201,168,76,0.2)] text-[rgba(245,240,232,0.5)] hover:text-red-400 hover:border-red-400 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;