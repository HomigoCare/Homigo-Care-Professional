import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Globe,
  HeartHandshake,
  Home,
  Info,
  Mail,
  Menu,
  Moon,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';
import { subscribeNewsletter } from '../lib/enquiries';
import { BrandMark } from './BrandMark';
import { DesignSwitcher } from './DesignSwitcher';
import { StatusNotice } from './StatusNotice';

export function Layout({ children }: { children: ReactNode }) {
  const { copy, lang, theme, designMeta, toggleLang, toggleTheme, isOnline } = useApp();
  const { user } = useAuth();
  const pt = PORTAL_COPY[lang];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsConsent, setNewsConsent] = useState(false);
  const [newsState, setNewsState] = useState<'idle' | 'submitting' | 'ok' | 'setup' | 'error' | 'offline' | 'validation'>('idle');
  const [newsErrorKey, setNewsErrorKey] = useState<string>('');

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (drawerOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const navItems = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/about', label: copy.nav.about },
    { to: '/join', label: copy.nav.join },
    { to: '/families', label: copy.nav.families },
    { to: '/contact', label: copy.nav.contact },
  ];

  const mobileTabs = [
    { to: '/', label: copy.mobileTabs.home, icon: Home, end: true },
    { to: '/about', label: copy.mobileTabs.about, icon: Info },
    { to: '/join', label: copy.mobileTabs.join, icon: Users },
    { to: '/families', label: copy.mobileTabs.families, icon: HeartHandshake },
    { to: '/contact', label: copy.mobileTabs.contact, icon: Mail },
  ];

  async function handleNewsletter(e: FormEvent) {
    e.preventDefault();
    setNewsState('submitting');
    setNewsErrorKey('');
    const result = await subscribeNewsletter(newsEmail, newsConsent, lang);
    if (result.status === 'ok') {
      setNewsState('ok');
      setNewsEmail('');
      setNewsConsent(false);
    } else if (result.status === 'not_configured') {
      setNewsState('setup');
    } else if (result.status === 'offline') {
      setNewsState('offline');
    } else if (result.status === 'validation_error') {
      setNewsState('validation');
      setNewsErrorKey(result.errors.email || result.errors.consent || 'email_invalid');
    } else {
      setNewsState('error');
    }
  }

  return (
    <div className={`flex min-h-screen flex-col text-[#1F2D33] transition-colors duration-300 dark:text-[#EDF5F6] ${designMeta.styles.pageBg}`}>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      {/* Header: Desktop 3-zone top bar / Mobile compact 52px bar */}
      <header className={`sticky top-0 z-40 transition-colors duration-300 ${designMeta.styles.headerSurface}`}>
        <div className="mx-auto flex h-[52px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[68px] lg:px-8">
          {/* Zone 1: Brand mark */}
          <Link to="/" className="flex shrink-0 items-center rounded-lg py-1" aria-label={copy.brand}>
            <BrandMark variant={theme === 'dark' ? 'white' : 'color'} compact className="lg:hidden" />
            <BrandMark variant={theme === 'dark' ? 'white' : 'color'} className="hidden lg:block" />
          </Link>

          {/* Zone 2: Desktop primary links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => {
              const activeAccentMap: Record<string, string> = {
                default: 'after:bg-[#0D8C93] dark:after:bg-[#27B3BC]',
                editorial: 'after:bg-[#065664] dark:after:bg-[#5CD3DA]',
                swiss: 'after:bg-[#FF7D43] dark:after:bg-[#FF7D43]',
                humanist: 'after:bg-[#0D8C93] dark:after:bg-[#5CD3DA]',
                executive: 'after:bg-[#FEB83C] dark:after:bg-[#FEB83C]',
                glass: 'after:bg-[#27B3BC] dark:after:bg-[#27B3BC]',
              };
              const activeUnderline = activeAccentMap[designMeta.id] ?? activeAccentMap.default;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative whitespace-nowrap py-2 text-[14px] font-medium transition-colors ${
                      isActive
                        ? `text-[#065664] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] ${activeUnderline} dark:text-[#5CD3DA]`
                        : 'text-[#3C4F57] hover:text-[#065664] dark:text-[#C5DCE0] dark:hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Desktop primary CTA + quiet utility */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-sm font-medium text-[#3C4F57] transition-colors hover:bg-[#E6F5F6] hover:text-[#065664] dark:text-[#C5DCE0] dark:hover:bg-[#133239] dark:hover:text-white"
              aria-label={`Switch language to ${lang === 'en' ? 'Urdu' : 'English'}`}
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{copy.nav.langSwitch}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#3C4F57] transition-colors hover:bg-[#E6F5F6] hover:text-[#065664] dark:text-[#C5DCE0] dark:hover:bg-[#133239] dark:hover:text-white"
              aria-label={theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
              title={theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
            <Link
              to={user ? '/portal' : '/auth'}
              className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-lg px-2.5 text-sm font-medium text-[#065664] transition-colors hover:bg-[#E6F5F6] dark:text-[#5CD3DA] dark:hover:bg-[#133239]"
            >
              {user ? pt.navPortal : pt.navSignIn}
            </Link>
            <Link
              to="/join"
              className={`ms-1 inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap bg-[#FF7D43] px-4 text-sm font-semibold text-[#1F2D33] transition-colors hover:bg-[#F26B30] ${designMeta.styles.btnRadius}`}
            >
              {copy.nav.joinCta}
            </Link>
          </div>

          {/* Mobile compact controls */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 min-w-[44px] items-center justify-center whitespace-nowrap rounded-lg px-2 text-xs font-semibold text-[#065664] transition-colors hover:bg-[#E6F5F6] dark:text-[#5CD3DA] dark:hover:bg-[#133239]"
              aria-label={`Switch language to ${lang === 'en' ? 'Urdu' : 'English'}`}
            >
              {copy.nav.langSwitch}
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1F2D33] transition-colors hover:bg-[#E6F5F6] dark:text-[#EDF5F6] dark:hover:bg-[#133239]"
              aria-label={copy.nav.openMenu}
              aria-expanded={drawerOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div
            className="absolute inset-0 bg-[#0A3F4A]/50 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 end-0 flex w-[min(320px,86vw)] flex-col border-s border-[#DCE6E8] bg-white shadow-xl dark:border-[#1E3E46] dark:bg-[#0B1F24]">
            <div className="flex h-[56px] items-center justify-between border-b border-[#DCE6E8] px-4 dark:border-[#1E3E46]">
              <BrandMark variant={theme === 'dark' ? 'white' : 'color'} compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1F2D33] hover:bg-[#E6F5F6] dark:text-[#EDF5F6] dark:hover:bg-[#133239]"
                aria-label={copy.nav.closeMenu}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Mobile menu">
              {[
                { to: '/', label: copy.nav.home },
                { to: '/about', label: copy.nav.about },
                { to: '/join', label: copy.nav.join },
                { to: '/team', label: copy.nav.team },
                { to: '/families', label: copy.nav.families },
                { to: '/contact', label: copy.nav.contact },
                { to: '/policies', label: copy.nav.policies },
                { to: '/portal', label: pt.navPortal },
                { to: '/admin', label: pt.navAdmin },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-xl px-4 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E6F5F6] text-[#065664] dark:bg-[#14353D] dark:text-[#5CD3DA]'
                        : 'text-[#1F2D33] hover:bg-[#F5F8F9] dark:text-[#DCE8EB] dark:hover:bg-[#112A31]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="space-y-3 border-t border-[#DCE6E8] p-4 dark:border-[#1E3E46]">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DCE6E8] bg-[#F5F8F9] px-3 text-sm font-medium text-[#1F2D33] dark:border-[#24464F] dark:bg-[#0F262C] dark:text-[#EDF5F6]"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.nav.langSwitch}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DCE6E8] bg-[#F5F8F9] px-3 text-sm font-medium text-[#1F2D33] dark:border-[#24464F] dark:bg-[#0F262C] dark:text-[#EDF5F6]"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}</span>
                </button>
              </div>
              <Link
                to="/join"
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#FF7D43] px-4 text-sm font-semibold text-[#1F2D33] hover:bg-[#F26B30]"
              >
                {copy.nav.joinCta}
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Offline Banner */}
      {!isOnline ? (
        <div className="mx-auto w-full max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <StatusNotice tone="offline">{copy.contact.offlineBanner}</StatusNotice>
        </div>
      ) : null}

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer: Design-synced Calm Dark Teal */}
      <footer className={`mt-20 pb-[84px] text-[#E6F2F4] transition-colors duration-300 lg:pb-20 ${designMeta.styles.footerBg}`}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand + notices */}
            <div className="space-y-4 lg:col-span-4">
              <BrandMark variant="white" />
              <p className="text-sm font-medium text-[#AEE4E8]">{copy.footer.tagline}</p>
              <p className="max-w-sm text-xs leading-relaxed text-[#C5DDE1]">
                {copy.regionLabel}
              </p>
              <p className="max-w-sm rounded-lg border border-[#1E606D] bg-[#06313A]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#E3F1F3]">
                {copy.footer.emergency}
              </p>
            </div>

            {/* Explore links */}
            <div className="space-y-3 lg:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9EDBE0]">
                {copy.footer.exploreHeading}
              </h2>
              <ul className="space-y-2 text-sm">
                {[
                  { to: '/', label: copy.nav.home },
                  { to: '/about', label: copy.nav.about },
                  { to: '/join', label: copy.nav.join },
                  { to: '/team', label: copy.nav.team },
                  { to: '/families', label: copy.nav.families },
                  { to: '/contact', label: copy.nav.contact },
                  { to: '/portal', label: pt.navPortal },
                  { to: '/admin', label: pt.navAdmin },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-flex min-h-[32px] items-center text-[#DFEEF0] transition-colors hover:text-white hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policy links */}
            <div className="space-y-3 lg:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9EDBE0]">
                {copy.footer.policiesHeading}
              </h2>
              <ul className="space-y-2 text-sm">
                {copy.policies.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/policies/${item.slug}`}
                      className="inline-flex min-h-[32px] items-center text-[#DFEEF0] transition-colors hover:text-white hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter + Preferences */}
            <div className="space-y-5 lg:col-span-4">
              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9EDBE0]">
                  {copy.footer.newsletterHeading}
                </h2>
                <form onSubmit={handleNewsletter} className="space-y-2.5" noValidate>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      {copy.footer.newsletterHeading}
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={newsEmail}
                      onChange={(e) => setNewsEmail(e.target.value)}
                      placeholder={copy.footer.newsletterPlaceholder}
                      className="min-h-[44px] flex-1 rounded-xl border border-[#246875] bg-[#06313A] px-3.5 text-sm text-white placeholder:text-[#8FB7BE] focus:border-[#27B3BC] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={newsState === 'submitting'}
                      className="min-h-[44px] shrink-0 rounded-xl bg-[#0D8C93] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#12A3AB] disabled:opacity-60"
                    >
                      {copy.footer.newsletterButton}
                    </button>
                  </div>
                  <label className="flex items-start gap-2 text-xs leading-relaxed text-[#CFE4E7]">
                    <input
                      type="checkbox"
                      checked={newsConsent}
                      onChange={(e) => setNewsConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#2C7280] bg-[#06313A] accent-[#FF7D43]"
                    />
                    <span>{copy.footer.newsletterConsent}</span>
                  </label>
                  {newsState === 'ok' ? (
                    <p role="status" className="text-xs font-medium text-[#7FE0A4]">
                      {copy.footer.newsletterDone}
                    </p>
                  ) : null}
                  {newsState === 'setup' ? (
                    <p role="status" className="text-xs leading-relaxed text-[#FCD486]">
                      {copy.footer.newsletterSetup}
                    </p>
                  ) : null}
                  {newsState === 'validation' ? (
                    <p role="alert" className="text-xs font-medium text-[#FFB4AE]">
                      {newsErrorKey === 'consent_required'
                        ? copy.contact.errors.consent_required
                        : copy.contact.errors.email_invalid}
                    </p>
                  ) : null}
                  {newsState === 'offline' ? (
                    <p role="status" className="text-xs text-[#FCD486]">
                      {copy.contact.offlineBanner}
                    </p>
                  ) : null}
                  {newsState === 'error' ? (
                    <p role="alert" className="text-xs text-[#FFB4AE]">
                      {copy.contact.errorBanner}
                    </p>
                  ) : null}
                </form>
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9EDBE0]">
                  {copy.footer.settingsHeading}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#246875] px-3 text-xs font-medium text-white hover:bg-[#0D505D]"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.nav.langSwitch}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#246875] px-3 text-xs font-medium text-white hover:bg-[#0D505D]"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#1C5D6A] pt-6 text-xs text-[#BBD7DC] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.cookieNotice}</p>
          </div>
        </div>
      </footer>

      {/* Android Mobile Fixed Bottom Navigation (60px, 5 tabs) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE6E8] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden dark:border-[#1E3E46] dark:bg-[#0A1E23]/95"
      >
        <div className="grid h-[60px] grid-cols-5">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#065664] before:absolute before:top-0 before:h-[2px] before:w-8 before:bg-[#FF7D43] dark:text-[#5CD3DA]'
                      : 'text-[#5B6B73] hover:text-[#065664] dark:text-[#9EB9BF] dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="max-w-full truncate px-1">{tab.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Floating 6-Design Studio Switcher (unobtrusive, clear of mobile bottom bar) */}
      <DesignSwitcher />
    </div>
  );
}
