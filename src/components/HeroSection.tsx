import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone, Mail, Check, Landmark } from 'lucide-react';
import { FIRM_INFO, HERO_IMAGE_PATH, TRUST_INDICATORS } from '../utils/firmData';

interface HeroSectionProps {
  onExploreServices: () => void;
  onScheduleConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onScheduleConsultation,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-white border-b border-[#071D38]/10 overflow-hidden"
    >
      {/* Desktop Right-Side Transparent Background Layer (strictly right side, never under left text) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none select-none overflow-hidden"
      >
        {!imgError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[center_35%] opacity-40 contrast-[1.08] saturate-[1.05]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#F6F7F9] to-[#071D38]/10" />
        )}
        {/* Smooth left edge feather so image blends cleanly into pure white behind text */}
        <div className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-white via-white/75 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/65 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Side: Highlighted typography & CTAs on clean white canvas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#071D38] mb-3">
              <span>{FIRM_INFO.fullName}</span>
              <span className="mx-2 text-[#C6A15B]" aria-hidden="true">·</span>
              <span className="text-[#8B6929]">{FIRM_INFO.tagline}</span>
            </p>

            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-[#C6A15B]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#8B6929]">
                Chartered Accountants &amp; Financial Advisors
              </span>
            </div>

            <h1 className="font-serif text-[2.25rem] sm:text-[2.9rem] lg:text-[3.15rem] leading-[1.24] font-bold text-[#071D38] tracking-tight mb-5">
              <span className="block">Clarity in Finance.</span>
              <span className="inline bg-[#C6A15B]/18 text-[#8B6929] px-1.5 rounded-xs box-decoration-clone">
                Confidence in Every Decision.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#1E293B] font-medium leading-relaxed max-w-xl mb-8">
              Your trusted partner for{' '}
              <strong className="font-bold text-[#071D38]">
                taxation, auditing, compliance and financial advisory
              </strong>{' '}
              services. We help individuals and businesses navigate financial complexities with
              confidence.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-9">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#071D38] hover:bg-[#102D50] rounded-md shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onScheduleConsultation}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#071D38] bg-white border-2 border-[#C6A15B] hover:bg-[#C6A15B]/14 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule a Consultation
              </button>
            </div>

            <div className="pt-5 border-t border-[#071D38]/15">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {TRUST_INDICATORS.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-[#071D38]">
                    <Check className="w-4 h-4 text-[#8B6929] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Open view of transparent background image + bottom-anchored Direct Advisory Desk */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-end lg:min-h-[440px]"
          >
            {/* Mobile-only transparent TAX image strip positioned cleanly below the text */}
            <div className="lg:hidden relative rounded-xl overflow-hidden mb-4 h-52 sm:h-60 bg-white">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Taxation and financial advisory desk with architectural monument, tax checklist, and tax documents"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center opacity-45 contrast-[1.08] saturate-[1.05]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#071D38]/10 to-[#C6A15B]/15 text-[#071D38]">
                  <Landmark className="w-10 h-10 text-[#8B6929] mb-2" aria-hidden="true" />
                  <p className="font-serif text-lg font-semibold">{FIRM_INFO.fullName}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-white/75 via-transparent to-white/75 pointer-events-none"
              />
            </div>

            <div className="bg-[#071D38]/95 backdrop-blur-xs rounded-xl px-5 py-3.5 sm:px-6 text-white border border-[#C6A15B]/45 shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C6A15B] shrink-0">
                Direct Advisory Desk
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#C6A15B] transition-colors font-medium tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>{FIRM_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={FIRM_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#C6A15B] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                  <span>{FIRM_INFO.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
