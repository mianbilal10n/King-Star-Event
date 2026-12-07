import React, { useEffect, useRef, useState } from 'react';
import type { Language } from '../types/language';

interface CustomCursorProps {
  lang: Language;
  reducedMotion: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ lang, reducedMotion }) => {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'view' | 'button'>('default');
  const [visible, setVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const check = () => setEnabled(mq.matches && window.innerWidth >= 1024);
    check();

    mq.addEventListener('change', check);
    window.addEventListener('resize', check);
    return () => {
      mq.removeEventListener('change', check);
      window.removeEventListener('resize', check);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      let nextX = e.clientX;
      let nextY = e.clientY;

      const target = e.target as HTMLElement | null;
      const viewEl = target?.closest('[data-cursor="view"]');
      const magneticEl = target?.closest('[data-magnetic]') as HTMLElement | null;

      if (viewEl) {
        setMode('view');
      } else if (magneticEl) {
        setMode('button');
        const rect = magneticEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        nextX = e.clientX + (cx - e.clientX) * 0.22;
        nextY = e.clientY + (cy - e.clientY) * 0.22;
      } else {
        setMode('default');
      }

      posRef.current.targetX = nextX;
      posRef.current.targetY = nextY;
    };

    const handleLeave = () => setVisible(false);

    const tick = () => {
      const p = posRef.current;
      p.x += (p.targetX - p.x) * 0.2;
      p.y += (p.targetY - p.y) * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isView = mode === 'view';
  const isButton = mode === 'button';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ease-out ${
          isView
            ? 'w-20 h-20 bg-[#D4AF5F] text-[#0A1230] shadow-xl shadow-black/30'
            : isButton
              ? 'w-11 h-11 border border-[#D4AF5F] bg-[#D4AF5F]/15 backdrop-blur-[1px]'
              : 'w-7 h-7 border border-[#D4AF5F]/80 mix-blend-difference bg-white/10'
        }`}
      >
        {isView && (
          <span
            className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
              lang === 'ur' ? 'font-urdu tracking-normal text-xs' : ''
            }`}
          >
            {lang === 'ur' ? 'دیکھیں' : 'View'}
          </span>
        )}
      </div>
    </div>
  );
};
