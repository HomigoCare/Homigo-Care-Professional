import { AlertCircle, CheckCircle2, Info, ShieldAlert, WifiOff } from 'lucide-react';
import type { ReactNode } from 'react';

export type NoticeTone = 'info' | 'warning' | 'error' | 'success' | 'offline';

interface StatusNoticeProps {
  tone: NoticeTone;
  title?: string;
  children: ReactNode;
  className?: string;
  role?: 'status' | 'alert';
}

const TONE_STYLES: Record<NoticeTone, { box: string; iconColor: string }> = {
  info: {
    box: 'border-[var(--hc-accent)]/25 bg-[var(--hc-accent-soft)] text-[var(--hc-ink)]',
    iconColor: 'text-[var(--hc-accent)]',
  },
  warning: {
    box: 'border-[var(--hc-brass)]/35 bg-[var(--hc-brass-soft)] text-[var(--hc-ink)]',
    iconColor: 'text-[var(--hc-brass)]',
  },
  error: {
    box: 'border-[var(--hc-err)]/35 bg-[var(--hc-err-soft)] text-[var(--hc-ink)]',
    iconColor: 'text-[var(--hc-err)]',
  },
  success: {
    box: 'border-[var(--hc-ok)]/35 bg-[var(--hc-ok-soft)] text-[var(--hc-ink)]',
    iconColor: 'text-[var(--hc-ok)]',
  },
  offline: {
    box: 'border-[var(--hc-line)] bg-[var(--hc-surface-subtle)] text-[var(--hc-ink)]',
    iconColor: 'text-[var(--hc-ink-muted)]',
  },
};

export function StatusNotice({ tone, title, children, className = '', role }: StatusNoticeProps) {
  const style = TONE_STYLES[tone];
  const resolvedRole = role ?? (tone === 'error' ? 'alert' : 'status');

  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'error'
        ? AlertCircle
        : tone === 'warning'
          ? ShieldAlert
          : tone === 'offline'
            ? WifiOff
            : Info;

  return (
    <div
      role={resolvedRole}
      className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${style.box} ${className}`}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1">
        {title ? <p className="font-semibold leading-snug text-[var(--hc-ink)]">{title}</p> : null}
        <div className="leading-relaxed text-[var(--hc-ink-muted)]">{children}</div>
      </div>
    </div>
  );
}
