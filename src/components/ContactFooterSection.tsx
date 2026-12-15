import { Instagram, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_LINKS,
} from '../data/portfolioData';

export function ContactFooterSection() {
  return (
    <>
      {/* Section 10: Contact & Social Media */}
      <section id="contact" className="py-20 md:py-24 bg-white text-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#091626] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
            {/* Subtle Navy Diagonal Accent */}
            <div
              className="hidden lg:block absolute top-0 right-0 w-96 h-full bg-[#102B50]/75"
              style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }}
            />

            <div className="lg:col-span-7 space-y-5 relative z-10">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
                  CONTACT &amp; SOCIAL MEDIA
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-none">
                  LET&apos;S TRAIN TOGETHER
                </h2>
              </div>

              <div className="pt-1 space-y-1">
                <p className="font-display text-2xl font-bold uppercase tracking-wider text-white">
                  WILDSHARK MUAYTHAI
                </p>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/70">
                  COACH DHOIL
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative z-10 flex flex-col gap-4 lg:items-end">
              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-80 inline-flex items-center justify-center gap-3 bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-bold uppercase tracking-wider text-lg px-7 py-4 rounded-xs shadow-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>CHAT VIA WHATSAPP</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-80 inline-flex items-center justify-center gap-3 bg-white hover:bg-[#F4F6F8] text-[#091626] font-display font-bold tracking-wide text-lg px-7 py-4 rounded-xs shadow-xl transition-colors"
              >
                <Instagram className="w-5 h-5 text-[#E52535] shrink-0" />
                <span>Follow @wildsharkmuaythai</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Footer */}
      <footer className="bg-[#091626] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-4">
              <img
                src="/assets/portfolio/wildshark-logo.png"
                alt="Logo Wildshark Muaythai"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain shrink-0"
              />
              <div className="space-y-1.5">
                <p className="font-display text-3xl font-bold uppercase tracking-wider text-white leading-none">
                  WILDSHARK <span className="text-[#E52535]">MUAYTHAI</span>
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white/75">
                  &ldquo;TRAIN HARD. FIGHT SMART. LIVE STRONG.&rdquo;
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 text-sm">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-[#E52535] transition-colors font-medium"
              >
                <Instagram className="w-4 h-4 text-[#E52535]" />
                <span>Instagram: {INSTAGRAM_HANDLE}</span>
              </a>

              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-[#E52535] transition-colors font-medium tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#E52535]" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>Copyright &copy; 2026 Wildshark Muaythai. All Rights Reserved.</p>
            <p className="uppercase tracking-[0.16em]">Coach Dhoil · Muaythai Coaching</p>
          </div>
        </div>
      </footer>
    </>
  );
}
