import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, Copy, Check, Search, ShieldAlert, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { submitEnquiry } from '../lib/enquiries';
import {
  ALLOWED_ENQUIRY_KINDS,
  filterFaqs,
  type EnquiryKind,
  type ValidationErrors,
} from '../lib/validation';
import { SelectField, TextareaField, TextField } from '../components/FormField';
import { StatusNotice } from '../components/StatusNotice';

export function ContactPage() {
  const { copy, lang } = useApp();
  const [searchParams] = useSearchParams();

  // FAQ state
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(copy.contact.faqs[0]?.id ?? null);

  const filteredFaqs = useMemo(
    () => filterFaqs(copy.contact.faqs, faqQuery),
    [copy.contact.faqs, faqQuery],
  );

  // Enquiry form state
  const requestedKind = searchParams.get('kind');
  const initialKind: EnquiryKind =
    requestedKind && ALLOWED_ENQUIRY_KINDS.includes(requestedKind as EnquiryKind)
      ? (requestedKind as EnquiryKind)
      : 'interest';

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [kind, setKind] = useState<EnquiryKind>(initialKind);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ok' | 'setup' | 'offline' | 'error'>('idle');
  const [reference, setReference] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (requestedKind && ALLOWED_ENQUIRY_KINDS.includes(requestedKind as EnquiryKind)) {
      setKind(requestedKind as EnquiryKind);
    }
  }, [requestedKind]);

  function errorMessage(key?: string): string | undefined {
    if (!key) return undefined;
    return copy.contact.errors[key as keyof typeof copy.contact.errors];
  }

  async function handleCopyRef() {
    if (!reference) return;
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted in some iframes.
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrors({});

    const res = await submitEnquiry(
      { name, contact, kind, message, consent, website },
      lang,
    );

    if (res.status === 'ok') {
      setReference(res.reference);
      setStatus('ok');
      setName('');
      setContact('');
      setMessage('');
      setConsent(false);
      return;
    }
    if (res.status === 'bot_ignored') {
      setStatus('idle');
      return;
    }
    if (res.status === 'validation_error') {
      setErrors(res.errors);
      setStatus('idle');
      return;
    }
    if (res.status === 'not_configured') {
      setStatus('setup');
      return;
    }
    if (res.status === 'offline') {
      setStatus('offline');
      return;
    }
    setStatus('error');
  }

  const isConfidential = kind === 'confidential';

  return (
    <div className="hc-enter mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.contact.kicker}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white">
          {copy.contact.title}
        </h1>
        <p className="text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.contact.intro}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Searchable FAQs */}
        <section className="space-y-5 lg:col-span-6">
          <h2 className="text-2xl font-bold text-[#0A3F4A] dark:text-white">
            {copy.contact.faqTitle}
          </h2>

          <div className="relative">
            <label htmlFor="faq-search" className="sr-only">
              {copy.contact.faqSearchPlaceholder}
            </label>
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B73] dark:text-[#9EB9BF]"
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder={copy.contact.faqSearchPlaceholder}
              className="block min-h-[48px] w-full rounded-xl border border-[#CBD8DC] bg-white pe-10 ps-10 text-sm text-[#1F2D33] placeholder:text-[#71828A] focus:border-[#065664] focus:outline-none dark:border-[#24464F] dark:bg-[#0B1F24] dark:text-[#EDF5F6] dark:placeholder:text-[#7C9AA1] dark:focus:border-[#27B3BC]"
            />
            {faqQuery ? (
              <button
                type="button"
                onClick={() => setFaqQuery('')}
                aria-label={copy.contact.faqClear}
                className="absolute end-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#5B6B73] hover:bg-[#E6F5F6] dark:text-[#9EB9BF] dark:hover:bg-[#133239]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE6E8] bg-white p-6 text-center dark:border-[#1E3E46] dark:bg-[#0F262C]">
              <p className="text-sm text-[#52656E] dark:text-[#B5CCD1]">{copy.contact.faqEmpty}</p>
              <button
                type="button"
                onClick={() => setFaqQuery('')}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#CBD8DC] px-4 text-sm font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:border-[#24464F] dark:text-[#8EE0E5] dark:hover:bg-[#14353D]"
              >
                {copy.contact.faqClear}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#DCE6E8] overflow-hidden rounded-2xl border border-[#DCE6E8] bg-white dark:divide-[#1E3E46] dark:border-[#1E3E46] dark:bg-[#0F262C]">
              {filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start text-[15px] font-semibold text-[#0A3F4A] transition-colors hover:bg-[#F5F8F9] dark:text-white dark:hover:bg-[#133038]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0D8C93] transition-transform duration-200 dark:text-[#5CD3DA] ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="border-t border-[#EDF3F4] bg-[#F8FBFB] px-5 py-4 text-sm leading-relaxed text-[#42555E] dark:border-[#1A353C] dark:bg-[#0B1F24] dark:text-[#C5DCE0]"
                      >
                        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0D8C93] dark:text-[#5CD3DA]">
                          {item.category}
                        </p>
                        <p>{item.answer}</p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Enquiry Form */}
        <section className="rounded-3xl border border-[#DCE6E8] bg-white p-6 sm:p-8 lg:col-span-6 dark:border-[#1E3E46] dark:bg-[#0F262C]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-[#0A3F4A] dark:text-white">
              {copy.contact.formTitle}
            </h2>
            {!isConfidential ? (
              <button
                type="button"
                onClick={() => setKind('confidential')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E6CFA0] bg-[#FFF8EB] px-3 text-xs font-semibold text-[#5C3D0E] transition-colors hover:bg-[#FDEFC9] dark:border-[#5E471C] dark:bg-[#291F0D] dark:text-[#FBE5B8]"
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.contact.confidentialBtn}</span>
              </button>
            ) : null}
          </div>

          <StatusNotice tone={isConfidential ? 'warning' : 'info'} className="mt-5">
            {copy.contact.confidentialNotice}
          </StatusNotice>

          {status === 'ok' ? (
            <div className="mt-6 space-y-5">
              <StatusNotice tone="success" title={copy.contact.receivedTitle}>
                <p>{copy.contact.receivedBody}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-bold tabular-nums">
                    {copy.contact.receivedRefLabel}: {reference}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#8FD0AA] bg-white px-2.5 text-xs font-semibold text-[#144B2A] dark:border-[#2F6F49] dark:bg-[#143723] dark:text-[#C8F0D8]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>
                      {copied
                        ? lang === 'ur'
                          ? 'کاپی ہو گیا'
                          : 'Copied'
                        : lang === 'ur'
                          ? 'کاپی کریں'
                          : 'Copy'}
                    </span>
                  </button>
                </div>
              </StatusNotice>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setReference('');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CBD8DC] px-5 text-sm font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:border-[#24464F] dark:text-[#8EE0E5] dark:hover:bg-[#14353D]"
                >
                  {copy.contact.sendAnother}
                </button>
                <Link
                  to="/"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#065664] px-5 text-sm font-semibold text-white hover:bg-[#0A3F4A] dark:bg-[#0D8C93]"
                >
                  {copy.contact.receivedBack}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {status === 'setup' ? (
                <StatusNotice tone="warning" title={copy.contact.setupBannerTitle}>
                  {copy.contact.setupBannerBody}
                </StatusNotice>
              ) : null}
              {status === 'offline' ? (
                <StatusNotice tone="offline">{copy.contact.offlineBanner}</StatusNotice>
              ) : null}
              {status === 'error' ? (
                <StatusNotice tone="error">{copy.contact.errorBanner}</StatusNotice>
              ) : null}

              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <TextField
                id="contact-name"
                label={copy.contact.nameLabel}
                hint={copy.contact.nameHint}
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errorMessage(errors.name)}
              />

              <TextField
                id="contact-method"
                label={copy.contact.contactLabel}
                hint={copy.contact.contactHint}
                inputMode="email"
                autoComplete="email"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                error={errorMessage(errors.contact)}
              />

              <SelectField
                id="contact-kind"
                label={copy.contact.kindLabel}
                required
                value={kind}
                onChange={(e) => setKind(e.target.value as EnquiryKind)}
                error={errorMessage(errors.kind)}
              >
                {ALLOWED_ENQUIRY_KINDS.map((option) => (
                  <option key={option} value={option}>
                    {copy.contact.kindLabels[option]}
                  </option>
                ))}
              </SelectField>

              <TextareaField
                id="contact-message"
                label={copy.contact.messageLabel}
                hint={copy.contact.messageHint}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                error={errorMessage(errors.message)}
              />

              <div className="space-y-1.5">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#3C4F57] dark:text-[#C5DCE0]">
                  <input
                    id="contact-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    aria-invalid={errors.consent ? 'true' : undefined}
                    className="mt-1 h-5 w-5 shrink-0 rounded border-[#CBD8DC] accent-[#065664]"
                  />
                  <span>{copy.contact.consentLabel}</span>
                </label>
                {errors.consent ? (
                  <p role="alert" className="text-xs font-medium text-[#C62828] dark:text-[#F28B82]">
                    {errorMessage(errors.consent)}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#FF7D43] px-6 text-[15px] font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30] disabled:opacity-60 sm:w-auto"
              >
                {status === 'submitting' ? copy.contact.submittingLabel : copy.contact.submitLabel}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
