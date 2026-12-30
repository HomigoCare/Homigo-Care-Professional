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
  ScrollText,
  Settings,
  ShieldCheck,
  UserCheck,
  UserCog,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';

interface PortalShellProps {
  mode: 'member' | 'admin';
  children: ReactNode;
}

export function PortalShell({ mode, children }: PortalShellProps) {
  const { lang, designMeta } = useApp();
  const { user, roles, isStaff, signOut, phase2Ready, phase3Ready } = useAuth();
  const navigate = useNavigate();
  const t = PORTAL_COPY[lang];
  const { border, surface, cardRadius, btnRadius } = designMeta.styles;

  const memberLinks = [
    { to: '/portal', label: t.shell.tabs.overview, icon: LayoutDashboard, end: true },
    { to: '/portal/profile', label: t.shell.tabs.profile, icon: UserCheck },
    { to: '/portal/documents', label: t.shell.tabs.documents, icon: FileLock2 },
    { to: '/portal/status', label: t.shell.tabs.status, icon: ClipboardCheck },
    { to: '/portal/notifications', label: t.shell.tabs.notifications, icon: Bell },
    { to: '/portal/privacy', label: t.shell.tabs.privacy, icon: ShieldCheck },
    { to: '/portal/settings', label: t.shell.tabs.settings, icon: Settings },
  ];

  const adminLinks = [
    { to: '/admin', label: t.shell.adminTabs.queue, icon: ClipboardCheck, end: true },
    { to: '/admin/roles', label: t.shell.adminTabs.roles, icon: UserCog },
    { to: '/admin/audit', label: t.shell.adminTabs.audit, icon: ScrollText },
    { to: '/admin/flags', label: t.shell.adminTabs.flags, icon: Flag },
  ];

  const links = mode === 'admin' ? adminLinks : memberLinks;

  async function handleSignOut() {
    await signOut();
    navigate('/auth');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Desktop Dark-Teal Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className={`sticky top-[88px] overflow-hidden border border-[#14525E] bg-[#0A3F4A] text-[#E6F2F4] ${cardRadius} dark:bg-[#062329]`}>
            <div className="border-b border-[#185D6B] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8EDEE4]">
                {mode === 'admin' ? t.shell.adminTitle : t.shell.memberTitle}
              </p>
              <p className="mt-1 truncate text-sm font-bold text-white">
                {user ? user.email : t.shell.guestBadge}
              </p>
              <p className="mt-1 text-[11px] text-[#B7D7DC]">
                {user ? roles.join(' · ') : lang === 'ur' ? 'فیز 2/3 ڈرافٹ ورک اسپیس' : 'Phase 2/3 workspace'}
              </p>
            </div>

            <nav className="space-y-1 p-3" aria-label={mode === 'admin' ? 'Admin navigation' : 'Member portal navigation'}>
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#FF7D43] font-semibold text-[#1F2D33]'
                          : 'text-[#DFEEF0] hover:bg-[#11525F] hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="space-y-2 border-t border-[#185D6B] p-3 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-[#06313A] px-3 py-2 text-[#B9D8DD]">
                <span>{lang === 'ur' ? 'فیز 2/3 DB' : 'Phase 2/3 DB'}</span>
                <span className={phase2Ready && phase3Ready ? 'font-semibold text-[#7FE0A4]' : 'font-semibold text-[#FCD486]'}>
                  {phase2Ready && phase3Ready ? (lang === 'ur' ? 'لائیو' : 'Live') : (lang === 'ur' ? 'کنیکٹر باقی' : 'Setup')}
                </span>
              </div>
              {mode === 'member' ? (
                <Link
                  to="/admin"
                  className="flex min-h-[40px] items-center justify-between rounded-lg border border-[#1E6270] px-3 text-[#DFEEF0] hover:bg-[#11525F]"
                >
                  <span>{t.navAdmin}</span>
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  to="/portal"
                  className="flex min-h-[40px] items-center justify-between rounded-lg border border-[#1E6270] px-3 text-[#DFEEF0] hover:bg-[#11525F]"
                >
                  <span>{t.navPortal}</span>
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
              <Link
                to="/"
                className="flex min-h-[38px] items-center gap-2 rounded-lg px-3 text-[#BBD7DC] hover:bg-[#11525F] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.shell.backToSite}</span>
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex min-h-[40px] w-full items-center gap-2 rounded-lg px-3 text-[#FFC4BE] hover:bg-[#4B2326]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.shell.signOut}</span>
                </button>
              ) : (
                <Link
                  to="/auth"
                  className={`flex min-h-[42px] w-full items-center justify-center bg-[#0D8C93] px-3 font-semibold text-white hover:bg-[#12A3AB] ${btnRadius}`}
                >
                  {t.navSignIn}
                </Link>
              )}
            </div>
          </div>
        </aside>

        {/* Mobile Horizontal Pill Nav (clear touch targets, zero overflow) */}
        <div className="lg:hidden">
          <div className={`mb-2 flex items-center justify-between border ${border} ${surface} ${cardRadius} px-4 py-3`}>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0D8C93] dark:text-[#5CD3DA]">
                {mode === 'admin' ? t.shell.adminTitle : t.shell.memberTitle}
              </p>
              <p className="text-xs font-semibold text-[#0A3F4A] dark:text-white">
                {user ? user.email : t.shell.guestBadge}
              </p>
            </div>
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#DCE6E8] px-3 text-xs font-semibold text-[#C62828] dark:border-[#24464F] dark:text-[#F28B82]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.shell.signOut}</span>
              </button>
            ) : (
              <Link
                to="/auth"
                className={`inline-flex min-h-[38px] items-center bg-[#065664] px-3 text-xs font-semibold text-white ${btnRadius}`}
              >
                {t.navSignIn}
              </Link>
            )}
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-2" aria-label="Portal tabs">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap border px-3.5 text-xs font-semibold ${btnRadius} ${
                      isActive
                        ? 'border-[#065664] bg-[#065664] text-white dark:border-[#27B3BC] dark:bg-[#0D8C93]'
                        : `${border} ${surface} text-[#3C4F57] dark:text-[#C5DCE0]`
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            {isStaff || mode === 'member' ? (
              <Link
                to={mode === 'admin' ? '/portal' : '/admin'}
                className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap border ${border} ${surface} px-3.5 text-xs font-semibold text-[#065664] dark:text-[#5CD3DA] ${btnRadius}`}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{mode === 'admin' ? t.navPortal : t.navAdmin}</span>
              </Link>
            ) : null}
          </nav>
        </div>

        {/* Main Workspace */}
        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
