import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../utils/firmData';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#071D38]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B6929]">
              Our Working Process
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#071D38] mb-3">
            A Structured Approach from Consultation to Compliance
          </h2>

          <p className="text-base text-[#252D38]/80 leading-relaxed">
            Four clear stages designed to keep every filing, review, and advisory engagement
            transparent and dependable.
          </p>
        </div>

        {/* Desktop horizontal timeline / Mobile vertical timeline */}
        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-10 right-10 h-[1px] bg-[#071D38]/15"
          />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex lg:flex-col items-start gap-5 lg:gap-4"
              >
                {/* Mobile vertical connector track between steps */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute left-7 top-14 -bottom-8 w-[1px] bg-[#071D38]/15"
                  />
                )}

                <div className="relative z-10 w-14 h-14 rounded-full bg-[#071D38] border-2 border-[#C6A15B] flex items-center justify-center shrink-0">
                  <span className="font-mono text-sm font-semibold text-[#C6A15B] tabular-nums">
                    {step.stepNumber}
                  </span>
                </div>

                <div className="pt-1 lg:pt-2 bg-[#F6F7F9]/70 border border-[#071D38]/10 rounded-xl p-5 flex-1 w-full">
                  <h3 className="font-serif text-xl font-semibold text-[#071D38] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#252D38]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
