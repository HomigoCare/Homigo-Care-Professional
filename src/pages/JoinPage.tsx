import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardList, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';
import { GuideCharacter } from '../components/AnimatedSvgs';
import { PATHWAY_CHARACTER_MAP, PATHWAY_OBJECT_MAP } from '../config/designs';
import type { PathwayItem } from '../content/siteContent';

export function JoinPage() {
  const { copy, dir, designMeta, lang } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';
  const { cardRadius, border, surface, surfaceAlt, headingFont, btnRadius } = designMeta.styles;

  const trackParam = searchParams.get('track');
  const activeId: PathwayItem['id'] = useMemo(() => {
    const valid = copy.join.pathways.some((p) => p.id === trackParam);
    return valid ? (trackParam as PathwayItem['id']) : copy.join.pathways[0].id;
  }, [copy.join.pathways, trackParam]);

  const active = copy.join.pathways.find((p) => p.id === activeId) ?? copy.join.pathways[0];
  const characterSrc = PATHWAY_CHARACTER_MAP[active.id] ?? '/assets/characters/doctor-female-senior.webp';
  const objectSrc = PATHWAY_OBJECT_MAP[active.id] ?? '/assets/objects/obj-stethoscope.webp';

  function selectTrack(id: PathwayItem['id']) {
    setSearchParams({ track: id }, { replace: true });
  }

  return (
    <div className="hc-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.join.kicker}
        </p>
        <h1 className={`${headingFont} text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white`}>
          {copy.join.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
          {copy.join.intro}
        </p>
      </header>

      <StatusNotice tone="info" className="mt-6">
        {copy.join.internalNotice}
      </StatusNotice>

      {/* Pathway selector tabs */}
      <div
        role="tablist"
        aria-label={copy.join.kicker}
        className={`mt-8 flex flex-wrap gap-2 border-b pb-3 ${border}`}
      >
        {copy.join.pathways.map((pathway) => {
          const isSelected = pathway.id === active.id;
          return (
            <button
              key={pathway.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${pathway.id}`}
              id={`tab-${pathway.id}`}
              onClick={() => selectTrack(pathway.id)}
              className={`min-h-[48px] border px-4 py-2 text-sm font-semibold transition-colors ${btnRadius} ${
                isSelected
                  ? 'border-[#065664] bg-[#065664] text-white dark:border-[#27B3BC] dark:bg-[#0D8C93] dark:text-white'
                  : `${border} ${surface} text-[#3C4F57] hover:border-[#0D8C93] hover:text-[#065664] dark:text-[#C5DCE0] dark:hover:border-[#27B3BC]`
              }`}
            >
              {pathway.title}
            </button>
          );
        })}
      </div>

      {/* Active pathway detail panel with transparent cutout & 3D object */}
      <section
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className={`mt-6 overflow-hidden border ${border} ${surface} ${cardRadius} p-6 sm:p-9`}
      >
        <div className="grid grid-cols-1 gap-8 border-b border-[#E4ECEE] pb-8 lg:grid-cols-12 lg:items-center dark:border-[#1E3E46]">
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center gap-3">
              <img
                src={objectSrc}
                alt=""
                aria-hidden="true"
                className="h-12 w-12 shrink-0 rounded-xl border border-[#DCE6E8] bg-[#F5F8F9] object-contain p-1 dark:border-[#24464F] dark:bg-[#0B1F24]"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D8C93] dark:text-[#5CD3DA]">
                {active.statusLabel}
              </p>
            </div>
            <h2 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] sm:text-3xl dark:text-white`}>
              {active.title}
            </h2>
            <p className="text-sm font-medium text-[#3C4F57] dark:text-[#B8D0D5]">
              {active.subtitle}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[#52656E] dark:text-[#A6C0C5]">
              {active.audience}
            </p>
            <div className="pt-2">
              <Link
                to={`/contact?kind=${active.id}`}
                className={`inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 bg-[#FF7D43] px-5 text-sm font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30] ${btnRadius}`}
              >
                <span>{copy.join.startInterestCta}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={`relative flex flex-col items-center justify-end overflow-hidden border ${border} ${surfaceAlt} ${cardRadius} lg:col-span-5`}>
            <div className="flex w-full items-end justify-center px-4 pt-5">
              {active.id === 'student' ? (
                <GuideCharacter
                  variant="student-video"
                  alt={lang === 'ur' ? 'طلبہ کی ویڈیو رہنمائی کی اینیمیٹڈ مثال' : 'Animated illustration of healthcare student preparing video introduction'}
                  className="h-64 w-auto sm:h-72"
                />
              ) : (
                <img
                  src={characterSrc}
                  alt={lang === 'ur' ? `${active.title} کی مثالی تصویر` : `Illustrative visual representing ${active.title} pathway`}
                  className="h-64 w-auto select-none object-contain object-bottom drop-shadow-[0_14px_26px_rgba(6,86,100,0.14)] sm:h-72"
                  loading="lazy"
                />
              )}
            </div>
            <p className="w-full border-t border-[#DCE6E8]/70 bg-white/80 px-3 py-2 text-center text-[11px] text-[#52656E] backdrop-blur-sm dark:border-[#1E3E46] dark:bg-[#0A1E23]/80 dark:text-[#A6C0C5]">
              {lang === 'ur'
                ? 'مثالی برانڈ کردار — حقیقی امیدوار نہیں'
                : 'Illustrative pathway visual · Not a real applicant'}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-base font-semibold text-[#0A3F4A] dark:text-white">
              <ClipboardList className="h-5 w-5 text-[#0D8C93] dark:text-[#5CD3DA]" aria-hidden="true" />
              <span>{copy.join.requirementsHeading}</span>
            </h3>
            <ul className="space-y-3 text-sm leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
              {active.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9E5B] dark:text-[#5FD08E]" aria-hidden="true" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`space-y-4 border ${border} ${surfaceAlt} ${cardRadius} p-5 sm:p-6`}>
            <h3 className="flex items-center gap-2 text-base font-semibold text-[#0A3F4A] dark:text-white">
              <Shield className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
              <span>{copy.join.assessmentHeading}</span>
            </h3>
            <p className="text-sm leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
              {active.assessmentNote}
            </p>
            <img
              src={active.id === 'student' ? '/assets/workflow/video-guide.webp' : '/assets/workflow/five-stage-path.webp'}
              alt={lang === 'ur' ? 'جائزے اور تصدیق کے مراحل' : 'Verification and assessment stages visual'}
              className="mt-2 aspect-[16/9] w-full rounded-xl border border-[#DCE6E8]/70 object-cover dark:border-[#1E3E46]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
