import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SIGNATURE_THEMES,
  UI_COPY,
  buildWhatsAppUrl,
  getImageById,
  t,
} from '../config/siteConfig';
import type { Language } from '../types/language';
import { LuxuryImage } from './LuxuryImage';
import { MagneticButton } from './MagneticButton';

interface ThemesSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

export const ThemesSection: React.FC<ThemesSectionProps> = ({ lang, reducedMotion }) => {
  const [activeId, setActiveId] = useState(SIGNATURE_THEMES[0].id);
  const activeTheme =
    SIGNATURE_THEMES.find((theme) => theme.id === activeId) ?? SIGNATURE_THEMES[0];
  const activeAsset = getImageById(activeTheme.imageId);

  const buildThemeWaUrl = (themeName: string) =>
    buildWhatsAppUrl(
      lang === 'ur'
        ? `السلام علیکم! میں "${themeName}" تھیم کے بارے میں کوٹیشن لینا چاہتا/چاہتی ہوں۔`
        : `Assalam-o-Alaikum! I would like to inquire about the "${themeName}" decor theme.`
    );

  return (
    <section
      id="themes"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FBF8F0] text-[#0A1230]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p
            className={`text-xs font-semibold text-[#8E1B3A] mb-3 ${
              lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
            }`}
          >
            {t(UI_COPY.sections.themes.kicker, lang)}
          </p>
          <h2
            className={`text-[#0A1230] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance ${
              lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
            }`}
          >
            {t(UI_COPY.sections.themes.title, lang)}
          </h2>
        </div>

        {/* Desktop Interactive Tabbed Gallery */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Tab Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between border-t border-[#16285C]/15">
            <div>
              {SIGNATURE_THEMES.map((theme, idx) => {
                const isSelected = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setActiveId(theme.id)}
                    className={`w-full text-start py-6 px-5 border-b border-[#16285C]/15 transition-colors duration-200 flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#0A1230] text-[#FBF8F0]'
                        : 'hover:bg-[#16285C]/5 text-[#0A1230]'
                    }`}
                  >
                    <div>
                      <span
                        className={`block text-xs tabular-nums mb-1 ${
                          isSelected ? 'text-[#D4AF5F]' : 'text-[#16285C]/60'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`block text-2xl font-medium ${
                          lang === 'ur' ? 'font-urdu text-xl' : 'font-display'
                        }`}
                      >
                        {t(theme.name, lang)}
                      </span>
                      <span
                        className={`block text-sm mt-1 ${
                          isSelected ? 'text-[#C9D2E6]' : 'text-[#16285C]/75'
                        } ${lang === 'ur' ? 'font-urdu' : ''}`}
                      >
                        {t(theme.tagline, lang)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Theme Details & Palette */}
            <div className="pt-8">
              <p
                className={`text-sm sm:text-base text-[#16285C] leading-relaxed mb-6 ${
                  lang === 'ur' ? 'font-urdu' : ''
                }`}
              >
                {t(activeTheme.description, lang)}
              </p>

              <ul className="space-y-2 mb-7">
                {activeTheme.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center gap-3 text-sm text-[#0A1230] ${
                      lang === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    <span className="text-[#D4AF5F] text-xs" aria-hidden="true">
                      ✦
                    </span>
                    <span>{t(detail, lang)}</span>
                  </li>
                ))}
              </ul>

              {/* Palette Swatches */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                {activeTheme.palette.map((swatch) => (
                  <div key={swatch.label} className="flex items-center gap-2 text-xs text-[#16285C]">
                    <span
                      className="w-4 h-4 rounded-full border border-[#0A1230]/20 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span>{swatch.label}</span>
                  </div>
                ))}
              </div>

              <MagneticButton
                href={buildThemeWaUrl(t(activeTheme.name, lang))}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-navy"
                lang={lang}
                className={lang === 'ur' ? 'font-urdu py-2.5' : ''}
              >
                {t(UI_COPY.sections.themes.cta, lang)}
              </MagneticButton>
            </div>
          </div>

          {/* Right Framed Crossfade Showcase */}
          <div className="lg:col-span-7 relative min-h-[580px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTheme.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                data-cursor="view"
                className="relative h-full w-full overflow-hidden border border-[#D4AF5F]/40 shadow-2xl shadow-[#0A1230]/15"
              >
                <LuxuryImage
                  src={activeAsset.url}
                  alt={t(activeAsset.alt, lang)}
                  className="w-full h-full min-h-[580px]"
                  objectPosition={activeAsset.objectPosition}
                  fallbackTitle={t(activeTheme.name, lang)}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A1230]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 inset-x-6 flex items-end justify-between text-[#FBF8F0]">
                  <div>
                    <p
                      className={`text-2xl font-display ${
                        lang === 'ur' ? 'font-urdu' : ''
                      }`}
                    >
                      {t(activeTheme.name, lang)}
                    </p>
                    <p className={`text-xs text-[#F2DC9B] ${lang === 'ur' ? 'font-urdu' : ''}`}>
                      {t(activeTheme.tagline, lang)}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet Stacked Showcase */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-8">
          {SIGNATURE_THEMES.map((theme) => {
            const asset = getImageById(theme.imageId);
            return (
              <article
                key={theme.id}
                className="border border-[#16285C]/15 bg-white/70 overflow-hidden flex flex-col"
              >
                <LuxuryImage
                  src={asset.url}
                  alt={t(asset.alt, lang)}
                  className="aspect-[16/10] w-full"
                  fallbackTitle={t(theme.name, lang)}
                />
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3
                      className={`text-2xl font-medium text-[#0A1230] ${
                        lang === 'ur' ? 'font-urdu' : 'font-display'
                      }`}
                    >
                      {t(theme.name, lang)}
                    </h3>
                    <p className={`text-xs text-[#8E1B3A] mt-1 ${lang === 'ur' ? 'font-urdu' : ''}`}>
                      {t(theme.tagline, lang)}
                    </p>
                    <p
                      className={`text-sm text-[#16285C] mt-3 leading-relaxed ${
                        lang === 'ur' ? 'font-urdu' : ''
                      }`}
                    >
                      {t(theme.description, lang)}
                    </p>
                  </div>

                  <a
                    href={buildThemeWaUrl(t(theme.name, lang))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold bg-[#0A1230] text-[#F2DC9B] hover:bg-[#16285C] transition-colors ${
                      lang === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    {t(UI_COPY.sections.themes.cta, lang)}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
