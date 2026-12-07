import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  PORTFOLIO_ITEMS,
  UI_COPY,
  buildWhatsAppUrl,
  getImageById,
  t,
  type PortfolioCategory,
  type PortfolioItem,
} from '../config/siteConfig';
import type { Language } from '../types/language';
import { LuxuryImage } from './LuxuryImage';

interface PortfolioSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

const CATEGORIES: { key: PortfolioCategory; label: { en: string; ur: string } }[] = [
  { key: 'All', label: { en: 'All', ur: 'تمام' } },
  { key: 'Mehndi', label: { en: 'Mehndi', ur: 'مہندی' } },
  { key: 'Barat', label: { en: 'Barat', ur: 'بارات' } },
  { key: 'Walima', label: { en: 'Walima', ur: 'ولیمہ' } },
  { key: 'Birthdays', label: { en: 'Birthdays', ur: 'سالگرہ' } },
  { key: 'Corporate', label: { en: 'Corporate', ur: 'کارپوریٹ' } },
];

interface PinnedPortfolioTrackProps {
  lang: Language;
  header: React.ReactNode;
  items: PortfolioItem[];
  renderCard: (item: PortfolioItem, horizontal?: boolean) => React.ReactNode;
}

const PinnedPortfolioTrack: React.FC<PinnedPortfolioTrackProps> = ({
  lang,
  header,
  items,
  renderCard,
}) => {
  const trackSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackSectionRef,
    offset: ['start start', 'end end'],
  });

  const horizontalX = useTransform(
    scrollYProgress,
    [0, 1],
    lang === 'ur' ? ['0%', '48%'] : ['0%', '-48%']
  );

  return (
    <div ref={trackSectionRef} className="relative h-[230vh]">
      <div className="sticky top-16 lg:top-20 h-[calc(100vh-4rem)] lg:h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden py-10">
        {header}

        <div className="w-full overflow-hidden">
          <motion.div
            style={{ x: horizontalX }}
            className="flex items-stretch gap-6 px-5 sm:px-8 lg:px-12 will-change-transform"
          >
            {items.map((item) => renderCard(item, true))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  reducedMotion,
}) => {
  const [filter, setFilter] = useState<PortfolioCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const filteredItems =
    filter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  const usePinnedHorizontal = isDesktop && !reducedMotion && filteredItems.length >= 4;

  // Keyboard support inside lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx === -1) return;
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + delta + filteredItems.length) % filteredItems.length;
        setLightboxItem(filteredItems[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, filteredItems]);

  const stepLightbox = (dir: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  const renderCard = (item: PortfolioItem, horizontal = false) => {
    const asset = getImageById(item.imageId);
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setLightboxItem(item)}
        data-cursor="view"
        className={`group text-start relative overflow-hidden border border-[#D4AF5F]/25 bg-[#101B44] focus-visible:outline-2 focus-visible:outline-[#D4AF5F] ${
          horizontal
            ? 'w-[420px] xl:w-[480px] shrink-0 h-[440px] flex flex-col justify-end'
            : 'w-full flex flex-col justify-end min-h-[300px]'
        }`}
      >
        <div className={horizontal ? 'absolute inset-0' : `w-full ${item.aspectClass} relative overflow-hidden`}>
          <LuxuryImage
            src={asset.url}
            alt={t(asset.alt, lang)}
            className="w-full h-full"
            imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
            fallbackTitle={t(item.title, lang)}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A1230] via-[#0A1230]/40 to-transparent"
          />
        </div>

        <div className={`${horizontal ? 'relative z-10' : 'relative z-10 bg-[#0A1230]'} p-5 sm:p-6 w-full`}>
          <div className="flex items-center gap-2 text-xs text-[#D4AF5F] mb-1.5">
            <span className={lang === 'ur' ? 'font-urdu' : 'uppercase tracking-[0.2em]'}>
              {t(item.categoryLabel, lang)}
            </span>
            <span aria-hidden="true">·</span>
            <span className={`text-[#C9D2E6] ${lang === 'ur' ? 'font-urdu' : ''}`}>
              {t(item.venueNote, lang)}
            </span>
          </div>
          <h3
            className={`text-xl sm:text-2xl text-[#FBF8F0] group-hover:text-[#F2DC9B] transition-colors ${
              lang === 'ur' ? 'font-urdu text-lg sm:text-xl' : 'font-display'
            }`}
          >
            {t(item.title, lang)}
          </h3>
        </div>
      </button>
    );
  };

  const renderFilterHeader = () => (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
        <div>
          <p
            className={`text-xs text-[#D4AF5F] mb-3 ${
              lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
            }`}
          >
            {t(UI_COPY.sections.portfolio.kicker, lang)}
          </p>
          <h2
            className={`text-[#FBF8F0] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance ${
              lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
            }`}
          >
            {t(UI_COPY.sections.portfolio.title, lang)}
          </h2>
          <p className={`text-xs sm:text-sm text-[#C9D2E6]/85 mt-3 ${lang === 'ur' ? 'font-urdu' : ''}`}>
            {t(UI_COPY.sections.portfolio.hint, lang)}
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setFilter(cat.key)}
                className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#D4AF5F] text-[#0A1230] border-[#D4AF5F]'
                    : 'bg-transparent text-[#C9D2E6] border-[#D4AF5F]/25 hover:border-[#D4AF5F] hover:text-[#FBF8F0]'
                } ${lang === 'ur' ? 'font-urdu py-1' : 'tracking-wide'}`}
              >
                {t(cat.label, lang)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="portfolio"
      className="relative bg-[#0A1230] starfield-gradient text-[#FBF8F0] border-t border-[#D4AF5F]/15"
    >
      {usePinnedHorizontal ? (
        <PinnedPortfolioTrack
          lang={lang}
          header={renderFilterHeader()}
          items={filteredItems}
          renderCard={renderCard}
        />
      ) : (
        <div className="py-20 sm:py-28">
          {renderFilterHeader()}
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => renderCard(item, false))}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Portfolio Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={t(lightboxItem.title, lang)}
            className="fixed inset-0 z-[100] bg-[#060B1E]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative w-full max-w-5xl bg-[#0A1230] border border-[#D4AF5F]/40 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-11 h-11 flex items-center justify-center bg-[#0A1230]/85 text-[#FBF8F0] border border-[#D4AF5F]/50 hover:bg-[#D4AF5F] hover:text-[#0A1230] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] max-h-[70vh] w-full bg-[#060B1E]">
                <img
                  src={getImageById(lightboxItem.imageId).url}
                  alt={t(getImageById(lightboxItem.imageId).alt, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous portfolio photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#0A1230]/80 text-[#FBF8F0] border border-[#D4AF5F]/40 hover:bg-[#D4AF5F] hover:text-[#0A1230] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next portfolio photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#0A1230]/80 text-[#FBF8F0] border border-[#D4AF5F]/40 hover:bg-[#D4AF5F] hover:text-[#0A1230] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D4AF5F]/20">
                <div>
                  <p className={`text-xs text-[#D4AF5F] mb-1 ${lang === 'ur' ? 'font-urdu' : 'uppercase tracking-[0.2em]'}`}>
                    {t(lightboxItem.categoryLabel, lang)} · {t(lightboxItem.venueNote, lang)}
                  </p>
                  <h3 className={`text-2xl text-[#FBF8F0] ${lang === 'ur' ? 'font-urdu' : 'font-display'}`}>
                    {t(lightboxItem.title, lang)}
                  </h3>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    lang === 'ur'
                      ? `السلام علیکم! میں "${t(lightboxItem.title, lang)}" جیسا سجاوٹ کا ڈیزائن بک کروانا چاہتا/چاہتی ہوں۔`
                      : `Assalam-o-Alaikum! I loved "${t(lightboxItem.title, lang)}" in your portfolio and want a similar quote.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#D4AF5F] text-[#0A1230] font-semibold text-sm hover:bg-[#F2DC9B] transition-colors whitespace-nowrap shrink-0 ${
                    lang === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {t(UI_COPY.sections.portfolio.inquireBtn, lang)}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
