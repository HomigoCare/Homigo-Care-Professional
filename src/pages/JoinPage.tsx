import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PathwayItem } from '../content/siteContent';
import { StatusNotice } from '../components/StatusNotice';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { PathwaySvg, VideoBriefingSvg } from '../components/SvgArtwork';

export function JoinPage() {
  const { copy, dir, lang } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const arrow = dir === 'rtl' ? 'rotate-180' : '';

  const paramTrack = searchParams.get('track') as PathwayItem['id'] | null;
  const validIds = copy.join.pathways.map((p) => p.id);
  const initialId: PathwayItem['id'] = paramTrack && validIds.includes(paramTrack) ? paramTrack : 'student';
  const [activeId, setActiveId] = useState<PathwayItem['id']>(initialId);

  useEffect(() => {
    if (paramTrack && validIds.includes(paramTrack)) {
      setActiveId(paramTrack);
    }
  }, [paramTrack]); // eslint-disable-line react-hooks/exhaustive-deps

  const active = copy.join.pathways.find((p) => p.id === activeId) ?? copy.join.pathways[0];

  function selectTrack(id: PathwayItem['id']) {
    setActiveId(id);
    setSearchParams({ track: id }, { replace: true });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: copy.nav.join },
          { label: active.title },
        ]}
        contextLine={lang === 'ur' ? 'مرحلہ 1 از 5 · کیٹیگری کا انتخاب' : 'Step 1 of 5 · Choose Pathway'}
        title={copy.join.title}
        purpose={copy.join.intro}
      />

      <div
        role="tablist"
        aria-label={copy.join.title}
        className="mb-8 flex gap-1.5 overflow-x-auto rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface-subtle)] p-1.5"
      >
        {copy.join.pathways.map((item) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectTrack(item.id)}
              className={`min-h-[44px] flex-1 shrink-0 whitespace-nowrap rounded-xl px-4 text-sm font-semibold transition-colors ${
                selected
                  ? 'bg-[var(--hc-surface)] text-[var(--hc-accent)] shadow-sm'
                  : 'text-[var(--hc-ink-muted)] hover:text-[var(--hc-ink)]'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <section role="tabpanel" className="rounded-3xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <PathwaySvg pathway={active.id} className="h-24 w-24 shrink-0" />
              <div className="space-y-2">
                <p className="font-mono text-xs font-medium text-[var(--hc-accent)]">
                  {active.statusLabel}
                </p>
                <h2 className="font-display text-2xl font-bold text-[var(--hc-ink)] sm:text-3xl">{active.title}</h2>
                <p className="text-sm leading-relaxed text-[var(--hc-ink-muted)] sm:text-[15px]">{active.subtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[var(--hc-line)] pt-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-[var(--hc-ink)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--hc-accent)]" aria-hidden="true" />
                  <span>{lang === 'ur' ? 'کون اہل ہے' : 'Who this track is for'}</span>
                </h3>
                <p className="text-sm leading-relaxed text-[var(--hc-ink-muted)]">{active.audience}</p>
              </div>

              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-[var(--hc-ink)]">
                  <FileText className="h-4 w-4 text-[var(--hc-accent)]" aria-hidden="true" />
                  <span>{copy.join.requirementsHeading}</span>
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">
                  {active.requirements.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hc-brass)]" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-6 lg:col-span-4">
            <div className="space-y-3">
              {active.id === 'student' ? (
                <div className="space-y-2">
                  <VideoBriefingSvg />
                  <p className="text-xs leading-relaxed text-[var(--hc-ink-muted)]">
                    {lang === 'ur'
                      ? 'طلبہ سے درخواست کے وقت مختصر 1 منٹ کی تعارفی ویڈیو لی جا سکتی ہے۔'
                      : 'Students may record a brief 1-minute introduction clip inside the secure portal once live.'}
                  </p>
                </div>
              ) : null}

              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[var(--hc-ink)]">
                <Info className="h-4 w-4 text-[var(--hc-accent)]" aria-hidden="true" />
                <span>{copy.join.assessmentHeading}</span>
              </h3>
              <p className="text-sm leading-relaxed text-[var(--hc-ink-muted)]">{active.assessmentNote}</p>
            </div>

            <div className="space-y-2.5 border-t border-[var(--hc-line)] pt-5">
              <Link
                to="/auth?mode=signup"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--hc-accent)] px-4 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)]"
              >
                <span>{lang === 'ur' ? 'یہ راستہ شروع کریں' : 'Start this pathway'}</span>
                <ArrowRight className={`h-4 w-4 ${arrow}`} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] px-4 text-xs font-semibold text-[var(--hc-ink)] hover:border-[var(--hc-accent)]"
              >
                {copy.join.startInterestCta}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <div className="mt-8">
        <StatusNotice tone="warning" title={copy.join.kicker}>
          <p>{copy.join.internalNotice}</p>
        </StatusNotice>
      </div>

      <NextStepBar
        backTo="/"
        backLabel={lang === 'ur' ? 'واپس ہوم پر' : 'Back to Home'}
        nextEyebrow={lang === 'ur' ? 'مرحلہ 2 از 5 · اکاؤنٹ' : 'Step 2 of 5 · Account'}
        nextTitle={lang === 'ur' ? 'اکاؤنٹ بنائیں یا ڈرافٹ پورٹل کھولیں' : 'Create your account or draft your profile right away'}
        nextTo="/portal/profile"
        nextLabel={lang === 'ur' ? 'پروفائل شروع کریں' : 'Continue to Profile'}
      />
    </div>
  );
}
