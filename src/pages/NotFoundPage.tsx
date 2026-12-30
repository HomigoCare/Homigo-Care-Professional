import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LostCompassSvg } from '../components/SvgArtwork';

export function NotFoundPage() {
  const { copy, dir, lang } = useApp();
  const arrow = dir === 'rtl' ? 'rotate-180' : '';

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <LostCompassSvg className="mb-6 h-32 w-32" />
      <p className="font-mono text-xs font-semibold text-[var(--hc-accent)]">404 · PAGE NOT FOUND</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[var(--hc-ink)]">{copy.notFound.title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-[var(--hc-ink-muted)]">{copy.notFound.body}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--hc-accent)] px-5 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)]"
        >
          <span>{copy.notFound.backHome}</span>
          <ArrowRight className={`h-4 w-4 ${arrow}`} aria-hidden="true" />
        </Link>
        <Link
          to="/portal"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] px-5 text-sm font-semibold text-[var(--hc-ink)] hover:border-[var(--hc-accent)]"
        >
          {lang === 'ur' ? 'ممبر پورٹل کھولیں' : 'Open Member Portal'}
        </Link>
      </div>
    </div>
  );
}
