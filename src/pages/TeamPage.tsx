import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';

export function TeamPage() {
  const { copy, dir } = useApp();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  return (
    <div className="hc-enter mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="space-y-4 border-b border-[#DCE6E8] pb-8 dark:border-[#1E3E46]">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.team.kicker}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white">
          {copy.team.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.team.intro}
        </p>
      </header>

      {/* Approved Founder Entry */}
      <section className="mt-10 rounded-3xl border border-[#DCE6E8] bg-white p-6 sm:p-9 dark:border-[#1E3E46] dark:bg-[#0F262C]">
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
            <h2 className="text-2xl font-bold text-[#0A3F4A] dark:text-white">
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
        <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] dark:text-white">
          {copy.team.governanceTitle}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {copy.team.governanceItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#DCE6E8] bg-white p-6 dark:border-[#1E3E46] dark:bg-[#0F262C]"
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
      </section>

      <StatusNotice tone="info" className="mt-8">
        {copy.team.publishingNotice}
      </StatusNotice>

      <div className="mt-8">
        <Link
          to="/contact"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#065664] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0A3F4A] dark:bg-[#0D8C93] dark:hover:bg-[#12A3AB]"
        >
          <span>{copy.team.contactCta}</span>
          <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
