import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_LINKS } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#program' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certified', href: '#certification' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Merch', href: '#merch' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#091626]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-[#091626]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Zone 1: Official Wildshark Logo & Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
          aria-label="Wildshark Muaythai Home"
        >
          <img
            src="/assets/portfolio/wildshark-logo.png"
            alt="Logo Wildshark Muaythai"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-bold tracking-wider uppercase text-lg sm:text-xl text-white whitespace-nowrap">
            WILDSHARK <span className="text-[#E52535]">MUAYTHAI</span>
          </span>
        </a>

        {/* Zone 2: Single-line Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#E52535] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-semibold uppercase tracking-wider text-sm px-5 py-2.5 rounded-xs transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Training</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:text-[#E52535] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#091626] border-t border-white/10 px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-2 text-sm font-semibold uppercase tracking-[0.14em] text-white/90 hover:text-[#E52535] border-b border-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-semibold uppercase tracking-wider text-base py-3 rounded-xs transition-colors"
          >
            <span>Book Training via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
