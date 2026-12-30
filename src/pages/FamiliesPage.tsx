import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { submitEnquiry } from '../lib/enquiries';
import { type ValidationErrors } from '../lib/validation';
import { TextField } from '../components/FormField';
import { StatusNotice } from '../components/StatusNotice';

export function FamiliesPage() {
  const { copy, lang, designMeta } = useApp();
  const { cardRadius, border, surface, headingFont, btnRadius } = designMeta.styles;
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ok' | 'setup' | 'offline' | 'error'>('idle');
  const [reference, setReference] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrors({});

    const res = await submitEnquiry(
      { name, contact, kind: 'family_interest', message: '', consent, website },
      lang,
    );

    if (res.status === 'ok') {
      setReference(res.reference);
      setStatus('ok');
      setName('');
      setContact('');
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

  function errorMessage(key?: string): string | undefined {
    if (!key) return undefined;
    return copy.contact.errors[key as keyof typeof copy.contact.errors];
  }

  return (
    <div className="hc-enter mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B7791F] dark:text-[#FEB83C]">
          {copy.families.kicker}
        </p>
        <h1 className={`${headingFont} text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white`}>
          {copy.families.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.families.subtitle}
        </p>
        <figure className={`mt-4 overflow-hidden border ${border} ${cardRadius} ${surface}`}>
          <img
            src={designMeta.assets.families}
            alt={lang === 'ur' ? 'خاندانوں کے لیے مستقبل کا منصوبہ' : 'Planned future community healthcare vision for families'}
            className="h-52 w-full object-cover sm:h-64"
            loading="eager"
          />
        </figure>
      </header>

      <StatusNotice tone="warning" className="mt-6">
        {copy.families.disclaimer}
      </StatusNotice>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Planned services list */}
        <section className="space-y-5 lg:col-span-5">
          <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.families.plannedListTitle}
          </h2>
          <ul className="space-y-3">
            {copy.families.plannedItems.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-3 border ${border} ${surface} ${cardRadius} p-4 text-sm leading-relaxed text-[#42555E] dark:text-[#C5DCE0]`}
              >
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F] dark:text-[#FEB83C]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Family updates form */}
        <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8 lg:col-span-7`}>
          <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.families.formTitle}
          </h2>

          {status === 'ok' ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/states/state-success.webp"
                  alt=""
                  aria-hidden="true"
                  className="h-20 w-20 shrink-0 rounded-2xl object-contain"
                />
                <img
                  src="/assets/animated/anim-success-check.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-12 w-12 shrink-0"
                />
              </div>
              <StatusNotice tone="success" title={copy.contact.receivedTitle}>
                <p>{copy.contact.receivedBody}</p>
                <p className="mt-2 font-mono text-sm font-semibold tabular-nums">
                  {copy.contact.receivedRefLabel}: {reference}
                </p>
              </StatusNotice>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setReference('');
                  }}
                  className={`inline-flex min-h-[48px] items-center justify-center border ${border} px-5 text-sm font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:text-[#8EE0E5] dark:hover:bg-[#14353D] ${btnRadius}`}
                >
                  {copy.contact.sendAnother}
                </button>
                <Link
                  to="/"
                  className={`inline-flex min-h-[48px] items-center justify-center bg-[#065664] px-5 text-sm font-semibold text-white hover:bg-[#0A3F4A] dark:bg-[#0D8C93] ${btnRadius}`}
                >
                  {copy.contact.receivedBack}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {status === 'setup' ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <img
                    src="/assets/states/state-pending.webp"
                    alt=""
                    aria-hidden="true"
                    className="h-16 w-16 shrink-0 rounded-xl object-contain"
                  />
                  <StatusNotice tone="warning" title={copy.contact.setupBannerTitle} className="flex-1">
                    {copy.contact.setupBannerBody}
                  </StatusNotice>
                </div>
              ) : null}
              {status === 'offline' ? (
                <StatusNotice tone="offline">{copy.contact.offlineBanner}</StatusNotice>
              ) : null}
              {status === 'error' ? (
                <StatusNotice tone="error">{copy.contact.errorBanner}</StatusNotice>
              ) : null}

              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="fam-website">Website</label>
                <input
                  id="fam-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <TextField
                id="fam-name"
                label={copy.families.nameLabel}
                hint={copy.contact.nameHint}
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errorMessage(errors.name)}
              />

              <TextField
                id="fam-contact"
                label={copy.families.contactLabel}
                hint={copy.contact.contactHint}
                inputMode="email"
                autoComplete="email"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                error={errorMessage(errors.contact)}
              />

              <div className="space-y-1.5">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#3C4F57] dark:text-[#C5DCE0]">
                  <input
                    id="fam-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    aria-invalid={errors.consent ? 'true' : undefined}
                    className="mt-1 h-5 w-5 shrink-0 rounded border-[#CBD8DC] accent-[#065664]"
                  />
                  <span>{copy.families.consentLabel}</span>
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
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF7D43] px-6 text-[15px] font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30] disabled:opacity-60 sm:w-auto"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'submitting' ? copy.contact.submittingLabel : copy.families.submitLabel}</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
