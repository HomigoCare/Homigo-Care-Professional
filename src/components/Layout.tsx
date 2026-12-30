import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Compass,
  Globe,
  Home,
  LayoutDashboard,
  Mail,
  Map,
  Menu,
  Moon,
  SlidersHorizontal,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';
import { subscribeNewsletter } from '../lib/enquiries';
import { BrandMark } from './BrandMark';
import { StatusNotice } from './StatusNotice';

export function Layout({ children }: { children: ReactNode }) {
  const { lang, dir, theme, copy, isOnline, toggleLang, toggleTheme } = useApp();
  const { user } = useAuth();
  const pt = PORTAL_COPY[lang];
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsConsent, setNewsConsent] = useState(false);
  const [newsState, setNewsState] = useState<'idle' | 'submitting' | 'ok' | 'setup' | 'error' | 'offline' | 'validation'>('idle');
  const [newsErrorKey, setNewsErrorKey] = useState<'email_invalid' | 'consent_required' | null>(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  // Top Bar strictly obeys the 3-zone contract: Brand — 5 clean links — 1 primary CTA
  const topNavLinks = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/join', label: copy.nav.join },
    { to: '/roadmap', label: lang === 'ur' ? 'فیزز' : 'Phases' },
    { to: '/about', label: copy.nav.about },
    { to: '/contact', label: copy.nav.contact },
  ];

  // Mobile 5-tab bar (compact, ≤ 15% viewport height combined with top bar)
  const mobileTabs = [
    { to: '/', label: copy.nav.home, icon: Home, end: true },
    { to: '/join', label: lang === 'ur' ? 'شمولیت' : 'Join', icon: Users },
    { to: '/roadmap', label: lang === 'ur' ? 'فیزز' : 'Phases', icon: Map },
    { to: '/portal', label: lang === 'ur' ? 'پورٹل' : 'Portal', icon: LayoutDashboard },
    { to: '/contact', label: copy.nav.contact, icon: Mail },
  ];

  async function handleNewsletter(e: FormEvent) {
    e.preventDefault();
    setNewsErrorKey(null);
    if (!newsEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsEmail.trim())) {
      setNewsState('validation');
      setNewsErrorKey('email_invalid');
      return;
    }
    if (!newsConsent) {
      setNewsState('validation');
      setNewsErrorKey('consent_required');
      return;
    }
    setNewsState('submitting');
    const result = await subscribeNewsletter(newsEmail, newsConsent, lang);
    if (result.status === 'ok') {
      setNewsState('ok');
      setNewsEmail('');
      setNewsConsent(false);
    } else if (result.status === 'not_configured') {
      setNewsState('setup');
    } else if (result.status === 'offline') {
      setNewsState('offline');
    } else {
      setNewsState('error');
    }
  }

  const primaryActionTo = user ? '/portal' : '/portal';
  const primaryActionLabel = user ? (lang === 'ur' ? 'پورٹل کھولیں' : 'Open Portal') : (lang === 'ur' ? 'پورٹل شروع کریں' : 'Open Portal');

  return (
    <div className="flex min-h-screen flex-col bg-[var(--hc-canvas)] text-[var(--hc-ink)]">
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      {/* Route transition hairline sweep */}
      <div
        key={`bar-${pathname}`}
        aria-hidden="true"
        className="hc-route-bar pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-[var(--hc-accent)]"
      />

      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--hc-line)] bg-[var(--hc-surface)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[68px] lg:gap-8 lg:px-8">
          {/* Zone 1: Brand mark */}
          <Link to="/" aria-label="HOMIGO CARE" className="shrink-0 whitespace-nowrap rounded-lg py-1">
            <BrandMark compact />
          </Link>

          {/* Zone 2: 5 concise single-line text links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {topNavLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative inline-flex h-[68px] shrink-0 items-center whitespace-nowrap text-sm font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--hc-accent)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--hc-accent)]'
                      : 'text-[var(--hc-ink-muted)] hover:text-[var(--hc-ink)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Desktop) / Menu button (Mobile) */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to={primaryActionTo}
              className="hidden min-h-[40px] shrink-0 items-center justify-center rounded-lg bg-[var(--hc-accent)] px-4 py-2 text-sm font-semibold text-[var(--hc-accent-ink)] transition-colors hover:bg-[var(--hc-accent-hover)] whitespace-nowrap md:inline-flex"
            >
              {primaryActionLabel}
            </Link>
            <button
              type="button"
              aria-label={drawerOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--hc-line)] text-[var(--hc-ink)] hover:bg-[var(--hc-surface-subtle)] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label={copy.nav.openMenu}>
          <button
            type="button"
            aria-label={copy.nav.closeMenu}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            className={`relative flex h-full w-[min(86vw,340px)] flex-col bg-[var(--hc-surface)] shadow-2xl ${
              dir === 'rtl' ? 'ms-auto border-s border-[var(--hc-line)]' : 'border-e border-[var(--hc-line)]'
            }`}
          >
            <div className="flex h-[60px] items-center justify-between border-b border-[var(--hc-line)] px-4">
              <BrandMark compact />
              <button
                type="button"
                aria-label={copy.nav.closeMenu}
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--hc-line)] text-[var(--hc-ink)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {[
                { to: '/', label: copy.nav.home, end: true },
                { to: '/join', label: copy.nav.join },
                { to: '/roadmap', label: lang === 'ur' ? 'فیزز اور روڈ میپ' : 'Phases & Roadmap' },
                { to: '/about', label: copy.nav.about },
                { to: '/team', label: copy.nav.team },
                { to: '/families', label: copy.nav.families },
                { to: '/contact', label: copy.nav.contact },
                { to: '/auth', label: pt.navSignIn },
                { to: '/portal', label: pt.navPortal },
                { to: '/admin', label: pt.navAdmin },
                { to: '/settings', label: lang === 'ur' ? 'ڈیزائن اور سیٹنگز' : 'Appearance & Settings' },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[var(--hc-accent-soft)] font-semibold text-[var(--hc-accent)]'
                        : 'text-[var(--hc-ink)] hover:bg-[var(--hc-surface-subtle)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="space-y-3 border-t border-[var(--hc-line)] p-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface-subtle)] px-3 text-sm font-medium text-[var(--hc-ink)]"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.nav.langSwitch}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface-subtle)] px-3 text-sm font-medium text-[var(--hc-ink)]"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
                  <span>{theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}</span>
                </button>
              </div>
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

      {/* Main Content with unmistakable context shift on route change */}
      <main id="main-content" className="flex-1">
        <div key={pathname} className="hc-page-enter">
          {children}
        </div>
      </main>

      {/* Clean Architectural Footer (NO floating pills obstructing controls) */}
      <footer className="mt-20 border-t border-[var(--hc-line)] bg-[var(--hc-surface)] pb-[80px] text-[var(--hc-ink)] md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <BrandMark />
              <p className="text-sm font-medium text-[var(--hc-accent)]">{copy.footer.tagline}</p>
              <p className="max-w-sm text-xs leading-relaxed text-[var(--hc-ink-muted)]">{copy.regionLabel}</p>
              <p className="max-w-sm rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--hc-ink-muted)]">
                {copy.footer.emergency}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-2">
              <h2 className="font-mono text-[11px] font-medium text-[var(--hc-ink-muted)]">
                {copy.footer.exploreHeading}
              </h2>
              <ul className="space-y-1.5 text-sm">
                {[
                  { to: '/', label: copy.nav.home },
                  { to: '/join', label: copy.nav.join },
                  { to: '/roadmap', label: lang === 'ur' ? 'فیزز اور روڈ میپ' : 'Phases & Roadmap' },
                  { to: '/about', label: copy.nav.about },
                  { to: '/team', label: copy.nav.team },
                  { to: '/families', label: copy.nav.families },
                  { to: '/contact', label: copy.nav.contact },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-flex min-h-[30px] items-center text-[var(--hc-ink-muted)] hover:text-[var(--hc-accent)] hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 lg:col-span-2">
              <h2 className="font-mono text-[11px] font-medium text-[var(--hc-ink-muted)]">
                {lang === 'ur' ? 'ورک اسپیس' : 'Workspace'}
              </h2>
              <ul className="space-y-1.5 text-sm">
                {[
                  { to: '/auth', label: pt.navSignIn },
                  { to: '/portal', label: pt.navPortal },
                  { to: '/portal/documents', label: pt.shell.tabs.documents },
                  { to: '/admin', label: pt.navAdmin },
                  { to: '/settings', label: lang === 'ur' ? 'ڈیزائن اور سیٹنگز' : 'Appearance & Settings' },
                  ...copy.policies.items.slice(0, 2).map((p) => ({ to: `/policies/${p.slug}`, label: p.title })),
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-flex min-h-[30px] items-center text-[var(--hc-ink-muted)] hover:text-[var(--hc-accent)] hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 lg:col-span-4">
              <div className="space-y-2.5">
                <h2 className="font-mono text-[11px] font-medium text-[var(--hc-ink-muted)]">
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
                      className="min-h-[42px] flex-1 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-canvas)] px-3.5 text-sm text-[var(--hc-ink)] placeholder:text-[var(--hc-ink-muted)]/70 focus:border-[var(--hc-accent)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={newsState === 'submitting'}
                      className="min-h-[42px] shrink-0 rounded-lg bg-[var(--hc-accent)] px-4 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)] disabled:opacity-60"
                    >
                      {copy.footer.newsletterButton}
                    </button>
                  </div>
                  <label className="flex items-start gap-2 text-xs leading-relaxed text-[var(--hc-ink-muted)]">
                    <input
                      type="checkbox"
                      checked={newsConsent}
                      onChange={(e) => setNewsConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[var(--hc-accent)]"
                    />
                    <span>{copy.footer.newsletterConsent}</span>
                  </label>
                  {newsState === 'ok' ? <p role="status" className="text-xs font-medium text-[var(--hc-ok)]">{copy.footer.newsletterDone}</p> : null}
                  {newsState === 'setup' ? <p role="status" className="text-xs text-[var(--hc-brass)]">{copy.footer.newsletterSetup}</p> : null}
                  {newsState === 'validation' ? (
                    <p role="alert" className="text-xs font-medium text-[var(--hc-err)]">
                      {newsErrorKey === 'consent_required' ? copy.contact.errors.consent_required : copy.contact.errors.email_invalid}
                    </p>
                  ) : null}
                  {newsState === 'offline' ? <p role="status" className="text-xs text-[var(--hc-brass)]">{copy.contact.offlineBanner}</p> : null}
                  {newsState === 'error' ? <p role="alert" className="text-xs text-[var(--hc-err)]">{copy.contact.errorBanner}</p> : null}
                </form>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-canvas)] px-3 text-xs font-medium text-[var(--hc-ink)] hover:border-[var(--hc-accent)]"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.nav.langSwitch}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-canvas)] px-3 text-xs font-medium text-[var(--hc-ink)] hover:border-[var(--hc-accent)]"
                >
                  {theme === 'dark' ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}</span>
                </button>
                <Link
                  to="/settings"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-canvas)] px-3 text-xs font-medium text-[var(--hc-ink)] hover:border-[var(--hc-accent)]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ur' ? 'نئے اسٹائلز' : 'Theme & Styles'}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[var(--hc-line)] pt-6 text-xs text-[var(--hc-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-[var(--hc-accent)]" aria-hidden="true" />
              <span>{copy.footer.rights}</span>
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {copy.policies.items.slice(2).map((p) => (
                <Link key={p.slug} to={`/policies/${p.slug}`} className="hover:text-[var(--hc-accent)] hover:underline">
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed 5-Tab Bottom Bar (height 60px + header 60px = 120px = 14.2% of 844px viewport) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--hc-line)] bg-[var(--hc-surface)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="grid h-[58px] grid-cols-5">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                    isActive ? 'text-[var(--hc-accent)]' : 'text-[var(--hc-ink-muted)]'
                  }`
                }
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                <span className="truncate max-w-[66px]">{tab.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
