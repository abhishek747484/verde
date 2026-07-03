import React, { useState } from 'react';
import { Link } from 'wouter';
import { GoldButton } from '../common/GoldButton';
import { toast } from 'sonner';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Thank you! We will be in touch.');
    setEmail('');
  };

  return (
    <footer className="bg-[#0F2318] border-t border-[rgba(201,168,76,0.1)] text-[#F5F0E8] pt-24 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        {/* Newsletter Section */}
        <div className="max-w-2xl mx-auto text-center mb-24 reveal">
          <h3 className="font-serif text-[36px] text-[#C9A84C] mb-4">Join the Circle</h3>
          <p className="font-sans text-[14px] text-[rgba(245,240,232,0.6)] mb-8">
            Receive private invitations, early allocations, and news from our Geneva atelier.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="bg-transparent border-b border-[rgba(201,168,76,0.3)] px-4 py-3 text-center sm:text-left focus:outline-none focus:border-[#C9A84C] transition-colors w-full sm:w-80 font-sans text-[13px]"
            />
            <GoldButton type="submit">Join</GoldButton>
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24 reveal-stagger">
          <div className="lg:col-span-1 reveal">
            <Link href="/" className="inline-flex flex-col mb-6">
              <span className="font-serif text-[32px] text-[#C9A84C] tracking-wide">VÉRDE</span>
              <span className="font-sans text-[11px] tracking-[0.4em] text-[rgba(245,240,232,0.6)]">HOROLOGY</span>
            </Link>
            <p className="font-serif italic text-[18px] text-[rgba(245,240,232,0.7)] mb-8">
              The pinnacle of Geneva horology.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Youtube', 'Twitter'].map(social => (
                <a
                  key={social}
                  href="#"
                  aria-label={`${social} (coming soon)`}
                  onClick={e => e.preventDefault()}
                  className="font-sans text-[10px] tracking-widest uppercase text-[#C9A84C] hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="reveal">
            <h4 className="font-sans text-[11px] tracking-[0.2em] text-[#C9A84C] uppercase mb-6">Collections</h4>
            <ul className="space-y-4">
              {[
                { label: 'All', href: '/?filter=ALL#collections' },
                { label: 'Dress', href: '/?filter=DRESS#collections' },
                { label: 'Sport', href: '/?filter=SPORT#collections' },
                { label: 'Perpetual', href: '/?filter=PERPETUAL#collections' },
                { label: 'Limited', href: '/?filter=LIMITED#collections' },
                { label: 'Bespoke', href: '/?filter=BESPOKE#collections' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-[13px] text-[rgba(245,240,232,0.6)] hover:text-[#C9A84C] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal">
            <h4 className="font-sans text-[11px] tracking-[0.2em] text-[#C9A84C] uppercase mb-6">Client Services</h4>
            <ul className="space-y-4">
              {[
                { label: 'My Account', href: '#' },
              ].map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="font-sans text-[13px] text-[rgba(245,240,232,0.6)] hover:text-[#C9A84C] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal">
            <h4 className="font-sans text-[11px] tracking-[0.2em] text-[#C9A84C] uppercase mb-6">Legal</h4>
            <ul className="space-y-4">
              {[
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms of Sale', href: '/terms-of-sale' },
                { label: 'Shipping & Returns', href: '/shipping-returns' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-[13px] text-[rgba(245,240,232,0.6)] hover:text-[#C9A84C] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[rgba(201,168,76,0.1)] flex flex-col md:flex-row justify-between items-center gap-4 reveal">
          <p className="font-sans text-[11px] tracking-wide text-[rgba(245,240,232,0.4)]">
            © 2025 VÉRDE HOROLOGY SA, Geneva
          </p>
        </div>

      </div>

      {/* Decorative Monogram */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[400px] font-serif font-light text-[#C9A84C] opacity-[0.02] pointer-events-none select-none">
        V
      </div>
    </footer>
  );
};