import React from 'react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../utils/firmData';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24 border-b border-[#071D38]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B6929]">
              Our Team
            </span>
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#071D38] mb-3">
            Leadership &amp; Advisory Partners
          </h2>
          <p className="text-base text-[#252D38]/80 leading-relaxed">
            Dedicated leadership combining statutory accounting discipline with practical tax
            strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-[#071D38]/12 rounded-xl overflow-hidden shadow-xs hover:border-[#C6A15B] transition-colors flex flex-col"
            >
              {/* Dignified architectural monogram portrait placeholder (no misleading AI faces) */}
              <div
                className="relative h-56 bg-gradient-to-br from-[#071D38] via-[#102D50] to-[#071D38] flex flex-col items-center justify-center p-6 border-b border-[#C6A15B]/40"
                role="img"
                aria-label={`Professional portrait placeholder for ${member.name}`}
              >
                <svg
                  className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id={`grid-${member.id}`}
                      width="28"
                      height="28"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="#C6A15B"
                        strokeWidth="0.6"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${member.id})`} />
                </svg>

                <div className="relative z-10 w-24 h-24 rounded-full border-2 border-[#C6A15B] bg-[#071D38]/90 flex items-center justify-center shadow-sm">
                  <span className="font-serif text-3xl font-semibold tracking-wider text-white">
                    {member.initials}
                  </span>
                </div>
                <span className="relative z-10 mt-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6A15B]">
                  ACS Leadership
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#071D38] mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#8B6929] mb-4">
                    {member.designation}
                  </p>
                  <p className="text-sm text-[#252D38]/80 leading-relaxed mb-5">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#071D38]/10 text-xs text-[#252D38]/75">
                  <span className="font-semibold text-[#071D38]">Focus: </span>
                  <span>{member.focus}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
