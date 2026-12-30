import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageContextHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  contextLine?: string;
  title: string;
  purpose: string;
  actions?: ReactNode;
  compact?: boolean;
}

/** Crisp top context strip so every page clearly answers: Where am I? What is this page for? */
export function PageContextHeader({
  breadcrumbs,
  contextLine,
  title,
  purpose,
  actions,
  compact = false,
}: PageContextHeaderProps) {
  const { dir } = useApp();
  const sepClass = dir === 'rtl' ? 'rotate-180' : '';

  return (
    <div className={`border-b border-[var(--hc-line)] ${compact ? 'pb-5 mb-6' : 'pb-7 mb-8'}`}>
      <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[var(--hc-ink-muted)]">
        {breadcrumbs.map((crumb, idx) => (
          <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 ? <ChevronRight className={`h-3.5 w-3.5 opacity-60 ${sepClass}`} aria-hidden="true" /> : null}
            {crumb.to ? (
              <Link to={crumb.to} className="hover:text-[var(--hc-accent)] hover:underline whitespace-nowrap">
                {crumb.label}
              </Link>
            ) : (
              <span className="font-medium text-[var(--hc-ink)] whitespace-nowrap">{crumb.label}</span>
            )}
          </span>
        ))}
        {contextLine ? (
          <>
            <span aria-hidden="true" className="mx-1 opacity-40">·</span>
            <span className="font-mono text-[11px] text-[var(--hc-accent)] whitespace-nowrap">{contextLine}</span>
          </>
        ) : null}
      </nav>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-2">
          <h1
            className={`font-display font-bold tracking-[-0.025em] text-[var(--hc-ink)] ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl lg:text-[42px] lg:leading-[1.12]'
            }`}
          >
            {title}
          </h1>
          <p className="text-[15px] leading-relaxed text-[var(--hc-ink-muted)]">{purpose}</p>
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div> : null}
      </div>
    </div>
  );
}

interface NextStepBarProps {
  backTo?: string;
  backLabel?: string;
  nextEyebrow: string;
  nextTitle: string;
  nextTo: string;
  nextLabel: string;
}

/** Explicit footer wayfinding bar so the user always knows what comes next. */
export function NextStepBar({
  backTo,
  backLabel,
  nextEyebrow,
  nextTitle,
  nextTo,
  nextLabel,
}: NextStepBarProps) {
  const { dir } = useApp();
  const forwardArrow = dir === 'rtl' ? 'rotate-180' : '';
  const backArrow = dir === 'rtl' ? 'rotate-180' : '';

  return (
    <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        {backTo && backLabel ? (
          <Link
            to={backTo}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--hc-ink-muted)] hover:text-[var(--hc-accent)] hover:underline"
          >
            <ArrowLeft className={`h-3.5 w-3.5 ${backArrow}`} aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        ) : null}
        <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">{nextEyebrow}</p>
        <p className="font-display text-lg font-bold text-[var(--hc-ink)]">{nextTitle}</p>
      </div>
      <Link
        to={nextTo}
        className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--hc-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--hc-accent-ink)] transition-colors hover:bg-[var(--hc-accent-hover)] whitespace-nowrap"
      >
        <span>{nextLabel}</span>
        <ArrowRight className={`h-4 w-4 ${forwardArrow}`} aria-hidden="true" />
      </Link>
    </div>
  );
}
