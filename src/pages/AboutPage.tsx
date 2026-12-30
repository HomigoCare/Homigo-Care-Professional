import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { GovernanceSvg, TwinCitiesMapSvg } from '../components/SvgArtwork';
import { BrandMark } from '../components/BrandMark';

export function AboutPage() {
  const { copy, lang } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: copy.nav.about },
        ]}
        contextLine={copy.about.kicker}
        title={copy.about.title}
        purpose={copy.about.intro}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7 sm:p-8">
          <div className="border-b border-[var(--hc-line)] pb-4">
            <BrandMark compact />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">{copy.about.problemTitle}</p>
            <p className="text-base leading-relaxed text-[var(--hc-ink)]">{copy.about.problemBody}</p>
          </div>
          <div className="rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-5">
            <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">{copy.about.missionTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--hc-ink-muted)]">{copy.about.missionBody}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-5">
          <p className="mb-3 font-mono text-[11px] text-[var(--hc-accent)]">
            {lang === 'ur' ? 'انسانی تصدیق کا ڈھانچہ' : 'Accountability model'}
          </p>
          <GovernanceSvg />
        </div>
      </div>

      {/* Now vs Later scope clarity */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6">
          <p className="font-mono text-[11px] font-semibold text-[var(--hc-ok)]">{copy.about.nowLabel}</p>
          <h2 className="mt-1 font-display text-xl font-bold text-[var(--hc-ink)]">{copy.about.nowTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">
            {copy.about.nowItems.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hc-ok)]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6">
          <p className="font-mono text-[11px] font-semibold text-[var(--hc-brass)]">{copy.about.laterLabel}</p>
          <h2 className="mt-1 font-display text-xl font-bold text-[var(--hc-ink)]">{copy.about.laterTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">
            {copy.about.laterItems.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hc-brass)]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <StatusNotice tone="info" title={copy.about.principlesTitle}>
            <ul className="mt-2 space-y-1.5 text-sm">
              {copy.about.principles.map((item, idx) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--hc-accent)]">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </StatusNotice>
        </div>
        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-5 lg:col-span-5">
          <TwinCitiesMapSvg />
        </div>
      </section>

      <NextStepBar
        backTo="/"
        backLabel={lang === 'ur' ? 'واپس ہوم پر' : 'Back to Home'}
        nextEyebrow={lang === 'ur' ? 'اگلا صفحہ' : 'Next step'}
        nextTitle={lang === 'ur' ? 'قیادت اور گورننس رولز دیکھیں' : 'Meet the approved founder & governance plan'}
        nextTo="/team"
        nextLabel={lang === 'ur' ? 'ٹیم دیکھیں' : 'View Team'}
      />
    </div>
  );
}
