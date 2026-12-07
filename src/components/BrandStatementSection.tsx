import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { UI_COPY, getImageById, t } from '../config/siteConfig';
import type { Language } from '../types/language';
import { LuxuryImage } from './LuxuryImage';

interface BrandStatementSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

const ScrollWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean;
}> = ({ word, progress, range, reducedMotion }) => {
  const opacity = useTransform(progress, range, reducedMotion ? [1, 1] : [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.28em]">
      {word}
    </motion.span>
  );
};

export const BrandStatementSection: React.FC<BrandStatementSectionProps> = ({
  lang,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.78', 'center 0.35'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [28, -28]);
  const words = t(UI_COPY.statement.text, lang).split(' ');
  const archAsset = getImageById('table-candelabra');

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-[#FBF8F0] text-[#0A1230] rub-el-hizb-pattern-ivory overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Scroll-Illuminated Copy */}
          <div className="lg:col-span-7">
            <p
              className={`text-xs font-semibold text-[#8E1B3A] mb-6 ${
                lang === 'ur'
                  ? 'font-urdu text-sm'
                  : 'uppercase tracking-[0.24em]'
              }`}
            >
              {t(UI_COPY.statement.kicker, lang)}
            </p>

            <h2
              className={`text-[#0A1230] leading-[1.22] text-balance ${
                lang === 'ur'
                  ? 'font-urdu text-2xl sm:text-3xl lg:text-4xl leading-[2.05]'
                  : 'font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal'
              }`}
            >
              {words.map((word, idx) => {
                const start = idx / words.length;
                const end = Math.min(1, start + 1.8 / words.length);
                return (
                  <ScrollWord
                    key={`${word}-${idx}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                    reducedMotion={reducedMotion}
                  />
                );
              })}
            </h2>

            <div className="mt-10 pt-6 border-t border-[#16285C]/15 flex items-center gap-4">
              <span className="h-px w-10 bg-[#D4AF5F]" aria-hidden="true" />
              <p
                className={`text-sm text-[#16285C]/80 ${
                  lang === 'ur' ? 'font-urdu' : 'tracking-wide'
                }`}
              >
                {t(UI_COPY.statement.caption, lang)}
              </p>
            </div>
          </div>

          {/* Arch-Masked Parallax Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div style={{ y: imageY }} className="relative w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 sm:-inset-4 arch-mask border border-[#D4AF5F]/55 pointer-events-none"
              />
              <LuxuryImage
                src={archAsset.url}
                alt={t(archAsset.alt, lang)}
                className="arch-mask aspect-[3/4] w-full shadow-2xl shadow-[#0A1230]/15"
                objectPosition={archAsset.objectPosition}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
