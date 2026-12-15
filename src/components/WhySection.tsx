import { motion } from 'motion/react';

const WHY_POINTS = [
  {
    num: '01',
    title: 'BUILD YOUR STRENGTH',
    description: 'Meningkatkan stamina, kekuatan, koordinasi, dan kebugaran tubuh.',
  },
  {
    num: '02',
    title: 'DEVELOP YOUR MINDSET',
    description: 'Membangun disiplin, fokus, keberanian, dan kepercayaan diri.',
  },
  {
    num: '03',
    title: 'LEARN SELF DEFENSE',
    description:
      'Mengenal teknik dasar Muaythai seperti punching, kicking, elbow, knee, dan footwork.',
  },
];

export function WhySection() {
  return (
    <section id="why" className="py-20 md:py-28 bg-[#091626] text-white relative overflow-hidden">
      {/* Subtle geometric navy division */}
      <div
        className="hidden lg:block absolute top-0 right-0 w-1/3 h-full bg-[#102B50]/45 pointer-events-none"
        style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: 3 Numbered Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
                WHY WILDSHARK MUAYTHAI?
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-none text-white">
                MORE THAN JUST
                <br />
                <span className="text-[#E52535]">A WORKOUT</span>
              </h2>
            </div>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {WHY_POINTS.map((point, idx) => (
                <motion.div
                  key={point.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="py-6 flex items-start gap-5 sm:gap-7 group"
                >
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#E52535] tabular-nums leading-none shrink-0 pt-0.5">
                    {point.num}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#E52535] transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Dynamic Authentic Muaythai Action Visuals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch"
          >
            <div className="col-span-7 relative overflow-hidden bg-[#102B50] border border-white/10 group">
              <div className="aspect-[3/4.1] overflow-hidden">
                <img
                  src="/assets/portfolio/gallery/private-padwork-indoor.jpg"
                  alt="Coach Dhoil padwork Muaythai training session"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091626] via-[#091626]/60 to-transparent p-4">
                <p className="font-display text-sm uppercase tracking-wider text-white font-semibold">
                  Padwork &amp; Striking Precision
                </p>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 relative overflow-hidden bg-[#102B50] border border-white/10 group">
                <img
                  src="/assets/portfolio/coach-blackbelt.jpg"
                  alt="Coach Dhoil Black Belt Martial Arts stance"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="bg-[#E52535] p-5 text-white">
                <p className="font-display text-2xl sm:text-3xl font-bold uppercase leading-none">
                  TRAIN HARD.
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold uppercase leading-tight text-white/90">
                  FIGHT SMART.
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-white/85 mt-2 font-semibold">
                  Live Strong · Wildshark
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
