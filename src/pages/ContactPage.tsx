import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { submitEnquiry } from '../lib/enquiries';
import { ALLOWED_ENQUIRY_KINDS, filterFaqs, validateEnquiry, type EnquiryKind, type ValidationErrors } from '../lib/validation';
import { SelectField, TextareaField, TextField } from '../components/FormField';
import { StatusNotice } from '../components/StatusNotice';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { ConfidentialSvg, EmptyStateSvg, PendingTimelineSvg, SuccessSealSvg } from '../components/SvgArtwork';

export function ContactPage() {
  const { copy, lang } = useApp();

  const [faqQuery, setFaqQuery] = useState('');
  const [kind, setKind] = useState<EnquiryKind>('general');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [state, setState] = useState<'idle' | 'submitting' | 'ok' | 'setup' | 'error' | 'offline'>('idle');
  const [refCode, setRefCode] = useState('');
  const [copied, setCopied] = useState(false);

  const isConfidential = kind === 'confidential';

  const filteredFaqs = useMemo(
    () => filterFaqs(copy.contact.faqs, faqQuery),
    [faqQuery, copy.contact.faqs],
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const check = validateEnquiry({ name, contact, kind, message, consent, website });
    if (check.isBot) return;
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    setState('submitting');
    const result = await submitEnquiry({ name, contact, kind, message, consent, website }, lang);
    if (result.status === 'ok') {
      setRefCode(result.reference);
      setState('ok');
      setName('');
      setContact('');
      setMessage('');
      setConsent(false);
    } else if (result.status === 'not_configured') {
      setState('setup');
    } else if (result.status === 'offline') {
      setState('offline');
    } else {
      setState('error');
    }
  }

  async function copyRef() {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard denials.
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: copy.nav.contact },
        ]}
        contextLine={copy.contact.kicker}
        title={copy.contact.title}
        purpose={copy.contact.intro}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="space-y-5 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-[var(--hc-ink)]">{copy.contact.faqTitle}</h2>
          <div className="relative">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--hc-ink-muted)]" aria-hidden="true" />
            <input
              type="search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder={copy.contact.faqSearchPlaceholder}
              aria-label={copy.contact.faqSearchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] ps-10 pe-4 text-sm text-[var(--hc-ink)] placeholder:text-[var(--hc-ink-muted)]/70 focus:border-[var(--hc-accent)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-8 text-center">
              <EmptyStateSvg className="h-20 w-20" />
              <p className="text-sm font-medium text-[var(--hc-ink)]">{copy.contact.faqEmpty}</p>
              <button
                type="button"
                onClick={() => setFaqQuery('')}
                className="text-xs font-semibold text-[var(--hc-accent)] hover:underline"
              >
                {copy.contact.faqClear}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--hc-line)] rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)]">
              {filteredFaqs.map((item) => (
                <details key={item.id} className="group px-5 py-4">
                  <summary className="cursor-pointer list-none font-display text-sm font-semibold text-[var(--hc-ink)] marker:hidden">
                    {item.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">{item.answer}</p>
                </details>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hc-line)] pb-4">
            <h2 className="font-display text-xl font-bold text-[var(--hc-ink)]">{copy.contact.formTitle}</h2>
            <button
              type="button"
              onClick={() => setKind(isConfidential ? 'general' : 'confidential')}
              className={`inline-flex min-h-[36px] items-center rounded-lg border px-3 text-xs font-semibold transition-colors ${
                isConfidential
                  ? 'border-[var(--hc-accent)] bg-[var(--hc-accent-soft)] text-[var(--hc-accent)]'
                  : 'border-[var(--hc-line)] bg-[var(--hc-canvas)] text-[var(--hc-ink)]'
              }`}
            >
              {copy.contact.confidentialBtn}
            </button>
          </div>

          {isConfidential ? (
            <div className="mb-5 flex items-center gap-4 rounded-xl border border-[var(--hc-accent)]/25 bg-[var(--hc-accent-soft)] p-4">
              <ConfidentialSvg className="h-12 w-12 shrink-0" />
              <p className="text-xs leading-relaxed text-[var(--hc-ink)]">{copy.contact.confidentialNotice}</p>
            </div>
          ) : null}

          {state === 'ok' ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--hc-ok)]/30 bg-[var(--hc-ok-soft)] p-8 text-center">
              <SuccessSealSvg />
              <h3 className="font-display text-xl font-bold text-[var(--hc-ink)]">{copy.contact.receivedTitle}</h3>
              <p className="max-w-md text-sm text-[var(--hc-ink-muted)]">{copy.contact.receivedBody}</p>
              {refCode ? (
                <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[var(--hc-ok)]/30 bg-[var(--hc-surface)] px-3.5 py-2">
                  <span className="text-xs text-[var(--hc-ink-muted)]">{copy.contact.receivedRefLabel}</span>
                  <span className="font-mono text-sm font-semibold text-[var(--hc-ok)]">{refCode}</span>
                  <button
                    type="button"
                    onClick={copyRef}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[var(--hc-ink)] hover:bg-[var(--hc-surface-subtle)]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{copied ? (lang === 'ur' ? 'کاپی ہو گیا' : 'Copied') : lang === 'ur' ? 'کاپی کریں' : 'Copy'}</span>
                  </button>
                </div>
              ) : null}
              <button
                type="button"
                onClick={() => setState('idle')}
                className="mt-2 text-xs font-semibold text-[var(--hc-accent)] hover:underline"
              >
                {copy.contact.sendAnother}
              </button>
            </div>
          ) : state === 'setup' ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--hc-brass)]/35 bg-[var(--hc-brass-soft)] p-8 text-center">
              <PendingTimelineSvg />
              <p className="font-display text-base font-bold text-[var(--hc-ink)]">{copy.contact.setupBannerTitle}</p>
              <p className="text-sm text-[var(--hc-ink-muted)]">{copy.contact.setupBannerBody}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {state === 'offline' ? <StatusNotice tone="offline">{copy.contact.offlineBanner}</StatusNotice> : null}
              {state === 'error' ? <StatusNotice tone="error">{copy.contact.errorBanner}</StatusNotice> : null}
              <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />

              <SelectField
                id="contact-kind"
                label={copy.contact.kindLabel}
                value={kind}
                onChange={(e) => setKind(e.target.value as EnquiryKind)}
              >
                {ALLOWED_ENQUIRY_KINDS.map((k) => (
                  <option key={k} value={k}>
                    {copy.contact.kindLabels[k]}
                  </option>
                ))}
              </SelectField>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  id="contact-name"
                  label={copy.contact.nameLabel}
                  hint={copy.contact.nameHint}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  error={errors.name ? copy.contact.errors[errors.name as keyof typeof copy.contact.errors] : undefined}
                />
                <TextField
                  id="contact-email"
                  label={copy.contact.contactLabel}
                  hint={copy.contact.contactHint}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                  error={errors.contact ? copy.contact.errors[errors.contact as keyof typeof copy.contact.errors] : undefined}
                />
              </div>

              <TextareaField
                id="contact-msg"
                label={copy.contact.messageLabel}
                hint={copy.contact.messageHint}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                error={errors.message ? copy.contact.errors[errors.message as keyof typeof copy.contact.errors] : undefined}
              />

              <label className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--hc-ink-muted)]">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--hc-accent)]" />
                <span>{copy.contact.consentLabel}</span>
              </label>
              {errors.consent ? (
                <p role="alert" className="text-xs font-medium text-[var(--hc-err)]">{copy.contact.errors.consent_required}</p>
              ) : null}

              <button
                type="submit"
                disabled={state === 'submitting'}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)] disabled:opacity-60"
              >
                {state === 'submitting' ? copy.contact.submittingLabel : copy.contact.submitLabel}
              </button>
            </form>
          )}
        </section>
      </div>

      <NextStepBar
        backTo="/roadmap"
        backLabel={lang === 'ur' ? 'سارے فیزز دیکھیں' : 'View Phases Map'}
        nextEyebrow={lang === 'ur' ? 'درخواست دیں' : 'Ready to start?'}
        nextTitle={lang === 'ur' ? 'اپنا ممبر پورٹل کھول کر قدم بہ قدم آغاز کریں' : 'Open the Member Portal workspace'}
        nextTo="/portal"
        nextLabel={lang === 'ur' ? 'پورٹل کھولیں' : 'Open Portal'}
      />
    </div>
  );
}
