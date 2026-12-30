import { useState, type FormEvent } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { submitEnquiry } from '../lib/enquiries';
import { validateFamilyInterest, type ValidationErrors } from '../lib/validation';
import { TextField } from '../components/FormField';
import { StatusNotice } from '../components/StatusNotice';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { PendingTimelineSvg, SuccessSealSvg, TwinCitiesMapSvg } from '../components/SvgArtwork';

export function FamiliesPage() {
  const { copy, lang } = useApp();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [state, setState] = useState<'idle' | 'submitting' | 'ok' | 'setup' | 'error' | 'offline'>('idle');
  const [refCode, setRefCode] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const check = validateFamilyInterest({ name, contact, consent, website });
    if (check.isBot) return;
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    setState('submitting');
    const result = await submitEnquiry(
      { name, contact, kind: 'family_interest', message: '', consent, website },
      lang,
    );
    if (result.status === 'ok') {
      setRefCode(result.reference);
      setState('ok');
      setName('');
      setContact('');
      setConsent(false);
    } else if (result.status === 'not_configured') {
      setState('setup');
    } else if (result.status === 'offline') {
      setState('offline');
    } else {
      setState('error');
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: copy.nav.families },
        ]}
        contextLine={copy.families.kicker}
        title={copy.families.title}
        purpose={copy.families.subtitle}
      />

      <StatusNotice tone="warning" title={copy.families.kicker} className="mb-8">
        <p>{copy.families.disclaimer}</p>
      </StatusNotice>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6">
            <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-[var(--hc-ink)]">
              <ShieldAlert className="h-5 w-5 text-[var(--hc-brass)]" aria-hidden="true" />
              <span>{copy.families.plannedListTitle}</span>
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--hc-ink-muted)]">
              {copy.families.plannedItems.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hc-accent)]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-5">
            <TwinCitiesMapSvg />
          </div>
        </div>

        <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[var(--hc-ink)]">{copy.families.formTitle}</h2>

          {state === 'ok' ? (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-[var(--hc-ok)]/30 bg-[var(--hc-ok-soft)] p-6 text-center">
              <SuccessSealSvg />
              <p className="font-display text-lg font-bold text-[var(--hc-ink)]">{copy.contact.receivedTitle}</p>
              <p className="text-sm text-[var(--hc-ink-muted)]">{copy.contact.receivedBody}</p>
              {refCode ? <p className="font-mono text-xs font-semibold text-[var(--hc-ok)]">{refCode}</p> : null}
            </div>
          ) : state === 'setup' ? (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-[var(--hc-brass)]/35 bg-[var(--hc-brass-soft)] p-6 text-center">
              <PendingTimelineSvg />
              <p className="text-sm text-[var(--hc-ink)]">{copy.contact.setupBannerBody}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {state === 'offline' ? <StatusNotice tone="offline">{copy.contact.offlineBanner}</StatusNotice> : null}
              {state === 'error' ? <StatusNotice tone="error">{copy.contact.errorBanner}</StatusNotice> : null}

              <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />

              <TextField
                id="fam-name"
                label={copy.families.nameLabel}
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name ? copy.contact.errors[errors.name as keyof typeof copy.contact.errors] : undefined}
                required
              />
              <TextField
                id="fam-contact"
                label={copy.families.contactLabel}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                error={errors.contact ? copy.contact.errors[errors.contact as keyof typeof copy.contact.errors] : undefined}
                required
              />

              <label className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--hc-accent)]" />
                <span>{copy.families.consentLabel}</span>
              </label>
              {errors.consent ? (
                <p role="alert" className="text-xs font-medium text-[var(--hc-err)]">{copy.contact.errors.consent_required}</p>
              ) : null}

              <button
                type="submit"
                disabled={state === 'submitting'}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)] disabled:opacity-60"
              >
                {state === 'submitting' ? copy.contact.submittingLabel : copy.families.submitLabel}
              </button>
            </form>
          )}
        </section>
      </div>

      <NextStepBar
        backTo="/team"
        backLabel={lang === 'ur' ? 'واپس ٹیم پر' : 'Back to Team'}
        nextEyebrow={lang === 'ur' ? 'کوئی سوال؟' : 'Have a question?'}
        nextTitle={lang === 'ur' ? 'تلاش کے قابل FAQ اور رابطہ فارم کھولیں' : 'Visit Support, FAQ & Confidential Reporting'}
        nextTo="/contact"
        nextLabel={lang === 'ur' ? 'رابطہ صفحہ' : 'Go to Contact'}
      />
    </div>
  );
}
