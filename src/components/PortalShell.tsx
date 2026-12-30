import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  ClipboardCheck,
  FileLock2,
  Flag,
  LayoutDashboard,
  LogOut,
  Map,
  ScrollText,
  Settings,
  ShieldCheck,
  UserCheck,
  UserCog,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';
import { BrandMark } from './BrandMark';

interface PortalShellProps {
  mode: 'member' | 'admin';
  children: ReactNode;
}

export function PortalShell({ mode, children }: PortalShellProps) {
  const { lang } = useApp();
  const { user, roles, signOut, phase2Ready, phase3Ready } = useAuth();
  const navigate = useNavigate();
  const t = PORTAL_COPY[lang];

  const memberLinks = [
    { to: '/portal', label: t.shell.tabs.overview, step: '00', icon: LayoutDashboard, end: true },
    { to: '/portal/profile', label: t.shell.tabs.profile, step: '01', icon: UserCheck },
    { to: '/portal/documents', label: t.shell.tabs.documents, step: '02', icon: FileLock2 },
    { to: '/portal/status', label: t.shell.tabs.status, step: '03', icon: ClipboardCheck },
    { to: '/portal/notifications', label: t.shell.tabs.notifications, step: '04', icon: Bell },
    { to: '/portal/privacy', label: t.shell.tabs.privacy, step: '05', icon: ShieldCheck },
    { to: '/portal/settings', label: t.shell.tabs.settings, step: '06', icon: Settings },
  ];

  const adminLinks = [
    { to: '/admin', label: t.shell.adminTabs.queue, step: '01', icon: ClipboardCheck, end: true },
    { to: '/admin/roles', label: t.shell.adminTabs.roles, step: '02', icon: UserCog },
    { to: '/admin/audit', label: t.shell.adminTabs.audit, step: '03', icon: ScrollText },
    { to: '/admin/flags', label: t.shell.adminTabs.flags, step: '04', icon: Flag },
  ];

  const links = mode === 'admin' ? adminLinks : memberLinks;
  const dbReady = phase2Ready && phase3Ready;

  async function handleSignOut() {
    await signOut();
    navigate('/auth');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Clean Architectural Sidebar (Desktop) */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[92px] rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-4">
            {/* Workspace Identity */}
            <div className="mb-4 flex items-center gap-3 border-b border-[var(--hc-line)] pb-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--hc-line)] bg-white p-1.5">
                <BrandMark variant="icon" compact />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">
                  {mode === 'admin' ? t.shell.adminTitle : t.shell.memberTitle}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-[var(--hc-ink)]">
                  {user ? user.email : t.shell.guestBadge}
                </p>
                <p className="mt-0.5 text-xs text-[var(--hc-ink-muted)]">
                  {user
                    ? roles.join(' · ')
                    : lang === 'ur'
                      ? 'گیسٹ پری ویو · سنک کے لیے سائن ان کریں'
                      : 'Guest preview · sign in to sync'}
                </p>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-[var(--hc-surface-subtle)] p-1">
              <Link
                to="/portal"
                className={`flex min-h-[34px] items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                  mode === 'member'
                    ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm'
                    : 'text-[var(--hc-ink-muted)] hover:text-[var(--hc-ink)]'
                }`}
              >
                {lang === 'ur' ? 'ممبر' : 'Member'}
              </Link>
              <Link
                to="/admin"
                className={`flex min-h-[34px] items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                  mode === 'admin'
                    ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm'
                    : 'text-[var(--hc-ink-muted)] hover:text-[var(--hc-ink)]'
                }`}
              >
                {lang === 'ur' ? 'ریویو' : 'Review'}
              </Link>
            </div>

            {/* Numbered Workspace Navigation */}
            <nav className="space-y-1" aria-label={mode === 'admin' ? 'Admin navigation' : 'Member portal navigation'}>
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex min-h-[42px] items-center justify-between gap-2.5 rounded-xl px-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--hc-accent-soft)] font-semibold text-[var(--hc-accent)]'
                          : 'text-[var(--hc-ink-muted)] hover:bg-[var(--hc-surface-subtle)] hover:text-[var(--hc-ink)]'
                      }`
                    }
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="font-mono text-[10px] opacity-60 tabular-nums">{item.step}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Footer utilities */}
            <div className="mt-5 space-y-2 border-t border-[var(--hc-line)] pt-4 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-[var(--hc-surface-subtle)] px-3 py-2 text-[var(--hc-ink-muted)]">
                <span>{lang === 'ur' ? 'ڈیٹا بیس' : 'Database'}</span>
                <span className={dbReady ? 'font-semibold text-[var(--hc-ok)]' : 'font-semibold text-[var(--hc-brass)]'}>
                  {dbReady ? (lang === 'ur' ? 'کنیکٹڈ' : 'Connected') : lang === 'ur' ? 'سیٹ اپ باقی' : 'Setup pending'}
                </span>
              </div>
              <Link
                to="/roadmap"
                className="flex min-h-[36px] items-center gap-2 rounded-lg px-3 text-[var(--hc-ink-muted)] hover:bg-[var(--hc-surface-subtle)] hover:text-[var(--hc-ink)]"
              >
                <Map className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ur' ? 'سارے فیزز دیکھیں' : 'All phases map'}</span>
              </Link>
              <Link
                to="/"
                className="flex min-h-[36px] items-center gap-2 rounded-lg px-3 text-[var(--hc-ink-muted)] hover:bg-[var(--hc-surface-subtle)] hover:text-[var(--hc-ink)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.shell.backToSite}</span>
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex min-h-[38px] w-full items-center gap-2 rounded-lg px-3 text-[var(--hc-err)] hover:bg-[var(--hc-err-soft)]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.shell.signOut}</span>
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="mt-1 flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[var(--hc-accent)] px-3 font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)]"
                >
                  {t.navSignIn}
                </Link>
              )}
            </div>
          </div>
        </aside>

        {/* Mobile Segmented Header & Horizontal Nav */}
        <div className="space-y-3 lg:hidden">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--hc-line)] bg-white p-1">
                <BrandMark variant="icon" compact className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium text-[var(--hc-accent)]">
                  {mode === 'admin' ? t.shell.adminTitle : t.shell.memberTitle}
                </p>
                <p className="truncate text-sm font-semibold text-[var(--hc-ink)]">
                  {user ? user.email : t.shell.guestBadge}
                </p>
              </div>
            </div>
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[var(--hc-line)] px-3 text-xs font-semibold text-[var(--hc-err)]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.shell.signOut}</span>
              </button>
            ) : (
              <Link
                to="/auth"
                className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg bg-[var(--hc-accent)] px-3 text-xs font-semibold text-[var(--hc-accent-ink)]"
              >
                {t.navSignIn}
              </Link>
            )}
          </div>

          <nav className="flex gap-1.5 overflow-x-auto pb-1" aria-label="Portal tabs">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-[var(--hc-accent)] bg-[var(--hc-accent)] text-[var(--hc-accent-ink)]'
                        : 'border-[var(--hc-line)] bg-[var(--hc-surface)] text-[var(--hc-ink-muted)]'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <Link
              to={mode === 'admin' ? '/portal' : '/admin'}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface)] px-3 text-xs font-semibold text-[var(--hc-accent)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{mode === 'admin' ? (lang === 'ur' ? 'ممبر' : 'Member') : lang === 'ur' ? 'ریویو' : 'Review'}</span>
            </Link>
          </nav>
        </div>

        {/* Main Content Viewport */}
        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
