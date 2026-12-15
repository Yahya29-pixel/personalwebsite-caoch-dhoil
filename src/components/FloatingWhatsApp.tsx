import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINKS } from '../data/portfolioData';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINKS.general}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Coach Dhoil via WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-display font-bold uppercase tracking-wider text-sm px-4 py-3.5 sm:px-5 rounded-xs shadow-2xl shadow-black/35 transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white"
    >
      <MessageCircle className="w-5 h-5 fill-current shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Chat Coach</span>
    </a>
  );
}
