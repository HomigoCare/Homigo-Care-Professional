import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';
import { PortalShell } from '../components/PortalShell';
import { StatusNotice } from '../components/StatusNotice';
import { SelectField, TextField } from '../components/FormField';
import {
  canReviewApplication,
  type ClaimStatus,
  type ClaimType,
  type UserRole,
} from '../lib/portalLogic';
import {
  fetchAdminQueue,
  fetchAuditEvents,
  fetchModuleFlags,
  grantRoleViaEdge,
  submitClaimVerification,
  toggleModuleFlag,
  type AdminApplicationRow,
  type AuditEventRow,
  type ModuleFlag,
} from '../lib/portalService';

const CLAIM_TYPES: ClaimType[] = ['identity', 'education', 'registration', 'experience'];

export function AdminConsolePage() {
  const { lang, designMeta } = useApp();
  const { user, roles, isStaff, isAdmin, phase2Ready, phase3Ready } = useAuth();
  const { pathname } = useLocation();
  const t = PORTAL_COPY[lang];
  const { cardRadius, border, surface, surfaceAlt, headingFont, btnRadius } = designMeta.styles;

  const section = pathname.split('/')[2] || 'queue';

  const [queue, setQueue] = useState<AdminApplicationRow[]>([]);
  const [selectedApp, setSelectedApp] = useState<AdminApplicationRow | null>(null);
  const [searchQ, setSearchQ] = useState('');
  const [claimType, setClaimType] = useState<ClaimType>('identity');
  const [claimStatus, setClaimStatus] = useState<ClaimStatus>('verified');
  const [claimNote, setClaimNote] = useState('');
  const [actionMsg, setActionMsg] = useState<{ tone: 'success' | 'warning' | 'error'; text: string } | null>(null);

  // Roles form
  const [targetUserId, setTargetUserId] = useState('');
  const [targetRole, setTargetRole] = useState<UserRole>('reviewer');
  const [roleScope, setRoleScope] = useState('islamabad');
  const [roleReason, setRoleReason] = useState('');

  // Audit & flags
  const [auditEvents, setAuditEvents] = useState<AuditEventRow[]>([]);
  const [flags, setFlags] = useState<ModuleFlag[]>([]);

  useEffect(() => {
    if (!user || !isStaff) return;
    if (section === 'queue' && phase2Ready) {
      fetchAdminQueue().then((r) => {
        setQueue(r.rows);
        if (r.rows.length > 0 && !selectedApp) setSelectedApp(r.rows[0]);
      });
    }
    if (section === 'audit' && phase2Ready) {
      fetchAuditEvents().then((r) => setAuditEvents(r.events));
    }
    if (section === 'flags' && phase3Ready) {
      fetchModuleFlags().then((r) => setFlags(r.flags));
    }
  }, [user, isStaff, section, phase2Ready, phase3Ready, selectedApp]);

  const filteredQueue = queue.filter((row) =>
    `${row.referenceCode} ${row.pathway} ${row.status} ${row.stepData.fullName ?? ''}`
      .toLowerCase()
      .includes(searchQ.trim().toLowerCase()),
  );

  async function handleSaveVerification(e: FormEvent) {
    e.preventDefault();
    if (!user || !selectedApp) return;
    setActionMsg(null);
    const guard = canReviewApplication({
      actorId: user.id,
      actorRoles: roles,
      applicantId: selectedApp.userId,
      assignedReviewerId: selectedApp.assignedReviewerId,
    });
    if (!guard.allowed) {
      setActionMsg({
        tone: 'error',
        text:
          guard.reason === 'self_review_blocked'
            ? lang === 'ur'
              ? 'خود کا جائزہ ممنوع ہے (Separation of Duties)۔'
              : 'Self-review is strictly blocked by separation of duties.'
            : lang === 'ur'
              ? 'یہ درخواست آپ کو تفویض نہیں کی گئی۔'
              : 'This application is not assigned to you.',
      });
      return;
    }
    const res = await submitClaimVerification({
      applicationId: selectedApp.id,
      claimType,
      status: claimStatus,
      note: claimNote,
    });
    setActionMsg(
      res.ok
        ? { tone: 'success', text: lang === 'ur' ? 'تصدیقی فیصلہ محفوظ اور آڈٹ لاگ میں درج ہو گیا۔' : 'Verification decision saved and logged to immutable audit trail.' }
        : { tone: 'warning', text: res.error ?? t.common.connectorPending },
    );
  }

  async function handleGrantRole(e: FormEvent) {
    e.preventDefault();
    setActionMsg(null);
    const res = await grantRoleViaEdge({
      userId: targetUserId.trim(),
      role: targetRole,
      scope: roleScope.trim() || 'global',
      reason: roleReason.trim(),
    });
    setActionMsg(
      res.ok
        ? { tone: 'success', text: lang === 'ur' ? 'رول تفویض ہو گیا اور آڈٹ لاگ میں لکھا گیا۔' : 'Role assigned and logged to audit trail.' }
        : { tone: 'warning', text: res.error ?? t.common.connectorPending },
    );
  }

  async function handleToggleFlag(flag: ModuleFlag) {
    const next = !flag.enabled;
    const res = await toggleModuleFlag(flag.key, next);
    if (res.ok) {
      setFlags((prev) => prev.map((f) => (f.key === flag.key ? { ...f, enabled: next } : f)));
    } else {
      setActionMsg({ tone: 'error', text: res.error ?? 'Unable to update flag' });
    }
  }

  // Strict RBAC Gate — ZERO fake admin bypass!
  if (!user || !isStaff) {
    return (
      <PortalShell mode="admin">
        <section className={`border ${border} ${surface} ${cardRadius} p-8 text-center sm:p-10`}>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F5F6] text-[#065664] dark:bg-[#133239] dark:text-[#5CD3DA]">
            <Lock className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className={`${headingFont} mt-4 text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
            {lang === 'ur' ? 'محفوظ ریویو کنسول (اجازت درکار)' : 'Restricted Review Console'}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4E616A] dark:text-[#B8D0D5]">
            {!user
              ? lang === 'ur'
                ? 'فیز 3 ریویو قطار، رول مینیجر، آڈٹ لاگ اور فیچر فلیگز صرف تصدیق شدہ Reviewer / Admin / Auditor اکاؤنٹس کے لیے کھلتے ہیں۔ کوئی جعلی ایڈمن لاگ ان موجود نہیں ہے۔'
                : 'Queue reviews, Role Manager, Audit Log, and Feature Flags strictly require a verified Supabase staff session (reviewer, admin, super_admin, or auditor). No mock admin bypass exists.'
              : lang === 'ur'
                ? 'آپ سائن ان ہیں مگر آپ کے اکاؤنٹ کو ابھی ایڈمن یا ریویور رول حاصل نہیں۔ پہلا ایڈمن رول تفویض کرنے کے لیے docs/CONNECTOR_GUIDE_PHASE_2_3.md دیکھیں۔'
                : 'You are signed in, but your account currently holds applicant scope only. See docs/CONNECTOR_GUIDE_PHASE_2_3.md for granting the first super_admin role securely in Supabase SQL.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {!user ? (
              <Link to="/auth" className={`inline-flex min-h-[48px] items-center bg-[#FF7D43] px-6 text-sm font-semibold text-[#1F2D33] hover:bg-[#F26B30] ${btnRadius}`}>
                {t.navSignIn}
              </Link>
            ) : null}
            <Link to="/portal" className={`inline-flex min-h-[48px] items-center border ${border} px-6 text-sm font-semibold text-[#065664] dark:text-[#5CD3DA] ${btnRadius}`}>
              {t.navPortal}
            </Link>
          </div>
          <p className="mt-6 text-xs text-[#5B6B73] dark:text-[#9EB9BF]">
            {phase2Ready && phase3Ready
              ? lang === 'ur'
                ? 'ڈیٹا بیس اسٹیٹس: فیز 2/3 ٹیبلز لائیو ہیں۔'
                : 'Database status: Phase 2/3 tables are live.'
              : lang === 'ur'
                ? 'ڈیٹا بیس اسٹیٹس: SQL مائیگریشن 004 اور 005 چلانا باقی ہے۔'
                : 'Database status: Migrations 004 & 005 pending in Supabase SQL Editor.'}
          </p>
        </section>
      </PortalShell>
    );
  }

  return (
    <PortalShell mode="admin">
      <div className="space-y-6">
        {actionMsg ? <StatusNotice tone={actionMsg.tone}>{actionMsg.text}</StatusNotice> : null}

        {/* REVIEW QUEUE & SPLIT-PANE REVIEW (D01, D02) */}
        {section === 'queue' ? (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            <section className={`border ${border} ${surface} ${cardRadius} p-5 xl:col-span-5`}>
              <h1 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
                {t.shell.adminTabs.queue}
              </h1>
              <div className="relative mt-4">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B73]" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  placeholder={lang === 'ur' ? 'حوالہ یا نام تلاش کریں' : 'Search reference or name'}
                  className="min-h-[44px] w-full rounded-xl border border-[#CBD8DC] bg-white pe-3 ps-9 text-sm dark:border-[#24464F] dark:bg-[#0B1F24] dark:text-white"
                />
              </div>
              <ul className="mt-4 space-y-2">
                {filteredQueue.length === 0 ? (
                  <li className="py-6 text-center text-xs text-[#52656E] dark:text-[#A6C0C5]">
                    {lang === 'ur' ? 'کوئی درخواست نہیں ملی۔' : 'No applications in queue yet.'}
                  </li>
                ) : (
                  filteredQueue.map((row) => (
                    <li key={row.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedApp(row)}
                        className={`w-full border p-3 text-start transition-colors ${cardRadius} ${
                          selectedApp?.id === row.id
                            ? 'border-[#065664] bg-[#E6F5F6]/70 dark:border-[#27B3BC] dark:bg-[#133239]'
                            : `${border} ${surfaceAlt}`
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-[#0A3F4A] dark:text-white">{row.referenceCode}</span>
                          <span className="uppercase text-[#0D8C93] dark:text-[#5CD3DA]">{row.status}</span>
                        </div>
                        <p className="mt-1 text-xs text-[#52656E] dark:text-[#A6C0C5]">
                          {row.stepData.fullName || 'Unnamed'} · {row.pathway} · {row.completionPct}%
                        </p>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </section>

            <section className={`border ${border} ${surface} ${cardRadius} p-6 xl:col-span-7`}>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0D8C93]" aria-hidden="true" />
                <h2 className={`${headingFont} text-xl font-bold text-[#0A3F4A] dark:text-white`}>
                  {lang === 'ur' ? 'الگ الگ تصدیق پینل' : 'Separate Claim Review'}
                </h2>
              </div>
              {!selectedApp ? (
                <p className="mt-6 text-sm text-[#52656E] dark:text-[#A6C0C5]">
                  {lang === 'ur' ? 'جائزہ کے لیے بائیں جانب سے درخواست منتخب کریں۔' : 'Select an application from the queue.'}
                </p>
              ) : (
                <form onSubmit={handleSaveVerification} className="mt-5 space-y-4">
                  <div className={`border ${border} ${surfaceAlt} ${cardRadius} p-4 text-xs`}>
                    <p className="font-bold text-[#0A3F4A] dark:text-white">{selectedApp.referenceCode}</p>
                    <p className="mt-1 text-[#52656E] dark:text-[#A6C0C5]">
                      {selectedApp.stepData.fullName} · {selectedApp.pathway} · {selectedApp.stepData.institution}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <SelectField id="rev-claim" label="Claim track" value={claimType} onChange={(e) => setClaimType(e.target.value as ClaimType)}>
                      {CLAIM_TYPES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </SelectField>
                    <SelectField id="rev-status" label="Decision" value={claimStatus} onChange={(e) => setClaimStatus(e.target.value as ClaimStatus)}>
                      <option value="pending">pending</option>
                      <option value="verified">verified</option>
                      <option value="needs_info">needs_info</option>
                      <option value="rejected">rejected</option>
                      <option value="not_applicable">not_applicable</option>
                    </SelectField>
                  </div>
                  <TextField id="rev-note" label="Reviewer note" value={claimNote} onChange={(e) => setClaimNote(e.target.value)} />
                  <button type="submit" className={`min-h-[48px] bg-[#065664] px-6 text-sm font-semibold text-white hover:bg-[#0A3F4A] ${btnRadius}`}>
                    {lang === 'ur' ? 'فیصلہ محفوظ کریں' : 'Record claim decision'}
                  </button>
                </form>
              )}
            </section>
          </div>
        ) : null}

        {/* ROLE MANAGER (D09) */}
        {section === 'roles' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>{t.shell.adminTabs.roles}</h1>
            {!isAdmin ? (
              <StatusNotice tone="warning" className="mt-4">Admin / super_admin role required.</StatusNotice>
            ) : (
              <form onSubmit={handleGrantRole} className="mt-5 max-w-xl space-y-4">
                <TextField id="role-uid" label="Target User UUID" required value={targetUserId} onChange={(e) => setTargetUserId(e.target.value)} />
                <SelectField id="role-name" label="Role" value={targetRole} onChange={(e) => setTargetRole(e.target.value as UserRole)}>
                  <option value="reviewer">reviewer</option>
                  <option value="auditor">auditor</option>
                  <option value="admin">admin (super_admin only)</option>
                  <option value="super_admin">super_admin (super_admin only)</option>
                </SelectField>
                <TextField id="role-scope" label="Scope" value={roleScope} onChange={(e) => setRoleScope(e.target.value)} />
                <TextField id="role-reason" label="Mandatory audit reason" required value={roleReason} onChange={(e) => setRoleReason(e.target.value)} />
                <button type="submit" className={`min-h-[48px] bg-[#065664] px-6 text-sm font-semibold text-white ${btnRadius}`}>
                  Grant role via Edge Function
                </button>
              </form>
            )}
          </section>
        ) : null}

        {/* IMMUTABLE AUDIT LOG (D10) */}
        {section === 'audit' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>{t.shell.adminTabs.audit}</h1>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead className="border-b border-[#DCE6E8] text-[#5B6B73] dark:border-[#1E3E46]">
                  <tr>
                    <th className="py-2 pe-4 text-start">Time</th>
                    <th className="py-2 pe-4 text-start">Action</th>
                    <th className="py-2 pe-4 text-start">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EFF1] dark:divide-[#1E3E46]">
                  {auditEvents.length === 0 ? (
                    <tr><td colSpan={3} className="py-6 text-center text-[#52656E]">No audit events recorded yet.</td></tr>
                  ) : (
                    auditEvents.map((ev) => (
                      <tr key={ev.id}>
                        <td className="py-2.5 pe-4 tabular-nums">{new Date(ev.createdAt).toLocaleString()}</td>
                        <td className="py-2.5 pe-4 font-mono font-semibold text-[#065664] dark:text-[#5CD3DA]">{ev.action}</td>
                        <td className="py-2.5 pe-4 font-mono">{ev.targetType}:{ev.targetId.slice(0, 8)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {/* FEATURE FLAGS (D13) */}
        {section === 'flags' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>{t.shell.adminTabs.flags}</h1>
            <ul className="mt-5 space-y-3">
              {flags.length === 0 ? (
                <li className="text-sm text-[#52656E]">No flags loaded (run SQL migration 005).</li>
              ) : (
                flags.map((f) => (
                  <li key={f.key} className={`flex items-center justify-between gap-4 border ${border} ${surfaceAlt} ${cardRadius} p-4`}>
                    <div>
                      <p className="text-sm font-bold text-[#0A3F4A] dark:text-white">{f.label}</p>
                      <p className="text-xs text-[#52656E] dark:text-[#A6C0C5]">{f.description}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={f.enabled}
                      disabled={!isAdmin}
                      onClick={() => handleToggleFlag(f)}
                      className={`inline-flex min-h-[38px] shrink-0 items-center rounded-full px-4 text-xs font-semibold transition-colors disabled:opacity-50 ${
                        f.enabled ? 'bg-[#2E9E5B] text-white' : 'bg-[#DCE6E8] text-[#1F2D33] dark:bg-[#1E3E46] dark:text-white'
                      }`}
                    >
                      {f.enabled ? 'ON' : 'OFF'}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </section>
        ) : null}
      </div>
    </PortalShell>
  );
}
