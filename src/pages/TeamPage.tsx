import { UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { GovernanceSvg } from '../components/SvgArtwork';

export function TeamPage() {
  const { copy, lang } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: copy.nav.about, to: '/about' },
          { label: copy.nav.team },
        ]}
        contextLine={copy.team.kicker}
        title={copy.team.title}
        purpose={copy.team.intro}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-6 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--hc-accent-soft)] text-[var(--hc-accent)]">
              <UserCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">{copy.team.founderRole}</p>
              <h2 className="font-display text-2xl font-bold text-[var(--hc-ink)]">{copy.team.founderName}</h2>
              <p className="pt-1 text-sm leading-relaxed text-[var(--hc-ink-muted)]">{copy.team.founderNote}</p>
            </div>
          </div>

          <div className="border-t border-[var(--hc-line)] pt-6">
            <h3 className="mb-4 font-display text-lg font-bold text-[var(--hc-ink)]">{copy.team.governanceTitle}</h3>
            <div className="space-y-3">
              {copy.team.governanceItems.map((role, idx) => (
                <div key={role.title} className="rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-4">
                  <p className="font-display text-sm font-bold text-[var(--hc-ink)]">
                    <span className="me-2 font-mono text-xs text-[var(--hc-accent)]">0{idx + 1}</span>
                    {role.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--hc-ink-muted)]">{role.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-4 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-5">
          <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">
            {lang === 'ur' ? 'انسانی ذمہ داری کا اصول' : 'Zero auto-approval'}
          </p>
          <GovernanceSvg />
          <p className="text-xs leading-relaxed text-[var(--hc-ink-muted)]">{copy.team.publishingNotice}</p>
        </aside>
      </div>

      <NextStepBar
        backTo="/about"
        backLabel={lang === 'ur' ? 'واپس مشن پر' : 'Back to About'}
        nextEyebrow={lang === 'ur' ? 'اگلا صفحہ' : 'Next step'}
        nextTitle={lang === 'ur' ? 'خاندانوں کے لیے اہم وضاحت پڑھیں' : 'Review the non-booking notice for families'}
        nextTo="/families"
        nextLabel={lang === 'ur' ? 'خاندانوں کا صفحہ' : 'For Families'}
      />
    </div>
  );
}
