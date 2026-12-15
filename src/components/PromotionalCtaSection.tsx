import { ArrowRight } from 'lucide-react';
import { WHATSAPP_LINKS } from '../data/portfolioData';
import arenaBg from '../assets/images/muaythai_arena_bg_1796974229298.jpg';

export function PromotionalCtaSection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#091626] text-white overflow-hidden">
      {/* Background Split: Dark Navy & Crimson */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={arenaBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(229,37,53,0.92) 0%, rgba(16,43,80,0.95) 55%, rgba(9,22,38,0.98) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/90">
          WILDSHARK MUAYTHAI · COACH DHOIL
        </p>

        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-white">
          YOUR FIGHTING JOURNEY STARTS HERE.
        </h2>

        <p className="text-base sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
          Don&apos;t wait for the perfect moment. Start building your strength, confidence, and
          discipline today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
          <a
            href={WHATSAPP_LINKS.private}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-[#F4F6F8] text-[#E52535] font-display font-bold uppercase tracking-wider text-lg px-8 py-4 rounded-xs shadow-xl transition-colors"
          >
            <span>BOOK PRIVATE TRAINING</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href={WHATSAPP_LINKS.group}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#091626] hover:bg-[#102B50] border-2 border-white text-white font-display font-bold uppercase tracking-wider text-lg px-8 py-4 rounded-xs shadow-xl transition-colors"
          >
            <span>JOIN GROUP CLASS</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
