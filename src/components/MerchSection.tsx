import { useState } from 'react';
import { motion } from 'motion/react';
import { Shirt, Ruler, Clock, ZoomIn, ArrowRight, Check } from 'lucide-react';
import {
  MERCH_VARIANTS,
  MERCH_SIZES,
  WHATSAPP_NUMBER,
} from '../data/portfolioData';

interface MerchSectionProps {
  onSelectImage: (variantIndex: number) => void;
}

export function MerchSection({ onSelectImage }: MerchSectionProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<(typeof MERCH_SIZES)[number]>('L');

  const activeVariant = MERCH_VARIANTS[selectedVariantIdx];

  const orderMessage = `Halo Coach Dhoil, saya ingin Pre-Order T-Shirt Wildshark (Rp139.000, Cotton 24s, PO 7-14 hari).\nWarna: ${activeVariant.colorName}\nSize: ${selectedSize}\nMohon informasi ketersediaan dan pemesanan.`;
  const whatsappOrderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <section id="merch" className="py-20 md:py-28 bg-white text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
              OFFICIAL MERCHANDISE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
              T-SHIRT WILDSHARK
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#111111]/70 max-w-md">
            Kaos resmi Wildshark Muaythai dengan logo dada Wildshark, aksen bendera Indonesia &amp;
            Thailand di lengan, serta tulisan &ldquo;TEEP CALM AND Ouuiiii!&rdquo; di bagian
            belakang.
          </p>
        </div>

        {/* Product Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Product Visual Stage & Variant Previews */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-4"
          >
            {/* Main Active Image */}
            <button
              type="button"
              onClick={() => onSelectImage(selectedVariantIdx)}
              className="group relative block w-full overflow-hidden bg-[#122a46] border-2 border-[#102B50]/15 hover:border-[#E52535] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E52535]"
              aria-label={`Perbesar gambar ${activeVariant.name}`}
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#122a46]">
                <img
                  src={activeVariant.image}
                  alt={activeVariant.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="absolute top-4 left-4 bg-[#E52535] text-white text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-xs shadow-md">
                PRE-ORDER 7-14 HARI
              </div>

              <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[#091626]/90 group-hover:bg-[#E52535] text-white text-xs font-bold uppercase tracking-[0.14em] px-3.5 py-2 rounded-xs transition-colors">
                <ZoomIn className="w-4 h-4" />
                <span>Zoom Detail</span>
              </div>
            </button>

            {/* Both Variant Thumbnails side by side */}
            <div className="grid grid-cols-2 gap-4">
              {MERCH_VARIANTS.map((variant, idx) => {
                const isActive = idx === selectedVariantIdx;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`group text-left overflow-hidden border-2 transition-all cursor-pointer focus:outline-none ${
                      isActive
                        ? 'border-[#E52535] shadow-md'
                        : 'border-slate-200 hover:border-[#102B50]/50'
                    }`}
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#122a46]">
                      <img
                        src={variant.image}
                        alt={variant.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                        isActive ? 'bg-[#091626] text-white' : 'bg-[#F4F6F8] text-[#102B50]'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="w-3.5 h-3.5 border border-white/40 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                        <span className="truncate">{variant.colorName}</span>
                      </span>
                      {isActive && <Check className="w-3.5 h-3.5 text-[#E52535] shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Specs, Variant & Size Selectors, WhatsApp Order CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 bg-[#F4F6F8] border-2 border-[#102B50] flex flex-col overflow-hidden shadow-lg"
          >
            <div className="h-2 w-full bg-[#E52535]" />

            <div className="p-6 sm:p-8 space-y-6">
              {/* Title & Price */}
              <div className="space-y-2 border-b border-slate-300/70 pb-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E52535]">
                  WILDSHARK APPAREL
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
                  T-SHIRT WILDSHARK
                </h3>
                <div className="pt-2 flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-display text-5xl font-bold tracking-tight text-[#E52535] tabular-nums leading-none">
                    Rp139.000
                  </span>
                  <span className="font-display text-base font-bold uppercase tracking-wider text-[#111111]/60">
                    / PCS
                  </span>
                </div>
              </div>

              {/* Core Specifications */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white border border-slate-200 p-3 text-center space-y-1">
                  <Shirt className="w-4 h-4 text-[#E52535] mx-auto" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]/55">
                    Bahan
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold uppercase text-[#102B50]">
                    Cotton 24s
                  </p>
                </div>
                <div className="bg-white border border-slate-200 p-3 text-center space-y-1">
                  <Ruler className="w-4 h-4 text-[#E52535] mx-auto" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]/55">
                    Size
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold uppercase text-[#102B50] tabular-nums">
                    S – 5XL
                  </p>
                </div>
                <div className="bg-white border border-slate-200 p-3 text-center space-y-1">
                  <Clock className="w-4 h-4 text-[#E52535] mx-auto" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]/55">
                    Pre-Order
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold uppercase text-[#102B50] tabular-nums">
                    7-14 Hari
                  </p>
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#102B50]">Pilih Warna</span>
                  <span className="text-[#E52535]">{activeVariant.colorName}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {MERCH_VARIANTS.map((variant, idx) => {
                    const isSelected = idx === selectedVariantIdx;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] border rounded-xs transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#091626] text-white border-[#091626]'
                            : 'bg-white text-[#102B50] border-slate-300 hover:border-[#102B50]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 border border-white/50 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                        <span>{variant.colorName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#102B50]">Pilih Ukuran</span>
                  <span className="text-[#E52535] tabular-nums">{selectedSize}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {MERCH_SIZES.map((size) => {
                    const isSelected = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 text-xs font-bold uppercase tracking-wider border rounded-xs transition-colors cursor-pointer tabular-nums ${
                          isSelected
                            ? 'bg-[#E52535] text-white border-[#E52535]'
                            : 'bg-white text-[#102B50] border-slate-300 hover:border-[#102B50]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CTA */}
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-bold uppercase tracking-wider text-lg py-4 px-6 rounded-xs transition-colors shadow-lg shadow-[#E52535]/20"
              >
                <span>ORDER VIA WHATSAPP</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <p className="text-[11px] text-center text-[#111111]/60 font-medium">
                Pesan otomatis mencantumkan warna <strong>{activeVariant.colorName}</strong> &amp;
                ukuran <strong>{selectedSize}</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
