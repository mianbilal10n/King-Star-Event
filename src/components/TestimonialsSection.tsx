import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS_LIST, UI_COPY, t } from '../config/siteConfig';
import type { Language } from '../types/language';
import { ConstellationDivider } from './BrandEmblem';

interface TestimonialsSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  lang,
  reducedMotion,
}) => {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS_LIST[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS_LIST.length) % TESTIMONIALS_LIST.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS_LIST.length);

  return (
    <section
      id="testimonials"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#16285C] text-[#FBF8F0] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p
            className={`text-xs text-[#F2DC9B] mb-3 ${
              lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
            }`}
          >
            {t(UI_COPY.sections.testimonials.kicker, lang)}
          </p>
          <h2
            className={`text-[#FBF8F0] text-3xl sm:text-5xl leading-[1.1] text-balance ${
              lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
            }`}
          >
            {t(UI_COPY.sections.testimonials.title, lang)}
          </h2>
        </div>

        <ConstellationDivider dark />

        <div className="max-w-4xl mx-auto mt-10">
          <div className="relative border border-[#D4AF5F]/30 bg-[#0A1230]/55 backdrop-blur-sm p-8 sm:p-12 lg:p-14 text-center">
            <span
              aria-hidden="true"
              className="block font-display text-5xl text-[#D4AF5F]/60 leading-none mb-4"
            >
              “
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote
                  className={`text-xl sm:text-2xl lg:text-3xl text-[#FBF8F0] leading-relaxed mb-8 ${
                    lang === 'ur' ? 'font-urdu text-xl sm:text-2xl leading-[2.05]' : 'font-display'
                  }`}
                >
                  {t(current.quote, lang)}
                </blockquote>

                <div className="flex flex-col items-center gap-1">
                  <cite
                    className={`not-italic text-base font-semibold text-[#F2DC9B] ${
                      lang === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    {t(current.attribution, lang)}
                  </cite>
                  <span
                    className={`text-xs text-[#C9D2E6] ${
                      lang === 'ur' ? 'font-urdu' : 'uppercase tracking-[0.2em]'
                    }`}
                  >
                    {t(current.eventTag, lang)}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls */}
            <div className="mt-10 pt-6 border-t border-[#D4AF5F]/20 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review slot"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D4AF5F]/40 text-[#FBF8F0] hover:bg-[#D4AF5F] hover:text-[#0A1230] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <span className="text-xs text-[#C9D2E6] tabular-nums tracking-[0.25em]">
                0{index + 1} / 0{TESTIMONIALS_LIST.length}
              </span>

              <button
                type="button"
                onClick={next}
                aria-label="Next review slot"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D4AF5F]/40 text-[#FBF8F0] hover:bg-[#D4AF5F] hover:text-[#0A1230] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
