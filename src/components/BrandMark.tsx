interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandMark({ inverted = false, compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={inverted ? 'rgba(255,255,255,0.14)' : 'var(--hc-accent)'}
        />
        <path
          d="M9.5 17.2L18 9.5L26.5 17.2V26C26.5 26.828 25.828 27.5 25 27.5H11C10.172 27.5 9.5 26.828 9.5 26V17.2Z"
          stroke={inverted ? '#FFFFFF' : 'var(--hc-accent-ink)'}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.5V23.5M14.5 20H21.5"
          stroke={inverted ? '#FFFFFF' : 'var(--hc-accent-ink)'}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="27.5" cy="9.5" r="3" fill={inverted ? '#E6B156' : '#E6B156'} />
      </svg>
      <span
        className={`font-display font-bold tracking-[-0.025em] whitespace-nowrap ${
          inverted ? 'text-white' : 'text-[var(--hc-ink)]'
        } ${compact ? 'text-[15px]' : 'text-[17px]'}`}
      >
        HOMIGO CARE
      </span>
    </span>
  );
}
