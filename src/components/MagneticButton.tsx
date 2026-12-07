import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language } from '../types/language';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'gold' | 'outline-gold' | 'outline-navy';
  className?: string;
  target?: string;
  rel?: string;
  lang?: Language;
  showArrow?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'gold',
  className = '',
  target,
  rel,
  lang = 'en',
  showArrow = true,
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const ArrowIcon = lang === 'ur' ? ArrowLeft : ArrowRight;

  const variantClasses =
    variant === 'gold'
      ? 'bg-[#D4AF5F] text-[#0A1230] border border-[#D4AF5F] hover:text-[#0A1230]'
      : variant === 'outline-navy'
        ? 'bg-transparent text-[#0A1230] border border-[#0A1230]/35 hover:border-[#D4AF5F] hover:text-[#0A1230]'
        : 'bg-transparent text-[#FBF8F0] border border-[#D4AF5F]/55 hover:border-[#D4AF5F] hover:text-[#0A1230]';

  const fillWipeClass =
    variant === 'gold' ? 'bg-[#F2DC9B]' : 'bg-[#D4AF5F]';

  const sharedProps = {
    'data-magnetic': 'true',
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: {
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    },
    'aria-label': ariaLabel,
    className: `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 text-sm font-semibold tracking-wide transition-transform duration-200 ease-out whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF5F] ${variantClasses} ${className}`,
  };

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-[102%] group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${fillWipeClass}`}
      />
      <span className="relative z-10 flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <ArrowIcon
            className={`w-4 h-4 transition-transform duration-200 ${
              lang === 'ur' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
            }`}
          />
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        {...sharedProps}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      {...sharedProps}
    >
      {innerContent}
    </button>
  );
};
