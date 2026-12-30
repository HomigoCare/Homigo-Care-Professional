import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AboutPage() {
  const { copy, dir } = useApp();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  return (
    <div className="hc-enter mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="space-y-4 border-b border-[#DCE6E8] pb-8 dark:border-[#1E3E46]">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.about.kicker}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white">
          {copy.about.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.about.intro}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
          <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">
            {copy.about.problemTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
            {copy.about.problemBody}
          </p>
        </section>

        <section className="rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
          <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">
            {copy.about.missionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
            {copy.about.missionBody}
          </p>
        </section>
      </div>

      {/* Now vs Planned */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[#B3DFC5] bg-[#EFFAF3]/60 p-6 sm:p-8 dark:border-[#225438] dark:bg-[#0E2419]">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2E9E5B] dark:text-[#5FD08E]">
            {copy.about.nowLabel}
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-[#0A3F4A] dark:text-white">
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

        <section className="rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B7791F] dark:text-[#FEB83C]">
            {copy.about.laterLabel}
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-[#0A3F4A] dark:text-white">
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

      {/* Operating principles */}
      <section className="mt-10 rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
        <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">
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
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/join"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FF7D43] px-6 text-sm font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30]"
        >
          <span>{copy.nav.joinCta}</span>
          <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
        </Link>
        <Link
          to="/policies"
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#CBD8DC] bg-white px-6 text-sm font-semibold text-[#065664] transition-colors hover:bg-[#E6F5F6] dark:border-[#24464F] dark:bg-[#0F262C] dark:text-[#8EE0E5] dark:hover:bg-[#14353D]"
        >
          {copy.nav.policies}
        </Link>
      </div>
    </div>
  );
}
