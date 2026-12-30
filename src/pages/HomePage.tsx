import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Pill,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function HomePage() {
  const { copy, dir, lang } = useApp();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  const ecosystemIcons = [Stethoscope, UserCheck, FlaskConical, Pill];
  const reviewIcons = [CheckCircle2, Users, ShieldCheck];

  return (
    <div className="hc-enter">
      {/* Hero Section */}
      <section className="hc-hero-grid border-b border-[#DCE6E8] bg-white dark:border-[#1E3E46] dark:bg-[#0A1E23]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero copy */}
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
                {copy.regionLabel}
              </p>
              <h1 className="text-[2rem] font-bold leading-[1.16] tracking-tight text-[#0A3F4A] sm:text-[2.6rem] lg:text-[3.1rem] dark:text-white">
                {copy.home.heroTitle}
              </h1>
              <p className="max-w-2xl text-[16px] leading-relaxed text-[#42555E] sm:text-[17px] dark:text-[#C5DCE0]">
                {copy.home.heroSubtitle}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Link
                  to="/join"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#FF7D43] px-6 py-3 text-[15px] font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30]"
                >
                  <span>{copy.home.heroPrimaryCta}</span>
                  <ArrowRight className={`h-4 w-4 shrink-0 ${arrowClass}`} aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-[#065664]/30 bg-white px-6 py-3 text-[15px] font-semibold text-[#065664] transition-colors hover:border-[#065664] hover:bg-[#E6F5F6] dark:border-[#2C5F6A] dark:bg-[#0F262C] dark:text-[#8EE0E5] dark:hover:bg-[#163840]"
                >
                  {copy.home.heroSecondaryCta}
                </Link>
              </div>

              <p className="border-t border-[#E3ECEE] pt-4 text-xs leading-relaxed text-[#5B6B73] dark:border-[#1E3E46] dark:text-[#9EB9BF]">
                {copy.home.trustLine}
              </p>
            </div>

            {/* Official Brand Visual Panel */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#145562] bg-[#065664] p-7 text-white sm:p-9 dark:border-[#1E505B] dark:bg-[#0B2D35]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[#27B3BC]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -start-12 h-44 w-44 rounded-full bg-[#FF7D43]/15"
                />
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white p-4 shadow-sm sm:h-32 sm:w-32">
                    <img
                      src="/brand/img/icon-512.webp"
                      alt="HOMIGO CARE emblem"
                      width={128}
                      height={128}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="mt-5 font-display text-xl font-bold tracking-wide text-white">
                    {copy.brand}
                  </p>
                  <p className="mt-1 text-sm text-[#BDEBF0]">{copy.tagline}</p>

                  <dl className="mt-7 grid w-full grid-cols-1 gap-3 border-t border-white/15 pt-6 text-start sm:grid-cols-2">
                    <div className="rounded-xl bg-white/10 px-4 py-3">
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#B4E4E8]">
                        {copy.about.nowLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-white">
                        {copy.regionLabel}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/10 px-4 py-3">
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#B4E4E8]">
                        {copy.nav.join}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold tabular-nums text-white">
                        {lang === 'ur'
                          ? `${copy.join.pathways.length} کیٹیگریز`
                          : `${copy.join.pathways.length} pathways`}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Joining Works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">
            {copy.home.howTitle}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#4E616A] dark:text-[#B5CCD1]">
            {copy.home.howIntro}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.home.steps.map((step, idx) => (
            <li
              key={step.title}
              className="flex flex-col rounded-2xl border border-[#DCE6E8] bg-white p-6 dark:border-[#1E3E46] dark:bg-[#0F262C]"
            >
              <span className="font-display text-sm font-bold tabular-nums text-[#0D8C93] dark:text-[#5CD3DA]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#0A3F4A] dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* What "Reviewed" Means Here */}
      <section className="border-y border-[#DCE6E8] bg-[#E6F5F6]/55 dark:border-[#1E3E46] dark:bg-[#0C2127]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">
            {copy.home.reviewTitle}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {copy.home.reviewPoints.map((point, idx) => {
              const Icon = reviewIcons[idx] ?? ShieldCheck;
              return (
                <div key={point.title} className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#065664] shadow-xs dark:bg-[#133239] dark:text-[#5CD3DA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A3F4A] dark:text-white">
                    {point.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#42555E] dark:text-[#B8D0D5]">
                    {point.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pathways Preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">
            {copy.home.pathwaysPreviewTitle}
          </h2>
          <Link
            to="/join"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]"
          >
            <span>{copy.home.pathwaysPreviewLink}</span>
            <ArrowRight className={`h-4 w-4 shrink-0 ${arrowClass}`} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {copy.join.pathways.map((pathway) => (
            <Link
              key={pathway.id}
              to={`/join?track=${pathway.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCE6E8] bg-white p-5 transition-colors hover:border-[#0D8C93] dark:border-[#1E3E46] dark:bg-[#0F262C] dark:hover:border-[#27B3BC]"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0A3F4A] group-hover:text-[#065664] dark:text-white dark:group-hover:text-[#5CD3DA]">
                  {pathway.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                  {pathway.subtitle}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D8C93] dark:text-[#5CD3DA]">
                {copy.nav.join}
                <ArrowRight className={`h-3.5 w-3.5 ${arrowClass}`} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Planned Healthcare Ecosystem */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-3xl border border-[#DCE6E8] bg-white p-6 sm:p-10 dark:border-[#1E3E46] dark:bg-[#0F262C]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B7791F] dark:text-[#FEB83C]">
                {copy.home.ecosystemStatus}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">
                {copy.home.ecosystemTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                {copy.home.ecosystemIntro}
              </p>
            </div>
            <Link
              to="/families"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-[#CBD8DC] px-4 text-sm font-semibold text-[#065664] transition-colors hover:bg-[#E6F5F6] dark:border-[#24464F] dark:text-[#8EE0E5] dark:hover:bg-[#14353D]"
            >
              {copy.nav.families}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.home.ecosystemItems.map((item, idx) => {
              const Icon = ecosystemIcons[idx] ?? Stethoscope;
              return (
                <div
                  key={item.name}
                  className="rounded-2xl border border-[#E4ECEE] bg-[#F5F8F9] p-5 dark:border-[#1E3E46] dark:bg-[#0B1F24]"
                >
                  <Icon className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-[#0A3F4A] dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team & FAQ Teasers */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">
                {copy.home.teamTeaserTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                {copy.home.teamTeaserBody}
              </p>
            </div>
            <Link
              to="/team"
              className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]"
            >
              <span>{copy.home.teamTeaserLink}</span>
              <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
            <div className="space-y-3">
              <HelpCircle className="h-6 w-6 text-[#0D8C93] dark:text-[#5CD3DA]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">
                {copy.home.faqTeaserTitle}
              </h2>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]"
            >
              <span>{copy.home.faqTeaserLink}</span>
              <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
