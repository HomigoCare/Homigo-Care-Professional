import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardList, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';
import type { PathwayItem } from '../content/siteContent';

export function JoinPage() {
  const { copy, dir } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  const trackParam = searchParams.get('track');
  const activeId: PathwayItem['id'] = useMemo(() => {
    const valid = copy.join.pathways.some((p) => p.id === trackParam);
    return valid ? (trackParam as PathwayItem['id']) : copy.join.pathways[0].id;
  }, [copy.join.pathways, trackParam]);

  const active = copy.join.pathways.find((p) => p.id === activeId) ?? copy.join.pathways[0];

  function selectTrack(id: PathwayItem['id']) {
    setSearchParams({ track: id }, { replace: true });
  }

  return (
    <div className="hc-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
          {copy.join.kicker}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white">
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
        className="mt-8 flex flex-wrap gap-2 border-b border-[#DCE6E8] pb-3 dark:border-[#1E3E46]"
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
              className={`min-h-[48px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? 'border-[#065664] bg-[#065664] text-white dark:border-[#27B3BC] dark:bg-[#0D8C93] dark:text-white'
                  : 'border-[#DCE6E8] bg-white text-[#3C4F57] hover:border-[#0D8C93] hover:text-[#065664] dark:border-[#1E3E46] dark:bg-[#0F262C] dark:text-[#C5DCE0] dark:hover:border-[#27B3BC]'
              }`}
            >
              {pathway.title}
            </button>
          );
        })}
      </div>

      {/* Active pathway detail panel */}
      <section
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-6 rounded-3xl border border-[#DCE6E8] bg-white p-6 sm:p-9 dark:border-[#1E3E46] dark:bg-[#0F262C]"
      >
        <div className="flex flex-col gap-4 border-b border-[#E4ECEE] pb-6 md:flex-row md:items-start md:justify-between dark:border-[#1E3E46]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D8C93] dark:text-[#5CD3DA]">
              {active.statusLabel}
            </p>
            <h2 className="text-2xl font-bold text-[#0A3F4A] sm:text-3xl dark:text-white">
              {active.title}
            </h2>
            <p className="text-sm font-medium text-[#3C4F57] dark:text-[#B8D0D5]">
              {active.subtitle}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[#52656E] dark:text-[#A6C0C5]">
              {active.audience}
            </p>
          </div>
          <Link
            to={`/contact?kind=${active.id}`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FF7D43] px-5 text-sm font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30]"
          >
            <span>{copy.join.startInterestCta}</span>
            <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
          </Link>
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

          <div className="space-y-4 rounded-2xl border border-[#E4ECEE] bg-[#F5F8F9] p-5 sm:p-6 dark:border-[#1E3E46] dark:bg-[#0B1F24]">
            <h3 className="flex items-center gap-2 text-base font-semibold text-[#0A3F4A] dark:text-white">
              <Shield className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
              <span>{copy.join.assessmentHeading}</span>
            </h3>
            <p className="text-sm leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
              {active.assessmentNote}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
