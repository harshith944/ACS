import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AcsLogo } from '../assets/AcsLogo';
import { NAV_LINKS } from '../utils/firmData';

interface NavbarProps {
  onBookConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 bg-white/95 backdrop-blur-md border-b border-[#071D38]/10 ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[80px] flex items-center justify-between gap-4 lg:gap-5">
        <a
          href="#home"
          aria-label="Anjaneyulu & Chandra Sekhar Associates — Home"
          className="shrink-0 focus-visible:rounded-md py-1"
        >
          <AcsLogo variant="dark" size="sm" />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#252D38] hover:text-[#071D38] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C6A15B] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookConsultation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#071D38] bg-[#C6A15B] hover:bg-[#b5904b] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#071D38]/15 text-[#071D38] hover:bg-[#F6F7F9] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#071D38]/10 bg-white px-4 sm:px-6 py-4 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-3 text-base font-medium text-[#252D38] hover:text-[#071D38] hover:bg-[#F6F7F9] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookConsultation();
              }}
              className="mt-3 w-full py-3 px-4 text-sm font-semibold text-[#071D38] bg-[#C6A15B] hover:bg-[#b5904b] rounded-md transition-colors cursor-pointer"
            >
              Book a Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
