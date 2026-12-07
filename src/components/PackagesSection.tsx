import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PACKAGES_LIST, UI_COPY, buildWhatsAppUrl, t } from '../config/siteConfig';
import type { Language } from '../types/language';
import { CrownStarEmblem } from './BrandEmblem';
import { MagneticButton } from './MagneticButton';

interface PackagesSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ lang, reducedMotion }) => {
  return (
    <section
      id="packages"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#0A1230] starfield-gradient text-[#FBF8F0] rub-el-hizb-pattern"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <p
            className={`text-xs text-[#D4AF5F] mb-3 ${
              lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
            }`}
          >
            {t(UI_COPY.sections.packages.kicker, lang)}
          </p>
          <h2
            className={`text-[#FBF8F0] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance mb-4 ${
              lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
            }`}
          >
            {t(UI_COPY.sections.packages.title, lang)}
          </h2>
          <p
            className={`text-sm sm:text-base text-[#C9D2E6] leading-relaxed ${
              lang === 'ur' ? 'font-urdu' : ''
            }`}
          >
            {t(UI_COPY.sections.packages.subtitle, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PACKAGES_LIST.map((pkg, idx) => {
            const isGold = Boolean(pkg.featured);
            const waUrl = buildWhatsAppUrl(t(pkg.whatsappMessage, lang));

            return (
              <motion.article
                key={pkg.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col justify-between p-7 sm:p-9 transition-transform duration-300 ${
                  isGold
                    ? 'bg-[#122052] border border-[#D4AF5F] shadow-[0_0_55px_rgba(212,175,95,0.18)] lg:-translate-y-2'
                    : 'bg-[#0E183D]/90 border border-[#D4AF5F]/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <CrownStarEmblem className="w-8 h-8" />
                    {isGold && (
                      <span
                        className={`text-xs text-[#F2DC9B] font-semibold ${
                          lang === 'ur' ? 'font-urdu' : 'uppercase tracking-[0.2em]'
                        }`}
                      >
                        {t(UI_COPY.sections.packages.recommended, lang)}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-3xl sm:text-4xl text-[#FBF8F0] mb-2 ${
                      lang === 'ur' ? 'font-urdu text-2xl sm:text-3xl' : 'font-display font-medium'
                    }`}
                  >
                    {t(pkg.tier, lang)}
                  </h3>

                  <p
                    className={`text-sm text-[#C9D2E6] leading-relaxed mb-6 ${
                      lang === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    {t(pkg.tagline, lang)}
                  </p>

                  <div className="py-4 border-y border-[#D4AF5F]/20 mb-6">
                    <p
                      className={`text-base sm:text-lg font-medium text-[#F2DC9B] ${
                        lang === 'ur' ? 'font-urdu' : 'font-display italic'
                      }`}
                    >
                      {t(pkg.priceLabel, lang)}
                    </p>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {pkg.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className={`flex items-start gap-3 text-sm text-[#FBF8F0]/90 ${
                          lang === 'ur' ? 'font-urdu' : ''
                        }`}
                      >
                        <Check className="w-4 h-4 text-[#D4AF5F] shrink-0 mt-1" />
                        <span>{t(feature, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <MagneticButton
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={isGold ? 'gold' : 'outline-gold'}
                  lang={lang}
                  className={`w-full ${lang === 'ur' ? 'font-urdu py-2.5' : ''}`}
                >
                  {t(UI_COPY.sections.packages.cta, lang)}
                </MagneticButton>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
