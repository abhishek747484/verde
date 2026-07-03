import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, User as UserIcon, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useGlobalState } from '@/context/GlobalStateContext';
import { CurrencyDropdown } from './CurrencyDropdown';
import { SearchOverlay } from './SearchOverlay';
import { LoginModal } from './LoginModal';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { user, cart, wishlist, logout } = useGlobalState();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'All', href: '/?filter=ALL#collections', filter: 'ALL' },
    { label: 'Dress', href: '/?filter=DRESS#collections', filter: 'DRESS' },
    { label: 'Sport', href: '/?filter=SPORT#collections', filter: 'SPORT' },
    { label: 'Perpetual', href: '/?filter=PERPETUAL#collections', filter: 'PERPETUAL' },
    { label: 'Limited', href: '/?filter=LIMITED#collections', filter: 'LIMITED' },
    { label: 'Bespoke', href: '/?filter=BESPOKE#collections', filter: 'BESPOKE' },
  ];

  const handleNavClick = (href: string) => {
    if (window.location.pathname !== '/') {
      window.location.href = href;
    } else {
      window.history.pushState({}, '', href);
      window.dispatchEvent(new Event('filterchange'));
    }
  };

  const goToOrLogin = (path: string) => {
    if (user.isLoggedIn) {
      window.location.href = path;
    } else {
      setLoginOpen(true);
    }
  };

  return (
    <>
      <header className={`fixed top-0 w-full h-20 z-[1000] transition-all duration-500 ${scrolled ? 'bg-[#1B3A2D]/95 backdrop-blur-md border-b border-[rgba(201,168,76,0.2)]' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 h-full flex items-center justify-between">

          {/* Left: Logo */}
          <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-center group">
            <span className="font-serif text-[22px] text-[#C9A84C] tracking-wide group-hover:opacity-80 transition-opacity">VÉRDE</span>
            <span className="font-sans text-[9px] tracking-[0.4em] text-[rgba(245,240,232,0.6)]">HOROLOGY</span>
          </Link>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="relative font-sans text-[12px] tracking-[0.15em] uppercase text-[#F5F0E8] hover:text-[#C9A84C] transition-colors pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C9A84C] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <CurrencyDropdown />
            <button onClick={() => setSearchOpen(true)} aria-label="Open search" className="text-[#F5F0E8] hover:text-[#C9A84C] transition-colors">
              <Search size={20} aria-hidden="true" />
            </button>
            {user.isLoggedIn ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-[#F5F0E8] hover:text-[#C9A84C] transition-colors">
                  <UserIcon size={20} />
                  <span className="font-sans text-[12px] tracking-wide">{user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}</span>
                </button>
                <div className="absolute right-0 top-8 w-44 bg-[#0F2318] border border-[rgba(201,168,76,0.2)] shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <button onClick={logout} className="w-full text-left px-4 py-3 font-sans text-[12px] text-[#F5F0E8] hover:text-[#C9A84C] hover:bg-[rgba(201,168,76,0.05)]">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={() => setLoginOpen(true)} aria-label="Sign in" className="text-[#F5F0E8] hover:text-[#C9A84C] transition-colors">
                <UserIcon size={20} aria-hidden="true" />
              </button>
            )}
            <button onClick={() => goToOrLogin('/wishlist')} className="relative text-[#F5F0E8] hover:text-[#C9A84C] transition-colors">
              <Heart size={20} aria-hidden="true" />
              {user.isLoggedIn && wishlist.length > 0 && location !== '/wishlist' && (
                <span className="absolute -top-2 -right-2 bg-[#C9A84C] text-[#0F2318] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button onClick={() => goToOrLogin('/cart')} className="relative text-[#F5F0E8] hover:text-[#C9A84C] transition-colors">
              <ShoppingBag size={20} aria-hidden="true" />
              {user.isLoggedIn && cart.length > 0 && location !== '/cart' && (
                <span className="absolute -top-2 -right-2 bg-[#C9A84C] text-[#0F2318] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-[#C9A84C]" aria-label="Open navigation menu" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={28} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[2000] bg-[#0F2318] transition-transform duration-500 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-[rgba(201,168,76,0.2)]">
          <Link href="/" className="flex flex-col items-center">
            <span className="font-serif text-[22px] text-[#C9A84C]">VÉRDE</span>
          </Link>
          <button onClick={() => setMobileMenuOpen(false)} className="text-[#C9A84C]">
            <X size={32} />
          </button>
        </div>
        <div className="flex flex-col p-8 space-y-6 overflow-y-auto h-[calc(100vh-80px)]">
          {navLinks.map((link) => (
            <button key={link.label} onClick={() => { setMobileMenuOpen(false); handleNavClick(link.href); }} className="font-serif text-[28px] text-[#F5F0E8] hover:text-[#C9A84C] text-left">
              {link.label}
            </button>
          ))}
          <div className="h-[1px] w-full bg-[rgba(201,168,76,0.2)] my-4"></div>
          <div className="flex flex-col space-y-6">
            {user.isLoggedIn ? (
              <span className="font-sans text-[14px] tracking-widest uppercase text-[#C9A84C] flex items-center gap-4">
                <UserIcon size={20} /> {user.name}
              </span>
            ) : (
              <button onClick={() => { setMobileMenuOpen(false); setLoginOpen(true); }} className="font-sans text-[14px] tracking-widest uppercase text-[#C9A84C] flex items-center gap-4">
                <UserIcon size={20} /> Sign In / Register
              </button>
            )}
            <button onClick={() => { setMobileMenuOpen(false); goToOrLogin('/wishlist'); }} className="font-sans text-[14px] tracking-widest uppercase text-[#C9A84C] flex items-center gap-4">
              <Heart size={20} /> Wishlist {user.isLoggedIn && wishlist.length > 0 && location !== '/wishlist' && `(${wishlist.length})`}
            </button>
            <button onClick={() => { setMobileMenuOpen(false); goToOrLogin('/cart'); }} className="font-sans text-[14px] tracking-widest uppercase text-[#C9A84C] flex items-center gap-4">
              <ShoppingBag size={20} /> Shopping Cart {user.isLoggedIn && cart.length > 0 && location !== '/cart' && `(${cart.reduce((s, i) => s + i.quantity, 0)})`}
            </button>
            <button onClick={() => { setMobileMenuOpen(false); setSearchOpen(true); }} className="font-sans text-[14px] tracking-widest uppercase text-[#C9A84C] flex items-center gap-4">
              <Search size={20} /> Search
            </button>
            {user.isLoggedIn && (
              <button onClick={logout} className="font-sans text-[14px] tracking-widest uppercase text-[#C9A84C] flex items-center gap-4">
                <X size={20} /> Logout
              </button>
            )}
          </div>
        </div>
      </div>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
};