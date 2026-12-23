export const WHATSAPP_NUMBER = '6281383022736';
export const WHATSAPP_DISPLAY = '081383022736';
export const INSTAGRAM_HANDLE = '@wildsharkmuaythai';
export const INSTAGRAM_URL = 'https://www.instagram.com/wildsharkmuaythai/';

export const WHATSAPP_LINKS = {
  private:
    'https://wa.me/6281383022736?text=Halo%20Coach%20Dhoil%2C%20saya%20tertarik%20dengan%20Private%20Muaythai%20Training%20dengan%20harga%20spesial%20Rp400.000%20per%20sesi.%20Mohon%20informasi%20jadwal%20latihan.',
  group:
    'https://wa.me/6281383022736?text=Halo%20Coach%20Dhoil%2C%20saya%20tertarik%20bergabung%20dengan%20Group%20Muaythai%20Class%20dengan%20harga%20spesial%20Rp600.000%20per%20sesi.%20Mohon%20informasi%20jadwal%20dan%20pendaftaran.',
  general:
    'https://wa.me/6281383022736?text=Halo%20Coach%20Dhoil%2C%20saya%20ingin%20bertanya%20tentang%20program%20Wildshark%20Muaythai.',
} as const;

export interface GymExperienceItem {
  name: string;
  period: string;
  isCurrent: boolean;
}

export const GYM_EXPERIENCE: GymExperienceItem[] = [
  { name: 'Maxxfit', period: 'Januari 2026 - present', isCurrent: true },
  { name: 'Arslan Gym', period: 'Nov 2025 - present', isCurrent: true },
  { name: 'Always Fit', period: 'Mar 2024 - present', isCurrent: true },
  { name: 'Anytime Fitness', period: 'Jan 2026 - Mar 2026', isCurrent: false },
  { name: 'Burn Fitness', period: 'Mar 2025 - Oct 2026', isCurrent: false },
  { name: 'K Fitness', period: 'Sep 2024 - Aug 2026', isCurrent: false },
  { name: 'Sangtum Fitness', period: 'Aug 2025 - Dec 2025', isCurrent: false },
  { name: 'Fenomena Sport Center', period: 'May 2025 - Oct 2025', isCurrent: false },
  { name: 'Taco Bell', period: 'Sep 2024 - Nov 2025', isCurrent: false },
  { name: 'Fit Hub', period: 'Feb 2024 - Sep 2025', isCurrent: false },
  { name: 'Eighty8 Gym', period: 'Sep 2024 - Nov 2024', isCurrent: false },
];

export interface CorporatePartner {
  name: string;
  sector: string;
  logo: string;
}

export const CORPORATE_CLIENTS: CorporatePartner[] = [
  {
    name: 'Ajinomoto Indonesia',
    sector: 'Consumer Goods & Manufacturing',
    logo: '/assets/portfolio/logos/ajinomoto.png',
  },
  {
    name: 'HSBC',
    sector: 'International Banking',
    logo: '/assets/portfolio/logos/hsbc.png',
  },
  {
    name: 'Mondelez International',
    sector: 'Global Food & Snacks',
    logo: '/assets/portfolio/logos/mondelez.png',
  },
  {
    name: 'Vinilon Group',
    sector: 'Infrastructure & Piping Systems',
    logo: '/assets/portfolio/logos/vinilon.png',
  },
  {
    name: 'Asetku',
    sector: 'Financial Technology',
    logo: '/assets/portfolio/logos/asetku.png',
  },
  {
    name: 'PT Bayan Resources',
    sector: 'Energy & Resources',
    logo: '/assets/portfolio/logos/bayan.png',
  },
  {
    name: 'PermataBank',
    sector: 'Banking & Financial Services',
    logo: '/assets/portfolio/logos/permatabank.png',
  },
  {
    name: 'Patra Jasa',
    sector: 'Hospitality & Property',
    logo: '/assets/portfolio/logos/patrajasa.png',
  },
  {
    name: 'Visionet',
    sector: 'Enterprise IT & Managed Services',
    logo: '/assets/portfolio/logos/visionet.png',
  },
  {
    name: 'Hotel Brits',
    sector: 'Hospitality',
    logo: '/assets/portfolio/logos/hotel-brits.png',
  },
  {
    name: 'Pusat Pengelola Komplek Kemayoran',
    sector: 'Public Area Management',
    logo: '/assets/portfolio/logos/ppkk.png',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialCode: string;
  date: string;
  image: string;
  orientation: 'portrait' | 'landscape';
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-padmaster',
    title: 'PADMASTER Official Muay Thai Padholding – Advance Certificate',
    issuer: 'IMS & Ksatria Academy (Member of Kru Muaythai Association)',
    credentialCode: 'Ksatria/AC/PM/0342/05/2024',
    date: 'Jakarta, 19 May 2024',
    image: '/assets/portfolio/certs/cert-padmaster.jpg',
    orientation: 'portrait',
  },
  {
    id: 'cert-ppkbi',
    title: 'Belt Grading Certificate – The 1st Degree Black Belt',
    issuer: 'Pengurus Pusat Kickboxing Indonesia (PPKBI)',
    credentialCode: '2025/PP.KBI/VI/D1.01497',
    date: 'Jakarta, 15 June 2025',
    image: '/assets/portfolio/certs/cert-ppkbi-blackbelt.jpg',
    orientation: 'portrait',
  },
  {
    id: 'cert-mtsi',
    title: 'Certificate of Appreciation – "Training of Trainer"',
    issuer: 'Muay Thai Training School Indonesia (MTSI)',
    credentialCode: 'Signed by Didi Karya',
    date: 'Certified Coach Recognition',
    image: '/assets/portfolio/certs/cert-mtsi-tot.jpg',
    orientation: 'landscape',
  },
  {
    id: 'cert-kma',
    title: 'Muaythai & Muaythai Boran Examination – Khán 6 Blue Mongkol',
    issuer: 'Kru Muaythai Association (KMA) & World Muay Boran Federation',
    credentialCode: 'KMA-20260516-02417',
    date: '16 May 2026',
    image: '/assets/portfolio/certs/cert-kma-khan6.jpg',
    orientation: 'landscape',
  },
  {
    id: 'cert-bumiterapi',
    title: 'Certified Sport Injury Therapist – Sport Massage & Penanganan Cedera',
    issuer: 'Lembaga Pelatihan Bumiterapi Holistik Indonesia',
    credentialCode: 'No. 101/PCOR/11/10/2026',
    date: 'Jakarta, 11 Oktober 2026',
    image: '/assets/portfolio/certs/cert-bumiterapi-injury.jpg',
    orientation: 'landscape',
  },
  {
    id: 'cert-lpk',
    title: 'Sertifikat Pelatihan Nasional – Sport Massage & Penanganan Cedera Olahraga',
    issuer: 'Lembaga Pelatihan Kerja LPK Sehat Holistik',
    credentialCode: 'No. 016/LPK-SH/X/2026',
    date: 'Jakarta, 9 Oktober 2026',
    image: '/assets/portfolio/certs/cert-lpk-sportmassage.jpg',
    orientation: 'landscape',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Private Training'
  | 'Group Class'
  | 'Open Class'
  | 'Corporate Class';

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subtitle: string;
  image: string;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'gal-private-indoor',
    title: 'Private Padwork Session',
    category: 'Private Training',
    subtitle: 'One-on-One Technical Pad Holding & Conditioning',
    image: '/assets/portfolio/gallery/private-padwork-indoor.jpg',
  },
  {
    id: 'gal-open-class',
    title: 'Open Class Muaythai Session',
    category: 'Open Class',
    subtitle: 'Muaythai Community & Padwork Drill',
    image: '/assets/portfolio/gallery/open-class-1.jpg',
  },
  {
    id: 'gal-kfitness',
    title: 'K Fitness Group Class',
    category: 'Group Class',
    subtitle: 'High-Energy Studio Muaythai Class',
    image: '/assets/portfolio/gallery/club-kfitness.jpg',
  },
  {
    id: 'gal-ajinomoto',
    title: 'PT Ajinomoto Indonesia',
    category: 'Corporate Class',
    subtitle: 'Corporate Wellness & Muaythai Session',
    image: '/assets/portfolio/gallery/corp-ajinomoto.jpg',
  },
  {
    id: 'gal-private-rooftop',
    title: 'Outdoor Private Training',
    category: 'Private Training',
    subtitle: 'Private Padwork & Endurance Coaching',
    image: '/assets/portfolio/gallery/private-padwork-rooftop.jpg',
  },
  {
    id: 'gal-fithub',
    title: 'Fit Hub Muaythai Class',
    category: 'Group Class',
    subtitle: 'Full-House Group Muaythai Training',
    image: '/assets/portfolio/gallery/club-fithub.jpg',
  },
  {
    id: 'gal-britshotel',
    title: 'Hotel Brits Corporate Session',
    category: 'Corporate Class',
    subtitle: 'Corporate Team Fitness & Combat Conditioning',
    image: '/assets/portfolio/gallery/corp-britshotel.jpg',
  },
  {
    id: 'gal-arslan',
    title: 'Arslan Gym Muaythai',
    category: 'Group Class',
    subtitle: 'Regular Muaythai Club Training',
    image: '/assets/portfolio/gallery/club-arslan.jpg',
  },
  {
    id: 'gal-asetku',
    title: 'Asetku Corporate Class',
    category: 'Corporate Class',
    subtitle: 'Team Building Through Muaythai Training',
    image: '/assets/portfolio/gallery/corp-asetku.jpg',
  },
  {
    id: 'gal-group-lobby',
    title: 'Small Group Session',
    category: 'Open Class',
    subtitle: 'Focused Stance, Guard & Footwork Class',
    image: '/assets/portfolio/gallery/group-lobby.jpg',
  },
  {
    id: 'gal-tacobell',
    title: 'Taco Bell Team Training',
    category: 'Corporate Class',
    subtitle: 'Corporate Group Muaythai Session',
    image: '/assets/portfolio/gallery/corp-tacobell.jpg',
  },
  {
    id: 'gal-alwaysfit',
    title: 'Always Fit Muaythai',
    category: 'Group Class',
    subtitle: 'Regular Studio Conditioning & Technique',
    image: '/assets/portfolio/gallery/club-alwaysfit.jpg',
  },
  {
    id: 'gal-ppkk',
    title: 'PPKK Kemayoran Corporate Class',
    category: 'Corporate Class',
    subtitle: 'Pusat Pengelola Komplek Kemayoran Session',
    image: '/assets/portfolio/gallery/corp-ppkk.jpg',
  },
  {
    id: 'gal-sangtum',
    title: 'Sangtum Fitness Class',
    category: 'Group Class',
    subtitle: 'Community Striking & Cardio Training',
    image: '/assets/portfolio/gallery/club-sangtum.jpg',
  },
  {
    id: 'gal-group-studio',
    title: 'Muaythai Community Session',
    category: 'Open Class',
    subtitle: 'Evening Conditioning & Technical Drills',
    image: '/assets/portfolio/gallery/group-studio.jpg',
  },
  {
    id: 'gal-burnfitness',
    title: 'Burn Fitness Class',
    category: 'Group Class',
    subtitle: 'Group Combat Fitness Training',
    image: '/assets/portfolio/gallery/club-burnfitness.jpg',
  },
  {
    id: 'gal-private-youth',
    title: 'Youth & Fundamentals Private',
    category: 'Private Training',
    subtitle: 'Discipline, Coordination & Basic Muaythai',
    image: '/assets/portfolio/gallery/private-youth.jpg',
  },
];

export interface MerchVariant {
  id: string;
  name: string;
  colorName: string;
  swatchHex: string;
  image: string;
  alt: string;
}

export const MERCH_VARIANTS: MerchVariant[] = [
  {
    id: 'wildshark-tee-blue',
    name: 'T-Shirt Wildshark – Royal Blue',
    colorName: 'Royal Blue',
    swatchHex: '#0A3DD9',
    image: '/assets/aistudio/kaos_0806f44e.jfif',
    alt: 'T-Shirt Wildshark warna Royal Blue tampak depan dan belakang',
  },
  {
    id: 'wildshark-tee-maroon',
    name: 'T-Shirt Wildshark – Maroon',
    colorName: 'Maroon',
    swatchHex: '#5A0817',
    image: '/assets/aistudio/kaos_2_3592177b.jfif',
    alt: 'T-Shirt Wildshark warna Maroon tampak depan dan belakang',
  },
];

export const MERCH_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'] as const;

