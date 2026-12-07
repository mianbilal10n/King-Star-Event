import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS, UI_COPY, t } from '../config/siteConfig';
import type { Language } from '../types/language';

interface ProcessSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ lang, reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'center 0.35'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FBF8F0] text-[#0A1230] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-14 lg:mb-20">
          <p
            className={`text-xs font-semibold text-[#8E1B3A] mb-3 ${
              lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
            }`}
          >
            {t(UI_COPY.sections.process.kicker, lang)}
          </p>
          <h2
            className={`text-[#0A1230] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance ${
              lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
            }`}
          >
            {t(UI_COPY.sections.process.title, lang)}
          </h2>
        </div>

        {/* Relative Container with Animated SVG Gold Constellation Line */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            className="hidden lg:block absolute top-6 inset-x-12 w-[calc(100%-6rem)] h-12 pointer-events-none"
          >
            <path
              d="M 40 30 Q 240 6 420 30 T 800 30 T 1160 30"
              fill="none"
              stroke="rgba(22, 40, 92, 0.14)"
              strokeWidth="1.5"
            />
            <motion.path
              d="M 40 30 Q 240 6 420 30 T 800 30 T 1160 30"
              fill="none"
              stroke="#D4AF5F"
              strokeWidth="2"
              style={{ pathLength: lineProgress }}
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col"
              >
                {/* Lit Constellation Star Node */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-[#0A1230] border border-[#D4AF5F] text-[#F2DC9B] flex items-center justify-center shadow-lg shadow-[#0A1230]/15 mb-6">
                  <span className="text-xs font-semibold tabular-nums tracking-widest">
                    {step.number}
                  </span>
                </div>

                <h3
                  className={`text-2xl text-[#0A1230] mb-3 ${
                    lang === 'ur' ? 'font-urdu text-xl' : 'font-display font-medium'
                  }`}
                >
                  {t(step.title, lang)}
                </h3>

                <p
                  className={`text-sm sm:text-[15px] text-[#16285C] leading-relaxed ${
                    lang === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {t(step.description, lang)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
