import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhySection } from './components/WhySection';
import { PricingSection } from './components/PricingSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { GallerySection } from './components/GallerySection';
import { MerchSection } from './components/MerchSection';
import { PromotionalCtaSection } from './components/PromotionalCtaSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LightboxModal, LightboxItem } from './components/LightboxModal';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';
import { CERTIFICATIONS, MERCH_VARIANTS, GalleryPhotoItem } from './data/portfolioData';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenCert = useCallback((index: number) => {
    const items: LightboxItem[] = CERTIFICATIONS.map((cert) => ({
      image: cert.image,
      title: cert.title,
      subtitle: cert.date,
      meta: `${cert.issuer} · ${cert.credentialCode}`,
    }));
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleOpenGallery = useCallback(
    (index: number, visiblePhotos: GalleryPhotoItem[]) => {
      const items: LightboxItem[] = visiblePhotos.map((photo) => ({
        image: photo.image,
        title: photo.title,
        subtitle: photo.category,
        meta: photo.subtitle,
      }));
      setLightboxItems(items);
      setLightboxIndex(index);
    },
    []
  );

  const handleOpenMerch = useCallback((index: number) => {
    const items: LightboxItem[] = MERCH_VARIANTS.map((variant) => ({
      image: variant.image,
      title: variant.name,
      subtitle: 'Rp139.000 · Cotton 24s',
      meta: 'Size S–5XL · Pre-Order 7–14 Hari',
    }));
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handleFinishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {showIntro && (
        <IntroVideoOverlay
          src="/assets/aistudio/Wildmuaythai_63c9d01e.mp4"
          onFinish={handleFinishIntro}
        />
      )}

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <PricingSection />
        <ExperienceSection />
        <CertificationsSection onSelectCert={handleOpenCert} />
        <GallerySection onSelectPhoto={handleOpenGallery} />
        <MerchSection onSelectImage={handleOpenMerch} />
        <PromotionalCtaSection />
        <ContactFooterSection />
      </main>

      <FloatingWhatsApp />

      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}

export default App;
