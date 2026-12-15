import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import arenaBg from '../assets/images/muaythai_arena_bg_1796974229298.jpg';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] bg-[#091626] text-white overflow-hidden pt-20 md:pt-24 flex items-center"
    >
      {/* Subtle Atmospheric Arena Backdrop + Dark Navy Gradient Scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={arenaBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-20 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(9,22,38,0.97) 0%, rgba(16,43,80,0.88) 55%, rgba(9,22,38,0.94) 100%)',
          }}
        />
        {/* Dynamic Crimson Geometric Accent Slash on Right */}
        <div
          className="hidden lg:block absolute top-0 right-0 w-[38%] h-full bg-[#E52535]/90"
          style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)' }}
        />
        <div
          className="hidden lg:block absolute top-0 right-0 w-[39.5%] h-full bg-[#102B50]/65 -z-0"
          style={{ clipPath: 'polygon(20% 0, 23% 0, 1% 100%, 0% 100%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Highlight Line - unboxed athletic typography */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E52535]">
              MUAYTHAI COACH <span className="text-white/40 mx-2">|</span>{' '}
              <span className="text-white/90">EXPERIENCE SINCE 2024</span>
            </p>

            {/* Main Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-bold uppercase tracking-tight leading-[0.94] text-white">
              UNLEASH YOUR
              <br />
              <span className="text-[#E52535]">INNER FIGHTER.</span>
            </h1>

            {/* Coach Identity Lockup */}
            <div className="pt-1 border-t border-white/15 max-w-xl">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-3">
                <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-white">
                  COACH DHOIL
                </span>
                <span className="text-white/40">·</span>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
                  PROFESSIONAL MUAYTHAI COACH
                </span>
              </div>
            </div>

            {/* Subheadline & Description */}
            <div className="space-y-3 max-w-xl">
              <p className="text-lg sm:text-xl font-semibold text-white leading-snug">
                More Than Muaythai. It&apos;s About Strength, Discipline &amp; Confidence.
              </p>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Discover your potential through Muaythai training. Build your strength,
                sharpen your technique, and develop a stronger mindset with Coach Dhoil.
              </p>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2.5 bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-semibold uppercase tracking-wider text-base sm:text-lg px-7 py-3.5 rounded-xs transition-all duration-200 shadow-lg shadow-[#E52535]/25 whitespace-nowrap"
              >
                <span>START YOUR TRAINING</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 border border-white/35 hover:border-white hover:bg-white/10 text-white font-display font-semibold uppercase tracking-wider text-base sm:text-lg px-7 py-3.5 rounded-xs transition-all duration-200 whitespace-nowrap"
              >
                <span>DISCOVER MY PROFILE</span>
                <ChevronDown className="w-5 h-5" />
              </a>
            </div>

            {/* Unboxed Credential Strip */}
            <div className="pt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.16em] text-white/65 font-semibold">
              <span>
                <strong className="text-white font-display text-base mr-1.5 tabular-nums">11+</strong>
                Fitness Clubs
              </span>
              <span className="text-white/25">/</span>
              <span>
                <strong className="text-white font-display text-base mr-1.5 tabular-nums">11</strong>
                Corporate Classes
              </span>
              <span className="text-white/25">/</span>
              <span>
                <strong className="text-white font-display text-base mr-1.5 tabular-nums">6</strong>
                Official Certifications
              </span>
            </div>
          </motion.div>

          {/* Right Authentic Coach Dhoil Cutout Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end items-end self-end"
          >
            {/* Mobile Crimson Backdrop Accent behind Coach */}
            <div
              className="lg:hidden absolute inset-x-8 bottom-0 top-12 bg-[#E52535]/90 -z-0"
              style={{ clipPath: 'polygon(10% 0, 100% 6%, 92% 100%, 0% 100%)' }}
            />

            <div className="relative z-10 w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px]">
              <img
                src="/assets/portfolio/coach-hero-cutout.png"
                alt="Coach Dhoil — Professional Muaythai Coach Wildshark Muaythai"
                className="w-full h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)] select-none"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
