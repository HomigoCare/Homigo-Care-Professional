import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { VaultSchematicSvg } from '../components/SvgArtwork';

export function PoliciesPage() {
  const { copy, lang, cookieAnalytics, setCookieAnalytics } = useApp();
  const { slug } = useParams();
  const [cookieStatus, setCookieStatus] = useState<'idle' | 'saved' | 'not_configured' | 'error'>('idle');

  const active = copy.policies.items.find((i) => i.slug === slug) ?? copy.policies.items[0];

  async function handleToggleCookie() {
    const res = await setCookieAnalytics(!cookieAnalytics);
    setCookieStatus(res);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: copy.policies.title, to: '/policies' },
          { label: active.title },
        ]}
        contextLine={copy.policies.kicker}
        title={active.title}
        purpose={active.summary}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-4">
          <nav aria-label={copy.policies.title} className="space-y-1 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-3">
            {copy.policies.items.map((item) => {
              const selected = item.slug === active.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/policies/${item.slug}`}
                  className={`flex min-h-[42px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    selected
                      ? 'bg-[var(--hc-accent-soft)] font-semibold text-[var(--hc-accent)]'
                      : 'text-[var(--hc-ink-muted)] hover:bg-[var(--hc-surface-subtle)] hover:text-[var(--hc-ink)]'
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-4">
            <VaultSchematicSvg />
          </div>
        </aside>

        <article className="space-y-6 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-8 sm:p-8">
          <StatusNotice tone="warning" title={copy.policies.kicker}>
            <p>{copy.policies.draftNotice}</p>
          </StatusNotice>

          <div className="space-y-5">
            {active.sections.map((section, idx) => (
              <div key={section.heading} className="border-b border-[var(--hc-line)] pb-5 last:border-b-0">
                <h2 className="font-display text-base font-bold text-[var(--hc-ink)]">
                  <span className="me-2 font-mono text-xs text-[var(--hc-accent)] tabular-nums">0{idx + 1}</span>
                  {section.heading}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">{section.body}</p>
              </div>
            ))}
          </div>

          {active.slug === 'cookies' ? (
            <div className="flex flex-col gap-4 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-display text-sm font-bold text-[var(--hc-ink)]">{copy.policies.cookieAnalyticsLabel}</p>
                <p className="text-xs text-[var(--hc-ink-muted)]">{copy.policies.cookieAnalyticsHelp}</p>
                {cookieStatus === 'saved' ? <p className="text-xs text-[var(--hc-ok)]">{copy.policies.cookieSavedNote}</p> : null}
                {cookieStatus === 'not_configured' ? (
                  <p className="text-xs text-[var(--hc-brass)]">
                    {lang === 'ur' ? 'مقامی طور پر محفوظ؛ ڈیٹا بیس ٹیبل سیٹ اپ باقی۔' : 'Saved locally; DB consent log pending SQL 002.'}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={cookieAnalytics}
                onClick={handleToggleCookie}
                className={`min-h-[40px] shrink-0 rounded-xl px-4 text-xs font-semibold ${
                  cookieAnalytics
                    ? 'bg-[var(--hc-accent)] text-[var(--hc-accent-ink)]'
                    : 'border border-[var(--hc-line)] bg-[var(--hc-surface)] text-[var(--hc-ink)]'
                }`}
              >
                {cookieAnalytics ? (lang === 'ur' ? 'بند کریں' : 'Turn off') : lang === 'ur' ? 'آن کریں' : 'Enable optional'}
              </button>
            </div>
          ) : null}
        </article>
      </div>

      <NextStepBar
        backTo="/"
        backLabel={lang === 'ur' ? 'واپس ہوم پر' : 'Back to Home'}
        nextEyebrow={lang === 'ur' ? 'اپنی سیٹنگز دیکھیں' : 'Workspace privacy'}
        nextTitle={lang === 'ur' ? 'اپنا ڈیٹا ایکسپورٹ یا حذف درخواست دیکھیں' : 'Manage your personal data & consent inside Portal'}
        nextTo="/portal/privacy"
        nextLabel={lang === 'ur' ? 'پرائیویسی اور ڈیٹا' : 'Open Privacy Center'}
      />
    </div>
  );
}
