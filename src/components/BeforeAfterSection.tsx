import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { UI_COPY, getImageById, t } from '../config/siteConfig';
import type { Language } from '../types/language';

interface BeforeAfterSectionProps {
  lang: Language;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ lang }) => {
  const [sliderPos, setSliderPos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const beforeImg = getImageById('empty-venue-before');
  const afterImg = getImageById('royal-stage');

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <section
      id="transformation"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FBF8F0] text-[#0A1230]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 lg:mb-12">
          <div className="lg:col-span-7">
            <p
              className={`text-xs font-semibold text-[#8E1B3A] mb-3 ${
                lang === 'ur' ? 'font-urdu text-sm' : 'uppercase tracking-[0.25em]'
              }`}
            >
              {t(UI_COPY.sections.beforeAfter.kicker, lang)}
            </p>
            <h2
              className={`text-[#0A1230] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance ${
                lang === 'ur' ? 'font-urdu leading-[1.55]' : 'font-display font-medium'
              }`}
            >
              {t(UI_COPY.sections.beforeAfter.title, lang)}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p
              className={`text-sm sm:text-base text-[#16285C] leading-relaxed ${
                lang === 'ur' ? 'font-urdu' : ''
              }`}
            >
              {t(UI_COPY.sections.beforeAfter.subtitle, lang)}
            </p>
          </div>
        </div>

        {/* Interactive Comparison Canvas (force LTR geometry so clip-path math stays consistent) */}
        <div
          ref={containerRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[680px] overflow-hidden border border-[#D4AF5F]/50 shadow-2xl shadow-[#0A1230]/15 select-none touch-none cursor-ew-resize"
        >
          {/* After Image (Full Background) */}
          <img
            src={afterImg.url}
            alt={t(afterImg.alt, lang)}
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Before Image Clipped by Slider Percentage */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="absolute inset-0"
          >
            <img
              src={beforeImg.url}
              alt={t(beforeImg.alt, lang)}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Corner Editorial Labels */}
          <div className="absolute top-4 left-4 z-10 bg-[#0A1230]/85 text-[#FBF8F0] px-3.5 py-1.5 text-xs border border-[#D4AF5F]/40 pointer-events-none">
            <span className={lang === 'ur' ? 'font-urdu' : 'tracking-wider uppercase'}>
              {t(UI_COPY.sections.beforeAfter.beforeLabel, lang)}
            </span>
          </div>

          <div className="absolute top-4 right-4 z-10 bg-[#0A1230]/85 text-[#F2DC9B] px-3.5 py-1.5 text-xs border border-[#D4AF5F]/40 pointer-events-none">
            <span className={lang === 'ur' ? 'font-urdu' : 'tracking-wider uppercase'}>
              {t(UI_COPY.sections.beforeAfter.afterLabel, lang)}
            </span>
          </div>

          {/* Divider Line + Gold Handle */}
          <div
            style={{ left: `${sliderPos}%` }}
            aria-hidden="true"
            className="absolute inset-y-0 w-0.5 bg-[#D4AF5F] shadow-[0_0_16px_rgba(212,175,95,0.85)] pointer-events-none"
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0A1230] border-2 border-[#D4AF5F] text-[#F2DC9B] flex items-center justify-center shadow-xl">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Screen-reader & Keyboard Accessible Range Control */}
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(sliderPos)}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Compare bare venue before and King Star decorated stage after"
            className="sr-only"
          />
        </div>
      </div>
    </section>
  );
};
