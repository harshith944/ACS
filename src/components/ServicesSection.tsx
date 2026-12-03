import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  Receipt,
  Percent,
  Calculator,
  ShieldCheck,
  FileSearch,
  Landmark,
  TrendingUp,
  Building2,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../utils/firmData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#C6A15B]';
  switch (name) {
    case 'file-text':
      return <FileText className={iconClass} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={iconClass} aria-hidden="true" />;
    case 'percent':
      return <Percent className={iconClass} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={iconClass} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'file-search':
      return <FileSearch className={iconClass} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={iconClass} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
    case 'building-2':
      return <Building2 className={iconClass} aria-hidden="true" />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#071D38]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B6929]">
              Our Services
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#071D38] mb-4">
            Advisory, Taxation &amp; Compliance Practice Areas
          </h2>

          <p className="text-base text-[#252D38]/80 leading-relaxed">
            Comprehensive direct and indirect taxation, GST, TDS/TCS, Tally accounting, statutory
            audits, scrutiny representation, customs &amp; duty advisory, and corporate compliance
            for individuals and businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#F6F7F9]/70 hover:bg-white border border-[#071D38]/10 hover:border-[#C6A15B] rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-[#071D38] flex items-center justify-center shrink-0">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#8B6929] tabular-nums">
                    {service.code}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#071D38] mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm text-[#252D38]/80 leading-relaxed mb-5">
                  {service.summary}
                </p>

                <ul className="space-y-2 mb-6 pt-4 border-t border-[#071D38]/8">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#252D38]/90">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-[1.5px] bg-[#C6A15B] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] group-hover:text-[#8B6929] transition-colors cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
