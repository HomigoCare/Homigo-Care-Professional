import { useEffect, useState } from 'react';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

export type GuideVariant =
  | 'doctor-wave'
  | 'doctor-explain'
  | 'doctor-review'
  | 'nurse-idle'
  | 'student-video';

interface GuideCharacterProps {
  variant: GuideVariant;
  alt: string;
  className?: string;
}

/**
 * Renders an animated transparent WebP character loop generated from the
 * supplied 4-frame sprite sheets via FFmpeg libwebp_anim. Automatically falls
 * back to the static crisp WebP poster when prefers-reduced-motion is enabled.
 */
export function GuideCharacter({ variant, alt, className = '' }: GuideCharacterProps) {
  const reduced = usePrefersReducedMotion();
  const src = reduced
    ? `/assets/animated/guide-${variant}-poster.webp`
    : `/assets/animated/guide-${variant}.webp`;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      width={300}
      height={675}
      className={`select-none object-contain object-bottom drop-shadow-[0_14px_26px_rgba(6,86,100,0.14)] ${className}`}
    />
  );
}

/** Ultra-thin custom animated clinical heartbeat divider line. */
export function PulseHeartbeatDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        className="h-7 w-full text-[#27B3BC] dark:text-[#27B3BC]/75"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24 H470 L492 24 L506 8 L522 38 L538 14 L550 24 H1200"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.24"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 24 H470 L492 24 L506 8 L522 38 L538 14 L550 24 H1200"
          stroke="#0D8C93"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="hc-ecg-pulse"
        />
        <circle cx="522" cy="38" r="2.5" fill="#FF7D43" className="hc-soft-blink" />
      </svg>
    </div>
  );
}

/** Minimalist animated verification orbit badge SVG for Dynamic Glass & Motion. */
export function TrustOrbitGraphic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="140"
        cy="140"
        r="128"
        stroke="#0D8C93"
        strokeOpacity="0.16"
        strokeWidth="1.25"
        strokeDasharray="6 8"
        className="hc-orbit-slow"
      />
      <circle
        cx="140"
        cy="140"
        r="98"
        stroke="#27B3BC"
        strokeOpacity="0.24"
        strokeWidth="1.25"
        strokeDasharray="48 160"
        strokeLinecap="round"
        className="hc-orbit-reverse"
      />
      <circle cx="140" cy="12" r="5" fill="#FF7D43" className="hc-orbit-slow" />
      <circle cx="238" cy="140" r="4" fill="#065664" className="hc-orbit-reverse" />
      <circle cx="62" cy="200" r="3.5" fill="#FEB83C" className="hc-soft-blink" />
    </svg>
  );
}

/** Connected healthcare community animated node mesh SVG (Islamabad & Rawalpindi). */
export function ConnectedNodesGraphic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 140"
      fill="none"
      className={`w-full select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M32 98 C100 32, 160 116, 224 62 C286 12, 336 96, 388 42"
        stroke="#27B3BC"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        className="hc-dash-flow"
      />
      <path
        d="M32 98 L128 54 L224 62 L308 86 L388 42"
        stroke="#065664"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      {[
        { cx: 32, cy: 98, r: 6, fill: '#065664' },
        { cx: 128, cy: 54, r: 7, fill: '#0D8C93' },
        { cx: 224, cy: 62, r: 9, fill: '#FF7D43' },
        { cx: 308, cy: 86, r: 6.5, fill: '#27B3BC' },
        { cx: 388, cy: 42, r: 6, fill: '#065664' },
      ].map((node, i) => (
        <g key={i}>
          <circle
            cx={node.cx}
            cy={node.cy}
            r={node.r + 8}
            fill={node.fill}
            fillOpacity="0.12"
            className="hc-soft-blink"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
          <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
        </g>
      ))}
    </svg>
  );
}
