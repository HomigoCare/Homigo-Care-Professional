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
import {
  PATHWAY_CHARACTER_MAP,
  PATHWAY_OBJECT_MAP,
  STEP_OBJECT_MAP,
} from '../config/designs';
import {
  ConnectedNodesGraphic,
  GuideCharacter,
  PulseHeartbeatDivider,
  TrustOrbitGraphic,
} from './AnimatedSvgs';

const ECOSYSTEM_IMAGES = [
  '/assets/ecosystem/future-doctors.webp',
  '/assets/ecosystem/future-nursing.webp',
  '/assets/ecosystem/future-lab.webp',
  '/assets/ecosystem/future-pharmacy.webp',
];

function useHomeShared() {
  const { copy, dir, lang, designMeta } = useApp();
  return {
    copy,
    dir,
    lang,
    designMeta,
    arrowClass: dir === 'rtl' ? 'rotate-180' : '',
    imgFlip: dir === 'rtl' ? '-scale-x-100' : '',
  };
}

/* =====================================================================
   0. DEFAULT — Classic Foundation (Original layout preserved)
   ===================================================================== */
export function DefaultHomeView() {
  const { copy, lang, arrowClass } = useHomeShared();
  const ecosystemIcons = [Stethoscope, UserCheck, FlaskConical, Pill];
  const reviewIcons = [CheckCircle2, Users, ShieldCheck];

  return (
    <div className="hc-enter">
      <section className="hc-hero-grid border-b border-[#DCE6E8] bg-white dark:border-[#1E3E46] dark:bg-[#0A1E23]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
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
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#145562] bg-[#065664] p-7 text-white sm:p-9 dark:border-[#1E505B] dark:bg-[#0B2D35]">
                <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[#27B3BC]/20" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -start-12 h-44 w-44 rounded-full bg-[#FF7D43]/15" />
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white p-4 shadow-sm sm:h-32 sm:w-32">
                    <img src="/brand/img/icon-512.webp" alt="HOMIGO CARE emblem" width={128} height={128} className="h-full w-full object-contain" />
                  </div>
                  <p className="mt-5 font-display text-xl font-bold tracking-wide text-white">{copy.brand}</p>
                  <p className="mt-1 text-sm text-[#BDEBF0]">{copy.tagline}</p>
                  <dl className="mt-7 grid w-full grid-cols-1 gap-3 border-t border-white/15 pt-6 text-start sm:grid-cols-2">
                    <div className="rounded-xl bg-white/10 px-4 py-3">
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#B4E4E8]">{copy.about.nowLabel}</dt>
                      <dd className="mt-1 text-sm font-semibold text-white">{copy.regionLabel}</dd>
                    </div>
                    <div className="rounded-xl bg-white/10 px-4 py-3">
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#B4E4E8]">{copy.nav.join}</dt>
                      <dd className="mt-1 text-sm font-semibold tabular-nums text-white">
                        {lang === 'ur' ? `${copy.join.pathways.length} کیٹیگریز` : `${copy.join.pathways.length} pathways`}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">{copy.home.howTitle}</h2>
          <p className="text-[15px] leading-relaxed text-[#4E616A] dark:text-[#B5CCD1]">{copy.home.howIntro}</p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.home.steps.map((step, idx) => (
            <li key={step.title} className="flex flex-col rounded-2xl border border-[#DCE6E8] bg-white p-6 dark:border-[#1E3E46] dark:bg-[#0F262C]">
              <span className="font-display text-sm font-bold tabular-nums text-[#0D8C93] dark:text-[#5CD3DA]">{String(idx + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-semibold text-[#0A3F4A] dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-[#DCE6E8] bg-[#E6F5F6]/55 dark:border-[#1E3E46] dark:bg-[#0C2127]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">{copy.home.reviewTitle}</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {copy.home.reviewPoints.map((point, idx) => {
              const Icon = reviewIcons[idx] ?? ShieldCheck;
              return (
                <div key={point.title} className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#065664] shadow-xs dark:bg-[#133239] dark:text-[#5CD3DA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A3F4A] dark:text-white">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-[#42555E] dark:text-[#B8D0D5]">{point.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SharedBottomSections ecosystemIcons={ecosystemIcons} />
    </div>
  );
}

/* =====================================================================
   1. DESIGN 1 — Clinical White Editorial (Pure White Magazine Poise)
   ===================================================================== */
export function EditorialHomeView() {
  const { copy, arrowClass, imgFlip } = useHomeShared();

  return (
    <div className="hc-enter bg-white dark:bg-[#071518]">
      {/* Full-bleed Pure White Magazine Hero */}
      <section className="relative overflow-hidden border-b border-[#E5ECEE] bg-white dark:border-[#1B3A42] dark:bg-[#071518]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-4 pt-10 sm:px-6 lg:min-h-[580px] lg:grid-cols-12 lg:items-center lg:px-8 lg:py-0">
          <div className="relative z-10 space-y-6 pb-4 lg:col-span-6 lg:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D8C93] dark:text-[#5CD3DA]">
              {copy.regionLabel} · {copy.tagline}
            </p>
            <h1 className="font-editorial text-[2.25rem] font-bold leading-[1.12] text-[#0A3F4A] sm:text-[3rem] lg:text-[3.45rem] dark:text-white">
              {copy.home.heroTitle}
            </h1>
            <p className="max-w-xl text-[16px] leading-relaxed text-[#465962] dark:text-[#C2DAE0]">
              {copy.home.heroSubtitle}
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                to="/join"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#065664] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#0A3F4A] dark:bg-[#0D8C93] dark:hover:bg-[#14A3AB]"
              >
                <span>{copy.home.heroPrimaryCta}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#D4E0E3] bg-white px-6 text-sm font-semibold text-[#0A3F4A] transition-colors hover:border-[#065664] dark:border-[#24464F] dark:bg-[#0D2126] dark:text-[#B9E7EA]"
              >
                {copy.home.heroSecondaryCta}
              </Link>
            </div>
            <p className="pt-2 text-xs text-[#647780] dark:text-[#96B5BC]">{copy.home.trustLine}</p>
          </div>

          <div className="relative lg:col-span-6 lg:h-[580px]">
            <div className="overflow-hidden rounded-t-3xl lg:absolute lg:inset-y-0 lg:-end-12 lg:w-[116%] lg:rounded-none">
              <img
                src="/assets/themes/design-1-editorial/hc-a041-d1-hero.webp"
                alt="Pakistani healthcare doctor and nurse in morning daylight"
                className={`h-[300px] w-full object-cover object-[72%_18%] sm:h-[420px] lg:h-full ${imgFlip}`}
              />
              {/* Soft readability feather matching page ground */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:start-0 lg:w-44 lg:bg-gradient-to-r lg:from-white lg:via-white/60 lg:to-transparent rtl:lg:bg-gradient-to-l dark:lg:from-[#071518] dark:lg:via-[#071518]/65"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <PulseHeartbeatDivider />
      </div>

      {/* Editorial Pathways Portrait Strip (Transparent Pakistani Cutouts) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 border-b border-[#E5ECEE] pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-[#1B3A42]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D8C93] dark:text-[#5CD3DA]">
              {copy.join.kicker}
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-bold text-[#0A3F4A] sm:text-4xl dark:text-white">
              {copy.home.pathwaysPreviewTitle}
            </h2>
          </div>
          <Link to="/join" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]">
            <span>{copy.home.pathwaysPreviewLink}</span>
            <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {copy.join.pathways.map((p) => (
            <Link
              key={p.id}
              to={`/join?track=${p.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5ECEE] bg-[#FAFCFC] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D8C93] hover:shadow-[0_14px_34px_rgba(6,86,100,0.09)] dark:border-[#1B3A42] dark:bg-[#0D2126]"
            >
              <div className="relative h-56 overflow-hidden bg-gradient-to-b from-[#F3F8F9] to-[#E6F5F6]/50 px-3 pt-4 dark:from-[#0B1F24] dark:to-[#113138]">
                <img
                  src={PATHWAY_CHARACTER_MAP[p.id]}
                  alt={`${p.title} pathway visual`}
                  loading="lazy"
                  className="mx-auto h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-editorial text-lg font-bold text-[#0A3F4A] dark:text-white">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{p.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Review Split */}
      <section className="border-y border-[#E5ECEE] bg-[#F8FAFB] dark:border-[#1B3A42] dark:bg-[#0A1B1F]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="overflow-hidden rounded-2xl border border-[#E5ECEE] bg-white shadow-sm lg:col-span-6 dark:border-[#1B3A42] dark:bg-[#0D2126]">
            <img
              src="/assets/themes/design-1-editorial/hc-a043-d1-review.webp"
              alt="Careful human credential review desk"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-8 lg:col-span-6">
            <h2 className="font-editorial text-3xl font-bold text-[#0A3F4A] sm:text-4xl dark:text-white">
              {copy.home.reviewTitle}
            </h2>
            <div className="divide-y divide-[#DDE7E9] dark:divide-[#1B3A42]">
              {copy.home.reviewPoints.map((pt, i) => (
                <div key={pt.title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                  <span className="font-editorial text-2xl font-bold tabular-nums text-[#FF7D43]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#0A3F4A] dark:text-white">{pt.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">{pt.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial 4-Step Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-editorial text-3xl font-bold text-[#0A3F4A] dark:text-white">{copy.home.howTitle}</h2>
          <p className="text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{copy.home.howIntro}</p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.home.steps.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-[#E5ECEE] bg-white p-6 dark:border-[#1B3A42] dark:bg-[#0D2126]">
              <img src={STEP_OBJECT_MAP[i]} alt="" aria-hidden="true" loading="lazy" className="h-16 w-16 object-contain" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D8C93] tabular-nums dark:text-[#5CD3DA]">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#0A3F4A] dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <EditorialEcosystemBand familiesImage="/assets/themes/design-1-editorial/hc-a044-d1-families.webp" />
    </div>
  );
}

/* =====================================================================
   2. DESIGN 2 — Modern Swiss Care (Alabaster Grid & Surgical Orange)
   ===================================================================== */
export function SwissHomeView() {
  const { copy, arrowClass, imgFlip } = useHomeShared();

  return (
    <div className="hc-enter hc-swiss-canvas">
      <section className="border-b border-[#CFDCE0] dark:border-[#1F3F47]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-8 border-[#CFDCE0] px-4 py-12 sm:px-6 lg:col-span-7 lg:border-e lg:px-8 lg:py-20 dark:border-[#1F3F47]">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#FF7D43]" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A3F4A] dark:text-[#5CD3DA]">
                  {copy.regionLabel}
                </p>
              </div>
              <h1 className="font-swiss text-[2.2rem] font-extrabold leading-[1.06] text-[#0A3F4A] sm:text-[3rem] lg:text-[3.5rem] dark:text-white">
                {copy.home.heroTitle}
              </h1>
              <p className="max-w-xl text-[16px] leading-relaxed text-[#3E525B] dark:text-[#C5DCE0]">
                {copy.home.heroSubtitle}
              </p>
            </div>
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/join"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 bg-[#FF7D43] px-7 text-sm font-bold text-[#1F2D33] transition-colors hover:bg-[#F26B30]"
                >
                  <span>{copy.home.heroPrimaryCta}</span>
                  <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex min-h-[52px] items-center justify-center border border-[#0A3F4A] bg-transparent px-6 text-sm font-bold text-[#0A3F4A] transition-colors hover:bg-[#0A3F4A] hover:text-white dark:border-[#5CD3DA] dark:text-[#5CD3DA] dark:hover:bg-[#5CD3DA] dark:hover:text-[#071417]"
                >
                  {copy.home.heroSecondaryCta}
                </Link>
              </div>
              <p className="border-t border-[#CFDCE0] pt-4 text-xs font-medium text-[#52656E] dark:border-[#1F3F47] dark:text-[#9CB7BD]">
                {copy.home.trustLine}
              </p>
            </div>
          </div>

          <div className="relative flex items-end overflow-hidden bg-[#FAFBFB] lg:col-span-5 dark:bg-[#091A1E]">
            <img
              src="/assets/themes/design-2-swiss/hc-a045-d2-hero.webp"
              alt="Pakistani physician studio Swiss composition"
              className={`h-[360px] w-full object-cover object-right-top sm:h-[440px] lg:h-full ${imgFlip}`}
            />
          </div>
        </div>
      </section>

      {/* Rigid 4-col Swiss Steps Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-swiss text-3xl font-extrabold text-[#0A3F4A] dark:text-white">{copy.home.howTitle}</h2>
          <p className="max-w-md text-xs text-[#52656E] dark:text-[#A6C0C5]">{copy.home.howIntro}</p>
        </div>
        <ol className="mt-8 grid grid-cols-1 border-s border-t border-[#CFDCE0] sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1F3F47]">
          {copy.home.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col justify-between border-b border-e border-[#CFDCE0] bg-white p-6 transition-colors hover:bg-[#F5F9FA] dark:border-[#1F3F47] dark:bg-[#0C2025] dark:hover:bg-[#102930]"
            >
              <div className="flex items-start justify-between">
                <span className="font-swiss text-3xl font-extrabold tabular-nums text-[#065664] dark:text-[#5CD3DA]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <img src={STEP_OBJECT_MAP[i]} alt="" aria-hidden="true" loading="lazy" className="h-12 w-12 object-contain" />
              </div>
              <div className="mt-8">
                <h3 className="font-swiss text-lg font-bold text-[#0A3F4A] dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Swiss Knolling Verification Split */}
      <section className="border-y border-[#CFDCE0] bg-white dark:border-[#1F3F47] dark:bg-[#0C2025]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src="/assets/themes/design-2-swiss/hc-a047-d2-review.webp"
              alt="Precision flat-lay clinical review tools"
              loading="lazy"
              className="h-full min-h-[300px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center space-y-6 px-4 py-12 sm:px-8 lg:col-span-6 lg:p-14">
            <h2 className="font-swiss text-3xl font-extrabold text-[#0A3F4A] dark:text-white">{copy.home.reviewTitle}</h2>
            <div className="space-y-5">
              {copy.home.reviewPoints.map((pt, idx) => (
                <div key={pt.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-[#E3ECEE] pt-4 dark:border-[#1F3F47]">
                  <span className="font-swiss text-sm font-extrabold tabular-nums text-[#FF7D43]">0{idx + 1}</span>
                  <div>
                    <h3 className="font-swiss text-base font-bold text-[#0A3F4A] dark:text-white">{pt.title}</h3>
                    <p className="mt-1 text-sm text-[#4E616A] dark:text-[#B5CCD1]">{pt.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Swiss Pathways with 3D Studio Objects */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-swiss text-3xl font-extrabold text-[#0A3F4A] dark:text-white">{copy.home.pathwaysPreviewTitle}</h2>
          <Link to="/join" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#065664] hover:underline dark:text-[#5CD3DA]">
            <span>{copy.home.pathwaysPreviewLink}</span>
            <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {copy.join.pathways.map((p) => (
            <Link
              key={p.id}
              to={`/join?track=${p.id}`}
              className="group flex flex-col justify-between border border-[#CFDCE0] bg-white p-5 transition-colors hover:border-[#0A3F4A] dark:border-[#1F3F47] dark:bg-[#0C2025] dark:hover:border-[#FF7D43]"
            >
              <img src={PATHWAY_OBJECT_MAP[p.id]} alt="" aria-hidden="true" loading="lazy" className="h-14 w-14 object-contain transition-transform group-hover:scale-105" />
              <div className="mt-5">
                <h3 className="font-swiss text-base font-bold text-[#0A3F4A] dark:text-white">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{p.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <EditorialEcosystemBand familiesImage="/assets/themes/design-2-swiss/hc-a048-d2-community.webp" sharp />
    </div>
  );
}

/* =====================================================================
   3. DESIGN 3 — Warm Humanist Health (Ivory Warmth & Mentorship)
   ===================================================================== */
export function HumanistHomeView() {
  const { copy, lang, arrowClass, imgFlip } = useHomeShared();

  return (
    <div className="hc-enter hc-humanist-canvas">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[36px] border border-[#E6E3DC] bg-white p-6 shadow-[0_18px_50px_rgba(11,74,82,0.06)] sm:p-10 lg:grid-cols-12 lg:p-12 dark:border-[#213D40] dark:bg-[#112629]">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D8C93] dark:text-[#6AD8DE]">
              {copy.regionLabel}
            </p>
            <h1 className="font-editorial text-[2.15rem] font-bold leading-[1.15] text-[#0B4A52] sm:text-[2.85rem] lg:text-[3.2rem] dark:text-white">
              {copy.home.heroTitle}
            </h1>
            <p className="text-[16px] leading-relaxed text-[#4C5F5E] dark:text-[#C4DCDA]">
              {copy.home.heroSubtitle}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/join"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FF7D43] px-7 text-sm font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30]"
              >
                <span>{copy.home.heroPrimaryCta}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#D4DDD9] px-6 text-sm font-semibold text-[#0B4A52] hover:bg-[#F3F8F7] dark:border-[#2B5257] dark:text-[#A4E4E0] dark:hover:bg-[#16363A]"
              >
                {copy.home.heroSecondaryCta}
              </Link>
            </div>
            <p className="text-xs text-[#647574] dark:text-[#96B5B3]">{copy.home.trustLine}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-[#EAE5DB] bg-[#F7F4EE] dark:border-[#244549] dark:bg-[#0D1E21]">
              <img
                src="/assets/themes/design-3-humanist/hc-a049-d3-hero.webp"
                alt="Pakistani nurse mentoring student in warm sunlit courtyard"
                className={`h-[320px] w-full object-cover object-[76%_22%] sm:h-[420px] ${imgFlip}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Warm Animated Nurse Guide + Review Commitments */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-center rounded-[32px] border border-[#E6E3DC] bg-[#F3F8F7] px-6 pt-8 text-center lg:col-span-4 dark:border-[#213D40] dark:bg-[#0E2124]">
            <GuideCharacter
              variant="nurse-idle"
              alt={lang === 'ur' ? 'نرس گائیڈ' : 'Nurse guide illustration'}
              className="h-72 w-auto"
            />
            <p className="pb-6 pt-2 text-xs font-medium text-[#526564] dark:text-[#A4C4C2]">
              {lang === 'ur' ? 'وضاحتی اینیمیٹڈ گائیڈ' : 'Illustrative animated guide'}
            </p>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <h2 className="font-editorial text-3xl font-bold text-[#0B4A52] sm:text-4xl dark:text-white">
              {copy.home.reviewTitle}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {copy.home.reviewPoints.map((pt) => (
                <div key={pt.title} className="rounded-3xl border border-[#E6E3DC] bg-white p-6 dark:border-[#213D40] dark:bg-[#112629]">
                  <span className="inline-block h-2 w-10 rounded-full bg-[#FEB83C]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-bold text-[#0B4A52] dark:text-white">{pt.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526564] dark:text-[#B5CECC]">{pt.detail}</p>
                </div>
              ))}
            </div>
            <div className="overflow-hidden rounded-3xl border border-[#E6E3DC] bg-white dark:border-[#213D40] dark:bg-[#112629]">
              <img
                src="/assets/themes/design-3-humanist/hc-a051-d3-mentorship.webp"
                alt="Doctor mentor guiding a student"
                loading="lazy"
                className="h-52 w-full object-cover object-center sm:h-60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Regional Calm Strip (Margalla Hills / Islamabad) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-[#E6E3DC] dark:border-[#213D40]">
          <img
            src="/assets/ecosystem/islamabad-skyline.webp"
            alt="Calm morning view inspired by Islamabad foothills"
            loading="lazy"
            className="h-56 w-full object-cover sm:h-64"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#083842]/80 via-[#083842]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white sm:flex-row sm:items-end sm:justify-between sm:p-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#CBEFEB]">{copy.regionLabel}</p>
              <h2 className="mt-1 font-editorial text-2xl font-bold sm:text-3xl">{copy.home.howTitle}</h2>
            </div>
            <Link to="/join" className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#0B4A52] hover:bg-[#E6F5F6]">
              {copy.nav.joinCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Humanist Pathway Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {copy.join.pathways.map((p) => (
            <Link
              key={p.id}
              to={`/join?track=${p.id}`}
              className="group rounded-3xl border border-[#E6E3DC] bg-white p-5 transition-transform hover:-translate-y-1 dark:border-[#213D40] dark:bg-[#112629]"
            >
              <img src={PATHWAY_OBJECT_MAP[p.id]} alt="" aria-hidden="true" loading="lazy" className="h-14 w-14 object-contain" />
              <h3 className="mt-4 font-editorial text-lg font-bold text-[#0B4A52] dark:text-white">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526564] dark:text-[#B5CECC]">{p.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      <EditorialEcosystemBand familiesImage="/assets/themes/design-3-humanist/hc-a052-d3-families.webp" rounded />
    </div>
  );
}

/* =====================================================================
   4. DESIGN 4 — Executive Institutional (Petrol Slate & Gold Hairline)
   ===================================================================== */
export function ExecutiveHomeView() {
  const { copy, arrowClass, imgFlip } = useHomeShared();

  return (
    <div className="hc-enter bg-[#F4F6F8] dark:bg-[#071317]">
      {/* Prestige Full-Width Institutional Hero */}
      <section className="relative overflow-hidden border-b border-[#D5DFE3] bg-white dark:border-[#1E3B44] dark:bg-[#071317]">
        <img
          src="/assets/themes/design-4-executive/hc-a053-d4-hero.webp"
          alt="Senior Pakistani healthcare leadership team in modern atrium"
          className={`absolute inset-0 h-full w-full object-cover object-[72%_20%] opacity-25 lg:opacity-100 ${imgFlip}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/15 rtl:bg-gradient-to-l dark:from-[#071317] dark:via-[#071317]/92 dark:to-[#071317]/30"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2.5 border-b-2 border-[#FEB83C] pb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0A3F4A] dark:text-[#FEB83C]">
              <span>{copy.regionLabel}</span>
            </div>
            <h1 className="font-editorial text-[2.2rem] font-bold leading-[1.12] text-[#0A3F4A] sm:text-[2.9rem] lg:text-[3.35rem] dark:text-white">
              {copy.home.heroTitle}
            </h1>
            <p className="text-[16px] leading-relaxed text-[#384D56] dark:text-[#C5DCE0]">
              {copy.home.heroSubtitle}
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link
                to="/join"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-[#0A3F4A] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#065664] dark:bg-[#FEB83C] dark:text-[#0A1D22] dark:hover:bg-[#f2a825]"
              >
                <span>{copy.home.heroPrimaryCta}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
              <Link
                to="/team"
                className="inline-flex min-h-[50px] items-center justify-center rounded-md border border-[#0A3F4A]/30 bg-white/85 px-6 text-sm font-semibold text-[#0A3F4A] hover:bg-white dark:border-[#345B66] dark:bg-[#0E2228]/90 dark:text-white"
              >
                {copy.home.teamTeaserLink}
              </Link>
            </div>
            <p className="pt-2 text-xs text-[#546870] dark:text-[#9CB7BD]">{copy.home.trustLine}</p>
          </div>
        </div>
      </section>

      {/* Dark Petrol Institutional Standards Band */}
      <section className="bg-[#0A3F4A] text-white dark:bg-[#0B2329]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {copy.home.reviewPoints.map((pt, i) => (
              <div key={pt.title} className="space-y-2 border-t border-[#FEB83C]/60 pt-5">
                <p className="text-xs font-bold tabular-nums tracking-widest text-[#FEB83C]">0{i + 1}</p>
                <h3 className="font-editorial text-xl font-bold text-white">{pt.title}</h3>
                <p className="text-sm leading-relaxed text-[#CFE4E8]">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Split: Separate Checks + Microscope & Research */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg border border-[#D5DFE3] bg-white p-6 sm:p-8 lg:col-span-6 dark:border-[#1E3B44] dark:bg-[#0E2228]">
            <h2 className="font-editorial text-2xl font-bold text-[#0A3F4A] sm:text-3xl dark:text-white">{copy.home.howTitle}</h2>
            <p className="mt-2 text-sm text-[#52656E] dark:text-[#B5CCD1]">{copy.home.howIntro}</p>
            <ol className="mt-6 space-y-4">
              {copy.home.steps.map((s, idx) => (
                <li key={s.title} className="flex items-start gap-4 border-b border-[#E8EFF1] pb-4 last:border-0 last:pb-0 dark:border-[#1E3B44]">
                  <span className="font-editorial text-lg font-bold tabular-nums text-[#065664] dark:text-[#FEB83C]">0{idx + 1}</span>
                  <div>
                    <h3 className="text-sm font-bold text-[#0A3F4A] dark:text-white">{s.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#D5DFE3] bg-white dark:border-[#1E3B44] dark:bg-[#0E2228]">
              <img src="/assets/themes/design-4-executive/hc-a055-d4-excellence.webp" alt="Clinical microscope precision" loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D8C93] dark:text-[#5CD3DA]">Standards</p>
                <p className="mt-1 text-sm font-semibold text-[#0A3F4A] dark:text-white">{copy.about.principles[0]}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-[#D5DFE3] bg-white dark:border-[#1E3B44] dark:bg-[#0E2228]">
              <img src="/assets/themes/design-4-executive/hc-a056-d4-research.webp" alt="Academic reference volumes" loading="lazy" className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D8C93] dark:text-[#5CD3DA]">Governance</p>
                <p className="mt-1 text-sm font-semibold text-[#0A3F4A] dark:text-white">{copy.about.principles[1]}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-[#D5DFE3] bg-white sm:col-span-2 dark:border-[#1E3B44] dark:bg-[#0E2228]">
              <img src="/assets/workflow/separate-checks.webp" alt="Four separate verification pillars" loading="lazy" className="mx-auto h-52 w-full object-contain bg-white p-3" />
            </div>
          </div>
        </div>
      </section>

      <EditorialEcosystemBand familiesImage="/assets/themes/design-4-executive/hc-a054-d4-governance.webp" />
    </div>
  );
}

/* =====================================================================
   5. DESIGN 5 — Dynamic Glass & Motion (Frosted White + Animated Guides)
   ===================================================================== */
export function GlassHomeView() {
  const { copy, lang, arrowClass, imgFlip } = useHomeShared();

  return (
    <div className="hc-enter relative overflow-x-clip bg-white dark:bg-[#061317]">
      {/* Luminous Frosted Ambient Hero */}
      <section className="relative overflow-hidden border-b border-[#DCEEEF] dark:border-[#1A3F47]">
        <img
          src="/assets/backgrounds/bg-glass-frost.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80 dark:opacity-15"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27B3BC]/30 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-[#065664] backdrop-blur-md dark:border-[#27B3BC]/30 dark:bg-[#0D252C]/80 dark:text-[#7CE0E6]">
              <span className="h-2 w-2 rounded-full bg-[#FF7D43] hc-soft-blink" aria-hidden="true" />
              <span>{copy.regionLabel}</span>
            </div>
            <h1 className="font-swiss text-[2.2rem] font-extrabold leading-[1.1] text-[#0A3F4A] sm:text-[3rem] lg:text-[3.4rem] dark:text-white">
              {copy.home.heroTitle}
            </h1>
            <p className="max-w-xl text-[16px] leading-relaxed text-[#425861] dark:text-[#C5DCE0]">
              {copy.home.heroSubtitle}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/join"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#FF7D43] px-7 text-sm font-bold text-[#1F2D33] shadow-[0_10px_28px_rgba(255,125,67,0.3)] transition-transform hover:-translate-y-0.5 hover:bg-[#F26B30]"
              >
                <span>{copy.home.heroPrimaryCta}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-white/80 bg-white/70 px-6 text-sm font-semibold text-[#065664] ring-1 ring-[#D0E6E9] backdrop-blur-xl transition-transform hover:-translate-y-0.5 dark:border-[#24525D] dark:bg-[#0F2A32]/75 dark:text-[#8EE0E5] dark:ring-[#1E4A54]"
              >
                {copy.home.heroSecondaryCta}
              </Link>
            </div>
            <ConnectedNodesGraphic className="max-w-md pt-1" />
          </div>

          <div className="relative flex items-center justify-center lg:col-span-6">
            <TrustOrbitGraphic className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="hc-float-gentle overflow-hidden rounded-[32px] border border-white bg-white/70 p-2 shadow-[0_24px_60px_rgba(6,86,100,0.14)] backdrop-blur-xl dark:border-[#27B3BC]/30 dark:bg-[#0E2830]/75">
                <img
                  src="/assets/themes/design-5-glass/hc-a057-d5-hero.webp"
                  alt="3D translucent glass healthcare ecosystem"
                  className={`h-[260px] w-[280px] rounded-[26px] object-cover object-right sm:h-[310px] sm:w-[340px] ${imgFlip}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Animated Verification Steps SVG + Interactive Doctor Wave Guide */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[32px] border border-white bg-[#F4FAFB]/90 p-6 ring-1 ring-[#D8ECEF] backdrop-blur-xl sm:p-10 lg:grid-cols-12 dark:border-[#1E4A54]/60 dark:bg-[#0B2026]/90 dark:ring-[#1E4A54]/40">
          <div className="flex flex-col items-center lg:col-span-4">
            <GuideCharacter
              variant="doctor-wave"
              alt={lang === 'ur' ? 'اینیمیٹڈ ڈاکٹر گائیڈ' : 'Animated doctor guide welcoming visitors'}
              className="h-72 w-auto sm:h-80"
            />
            <span className="mt-2 rounded-full border border-[#CBE6EA] bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#065664] dark:border-[#24525D] dark:bg-[#102E36] dark:text-[#7CE0E6]">
              {lang === 'ur' ? 'اینیمیٹڈ برانڈ گائیڈ (وضاحتی)' : 'Animated guide (illustrative)'}
            </span>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-2">
              <h2 className="font-swiss text-3xl font-extrabold text-[#0A3F4A] dark:text-white">{copy.home.howTitle}</h2>
              <p className="text-sm leading-relaxed text-[#4E646C] dark:text-[#B5CCD1]">{copy.home.howIntro}</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#DCEEEF] bg-white p-3 dark:border-[#1E4A54] dark:bg-white/95">
              <img
                src="/assets/animated/anim-verification-steps.svg"
                alt="Animated four-step verification journey"
                className="h-auto w-full"
              />
            </div>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {copy.home.steps.map((st, i) => (
                <li key={st.title} className="rounded-2xl border border-white bg-white/85 p-4 ring-1 ring-[#DCEEEF] dark:border-[#1E4A54]/60 dark:bg-[#0F2A32]/85 dark:ring-[#1E4A54]/40">
                  <span className="font-swiss text-xs font-extrabold tabular-nums text-[#FF7D43]">0{i + 1}</span>
                  <p className="mt-1 text-sm font-bold text-[#0A3F4A] dark:text-white">{st.title}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3D Frosted Glass Showcase Row */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { src: '/assets/themes/design-5-glass/hc-a058-d5-profile-glass.webp', pt: copy.home.reviewPoints[0] },
            { src: '/assets/themes/design-5-glass/hc-a059-d5-stethoscope-3d.webp', pt: copy.home.reviewPoints[1] },
            { src: '/assets/themes/design-5-glass/hc-a060-d5-network-glass.webp', pt: copy.home.reviewPoints[2] },
          ].map((card) => (
            <div key={card.pt.title} className="group overflow-hidden rounded-[28px] border border-white bg-white/80 shadow-[0_14px_40px_rgba(6,86,100,0.07)] ring-1 ring-[#DCEEEF] backdrop-blur-xl transition-transform hover:-translate-y-1 dark:border-[#1E4A54]/60 dark:bg-[#0D252C]/80 dark:ring-[#1E4A54]/40">
              <img src={card.src} alt={card.pt.title} loading="lazy" className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="p-6">
                <h3 className="font-swiss text-lg font-bold text-[#0A3F4A] dark:text-white">{card.pt.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E646C] dark:text-[#B5CCD1]">{card.pt.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <EditorialEcosystemBand familiesImage="/assets/themes/design-5-glass/hc-a058-d5-profile-glass.webp" rounded />
    </div>
  );
}

/* Shared helper bands keeping Planned Ecosystem + Team/FAQ crisp & honest across all designs */
function EditorialEcosystemBand({
  familiesImage,
  sharp = false,
  rounded = false,
}: {
  familiesImage: string;
  sharp?: boolean;
  rounded?: boolean;
}) {
  const { copy, arrowClass } = useHomeShared();
  const radius = sharp ? 'rounded-none' : rounded ? 'rounded-[32px]' : 'rounded-2xl';
  const tileRadius = sharp ? 'rounded-none' : rounded ? 'rounded-2xl' : 'rounded-xl';

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className={`overflow-hidden border border-[#DCE6E8] bg-white dark:border-[#1E3E46] dark:bg-[#0F262C] ${radius}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B7791F] dark:text-[#FEB83C]">
                {copy.home.ecosystemStatus}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#0A3F4A] sm:text-3xl dark:text-white">
                {copy.home.ecosystemTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                {copy.home.ecosystemIntro}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {copy.home.ecosystemItems.map((item, idx) => (
                  <div key={item.name} className={`flex items-center gap-3 border border-[#E6EEF0] bg-[#F8FAFB] p-3 dark:border-[#1E3E46] dark:bg-[#0B1F24] ${tileRadius}`}>
                    <img src={ECOSYSTEM_IMAGES[idx]} alt={item.name} loading="lazy" className={`h-14 w-14 shrink-0 object-cover ${tileRadius}`} />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#0A3F4A] dark:text-white">{item.name}</h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[#52656E] dark:text-[#B5CCD1]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/families"
                className={`mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#CBD8DC] px-5 text-sm font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:border-[#24464F] dark:text-[#8EE0E5] dark:hover:bg-[#14353D] ${tileRadius}`}
              >
                <span>{copy.nav.families}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <img src={familiesImage} alt="" aria-hidden="true" loading="lazy" className="h-64 w-full object-cover lg:h-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className={`flex flex-col justify-between border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C] ${radius}`}>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">{copy.home.teamTeaserTitle}</h2>
              <p className="text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{copy.home.teamTeaserBody}</p>
            </div>
            <Link to="/team" className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]">
              <span>{copy.home.teamTeaserLink}</span>
              <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
            </Link>
          </div>
          <div className={`flex items-center justify-between gap-4 border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C] ${radius}`}>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">{copy.home.faqTeaserTitle}</h2>
              <Link to="/contact" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]">
                <span>{copy.home.faqTeaserLink}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
            </div>
            <img src="/assets/animated/anim-heart-home-float.svg" alt="" aria-hidden="true" className="hidden h-20 w-20 shrink-0 sm:block" />
          </div>
        </div>
      </section>
    </>
  );
}

function SharedBottomSections({
  ecosystemIcons,
}: {
  ecosystemIcons: typeof Stethoscope[];
}) {
  const { copy, arrowClass } = useHomeShared();
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">{copy.home.pathwaysPreviewTitle}</h2>
          <Link to="/join" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]">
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
                <h3 className="text-base font-semibold text-[#0A3F4A] group-hover:text-[#065664] dark:text-white dark:group-hover:text-[#5CD3DA]">{pathway.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{pathway.subtitle}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D8C93] dark:text-[#5CD3DA]">
                {copy.nav.join}
                <ArrowRight className={`h-3.5 w-3.5 ${arrowClass}`} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-3xl border border-[#DCE6E8] bg-white p-6 sm:p-10 dark:border-[#1E3E46] dark:bg-[#0F262C]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B7791F] dark:text-[#FEB83C]">{copy.home.ecosystemStatus}</p>
              <h2 className="text-2xl font-bold tracking-tight text-[#0A3F4A] sm:text-3xl dark:text-white">{copy.home.ecosystemTitle}</h2>
              <p className="text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{copy.home.ecosystemIntro}</p>
            </div>
            <Link to="/families" className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-[#CBD8DC] px-4 text-sm font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:border-[#24464F] dark:text-[#8EE0E5] dark:hover:bg-[#14353D]">
              {copy.nav.families}
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.home.ecosystemItems.map((item, idx) => {
              const Icon = ecosystemIcons[idx] ?? Stethoscope;
              return (
                <div key={item.name} className="rounded-2xl border border-[#E4ECEE] bg-[#F5F8F9] p-5 dark:border-[#1E3E46] dark:bg-[#0B1F24]">
                  <Icon className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-[#0A3F4A] dark:text-white">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">{copy.home.teamTeaserTitle}</h2>
              <p className="text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">{copy.home.teamTeaserBody}</p>
            </div>
            <Link to="/team" className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]">
              <span>{copy.home.teamTeaserLink}</span>
              <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-[#DCE6E8] bg-white p-6 sm:p-8 dark:border-[#1E3E46] dark:bg-[#0F262C]">
            <div className="space-y-3">
              <HelpCircle className="h-6 w-6 text-[#0D8C93] dark:text-[#5CD3DA]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0A3F4A] dark:text-white">{copy.home.faqTeaserTitle}</h2>
            </div>
            <Link to="/contact" className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]">
              <span>{copy.home.faqTeaserLink}</span>
              <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
