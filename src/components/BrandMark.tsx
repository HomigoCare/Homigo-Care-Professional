import { useState } from 'react';

interface BrandMarkProps {
  variant?: 'color' | 'white';
  className?: string;
  compact?: boolean;
}

export function BrandMark({ variant = 'color', className = '', compact = false }: BrandMarkProps) {
  const [failed, setFailed] = useState(false);
  const src =
    variant === 'white'
      ? '/brand/img/logo-horizontal-white.webp'
      : '/brand/img/logo-horizontal.webp';

  if (failed) {
    return (
      <span
        className={`inline-flex items-center font-display font-bold tracking-tight whitespace-nowrap ${
          variant === 'white' ? 'text-white' : 'text-[#065664] dark:text-white'
        } ${compact ? 'text-base' : 'text-lg'} ${className}`}
      >
        HOMIGO CARE
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="HOMIGO CARE"
      width={compact ? 132 : 168}
      height={compact ? 30 : 38}
      decoding="async"
      onError={() => setFailed(true)}
      className={`block w-auto object-contain select-none ${compact ? 'h-7' : 'h-8 sm:h-9'} ${className}`}
    />
  );
}
