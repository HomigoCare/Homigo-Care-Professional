import type { PathwayItem } from '../content/siteContent';

interface SvgProps {
  className?: string;
}

/** Main Hero SVG: Architectural Verification Blueprint (zero photos, live CSS vars) */
export function HeroBlueprintSvg({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      direction="ltr"
      role="img"
      aria-label="Structured healthcare credential verification flow schematic"
      className={`h-auto w-full select-none [direction:ltr] ${className}`}
    >
      {/* Subtle blueprint frame */}
      <rect x="8" y="8" width="544" height="424" rx="20" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
      <g opacity="0.45">
        {[80, 160, 240, 320, 400, 480].map((x) => (
          <line key={x} x1={x} y1="24" x2={x} y2="416" stroke="var(--hc-line)" strokeWidth="1" strokeDasharray="3 5" />
        ))}
        {[88, 168, 248, 328].map((y) => (
          <line key={y} x1="24" y1={y} x2="536" y2={y} stroke="var(--hc-line)" strokeWidth="1" strokeDasharray="3 5" />
        ))}
      </g>

      {/* Orbital calibration rings */}
      <g className="hc-svg-spin">
        <circle cx="280" cy="212" r="146" stroke="var(--hc-line)" strokeWidth="1.2" strokeDasharray="6 8" />
        <circle cx="280" cy="66" r="4" fill="var(--hc-accent)" />
        <circle cx="426" cy="212" r="3" fill="var(--hc-brass)" />
      </g>
      <circle cx="280" cy="212" r="102" stroke="var(--hc-accent)" strokeOpacity="0.22" strokeWidth="1.2" />

      {/* Connecting curved tracks from 4 outer claim nodes to center */}
      <path d="M130 116 C188 116 200 180 232 198" stroke="var(--hc-accent)" strokeWidth="1.8" strokeDasharray="6 5" className="hc-svg-dash" />
      <path d="M430 116 C372 116 360 180 328 198" stroke="var(--hc-schematic)" strokeWidth="1.8" strokeDasharray="6 5" className="hc-svg-dash" />
      <path d="M130 308 C188 308 200 244 232 226" stroke="var(--hc-schematic)" strokeWidth="1.8" strokeDasharray="6 5" className="hc-svg-dash" />
      <path d="M430 308 C372 308 360 244 328 226" stroke="var(--hc-brass)" strokeWidth="1.8" strokeDasharray="6 5" className="hc-svg-dash" />

      {/* Central Precision Shield / Care Monogram */}
      <g className="hc-svg-float">
        <circle cx="280" cy="212" r="56" fill="var(--hc-accent-soft)" className="hc-svg-ring" />
        <rect x="234" y="166" width="92" height="92" rx="22" fill="var(--hc-accent)" />
        <path
          d="M256 208L280 186L304 208V232C304 235.3 301.3 238 298 238H262C258.7 238 256 235.3 256 232V208Z"
          stroke="var(--hc-accent-ink)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M280 206V226M270 216H290" stroke="var(--hc-accent-ink)" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Node 1: Identity */}
      <g className="hc-svg-float">
        <rect x="38" y="84" width="128" height="64" rx="14" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
        <rect x="52" y="100" width="32" height="32" rx="8" fill="var(--hc-accent-soft)" />
        <circle cx="68" cy="112" r="5" stroke="var(--hc-accent)" strokeWidth="1.8" />
        <path d="M59 124C59 119.5 63 118 68 118C73 118 77 119.5 77 124" stroke="var(--hc-accent)" strokeWidth="1.8" strokeLinecap="round" />
        <text x="94" y="112" fill="var(--hc-ink)" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">Identity</text>
        <text x="94" y="128" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">01 · CNIC</text>
      </g>

      {/* Node 2: Education */}
      <g className="hc-svg-float-delayed">
        <rect x="394" y="84" width="128" height="64" rx="14" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
        <rect x="408" y="100" width="32" height="32" rx="8" fill="var(--hc-surface-subtle)" />
        <path d="M415 113L424 108L433 113L424 118L415 113Z" stroke="var(--hc-schematic)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M419 116V122C419 124 429 124 429 122V116" stroke="var(--hc-schematic)" strokeWidth="1.8" />
        <text x="450" y="112" fill="var(--hc-ink)" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">Education</text>
        <text x="450" y="128" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">02 · Degree</text>
      </g>

      {/* Node 3: Registration */}
      <g className="hc-svg-float-delayed">
        <rect x="38" y="276" width="128" height="64" rx="14" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
        <rect x="52" y="292" width="32" height="32" rx="8" fill="var(--hc-surface-subtle)" />
        <path d="M68 299L76 303V310C76 315 72.5 318.5 68 320C63.5 318.5 60 315 60 310V303L68 299Z" stroke="var(--hc-schematic)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M64.5 309.5L67 312L72 306.5" stroke="var(--hc-schematic)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="94" y="304" fill="var(--hc-ink)" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">Council</text>
        <text x="94" y="320" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">03 · Licence</text>
      </g>

      {/* Node 4: Experience */}
      <g className="hc-svg-float">
        <rect x="394" y="276" width="128" height="64" rx="14" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
        <rect x="408" y="292" width="32" height="32" rx="8" fill="var(--hc-brass-soft)" />
        <rect x="415" y="302" width="18" height="13" rx="2.5" stroke="var(--hc-brass)" strokeWidth="1.8" />
        <path d="M420 302V299.5C420 298.7 420.7 298 421.5 298H426.5C427.3 298 428 298.7 428 299.5V302" stroke="var(--hc-brass)" strokeWidth="1.8" />
        <text x="450" y="304" fill="var(--hc-ink)" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">Practice</text>
        <text x="450" y="320" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">04 · Record</text>
      </g>

      {/* Bottom Timeline Caption Bar inside blueprint */}
      <g>
        <rect x="38" y="370" width="484" height="38" rx="10" fill="var(--hc-surface-subtle)" />
        <text x="56" y="394" fill="var(--hc-ink-muted)" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          SEPARATE CLAIMS · HUMAN REVIEWER · AUDITABLE TRAIL
        </text>
        <circle cx="498" cy="389" r="5" fill="var(--hc-accent)" />
      </g>
    </svg>
  );
}

/** Crisp Geometric Emblem for each of the 5 pathways */
export function PathwaySvg({ pathway, className = 'h-24 w-24' }: { pathway: PathwayItem['id']; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="108" height="108" rx="24" fill="var(--hc-accent-soft)" stroke="var(--hc-line)" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="36" stroke="var(--hc-accent)" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="4 5" />
      {pathway === 'student' && (
        <g stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 52L60 35L94 52L60 69L26 52Z" />
          <path d="M39 59V76C39 81 81 81 81 76V59" />
          <path d="M89 56V78" />
        </g>
      )}
      {pathway === 'nursing' && (
        <g stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 30L86 41V61C86 76 74 87 60 92C46 87 34 76 34 61V41L60 30Z" />
          <path d="M60 48V72M48 60H72" />
        </g>
      )}
      {pathway === 'doctor' && (
        <g stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 34V54C40 65 49 74 60 74C71 74 80 65 80 54V34" />
          <path d="M60 74V82C60 88 65 92 71 92C77 92 82 88 82 82V74" />
          <circle cx="82" cy="68" r="6" />
          <path d="M36 34H44M76 34H84" />
        </g>
      )}
      {pathway === 'allied' && (
        <g stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="60" r="24" />
          <path d="M60 36V84M36 60H84" strokeOpacity="0.4" />
          <path d="M43 60L51 60L56 47L63 73L68 60L77 60" />
        </g>
      )}
      {pathway === 'core_team' && (
        <g stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="46" r="10" />
          <circle cx="38" cy="56" r="7" />
          <circle cx="82" cy="56" r="7" />
          <path d="M44 82C44 72 51 66 60 66C69 66 76 72 76 82" />
          <path d="M27 82C27 76 32 71 38 71" />
          <path d="M93 82C93 76 88 71 82 71" />
        </g>
      )}
    </svg>
  );
}

/** Private Document Vault & SHA-256 Schematic SVG */
export function VaultSchematicSvg({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 360 220" fill="none" direction="ltr" role="img" aria-label="Private encrypted document vault schematic" className={`h-auto w-full [direction:ltr] ${className}`}>
      <rect x="6" y="6" width="348" height="208" rx="18" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
      {/* Folder Stack */}
      <rect x="40" y="54" width="110" height="114" rx="12" fill="var(--hc-surface-subtle)" stroke="var(--hc-line)" strokeWidth="1.5" />
      <rect x="52" y="42" width="110" height="114" rx="12" fill="var(--hc-surface)" stroke="var(--hc-accent)" strokeWidth="1.8" />
      <line x1="70" y1="74" x2="142" y2="74" stroke="var(--hc-line)" strokeWidth="3" strokeLinecap="round" />
      <line x1="70" y1="90" x2="128" y2="90" stroke="var(--hc-line)" strokeWidth="3" strokeLinecap="round" />
      <line x1="70" y1="106" x2="136" y2="106" stroke="var(--hc-line)" strokeWidth="3" strokeLinecap="round" />
      <rect x="70" y="122" width="60" height="16" rx="4" fill="var(--hc-accent-soft)" />
      <text x="100" y="133" textAnchor="middle" fill="var(--hc-accent)" fontSize="9" fontFamily="IBM Plex Mono, monospace" fontWeight="600">SHA-256</text>

      {/* Connector flow */}
      <path d="M166 100H214" stroke="var(--hc-accent)" strokeWidth="2" strokeDasharray="5 4" className="hc-svg-dash" />
      <path d="M206 94L214 100L206 106" stroke="var(--hc-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Vault Lock Shield */}
      <g className="hc-svg-float">
        <rect x="220" y="56" width="102" height="96" rx="16" fill="var(--hc-accent-soft)" stroke="var(--hc-accent)" strokeWidth="1.6" />
        <path d="M257 98V88C257 80.268 263.268 74 271 74C278.732 74 285 80.268 285 88V98" stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" />
        <rect x="249" y="96" width="44" height="36" rx="8" fill="var(--hc-accent)" />
        <circle cx="271" cy="112" r="4" fill="var(--hc-accent-ink)" />
        <path d="M271 116V122" stroke="var(--hc-accent-ink)" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <text x="40" y="192" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        PRIVATE BUCKET · SIGNED 300s URL · LOGGED ACCESS
      </text>
    </svg>
  );
}

/** Human Governance & No-Auto-Approval Schematic SVG */
export function GovernanceSvg({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 360 220" fill="none" direction="ltr" role="img" aria-label="Human accountability review diagram" className={`h-auto w-full [direction:ltr] ${className}`}>
      <rect x="6" y="6" width="348" height="208" rx="18" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
      {/* 3 Pillars */}
      {[
        { x: 40, label: 'APPLICANT', sub: 'Submits' },
        { x: 136, label: 'REVIEWER', sub: 'Checks' },
        { x: 232, label: 'AUDITOR', sub: 'Logs' },
      ].map((col, idx) => (
        <g key={col.label}>
          <rect
            x={col.x}
            y="46"
            width="86"
            height="108"
            rx="14"
            fill={idx === 1 ? 'var(--hc-accent-soft)' : 'var(--hc-surface-subtle)'}
            stroke={idx === 1 ? 'var(--hc-accent)' : 'var(--hc-line)'}
            strokeWidth="1.5"
          />
          <circle cx={col.x + 43} cy="80" r="14" fill="var(--hc-surface)" stroke={idx === 1 ? 'var(--hc-accent)' : 'var(--hc-schematic)'} strokeWidth="2" />
          <path
            d={`M${col.x + 28} 112 C${col.x + 28} 102 ${col.x + 58} 102 ${col.x + 58} 112`}
            stroke={idx === 1 ? 'var(--hc-accent)' : 'var(--hc-schematic)'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text x={col.x + 43} y="132" textAnchor="middle" fill="var(--hc-ink)" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {col.label}
          </text>
          <text x={col.x + 43} y="145" textAnchor="middle" fill="var(--hc-ink-muted)" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            {col.sub}
          </text>
        </g>
      ))}
      <path d="M126 98H136M222 98H232" stroke="var(--hc-accent)" strokeWidth="2" strokeLinecap="round" />
      <text x="40" y="186" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        SEPARATION OF DUTIES · NO SELF-REVIEW PERMITTED
      </text>
    </svg>
  );
}

/** Islamabad & Rawalpindi Twin-Cities Coordinate Schematic SVG */
export function TwinCitiesMapSvg({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 380 220" fill="none" direction="ltr" role="img" aria-label="Islamabad and Rawalpindi launch region schematic" className={`h-auto w-full [direction:ltr] ${className}`}>
      <rect x="6" y="6" width="368" height="208" rx="18" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
      {/* Topographic ridge lines */}
      <path d="M22 72C96 34 160 88 232 52C282 28 320 60 358 42" stroke="var(--hc-line)" strokeWidth="1.5" />
      <path d="M22 92C96 58 176 112 248 74C294 50 326 84 358 68" stroke="var(--hc-line)" strokeWidth="1.2" strokeDasharray="4 5" />
      {/* Sector Grid */}
      <g stroke="var(--hc-line)" strokeWidth="1" opacity="0.8">
        <line x1="70" y1="98" x2="290" y2="98" />
        <line x1="70" y1="126" x2="290" y2="126" />
        <line x1="70" y1="154" x2="290" y2="154" />
        <line x1="120" y1="78" x2="120" y2="170" />
        <line x1="180" y1="78" x2="180" y2="170" />
        <line x1="240" y1="78" x2="240" y2="170" />
      </g>
      {/* Link corridor */}
      <path d="M144 108L232 146" stroke="var(--hc-accent)" strokeWidth="2.5" strokeDasharray="6 5" className="hc-svg-dash" />
      {/* Islamabad Pin */}
      <circle cx="144" cy="108" r="14" fill="var(--hc-accent-soft)" className="hc-svg-ring" />
      <circle cx="144" cy="108" r="6" fill="var(--hc-accent)" />
      <text x="144" y="88" textAnchor="middle" fill="var(--hc-ink)" fontSize="11.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
        Islamabad
      </text>
      {/* Rawalpindi Pin */}
      <circle cx="232" cy="146" r="14" fill="var(--hc-brass-soft)" className="hc-svg-ring" />
      <circle cx="232" cy="146" r="6" fill="var(--hc-brass)" />
      <text x="232" y="176" textAnchor="middle" fill="var(--hc-ink)" fontSize="11.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
        Rawalpindi
      </text>
      <text x="28" y="196" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        33.68° N, 73.04° E · WORKFORCE LAUNCH REGION
      </text>
    </svg>
  );
}

/** Restricted / Locked Console SVG */
export function LockedShieldSvg({ className = 'h-28 w-28' }: SvgProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true" className={className}>
      <circle cx="70" cy="70" r="56" fill="var(--hc-surface-subtle)" stroke="var(--hc-line)" strokeWidth="1.5" />
      <circle cx="70" cy="70" r="42" stroke="var(--hc-accent)" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="5 5" className="hc-svg-spin" />
      <path d="M52 66V54C52 44.059 60.059 36 70 36C79.941 36 88 44.059 88 54V66" stroke="var(--hc-accent)" strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="64" width="52" height="42" rx="10" fill="var(--hc-accent)" />
      <circle cx="70" cy="82" r="5" fill="var(--hc-accent-ink)" />
      <path d="M70 87V94" stroke="var(--hc-accent-ink)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Empty State SVG (search / queue / notifications) */
export function EmptyStateSvg({ className = 'h-24 w-24' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <rect x="14" y="20" width="92" height="80" rx="16" fill="var(--hc-surface-subtle)" stroke="var(--hc-line)" strokeWidth="1.5" />
      <rect x="28" y="38" width="44" height="8" rx="4" fill="var(--hc-line)" />
      <rect x="28" y="54" width="64" height="8" rx="4" fill="var(--hc-line)" />
      <rect x="28" y="70" width="32" height="8" rx="4" fill="var(--hc-line)" />
      <circle cx="82" cy="74" r="16" fill="var(--hc-surface)" stroke="var(--hc-accent)" strokeWidth="2.5" />
      <path d="M94 86L103 95" stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** 404 Wayfinding Compass SVG */
export function LostCompassSvg({ className = 'h-32 w-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden="true" className={className}>
      <circle cx="80" cy="80" r="62" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.8" />
      <circle cx="80" cy="80" r="46" stroke="var(--hc-accent)" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 6" className="hc-svg-spin" />
      <polygon points="80,44 90,80 80,116 70,80" fill="var(--hc-accent-soft)" stroke="var(--hc-accent)" strokeWidth="2" />
      <polygon points="80,44 90,80 70,80" fill="var(--hc-accent)" />
      <circle cx="80" cy="80" r="5" fill="var(--hc-surface)" stroke="var(--hc-ink)" strokeWidth="2" />
      <text x="80" y="31" textAnchor="middle" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">N</text>
    </svg>
  );
}

/** Success Checkmark Animated SVG */
export function SuccessSealSvg({ className = 'h-16 w-16' }: SvgProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <circle cx="40" cy="40" r="34" fill="var(--hc-ok-soft)" stroke="var(--hc-ok)" strokeWidth="2" />
      <path d="M26 41L36 51L55 30" stroke="var(--hc-ok)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pending / Under Review Timeline SVG */
export function PendingTimelineSvg({ className = 'h-14 w-14' }: SvgProps) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <circle cx="36" cy="36" r="30" fill="var(--hc-brass-soft)" stroke="var(--hc-brass)" strokeWidth="2" />
      <path d="M36 22V36L46 42" stroke="var(--hc-brass)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Interactive Video Briefing Frame SVG (Student Pathway) */
export function VideoBriefingSvg({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 320 180" fill="none" direction="ltr" role="img" aria-label="One minute student introduction video guide" className={`h-auto w-full [direction:ltr] ${className}`}>
      <rect x="4" y="4" width="312" height="172" rx="14" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
      <rect x="18" y="18" width="284" height="120" rx="10" fill="var(--hc-accent-soft)" />
      <circle cx="160" cy="78" r="24" fill="var(--hc-accent)" className="hc-svg-ring" />
      <polygon points="154,67 174,78 154,89" fill="var(--hc-accent-ink)" />
      <rect x="18" y="150" width="220" height="8" rx="4" fill="var(--hc-surface-subtle)" />
      <rect x="18" y="150" width="96" height="8" rx="4" fill="var(--hc-accent)" />
      <text x="252" y="158" fill="var(--hc-ink-muted)" fontSize="10" fontFamily="IBM Plex Mono, monospace">00:60</text>
    </svg>
  );
}

/** Confidential Reporting Shield SVG */
export function ConfidentialSvg({ className = 'h-16 w-16' }: SvgProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <path d="M40 10L64 20V38C64 53 53.5 64 40 70C26.5 64 16 53 16 38V20L40 10Z" fill="var(--hc-accent-soft)" stroke="var(--hc-accent)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 39L37 44L49 32" stroke="var(--hc-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Auth Portal Schematic Panel SVG */
export function AuthSchematicSvg({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 360 150" fill="none" direction="ltr" role="img" aria-label="Account verification sequence" className={`h-auto w-full [direction:ltr] ${className}`}>
      <rect x="4" y="4" width="352" height="142" rx="14" fill="var(--hc-surface)" stroke="var(--hc-line)" strokeWidth="1.5" />
      {[
        { x: 46, n: '01', label: 'Account' },
        { x: 180, n: '02', label: 'OTP Code' },
        { x: 314, n: '03', label: 'Workspace' },
      ].map((step, i) => (
        <g key={step.n}>
          {i < 2 && (
            <line
              x1={step.x + 28}
              y1="62"
              x2={step.x + 106}
              y2="62"
              stroke="var(--hc-accent)"
              strokeWidth="1.8"
              strokeDasharray="5 5"
              className="hc-svg-dash"
            />
          )}
          <circle
            cx={step.x}
            cy="62"
            r="22"
            fill={i === 0 ? 'var(--hc-accent)' : 'var(--hc-accent-soft)'}
            stroke="var(--hc-accent)"
            strokeWidth="1.5"
          />
          <text
            x={step.x}
            y="67"
            textAnchor="middle"
            fill={i === 0 ? 'var(--hc-accent-ink)' : 'var(--hc-accent)'}
            fontSize="12"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            {step.n}
          </text>
          <text
            x={step.x}
            y="112"
            textAnchor="middle"
            fill="var(--hc-ink)"
            fontSize="12"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
          >
            {step.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
