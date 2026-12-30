interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
  variant?: 'horizontal' | 'stacked' | 'icon';
  className?: string;
}

/** Official HOMIGO CARE logo assets from /public/brand/img/ */
export function BrandMark({
  inverted = false,
  compact = false,
  variant = 'horizontal',
  className = '',
}: BrandMarkProps) {
  if (variant === 'icon') {
    const size = compact ? 'h-8 w-8' : 'h-10 w-10';
    return (
      <img
        src="/brand/img/icon-256.webp"
        alt="HOMIGO CARE"
        width={compact ? 32 : 40}
        height={compact ? 32 : 40}
        decoding="async"
        className={`${size} shrink-0 object-contain select-none ${className}`}
      />
    );
  }

  if (variant === 'stacked') {
    const size = compact ? 'h-24 w-auto' : 'h-32 w-auto';
    if (inverted) {
      return (
        <img
          src="/brand/img/logo-stacked-white.webp"
          alt="HOMIGO CARE — Because Care Begins at Home"
          decoding="async"
          className={`${size} shrink-0 object-contain select-none ${className}`}
        />
      );
    }
    return (
      <span className={`inline-flex shrink-0 items-center select-none ${className}`}>
        <img
          src="/brand/img/logo-stacked.webp"
          alt="HOMIGO CARE — Because Care Begins at Home"
          decoding="async"
          className={`${size} object-contain dark:hidden`}
        />
        <img
          src="/brand/img/logo-stacked-white.webp"
          alt="HOMIGO CARE — Because Care Begins at Home"
          decoding="async"
          className={`hidden ${size} object-contain dark:block`}
        />
      </span>
    );
  }

  const heightClass = compact ? 'h-8 w-auto sm:h-9' : 'h-10 w-auto';

  if (inverted) {
    return (
      <img
        src="/brand/img/logo-horizontal-white.webp"
        alt="HOMIGO CARE"
        decoding="async"
        className={`${heightClass} shrink-0 object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap select-none ${className}`}>
      <img
        src="/brand/img/logo-horizontal.webp"
        alt="HOMIGO CARE"
        decoding="async"
        className={`${heightClass} object-contain dark:hidden`}
      />
      <img
        src="/brand/img/logo-horizontal-white.webp"
        alt="HOMIGO CARE"
        decoding="async"
        className={`hidden ${heightClass} object-contain dark:block`}
      />
    </span>
  );
}
