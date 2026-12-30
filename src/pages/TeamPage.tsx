import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';

export function TeamPage() {
  const { copy, dir, designMeta, lang } = useApp();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';
  const { cardRadius, border, surface, surfaceAlt, headingFont, btnRadius } = designMeta.styles;

  return (
    <div className="hc-enter mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className={`space-y-4 border-b pb-8 ${border}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.team.kicker}
        </p>
        <h1 className={`${headingFont} text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white`}>
          {copy.team.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.team.intro}
        </p>
      </header>

      {/* Approved Founder Entry — monogram only until consented photograph is supplied */}
      <section className={`mt-10 border ${border} ${surface} ${cardRadius} p-6 sm:p-9`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#065664] font-display text-2xl font-bold text-white"
          >
            MA
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D8C93] dark:text-[#5CD3DA]">
              {copy.team.founderRole}
            </p>
            <h2 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
              {copy.team.founderName}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
              {copy.team.founderNote}
            </p>
          </div>
        </div>
      </section>

      {/* Planned Governance & Separation of Duties */}
      <section className="mt-10 space-y-5">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <h2 className={`${headingFont} text-2xl font-bold tracking-tight text-[#0A3F4A] dark:text-white`}>
              {copy.team.governanceTitle}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {copy.team.governanceItems.map((item) => (
                <div
                  key={item.title}
                  className={`border ${border} ${surface} ${cardRadius} p-5`}
                >
                  <ShieldCheck className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-[#0A3F4A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <figure className={`overflow-hidden border ${border} ${surfaceAlt} ${cardRadius} p-4 lg:col-span-5`}>
            <img
              src="/assets/workflow/human-accountability.webp"
              alt={lang === 'ur' ? 'انسانی ذمہ داری اور الگ الگ نگرانی کا خاکہ' : 'Human accountability and separation of duties concept illustration'}
              className="aspect-[4/3] w-full rounded-xl object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-center text-xs text-[#52656E] dark:text-[#A6C0C5]">
              {lang === 'ur'
                ? 'گورننس کا مثالی خاکہ — کسی فرد کی اصل تصویر نہیں۔'
                : 'Governance framework concept illustration — not staff portraits.'}
            </figcaption>
          </figure>
        </div>
      </section>

      <StatusNotice tone="info" className="mt-8">
        {copy.team.publishingNotice}
      </StatusNotice>

      <div className="mt-8">
        <Link
          to="/contact"
          className={`inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#065664] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0A3F4A] dark:bg-[#0D8C93] dark:hover:bg-[#12A3AB] ${btnRadius}`}
        >
          <span>{copy.team.contactCta}</span>
          <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
