import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY, buildWhatsAppUrl, t } from '../config/siteConfig';
import type { Language } from '../types/language';

interface FloatingWhatsAppProps {
  lang: Language;
  reducedMotion: boolean;
}

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.72 6.4L3.1 28.8l6.58-1.72A12.76 12.76 0 0 0 16.01 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8Zm0 23.42c-1.94 0-3.83-.52-5.48-1.5l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.58 10.58 0 0 1-1.63-5.65c0-5.85 4.76-10.6 10.61-10.6s10.6 4.75 10.6 10.6-4.75 10.6-10.6 10.6Zm5.82-7.95c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.22-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.25 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  lang,
  reducedMotion,
}) => {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const waHref = buildWhatsAppUrl(t(UI_COPY.floatingWa.defaultMsg, lang));

  return (
    <div
      dir="ltr"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-end gap-3 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Dismissible Greeting Bubble Appearing After 3s */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[240px] sm:max-w-[280px] bg-[#FBF8F0] text-[#0A1230] border border-[#D4AF5F] shadow-2xl shadow-black/35 px-4 py-3 pr-8"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss WhatsApp greeting"
              className="absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center text-[#16285C]/70 hover:text-[#0A1230]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              dir={lang === 'ur' ? 'rtl' : 'ltr'}
              className={`block text-xs sm:text-[13px] font-medium leading-snug hover:text-[#16285C] ${
                lang === 'ur' ? 'font-urdu text-right leading-relaxed' : ''
              }`}
            >
              {t(UI_COPY.floatingWa.bubble, lang)}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official #25D366 Circular WhatsApp Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with King Star Event Planner on WhatsApp"
        className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-black/40 hover:brightness-105 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF5F] ${
          reducedMotion ? '' : 'animate-wa-bounce'
        }`}
      >
        {/* Soft Pulsing Ring */}
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/55 animate-wa-ring pointer-events-none"
          />
        )}

        <WhatsAppGlyph className="w-7 h-7 sm:w-8 sm:h-8 relative z-10" />

        {/* Red Notification Badge "1" */}
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 z-20 min-w-[20px] h-5 px-1 rounded-full bg-[#E11D48] text-white text-[11px] font-bold flex items-center justify-center border-2 border-[#0A1230] tabular-nums"
        >
          1
        </span>
      </a>
    </div>
  );
};
