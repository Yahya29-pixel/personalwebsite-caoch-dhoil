import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhySection } from './components/WhySection';
import { PricingSection } from './components/PricingSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { GallerySection } from './components/GallerySection';
import { PromotionalCtaSection } from './components/PromotionalCtaSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LightboxModal, LightboxItem } from './components/LightboxModal';
import { CERTIFICATIONS, GalleryPhotoItem } from './data/portfolioData';

export function App() {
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

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <WhySection />
        <PricingSection />
        <ExperienceSection />
        <CertificationsSection onSelectCert={handleOpenCert} />
        <GallerySection onSelectPhoto={handleOpenGallery} />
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
