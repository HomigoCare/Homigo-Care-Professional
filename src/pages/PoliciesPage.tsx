import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusNotice } from '../components/StatusNotice';

export function PoliciesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { copy, dir, lang, designMeta, cookieAnalytics, setCookieAnalytics } = useApp();
  const { cardRadius, border, surface, surfaceAlt, headingFont } = designMeta.styles;
  const [savedFeedback, setSavedFeedback] = useState<'none' | 'local' | 'synced'>('none');

  const backArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const forwardArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const BackIcon = backArrow;
  const ForwardIcon = forwardArrow;

  const selected = slug ? copy.policies.items.find((p) => p.slug === slug) : undefined;

  async function handleToggleAnalytics() {
    const res = await setCookieAnalytics(!cookieAnalytics);
    setSavedFeedback(res === 'saved' ? 'synced' : 'local');
  }

  if (selected) {
    return (
      <div className="hc-enter mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <Link
          to="/policies"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#065664] hover:underline dark:text-[#5CD3DA]"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{copy.policies.backToAll}</span>
        </Link>

        <header className={`mt-4 space-y-3 border-b pb-6 ${border}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
            {copy.policies.kicker}
          </p>
          <h1 className={`${headingFont} text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white`}>
            {selected.title}
          </h1>
          <p className="text-base leading-relaxed text-[#4E616A] dark:text-[#C5DCE0]">
            {selected.summary}
          </p>
        </header>

        <StatusNotice tone="warning" className="mt-6">
          {copy.policies.draftNotice}
        </StatusNotice>

        <article className={`mt-8 space-y-8 border ${border} ${surface} ${cardRadius} p-6 sm:p-9`}>
          {selected.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
                {section.heading}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
                {section.body}
              </p>
            </section>
          ))}

          {selected.slug === 'cookies' ? (
            <section className="space-y-4 border-t border-[#E4ECEE] pt-6 dark:border-[#1E3E46]">
              <h2 className="text-lg font-bold text-[#0A3F4A] dark:text-white">
                {copy.policies.cookieControlTitle}
              </h2>

              <div className="rounded-xl border border-[#DCE6E8] bg-[#F5F8F9] p-4 text-sm text-[#3C4F57] dark:border-[#1E3E46] dark:bg-[#0B1F24] dark:text-[#C5DCE0]">
                {copy.policies.cookieEssentialLabel}
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-[#DCE6E8] bg-[#F5F8F9] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#1E3E46] dark:bg-[#0B1F24]">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#0A3F4A] dark:text-white">
                    {copy.policies.cookieAnalyticsLabel}
                  </p>
                  <p className="text-xs leading-relaxed text-[#52656E] dark:text-[#A6C0C5]">
                    {copy.policies.cookieAnalyticsHelp}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={cookieAnalytics}
                  onClick={handleToggleAnalytics}
                  className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                    cookieAnalytics ? 'bg-[#0D8C93]' : 'bg-[#B9C9CE] dark:bg-[#294A52]'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 rounded-full bg-white shadow-xs transition-transform ${
                      cookieAnalytics
                        ? dir === 'rtl'
                          ? '-translate-x-1'
                          : 'translate-x-7'
                        : dir === 'rtl'
                          ? '-translate-x-7'
                          : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {savedFeedback !== 'none' ? (
                <p role="status" className="text-xs font-medium text-[#2E9E5B] dark:text-[#5FD08E]">
                  {copy.policies.cookieSavedNote}
                </p>
              ) : null}
            </section>
          ) : null}
        </article>
      </div>
    );
  }

  return (
    <div className="hc-enter mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <header className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
        <div className="space-y-4 md:col-span-8">
          <div className="flex items-center gap-3">
            <img
              src="/assets/animated/anim-privacy-shield.svg"
              alt=""
              aria-hidden="true"
              className="h-9 w-9 shrink-0"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
              {copy.policies.kicker}
            </p>
          </div>
          <h1 className={`${headingFont} text-3xl font-bold tracking-tight text-[#0A3F4A] sm:text-4xl dark:text-white`}>
            {copy.policies.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#42555E] dark:text-[#C5DCE0]">
            {copy.policies.intro}
          </p>
        </div>
        <div className={`hidden overflow-hidden border ${border} ${surfaceAlt} ${cardRadius} p-3 md:col-span-4 md:block`}>
          <img
            src="/assets/workflow/private-vault.webp"
            alt={lang === 'ur' ? 'رازداری اور محفوظ ڈیٹا کا خاکہ' : 'Data privacy and secure vault illustration'}
            className="aspect-[16/10] w-full rounded-lg object-cover"
            loading="lazy"
          />
        </div>
      </header>

      <StatusNotice tone="warning" className="mt-6">
        {copy.policies.draftNotice}
      </StatusNotice>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {copy.policies.items.map((item) => (
          <Link
            key={item.slug}
            to={`/policies/${item.slug}`}
            className={`group flex flex-col justify-between border ${border} ${surface} ${cardRadius} p-6 transition-colors hover:border-[#0D8C93] dark:hover:border-[#27B3BC]`}
          >
            <div>
              <FileText className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-semibold text-[#0A3F4A] group-hover:text-[#065664] dark:text-white dark:group-hover:text-[#5CD3DA]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
                {item.summary}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#0D8C93] dark:text-[#5CD3DA]">
              <span>{lang === 'ur' ? 'پڑھیں' : 'Read'}</span>
              <ForwardIcon className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
