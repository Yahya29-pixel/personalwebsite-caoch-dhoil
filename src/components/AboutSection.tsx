import { motion } from 'motion/react';
import { Swords, ShieldCheck, Flame, Brain } from 'lucide-react';

const COACHING_PILLARS = [
  {
    title: 'Muaythai Coaching',
    detail: 'Program latihan terstruktur untuk pemula, rekreasional, hingga persiapan tanding.',
    icon: Swords,
  },
  {
    title: 'Technical Fundamentals',
    detail: 'Penguasaan stance, footwork, guard, serta kombinasi pukulan, tendangan, siku, dan lutut.',
    icon: ShieldCheck,
  },
  {
    title: 'Physical Conditioning',
    detail: 'Peningkatan daya tahan kardiovaskular, power otot, kelincahan, dan pembakaran kalori.',
    icon: Flame,
  },
  {
    title: 'Mental Development',
    detail: 'Membangun ketenangan di bawah tekanan, fokus, disiplin, dan rasa percaya diri.',
    icon: Brain,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Gym Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative bg-[#091626] p-2 sm:p-3 shadow-2xl">
              {/* Architectural corner frame accents */}
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-4 border-l-4 border-[#E52535] pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-4 border-r-4 border-[#102B50] pointer-events-none" />

              <div className="aspect-[4/4.5] overflow-hidden bg-[#102B50]">
                <img
                  src="/assets/portfolio/coach-about-gym.jpg"
                  alt="Coach Dhoil di studio latihan Muaythai"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="bg-[#091626] text-white px-4 py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-lg uppercase tracking-wider font-bold">
                    Coach Dhoil
                  </p>
                  <p className="text-xs text-white/70 uppercase tracking-[0.14em]">
                    Muhammad Fudhail Abqoriy
                  </p>
                </div>
                <span className="font-display text-xs uppercase tracking-[0.16em] text-[#E52535] font-semibold whitespace-nowrap">
                  Since 2024
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Bio & 4 Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
                WILDSHARK MUAYTHAI · PERSONAL PROFILE
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
                MEET YOUR COACH
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#111111]/85 leading-relaxed">
              Dengan pengalaman di dunia Muaythai sejak 2024, Coach Dhoil telah melatih
              berbagai kalangan, mulai dari pemula hingga fighter. Berfokus pada pembangunan
              fundamental teknik, peningkatan kekuatan fisik dan mental, serta membentuk pribadi
              yang disiplin, percaya diri, dan tenang.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {COACHING_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group bg-[#F4F6F8] hover:bg-white border border-slate-200 hover:border-[#102B50]/30 p-5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="w-9 h-9 bg-[#102B50] group-hover:bg-[#E52535] text-white flex items-center justify-center transition-colors shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-lg uppercase tracking-wide font-bold text-[#102B50]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#111111]/75 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
