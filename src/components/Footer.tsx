import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { AcsLogo } from '../assets/AcsLogo';
import { FIRM_INFO, NAV_LINKS, SERVICES } from '../utils/firmData';
import { buildWhatsAppUrl } from '../utils/enquiryValidation';

interface FooterProps {
  onSelectServiceName: (serviceTitle: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectServiceName }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071D38] text-white border-t border-[#C6A15B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Firm Identity */}
          <div className="lg:col-span-4 space-y-4">
            <AcsLogo variant="light" size="lg" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Delivering reliable taxation, accounting, auditing, and financial advisory services
              grounded in integrity, expertise, transparency, and confidentiality.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A15B] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#C6A15B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A15B] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={() => onSelectServiceName(service.title)}
                    className="text-white/80 hover:text-[#C6A15B] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A15B] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-[#C6A15B] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>{FIRM_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={FIRM_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-[#C6A15B] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>{FIRM_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-[#C6A15B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-16 lg:pb-0 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            &copy; {currentYear} {FIRM_INFO.fullName}. All rights reserved.
          </p>
          <p>{FIRM_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
