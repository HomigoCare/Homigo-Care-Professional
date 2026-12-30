import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function NotFoundPage() {
  const { copy, designMeta } = useApp();
  const { headingFont, btnRadius } = designMeta.styles;

  return (
    <div className="hc-enter mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24">
      <img
        src="/assets/states/state-404.webp"
        alt="404 illustration"
        className="mb-4 h-48 w-48 object-contain sm:h-56 sm:w-56"
      />
      <p className="font-display text-5xl font-bold tabular-nums text-[#0D8C93] dark:text-[#5CD3DA]">
        404
      </p>
      <h1 className={`${headingFont} mt-3 text-2xl font-bold text-[#0A3F4A] sm:text-3xl dark:text-white`}>
        {copy.notFound.title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#52656E] dark:text-[#B5CCD1]">
        {copy.notFound.body}
      </p>
      <Link
        to="/"
        className={`mt-8 inline-flex min-h-[48px] items-center justify-center bg-[#065664] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0A3F4A] dark:bg-[#0D8C93] dark:hover:bg-[#12A3AB] ${btnRadius}`}
      >
        {copy.notFound.backHome}
      </Link>
    </div>
  );
}
