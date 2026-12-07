import React from 'react';
import { motion } from 'motion/react';

export const CrownStarEmblem: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Celestial eight-point star above the crown */}
    <path
      d="M24 3L25.8 8.2L31 10L25.8 11.8L24 17L22.2 11.8L17 10L22.2 8.2L24 3Z"
      fill="url(#crownGoldGrad)"
    />
    {/* Fine side stars */}
    <circle cx="11" cy="14" r="1.3" fill="#D4AF5F" fillOpacity="0.85" />
    <circle cx="37" cy="14" r="1.3" fill="#D4AF5F" fillOpacity="0.85" />
    {/* Regal crown geometry */}
    <path
      d="M8.5 34L6.5 20.5L15.5 26.5L24 17.5L32.5 26.5L41.5 20.5L39.5 34H8.5Z"
      stroke="url(#crownGoldGrad)"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    {/* Crown base band */}
    <path
      d="M10 38.5H38"
      stroke="url(#crownGoldGrad)"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <circle cx="24" cy="29.5" r="1.6" fill="#D4AF5F" />
    <defs>
      <linearGradient id="crownGoldGrad" x1="6" y1="3" x2="42" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F2DC9B" />
        <stop offset="0.5" stopColor="#D4AF5F" />
        <stop offset="1" stopColor="#9C762C" />
      </linearGradient>
    </defs>
  </svg>
);

export const ConstellationDivider: React.FC<{ dark?: boolean }> = ({ dark = true }) => {
  const stroke = dark ? 'rgba(212, 175, 95, 0.35)' : 'rgba(22, 40, 92, 0.22)';
  const starFill = dark ? '#D4AF5F' : '#9C762C';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.92 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="w-full flex items-center justify-center py-2 overflow-hidden"
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 28" className="w-full max-w-2xl h-7" fill="none">
        <line x1="20" y1="14" x2="255" y2="14" stroke={stroke} strokeWidth="0.75" />
        <line x1="385" y1="14" x2="620" y2="14" stroke={stroke} strokeWidth="0.75" />
        <path
          d="M270 14L295 7L320 14L345 7L370 14"
          stroke={stroke}
          strokeWidth="0.85"
        />
        <circle cx="270" cy="14" r="1.5" fill={starFill} />
        <circle cx="295" cy="7" r="1.8" fill={starFill} />
        <path
          d="M320 4L321.8 11.2L329 13L321.8 14.8L320 22L318.2 14.8L311 13L318.2 11.2L320 4Z"
          fill={starFill}
        />
        <circle cx="345" cy="7" r="1.8" fill={starFill} />
        <circle cx="370" cy="14" r="1.5" fill={starFill} />
      </svg>
    </motion.div>
  );
};
