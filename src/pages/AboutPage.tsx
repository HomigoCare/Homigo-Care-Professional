import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AboutPage() {
  const { copy, dir, designMeta, lang } = useApp();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';
  const { cardRadius, border, surface, surfaceAlt, headingFont, btnRadius } = designMeta.styles;

  return (
    <div className="hc-enter mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className={`space-y-4 border-b pb-8 ${border}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.about.kicker}
        </p>
        <h1 className={`${headingFont} text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white`}>
          {copy.about.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.about.intro}
        </p>

        <figure className={`mt-6 overflow-hidden border ${border} ${cardRadius} ${surface}`}>
          <img
            src={designMeta.assets.about}
            alt={lang === 'ur' ? 'ہومیگو کیئر مشن اور تصدیقی معیار' : 'Homigo Care mission and verification ethos'}
            className="h-56 w-full object-cover sm:h-72"
            loading="eager"
          />
        </figure>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className={`${cardRadius} border ${border} ${surface} p-6 sm:p-8`}>
          <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.about.problemTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
            {copy.about.problemBody}
          </p>
        </section>

        <section className={`${cardRadius} border ${border} ${surface} p-6 sm:p-8`}>
          <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.about.missionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
            {copy.about.missionBody}
          </p>
        </section>
      </div>

      {/* Now vs Planned */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className={`${cardRadius} border border-[#B3DFC5] bg-[#EFFAF3]/60 p-6 sm:p-8 dark:border-[#225438] dark:bg-[#0E2419]`}>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2E9E5B] dark:text-[#5FD08E]">
            {copy.about.nowLabel}
          </p>
          <h2 className={`${headingFont} mt-1.5 text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.about.nowTitle}
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#1F3A2B] dark:text-[#CBE9D6]">
            {copy.about.nowItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9E5B] dark:text-[#5FD08E]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${cardRadius} border ${border} ${surface} p-6 sm:p-8`}>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B7791F] dark:text-[#FEB83C]">
            {copy.about.laterLabel}
          </p>
          <h2 className={`${headingFont} mt-1.5 text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.about.laterTitle}
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
            {copy.about.laterItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B7791F] dark:text-[#FEB83C]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Operating principles + Licence boundary illustration */}
      <section className={`mt-10 grid grid-cols-1 gap-8 border ${border} ${surface} ${cardRadius} p-6 sm:p-8 lg:grid-cols-12 lg:items-center`}>
        <div className="lg:col-span-7">
          <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
            {copy.about.principlesTitle}
          </h2>
          <ol className="mt-5 divide-y divide-[#E4ECEE] dark:divide-[#1E3E46]">
            {copy.about.principles.map((principle, idx) => (
              <li key={principle} className="flex items-start gap-4 py-4 text-sm leading-relaxed text-[#42555E] first:pt-0 last:pb-0 dark:text-[#C5DCE0]">
                <span className="font-display text-sm font-bold tabular-nums text-[#0D8C93] dark:text-[#5CD3DA]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className={`overflow-hidden border ${border} ${cardRadius} ${surfaceAlt} p-4 lg:col-span-5`}>
          <img
            src="/assets/workflow/licence-boundary.webp"
            alt={lang === 'ur' ? 'لائسنس کی حدود اور پالیسی وضاحت' : 'Regulatory licensing boundary and role clarity illustration'}
            className="mx-auto aspect-[4/3] w-full rounded-lg object-cover"
            loading="lazy"
          />
          <p className="mt-3 text-center text-xs text-[#52656E] dark:text-[#A6C0C5]">
            {lang === 'ur'
              ? 'صرف تصدیقی عمل اور واضح قانونی حدود پر مبنی نظام۔'
              : 'Illustrative concept: clear separation between review and public claims.'}
          </p>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/join"
          className={`inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#FF7D43] px-6 text-sm font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30] ${btnRadius}`}
        >
          <span>{copy.nav.joinCta}</span>
          <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
        </Link>
        <Link
          to="/policies"
          className={`inline-flex min-h-[48px] items-center justify-center border ${border} ${surface} px-6 text-sm font-semibold text-[#065664] transition-colors hover:bg-[#E6F5F6] dark:text-[#8EE0E5] dark:hover:bg-[#14353D] ${btnRadius}`}
        >
          {copy.nav.policies}
        </Link>
      </div>
    </div>
  );
}
