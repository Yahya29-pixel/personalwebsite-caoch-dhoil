import { motion } from 'motion/react';
import { ZoomIn, Award } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';

interface CertificationsSectionProps {
  onSelectCert: (index: number) => void;
}

export function CertificationsSection({ onSelectCert }: CertificationsSectionProps) {
  return (
    <section id="certification" className="py-20 md:py-28 bg-[#091626] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
              OFFICIAL CREDENTIALS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-none">
              TRAINED &amp; CERTIFIED
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md">
            Sertifikasi resmi Muaythai, Kickboxing Black Belt, Training of Trainer, hingga Sport
            Injury Therapy. Klik sertifikat untuk memperbesar detail aslinya.
          </p>
        </div>

        {/* 6 Authentic Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert: CertificationItem, index: number) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => onSelectCert(index)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group text-left bg-[#102B50] border border-white/10 hover:border-[#E52535] transition-all duration-300 flex flex-col overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E52535]"
            >
              {/* Certificate Paper Preview Frame - object-contain so 100% of certificate remains intact */}
              <div className="relative bg-white p-4 h-64 sm:h-72 flex items-center justify-center overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#091626]/0 group-hover:bg-[#091626]/45 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 bg-[#E52535] text-white font-display uppercase tracking-wider text-sm px-4 py-2 rounded-xs shadow-lg">
                    <ZoomIn className="w-4 h-4" />
                    <span>Click to Zoom</span>
                  </span>
                </div>
              </div>

              {/* Certificate Metadata */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E52535]">
                    <Award className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white leading-snug">
                    {cert.title}
                  </h3>
                </div>
                <div className="pt-2 border-t border-white/10 text-xs text-white/65 space-y-0.5">
                  <p className="font-medium text-white/85">{cert.issuer}</p>
                  <p className="tabular-nums text-white/50">{cert.credentialCode}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
