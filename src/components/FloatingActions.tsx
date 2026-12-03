import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/enquiryValidation';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-[#071D38] text-white border border-[#C6A15B]/60 hover:bg-[#102D50] shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
        </button>
      )}

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ACS on WhatsApp"
        className="h-11 px-4 rounded-full bg-[#071D38] hover:bg-[#102D50] text-white border border-[#C6A15B] shadow-md inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};
