import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';
import { GYM_EXPERIENCE, CORPORATE_CLIENTS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-white text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Coaching Timeline across Gyms & Fitness Centers */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
                COACHING EXPERIENCE
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
                EXPERIENCE &amp; JOURNEY
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#111111]/70 max-w-md">
              Rekam jejak melatih kelas reguler dan private session di berbagai gym serta sport
              center sejak 2024.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Portrait Accent */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-[#091626] p-3 sticky top-24">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/assets/portfolio/coach-blackbelt.jpg"
                    alt="Coach Dhoil dengan seragam bela diri dan sabuk hitam"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 pb-1 px-1 text-white flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                  <span className="font-semibold text-white/85">Regular Coaching Venues</span>
                  <span className="font-display text-base font-bold text-[#E52535] tabular-nums">
                    11 Venues
                  </span>
                </div>
              </div>
            </div>

            {/* Right Modern Vertical Timeline */}
            <div className="lg:col-span-8">
              <div className="relative pl-6 sm:pl-8 border-l-2 border-[#102B50]/20 space-y-4">
                {GYM_EXPERIENCE.map((gym, index) => (
                  <motion.div
                    key={gym.name}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
                    className="relative bg-[#F4F6F8] hover:bg-white border border-slate-200 hover:border-[#102B50]/35 px-5 py-4 transition-colors"
                  >
                    {/* Crisp square timeline marker */}
                    <span
                      className={`absolute -left-[31px] sm:-left-[39px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 border-white ${
                        gym.isCurrent ? 'bg-[#E52535]' : 'bg-[#102B50]'
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <MapPin
                          className={`w-4 h-4 shrink-0 ${
                            gym.isCurrent ? 'text-[#E52535]' : 'text-[#102B50]'
                          }`}
                        />
                        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#102B50]">
                          {gym.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold tabular-nums">
                        <span className="inline-flex items-center gap-1.5 text-[#111111]/70">
                          <Calendar className="w-3.5 h-3.5 text-[#102B50]/60" />
                          {gym.period}
                        </span>
                        {gym.isCurrent && (
                          <span className="bg-[#E52535] text-white text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-xs font-bold">
                            Active
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Corporate Class Experience */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
                CORPORATE MUAYTHAI CLASS
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#102B50]">
                CORPORATE SESSIONS EXPERIENCE
              </h3>
            </div>
            <p className="text-sm text-[#111111]/70 max-w-md">
              Berpengalaman memandu sesi latihan Muaythai untuk tim korporasi dan instansi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CORPORATE_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="bg-white border border-slate-200 hover:border-[#102B50] transition-colors duration-200 group flex flex-col overflow-hidden shadow-xs"
              >
                {/* Clean White Logo Stage */}
                <div className="h-28 sm:h-32 bg-white px-6 py-4 flex items-center justify-center border-b border-slate-100">
                  <img
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-20 sm:max-h-24 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Partner Title & Sector */}
                <div className="bg-[#F4F6F8] group-hover:bg-[#091626] text-[#111111] group-hover:text-white px-4 py-3.5 flex-1 flex flex-col justify-between transition-colors duration-200">
                  <h4 className="font-display text-base font-bold uppercase tracking-wide leading-snug">
                    {client.name}
                  </h4>
                  <p className="text-xs text-[#111111]/65 group-hover:text-white/70 mt-1">
                    {client.sector}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
