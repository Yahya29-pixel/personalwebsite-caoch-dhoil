import { motion } from 'motion/react';
import { Check, ArrowRight, User, Users } from 'lucide-react';
import { WHATSAPP_LINKS } from '../data/portfolioData';

const PRIVATE_BENEFITS = [
  'Personal coaching.',
  'Fokus pada kebutuhan individu.',
  'Pendampingan langsung bersama coach.',
  'Pengembangan teknik dan fundamental.',
];

const GROUP_BENEFITS = [
  'Group training.',
  'Suasana latihan energik.',
  'Belajar dan berkembang bersama.',
  'Meningkatkan stamina dan kebugaran.',
];

export function PricingSection() {
  return (
    <section id="program" className="py-20 md:py-28 bg-[#F4F6F8] text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
            TRAINING PROGRAM &amp; SPECIAL OFFER
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
            FIND YOUR FIGHTING EDGE
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#111111]/75">
            Choose Your Training. Start Your Transformation.
          </p>
        </div>

        {/* Two Side-by-Side Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* CARD 1: PRIVATE TRAINING (White & Red Dominant) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="bg-white border-2 border-[#E52535] shadow-xl shadow-[#E52535]/10 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Top Crimson Header Band */}
            <div className="h-2 w-full bg-[#E52535]" />

            <div className="p-6 sm:p-9 flex-1 flex flex-col justify-between space-y-7">
              <div className="space-y-5">
                {/* Eyebrow & Red SPECIAL OFFER Rectangular Tag */}
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E52535]">
                    <User className="w-4 h-4" />
                    <span>PRIVATE TRAINING</span>
                  </div>
                  <span className="bg-[#E52535] text-white text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-xs whitespace-nowrap">
                    SPECIAL OFFER
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#111111] leading-none">
                    PRIVATE MUAYTHAI TRAINING
                  </h3>
                  <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                    Latihan eksklusif bersama Coach Dhoil dengan pendekatan personal. Fokus pada
                    pengembangan teknik, fundamental, kebugaran, dan kemampuan Muaythai sesuai
                    target latihan Anda.
                  </p>
                </div>

                {/* Pricing Highlight Box */}
                <div className="bg-[#FFF5F5] border border-[#E52535]/20 p-5 sm:p-6">
                  <p className="text-sm sm:text-base font-semibold text-[#111111]/55 line-through decoration-[#E52535] decoration-2 tabular-nums">
                    Rp1.200.000 / sesi
                  </p>
                  <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#E52535] tabular-nums leading-none">
                      Rp400.000
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-[#111111]/70">
                      / SESI
                    </span>
                  </div>
                </div>

                {/* Benefits */}
                <ul className="space-y-3 pt-1">
                  {PRIVATE_BENEFITS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#111111]/85 font-medium">
                      <span className="w-5 h-5 bg-[#E52535] text-white flex items-center justify-center shrink-0 mt-0.5 rounded-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={WHATSAPP_LINKS.private}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-bold uppercase tracking-wider text-lg py-4 px-6 rounded-xs transition-colors shadow-lg shadow-[#E52535]/20"
              >
                <span>BOOK PRIVATE TRAINING</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* CARD 2: GROUP CLASS (White & Navy Blue Dominant) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="bg-white border-2 border-[#102B50] shadow-xl shadow-[#102B50]/10 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Top Navy Header Band */}
            <div className="h-2 w-full bg-[#102B50]" />

            <div className="p-6 sm:p-9 flex-1 flex flex-col justify-between space-y-7">
              <div className="space-y-5">
                {/* Eyebrow & Navy/Blue SPECIAL OFFER Rectangular Tag */}
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#102B50]">
                    <Users className="w-4 h-4" />
                    <span>GROUP CLASS</span>
                  </div>
                  <span className="bg-[#102B50] text-white text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-xs whitespace-nowrap">
                    SPECIAL OFFER
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
                    GROUP MUAYTHAI CLASS
                  </h3>
                  <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                    Rasakan pengalaman latihan Muaythai bersama komunitas yang energik. Tingkatkan
                    kebugaran, kemampuan teknik, dan motivasi melalui latihan bersama.
                  </p>
                </div>

                {/* Pricing Highlight Box */}
                <div className="bg-[#F0F4FA] border border-[#102B50]/20 p-5 sm:p-6">
                  <p className="text-sm sm:text-base font-semibold text-[#111111]/55 line-through decoration-[#102B50] decoration-2 tabular-nums">
                    Rp1.500.000 / sesi
                  </p>
                  <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#102B50] tabular-nums leading-none">
                      Rp600.000
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-[#111111]/70">
                      / SESI
                    </span>
                  </div>
                </div>

                {/* Benefits */}
                <ul className="space-y-3 pt-1">
                  {GROUP_BENEFITS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#111111]/85 font-medium">
                      <span className="w-5 h-5 bg-[#102B50] text-white flex items-center justify-center shrink-0 mt-0.5 rounded-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={WHATSAPP_LINKS.group}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#102B50] hover:bg-[#091626] text-white font-display font-bold uppercase tracking-wider text-lg py-4 px-6 rounded-xs transition-colors shadow-lg shadow-[#102B50]/20"
              >
                <span>JOIN GROUP CLASS</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
