import React, { useState } from 'react';
import { CrownStarEmblem } from './BrandEmblem';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  objectPosition?: string;
  fallbackTitle?: string;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  objectPosition = 'center center',
  fallbackTitle = 'King Star Event Planner',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#111D47] ${className}`}>
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#16285C] via-[#0A1230] to-[#1D316E] animate-pulse"
        />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#16285C] to-[#0A1230] border border-[#D4AF5F]/20">
          <CrownStarEmblem className="w-10 h-10 mb-3 opacity-80" />
          <p className="font-display text-base text-[#FBF8F0]">{fallbackTitle}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};
