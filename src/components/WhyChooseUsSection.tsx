import React from 'react';
import { motion } from 'motion/react';
import { Scale, Award, Lock, Handshake } from 'lucide-react';
import { WHY_CHOOSE_US, type ValuePillar } from '../utils/firmData';

function PillarIcon({ name }: { name: ValuePillar['iconName'] }) {
  const iconClass = 'w-6 h-6 text-[#C6A15B]';
  switch (name) {
    case 'scale':
      return <Scale className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'lock':
      return <Lock className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section id="why-choose-us" className="bg-[#071D38] text-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C6A15B]">
              Why Choose Us
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
            Professional Expertise. Personal Commitment.
          </h2>

          <p className="text-base text-white/80 leading-relaxed">
            Every engagement is anchored by ethical clarity, structured technical diligence, and
            respect for the trust our clients place in us.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#102D50] border border-[#C6A15B]/25 hover:border-[#C6A15B]/75 rounded-xl p-6 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg border border-[#C6A15B]/40 bg-[#071D38] flex items-center justify-center mb-5">
                <PillarIcon name={pillar.iconName} />
              </div>

              <h3 className="font-serif text-xl font-semibold text-white mb-2.5">
                {pillar.title}
              </h3>

              <p className="text-sm text-white/80 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
