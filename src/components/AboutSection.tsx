import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_IMAGE_PATH, FIRM_INFO } from '../utils/firmData';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-b border-[#071D38]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[320px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#071D38]/12 bg-[#071D38]">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE_PATH}
                  alt="Chartered Accountant reviewing financial documentation in a navy-paneled office"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-[#071D38] text-white">
                  <ShieldCheck className="w-12 h-12 text-[#C6A15B] mb-3" aria-hidden="true" />
                  <p className="font-serif text-xl font-semibold">{FIRM_INFO.fullName}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071D38]/55 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 left-5 right-5 border-t border-[#C6A15B]/60 pt-3">
                <p className="text-xs font-medium tracking-wide text-white/95">
                  {FIRM_INFO.fullName}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B6929]">
                About the Firm
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#071D38] mb-5">
              Your Trusted Financial Partners
            </h2>

            <p className="text-base sm:text-lg text-[#252D38]/85 leading-relaxed mb-8">
              Anjaneyulu &amp; Chandra Sekhar Associates is committed to delivering reliable taxation,
              accounting, auditing and financial advisory services. We believe in building long-term
              professional relationships through integrity, expertise, transparency and
              confidentiality.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#071D38]/10 rounded-xl p-5 transition-colors hover:border-[#C6A15B]/70"
                >
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="font-mono text-xs font-medium text-[#8B6929] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#071D38]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#252D38]/80 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
