import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Download,
  FileLock2,
  Plus,
  Save,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';
import { PortalShell } from '../components/PortalShell';
import { StatusNotice } from '../components/StatusNotice';
import { SelectField, TextareaField, TextField } from '../components/FormField';
import { supabase } from '../lib/supabase';
import {
  PAKISTAN_ZONES,
  calculateProfileCompletion,
  checkAgeEligibility,
  formatBytes,
  getDocumentExpiryState,
  getRegistrationBodyForPathway,
  type ClaimType,
  type DocumentCategory,
  type PathwayType,
  type ProfileDraft,
} from '../lib/portalLogic';
import {
  createDataRequest,
  fetchMyDocuments,
  fetchNotifications,
  loadLocalDocMeta,
  loadLocalDraft,
  loadRemoteApplication,
  markNotificationRead,
  prepareAndUploadDocument,
  requestSignedDocumentLink,
  saveLocalDraft,
  submitApplicationViaEdge,
  syncDraftToSupabase,
  type DocumentRecord,
  type NotificationItem,
  type StoredDraftEnvelope,
  type VerificationClaim,
} from '../lib/portalService';

const CLAIM_TYPES: ClaimType[] = ['identity', 'education', 'registration', 'experience'];

const DOC_CATEGORIES: Array<{ value: DocumentCategory; en: string; ur: string }> = [
  { value: 'identity_cnic', en: 'Identity (CNIC / Passport)', ur: 'شناخت (CNIC / پاسپورٹ)' },
  { value: 'academic_transcript', en: 'Academic Transcript', ur: 'تعلیمی ٹرانسکرپٹ' },
  { value: 'degree_certificate', en: 'Degree / Diploma Certificate', ur: 'ڈگری / ڈپلومہ سرٹیفکیٹ' },
  { value: 'registration_licence', en: 'PMDC / PNMC / AHPC Registration', ur: 'PMDC / PNMC / AHPC رجسٹریشن' },
  { value: 'student_id', en: 'Student ID Card (optional)', ur: 'اسٹوڈنٹ آئی ڈی کارڈ (اختیاری)' },
  { value: 'experience_letter', en: 'Experience Letter', ur: 'تجربے کا سرٹیفکیٹ' },
  { value: 'cv_resume', en: 'CV / Resume', ur: 'سی وی / ریزیومے' },
  { value: 'student_video', en: 'Student 1-min Video (MP4/WebM)', ur: 'طلبہ کی 1 منٹ کی ویڈیو (MP4/WebM)' },
];

export function MemberPortalPage() {
  const { lang, dir, theme, isOnline, designMeta, toggleLang, toggleTheme } = useApp();
  const { user, phase2Ready, phase3Ready } = useAuth();
  const { pathname } = useLocation();
  const t = PORTAL_COPY[lang];
  const { cardRadius, border, surface, surfaceAlt, headingFont, btnRadius } = designMeta.styles;
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  const section = pathname.split('/')[2] || 'overview';

  // Autosave draft state
  const [envelope, setEnvelope] = useState<StoredDraftEnvelope>(() => loadLocalDraft());
  const [saveBadge, setSaveBadge] = useState<'idle' | 'saving' | 'local' | 'server' | 'offline'>('idle');
  const [claims, setClaims] = useState<VerificationClaim[]>([]);
  const [docs, setDocs] = useState<DocumentRecord[]>(() => loadLocalDocMeta());
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Document upload UI
  const [docCategory, setDocCategory] = useState<DocumentCategory>('academic_transcript');
  const [docExpiry, setDocExpiry] = useState('');
  const [docFeedback, setDocFeedback] = useState<{ tone: 'info' | 'success' | 'warning' | 'error'; text: string } | null>(null);
  const [uploading, setUploading] = useState(false);

  // Privacy/Data request UI
  const [reqType, setReqType] = useState<'export' | 'correction' | 'deletion'>('export');
  const [reqNotes, setReqNotes] = useState('');
  const [reqMsg, setReqMsg] = useState<{ tone: 'success' | 'warning' | 'error'; text: string } | null>(null);

  // Submit application UI
  const [submitMsg, setSubmitMsg] = useState<{ tone: 'success' | 'warning' | 'error'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Password change UI
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');

  // Load remote Supabase data when authenticated
  useEffect(() => {
    if (!user) return;
    let active = true;
    loadRemoteApplication(user.id).then((res) => {
      if (!active) return;
      if (res.envelope) setEnvelope(res.envelope);
      setClaims(res.claims);
    });
    fetchMyDocuments(user.id).then((res) => {
      if (!active) return;
      setDocs(res.docs);
    });
    fetchNotifications(user.id).then((res) => {
      if (!active) return;
      setNotifications(res.items);
    });
    return () => {
      active = false;
    };
  }, [user]);

  // Debounced autosave (always saves locally, syncs to Supabase when signed in & online)
  const timerRef = useRef<number | null>(null);
  function updateDraft(patch: Partial<ProfileDraft>) {
    setSaveBadge('saving');
    setEnvelope((prev) => {
      const next: StoredDraftEnvelope = {
        ...prev,
        draft: { ...prev.draft, ...patch },
        savedAt: new Date().toISOString(),
        syncedToServer: false,
      };
      saveLocalDraft(next);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(async () => {
        if (!isOnline) {
          setSaveBadge('offline');
          return;
        }
        if (user && phase2Ready) {
          const synced = await syncDraftToSupabase(user.id, next);
          if (synced.state === 'live') {
            setEnvelope(synced.envelope);
            setSaveBadge('server');
            return;
          }
        }
        setSaveBadge('local');
      }, 650);
      return next;
    });
  }

  function addAchievement() {
    if (envelope.draft.achievements.length >= 3) return;
    updateDraft({
      achievements: [...envelope.draft.achievements, { title: '', institution: '', year: '' }],
    });
  }

  function updateAchievement(idx: number, field: 'title' | 'institution' | 'year', value: string) {
    const next = envelope.draft.achievements.map((a, i) => (i === idx ? { ...a, [field]: value } : a));
    updateDraft({ achievements: next });
  }

  function removeAchievement(idx: number) {
    updateDraft({ achievements: envelope.draft.achievements.filter((_, i) => i !== idx) });
  }

  const completion = useMemo(() => calculateProfileCompletion(envelope.draft), [envelope.draft]);
  const ageCheck = useMemo(() => checkAgeEligibility(envelope.draft.dateOfBirth), [envelope.draft.dateOfBirth]);
  const zonesForProvince = PAKISTAN_ZONES[envelope.draft.province] ?? ['Islamabad / Rawalpindi'];
  const unreadCount = notifications.filter((n) => !n.readAt).length;

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    setDocFeedback(null);
    const res = await prepareAndUploadDocument({
      file,
      category: docCategory,
      expiryDate: docExpiry,
      userId: user?.id ?? null,
      applicationId: envelope.applicationId,
    });
    setUploading(false);

    if (!res.ok || !res.record) {
      setDocFeedback({
        tone: 'error',
        text:
          lang === 'ur'
            ? `فائل مسترد کر دی گئی (${res.error})۔ صرف PDF/DOC/DOCX/JPG/PNG (زیادہ سے زیادہ 10MB) یا ویڈیو (MP4/WebM، 50MB) کی اجازت ہے۔`
            : `File rejected (${res.error}). Only PDF/DOC/DOCX/JPG/PNG (max 10 MB) or MP4/WebM video (max 50 MB) are accepted.`,
      });
      return;
    }

    setDocs((prev) => [res.record!, ...prev]);
    if (res.connectorPending) {
      setDocFeedback({
        tone: 'warning',
        text:
          lang === 'ur'
            ? `فائل کی ویلیڈیشن اور SHA-256 فنگرپرنٹ مکمل ہو گیا۔ پرائیویٹ Storage بکیٹ کنیکٹ ہوتے ہی اپلوڈ مکمل ہو گا۔`
            : `File validated and SHA-256 fingerprinted locally. Upload to private bucket activates once signed in and private-documents bucket is configured.`,
      });
    } else {
      setDocFeedback({
        tone: 'success',
        text:
          lang === 'ur'
            ? 'دستاویز پرائیویٹ بکیٹ میں کامیابی سے محفوظ ہو گئی (اسکین زیر التواء)۔'
            : 'Document uploaded to private Supabase Storage bucket (pending review & scan).',
      });
    }
  }

  async function handleOpenSignedLink(doc: DocumentRecord) {
    if (!doc.syncedToBucket) {
      setDocFeedback({
        tone: 'info',
        text: lang === 'ur' ? 'یہ صرف مقامی میٹاڈیٹا ریکارڈ ہے؛ بکیٹ اپلوڈ باقی ہے۔' : 'Local metadata entry only; not uploaded to private bucket yet.',
      });
      return;
    }
    const res = await requestSignedDocumentLink(doc.id);
    if (res.error || !res.url) {
      setDocFeedback({
        tone: 'warning',
        text: res.error ?? 'Edge function get-document-link not deployed yet.',
      });
      return;
    }
    window.open(res.url, '_blank', 'noopener,noreferrer');
  }

  async function handleSubmitApplication() {
    setSubmitMsg(null);
    if (!completion.readyToSubmit) {
      setSubmitMsg({
        tone: 'warning',
        text:
          lang === 'ur'
            ? `پروفائل کم از کم 70% مکمل کریں (موجودہ: ${completion.pct}%)۔`
            : `Complete at least 70% of required profile fields before submitting (currently ${completion.pct}%).`,
      });
      return;
    }
    if (!user || !envelope.applicationId || !phase2Ready) {
      setSubmitMsg({
        tone: 'warning',
        text:
          lang === 'ur'
            ? 'درخواست جمع کروانے کے لیے سائن ان کریں اور SQL 004/005 + submit-application Edge Function کنیکٹ کریں۔'
            : 'Sign in and connect SQL migrations 004/005 + submit-application Edge Function to submit live.',
      });
      return;
    }
    setSubmitting(true);
    const res = await submitApplicationViaEdge(envelope.applicationId);
    setSubmitting(false);
    if (res.ok) {
      setEnvelope((prev) => ({ ...prev, status: 'submitted', syncedToServer: true }));
      setSubmitMsg({
        tone: 'success',
        text:
          lang === 'ur'
            ? `درخواست جمع ہو گئی! حوالہ: ${res.reference}`
            : `Application submitted for human review! Reference: ${res.reference}`,
      });
    } else {
      setSubmitMsg({
        tone: 'warning',
        text: res.error ?? t.common.connectorPending,
      });
    }
  }

  function handleExportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      referenceCode: envelope.referenceCode,
      status: envelope.status,
      profile: envelope.draft,
      documentsMetadata: docs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `homigo-care-draft-${envelope.referenceCode}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setReqMsg({
      tone: 'success',
      text: lang === 'ur' ? 'آپ کے ڈرافٹ ڈیٹا کی JSON کاپی ڈاؤن لوڈ ہو گئی۔' : 'Downloaded JSON export of your profile draft and document metadata.',
    });
  }

  async function handleDataRequestSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) {
      setReqMsg({
        tone: 'warning',
        text: lang === 'ur' ? 'سرور درخواست بھیجنے کے لیے سائن ان کریں۔' : 'Sign in to submit a server-tracked data request.',
      });
      return;
    }
    const res = await createDataRequest(user.id, reqType, reqNotes);
    if (res.ok) {
      setReqNotes('');
      setReqMsg({
        tone: 'success',
        text: lang === 'ur' ? 'آپ کی ڈیٹا درخواست محفوظ ہو گئی ہے۔' : 'Your data request has been logged.',
      });
    } else {
      setReqMsg({
        tone: 'warning',
        text: res.needsMigration ? t.common.connectorPending : res.error ?? 'Failed',
      });
    }
  }

  async function handlePasswordUpdate(e: FormEvent) {
    e.preventDefault();
    setPwMsg('');
    if (!user || !supabase) {
      setPwMsg(lang === 'ur' ? 'پہلے سائن ان کریں۔' : 'Sign in first.');
      return;
    }
    if (newPassword.length < 8) {
      setPwMsg(lang === 'ur' ? 'پاس ورڈ کم از کم 8 حروف کا ہو۔' : 'Password must be at least 8 characters.');
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPwMsg(
      error
        ? error.message
        : lang === 'ur'
          ? 'پاس ورڈ اپ ڈیٹ ہو گیا۔'
          : 'Password updated successfully.',
    );
    if (!error) setNewPassword('');
  }

  return (
    <PortalShell mode="member">
      <div className="space-y-6">
        {!phase2Ready || !phase3Ready ? (
          <StatusNotice tone="warning" title={lang === 'ur' ? 'فیز 2/3 کنیکٹر سیٹ اپ باقی ہے' : 'Phase 2/3 connector setup pending'}>
            {lang === 'ur'
              ? 'ابھی آپ کا ڈرافٹ مقامی طور پر محفوظ ہو رہا ہے۔ لائیو سرور سنک کے لیے docs/CONNECTOR_GUIDE_PHASE_2_3.md کے مطابق SQL 004 اور 005 چلائیں۔'
              : 'Drafts are safely autosaved locally with SHA-256 document checks. Run SQL migrations 004 & 005 (docs/CONNECTOR_GUIDE_PHASE_2_3.md) to activate live Supabase sync.'}
          </StatusNotice>
        ) : null}

        {/* OVERVIEW / DASHBOARD (M10) */}
        {section === 'overview' ? (
          <div className="space-y-6">
            <header className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D8C93] dark:text-[#5CD3DA]">
                    {envelope.referenceCode}
                  </p>
                  <h1 className={`${headingFont} mt-1 text-2xl font-bold text-[#0A3F4A] sm:text-3xl dark:text-white`}>
                    {lang === 'ur' ? 'ممبر پورٹل ڈیش بورڈ' : 'Applicant & Member Dashboard'}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm text-[#4E616A] dark:text-[#B8D0D5]">
                    {lang === 'ur'
                      ? 'ہر قابلیت کو علیحدہ طور پر انسانی ریویور کے ذریعے چیک کیا جاتا ہے۔'
                      : 'Each qualification carries its own independent review status verified by a named human reviewer.'}
                  </p>
                </div>
                <span className="rounded-lg border border-[#DCE6E8] bg-[#F5F8F9] px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#065664] dark:border-[#24464F] dark:bg-[#0B1F24] dark:text-[#5CD3DA]">
                  {envelope.status.replace('_', ' ')}
                </span>
              </div>

              {/* Completion Progress */}
              <div className="mt-6 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#0A3F4A] dark:text-white">
                    {lang === 'ur' ? 'پروفائل کی تکمیل' : 'Profile completeness'}
                  </span>
                  <span className="tabular-nums text-[#0D8C93] dark:text-[#5CD3DA]">{completion.pct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E6F5F6] dark:bg-[#133239]">
                  <div
                    className="h-full rounded-full bg-[#0D8C93] transition-all duration-300 dark:bg-[#27B3BC]"
                    style={{ width: `${completion.pct}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-[#52656E] dark:text-[#A6C0C5]">
                    {envelope.syncedToServer ? t.common.savedServer : t.common.savedLocal}
                  </p>
                  <Link
                    to="/portal/profile"
                    className={`inline-flex min-h-[44px] items-center gap-2 bg-[#FF7D43] px-5 text-sm font-semibold text-[#1F2D33] hover:bg-[#F26B30] ${btnRadius}`}
                  >
                    <span>{lang === 'ur' ? 'پروفائل مکمل کریں' : 'Continue profile'}</span>
                    <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </header>

            {/* Quick metrics (strictly real computed state, zero fake stats) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link to="/portal/documents" className={`border ${border} ${surface} ${cardRadius} p-5 hover:border-[#0D8C93]`}>
                <FileLock2 className="h-5 w-5 text-[#065664] dark:text-[#5CD3DA]" aria-hidden="true" />
                <p className="mt-3 text-2xl font-bold tabular-nums text-[#0A3F4A] dark:text-white">{docs.length}</p>
                <p className="text-xs text-[#52656E] dark:text-[#A6C0C5]">
                  {lang === 'ur' ? 'دستاویزات (والٹ ریکارڈز)' : 'Vault document records'}
                </p>
              </Link>
              <Link to="/portal/notifications" className={`border ${border} ${surface} ${cardRadius} p-5 hover:border-[#0D8C93]`}>
                <Bell className="h-5 w-5 text-[#0D8C93] dark:text-[#5CD3DA]" aria-hidden="true" />
                <p className="mt-3 text-2xl font-bold tabular-nums text-[#0A3F4A] dark:text-white">{unreadCount}</p>
                <p className="text-xs text-[#52656E] dark:text-[#A6C0C5]">
                  {lang === 'ur' ? 'نئی اطلاعات' : 'Unread notifications'}
                </p>
              </Link>
              <Link to="/portal/status" className={`border ${border} ${surface} ${cardRadius} p-5 hover:border-[#0D8C93]`}>
                <Shield className="h-5 w-5 text-[#2E9E5B] dark:text-[#5FD08E]" aria-hidden="true" />
                <p className="mt-3 text-2xl font-bold tabular-nums text-[#0A3F4A] dark:text-white">
                  {claims.filter((c) => c.status === 'verified').length}/4
                </p>
                <p className="text-xs text-[#52656E] dark:text-[#A6C0C5]">
                  {lang === 'ur' ? 'الگ الگ تصدیق شدہ حصے' : 'Verified claim tracks'}
                </p>
              </Link>
            </div>
          </div>
        ) : null}

        {/* PROFILE & AUTOSAVE WIZARD (M01–M04, M16–M19) */}
        {section === 'profile' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4ECEE] pb-5 dark:border-[#1E3E46]">
              <div>
                <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
                  {lang === 'ur' ? 'پروفائل اور کیٹیگری مراحل (آٹو سیو)' : 'Category Profile & Autosave'}
                </h1>
                <p className="mt-1 text-xs text-[#52656E] dark:text-[#A6C0C5]">
                  {saveBadge === 'saving'
                    ? t.common.saving
                    : saveBadge === 'server'
                      ? t.common.savedServer
                      : saveBadge === 'offline'
                        ? t.common.offlineDraft
                        : envelope.syncedToServer
                          ? t.common.savedServer
                          : t.common.savedLocal}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E6F5F6] px-3 py-1.5 text-xs font-semibold tabular-nums text-[#065664] dark:bg-[#133239] dark:text-[#5CD3DA]">
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                {completion.pct}%
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <SelectField
                id="pf-pathway"
                label={lang === 'ur' ? 'شمولیت کی کیٹیگری' : 'Applicant pathway'}
                value={envelope.draft.pathway}
                onChange={(e) =>
                  updateDraft({
                    pathway: e.target.value as PathwayType,
                    registrationBody: getRegistrationBodyForPathway(e.target.value as PathwayType),
                  })
                }
              >
                <option value="student">{lang === 'ur' ? 'طلبہ (Students)' : 'Students'}</option>
                <option value="nursing">{lang === 'ur' ? 'نرسز (Nurses)' : 'Nurses'}</option>
                <option value="doctor">{lang === 'ur' ? 'ڈاکٹرز اور ڈینٹسٹس' : 'Doctors & Dentists'}</option>
                <option value="allied">{lang === 'ur' ? 'الائیڈ ہیلتھ' : 'Allied Health'}</option>
                <option value="core_team">{lang === 'ur' ? 'کور ٹیم' : 'Core Team'}</option>
              </SelectField>

              <TextField
                id="pf-name"
                label={lang === 'ur' ? 'مکمل نام (دستاویزات کے مطابق)' : 'Full legal name'}
                required
                value={envelope.draft.fullName}
                onChange={(e) => updateDraft({ fullName: e.target.value })}
              />

              <TextField
                id="pf-phone"
                label={lang === 'ur' ? 'موبائل نمبر (پاکستان)' : 'Mobile number'}
                inputMode="tel"
                placeholder="03001234567"
                required
                value={envelope.draft.phone}
                onChange={(e) => updateDraft({ phone: e.target.value })}
              />

              <div>
                <TextField
                  id="pf-dob"
                  label={lang === 'ur' ? 'تاریخ پیدائش' : 'Date of birth'}
                  type="date"
                  required
                  value={envelope.draft.dateOfBirth}
                  onChange={(e) => updateDraft({ dateOfBirth: e.target.value })}
                />
                {envelope.draft.dateOfBirth && ageCheck.valid && !ageCheck.isAdult ? (
                  <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#B7791F] dark:text-[#FEB83C]">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'ur'
                        ? '18 سال سے کم عمر: قانونی حتمی منظوری تک سرپرست کی رضامندی درکار ہو گی۔'
                        : 'Under 18: guardian consent rule applies pending founder legal sign-off.'}
                    </span>
                  </p>
                ) : null}
              </div>

              <SelectField
                id="pf-province"
                label={lang === 'ur' ? 'صوبہ / خطہ' : 'Province / Territory'}
                value={envelope.draft.province}
                onChange={(e) => updateDraft({ province: e.target.value, zone: '' })}
              >
                {Object.keys(PAKISTAN_ZONES).map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </SelectField>

              <SelectField
                id="pf-zone"
                label={lang === 'ur' ? 'شہر / زون' : 'City / Zone'}
                value={envelope.draft.zone}
                onChange={(e) => updateDraft({ zone: e.target.value, city: e.target.value.includes('Rawalpindi') ? 'Rawalpindi' : envelope.draft.province.includes('Islamabad') ? 'Islamabad' : e.target.value })}
              >
                <option value="">{lang === 'ur' ? 'زون منتخب کریں' : 'Select zone'}</option>
                {zonesForProvince.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </SelectField>

              <TextField
                id="pf-inst"
                label={lang === 'ur' ? 'ادارہ / یونیورسٹی / کالج' : 'Institution / University'}
                required
                value={envelope.draft.institution}
                onChange={(e) => updateDraft({ institution: e.target.value })}
              />

              <TextField
                id="pf-prog"
                label={lang === 'ur' ? 'پروگرام / ڈگری' : 'Programme / Degree'}
                required
                placeholder="e.g. BSN, MBBS, DPT, MLT"
                value={envelope.draft.programme}
                onChange={(e) => updateDraft({ programme: e.target.value })}
              />

              {envelope.draft.pathway === 'student' ? (
                <TextField
                  id="pf-sem"
                  label={lang === 'ur' ? 'موجودہ سمسٹر / سال' : 'Current semester / year'}
                  placeholder="e.g. 3rd Semester"
                  required
                  value={envelope.draft.semesterOrYear}
                  onChange={(e) => updateDraft({ semesterOrYear: e.target.value })}
                />
              ) : envelope.draft.pathway === 'core_team' ? (
                <TextField
                  id="pf-role"
                  label={lang === 'ur' ? 'متوقع شعبہ / کردار' : 'Preferred core-team track'}
                  placeholder="e.g. Research, Operations, Tech"
                  required
                  value={envelope.draft.currentRole}
                  onChange={(e) => updateDraft({ currentRole: e.target.value })}
                />
              ) : (
                <>
                  <TextField
                    id="pf-reg"
                    label={`${getRegistrationBodyForPathway(envelope.draft.pathway)} ${lang === 'ur' ? 'نمبر' : 'Registration No.'}`}
                    required
                    value={envelope.draft.registrationNumber}
                    onChange={(e) => updateDraft({ registrationNumber: e.target.value })}
                  />
                  <TextField
                    id="pf-exp"
                    label={lang === 'ur' ? 'تجربے کے سال' : 'Years of experience'}
                    inputMode="numeric"
                    required
                    value={envelope.draft.yearsExperience}
                    onChange={(e) => updateDraft({ yearsExperience: e.target.value })}
                  />
                </>
              )}

              <div className="sm:col-span-2">
                <TextareaField
                  id="pf-bio"
                  label={lang === 'ur' ? 'مختصر تعارف / کلینیکل تجربہ' : 'Short bio / clinical exposure'}
                  hint={lang === 'ur' ? 'کم از کم 20 حروف۔ ذاتی مریضوں کی معلومات نہ لکھیں۔' : 'Min 20 characters. Do not enter private patient details.'}
                  maxLength={800}
                  value={envelope.draft.bio}
                  onChange={(e) => updateDraft({ bio: e.target.value })}
                />
              </div>
            </div>

            {/* Up to 3 academic achievements */}
            <div className={`mt-8 border-t pt-6 ${border}`}>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-[#0A3F4A] dark:text-white">
                  {lang === 'ur' ? 'تعلیمی کامیابیاں (زیادہ سے زیادہ 3)' : 'Academic achievements (up to 3)'}
                </h2>
                {envelope.draft.achievements.length < 3 ? (
                  <button
                    type="button"
                    onClick={addAchievement}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 border ${border} px-3 text-xs font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:text-[#5CD3DA] dark:hover:bg-[#133239] ${btnRadius}`}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'ur' ? 'شامل کریں' : 'Add'}</span>
                  </button>
                ) : null}
              </div>

              <div className="mt-4 space-y-3">
                {envelope.draft.achievements.map((ach, idx) => (
                  <div key={idx} className={`grid grid-cols-1 gap-3 border ${border} ${surfaceAlt} ${cardRadius} p-4 sm:grid-cols-12`}>
                    <div className="sm:col-span-5">
                      <input
                        type="text"
                        placeholder={lang === 'ur' ? 'عنوان' : 'Achievement title'}
                        value={ach.title}
                        onChange={(e) => updateAchievement(idx, 'title', e.target.value)}
                        className="min-h-[42px] w-full rounded-lg border border-[#CBD8DC] bg-white px-3 text-sm dark:border-[#24464F] dark:bg-[#0B1F24] dark:text-white"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        placeholder={lang === 'ur' ? 'ادارہ' : 'Institution'}
                        value={ach.institution}
                        onChange={(e) => updateAchievement(idx, 'institution', e.target.value)}
                        className="min-h-[42px] w-full rounded-lg border border-[#CBD8DC] bg-white px-3 text-sm dark:border-[#24464F] dark:bg-[#0B1F24] dark:text-white"
                      />
                    </div>
                    <div className="flex gap-2 sm:col-span-3">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="2026"
                        value={ach.year}
                        onChange={(e) => updateAchievement(idx, 'year', e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="min-h-[42px] w-full rounded-lg border border-[#CBD8DC] bg-white px-3 text-sm dark:border-[#24464F] dark:bg-[#0B1F24] dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => removeAchievement(idx)}
                        aria-label="Remove achievement"
                        className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border border-[#E5B8B4] text-[#C62828] hover:bg-[#FDECEC]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* PRIVATE DOCUMENT VAULT (M05) */}
        {section === 'documents' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
              {lang === 'ur' ? 'پرائیویٹ دستاویزات والٹ' : 'Private Document Vault'}
            </h1>
            <p className="mt-1 text-sm text-[#4E616A] dark:text-[#B8D0D5]">
              {lang === 'ur'
                ? 'صرف پرائیویٹ بکیٹ، MIME اور ایکسٹینشن چیک، اور SHA-256 چیک سم کے ساتھ۔ عوامی لنکس کبھی نہیں بنتے۔'
                : 'Strict allowlist (PDF/DOC/DOCX/JPG/PNG up to 10 MB; MP4/WebM up to 50 MB), path-traversal guard, and client-side SHA-256 integrity hash.'}
            </p>

            {docFeedback ? <StatusNotice tone={docFeedback.tone} className="mt-5">{docFeedback.text}</StatusNotice> : null}

            <div className={`mt-6 grid grid-cols-1 gap-4 border ${border} ${surfaceAlt} ${cardRadius} p-5 sm:grid-cols-12 sm:items-end`}>
              <div className="sm:col-span-5">
                <SelectField
                  id="doc-category"
                  label={lang === 'ur' ? 'دستاویز کی قسم' : 'Document category'}
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as DocumentCategory)}
                >
                  {DOC_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c[lang]}
                    </option>
                  ))}
                </SelectField>
              </div>
              <div className="sm:col-span-4">
                <TextField
                  id="doc-expiry"
                  label={lang === 'ur' ? 'میعاد کی تاریخ (اختیاری)' : 'Expiry date (optional)'}
                  type="date"
                  value={docExpiry}
                  onChange={(e) => setDocExpiry(e.target.value)}
                />
              </div>
              <div className="sm:col-span-3">
                <label
                  className={`flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#FF7D43] px-4 text-sm font-semibold text-[#1F2D33] hover:bg-[#F26B30] ${btnRadius} ${uploading ? 'opacity-60' : ''}`}
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>{uploading ? (lang === 'ur' ? 'جاری…' : 'Checking…') : (lang === 'ur' ? 'فائل منتخب کریں' : 'Select file')}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.mp4,.webm"
                    onChange={handleFileSelect}
                    disabled={uploading}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            {docs.length === 0 ? (
              <div className={`mt-6 border border-dashed ${border} ${cardRadius} p-8 text-center`}>
                <img src="/assets/workflow/private-vault.webp" alt="" aria-hidden="true" className="mx-auto mb-3 h-28 w-44 rounded-xl object-cover" />
                <p className="text-sm text-[#52656E] dark:text-[#A6C0C5]">
                  {lang === 'ur' ? 'ابھی کوئی دستاویز شامل نہیں کی گئی۔' : 'No documents added yet.'}
                </p>
              </div>
            ) : (
              <ul className="mt-6 space-y-3">
                {docs.map((doc) => {
                  const expState = getDocumentExpiryState(doc.expiryDate);
                  return (
                    <li key={doc.id} className={`flex flex-col gap-3 border ${border} ${surfaceAlt} ${cardRadius} p-4 sm:flex-row sm:items-center sm:justify-between`}>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0A3F4A] dark:text-white">{doc.originalName}</p>
                        <p className="mt-0.5 text-xs text-[#52656E] dark:text-[#A6C0C5]">
                          {doc.docCategory.replace(/_/g, ' ')} · {formatBytes(doc.sizeBytes)} · v{doc.version}
                          {doc.sha256Hex ? ` · SHA-256: ${doc.sha256Hex.slice(0, 10)}…` : ''}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] font-semibold">
                          <span className={doc.syncedToBucket ? 'text-[#2E9E5B]' : 'text-[#B7791F]'}>
                            {doc.syncedToBucket ? 'Private bucket' : 'Pending bucket upload'}
                          </span>
                          {expState === 'expired' ? <span className="text-[#C62828]">Expired</span> : null}
                          {expState === 'expiring_soon' ? <span className="text-[#B7791F]">Expiring soon</span> : null}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenSignedLink(doc)}
                        className={`inline-flex min-h-[40px] shrink-0 items-center justify-center border ${border} bg-white px-3 text-xs font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:bg-[#0B1F24] dark:text-[#5CD3DA] ${btnRadius}`}
                      >
                        {lang === 'ur' ? 'محفوظ لنک' : 'Signed link'}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ) : null}

        {/* REVIEW & SUBMIT + STATUS TIMELINE (M07, M08) */}
        {section === 'status' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
              {lang === 'ur' ? 'درخواست جمع کروائیں اور اسٹیٹس دیکھیں' : 'Review, Submit & Verification Status'}
            </h1>
            <p className="mt-1 text-sm text-[#4E616A] dark:text-[#B8D0D5]">
              {lang === 'ur'
                ? 'حوالہ نمبر اور ہر قابلیت کی علیحدہ جانچ کی تفصیل یہاں نظر آئے گی۔'
                : 'Identity, education, registration, and experience are checked independently by human reviewers.'}
            </p>

            {submitMsg ? <StatusNotice tone={submitMsg.tone} className="mt-5">{submitMsg.text}</StatusNotice> : null}

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CLAIM_TYPES.map((ct) => {
                const found = claims.find((c) => c.claimType === ct);
                const status = found?.status ?? 'pending';
                return (
                  <div key={ct} className={`border ${border} ${surfaceAlt} ${cardRadius} p-4`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0D8C93] dark:text-[#5CD3DA]">
                        {ct}
                      </span>
                      {status === 'verified' ? (
                        <CheckCircle2 className="h-4 w-4 text-[#2E9E5B]" aria-hidden="true" />
                      ) : (
                        <Clock className="h-4 w-4 text-[#B7791F]" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-2 text-sm font-bold capitalize text-[#0A3F4A] dark:text-white">
                      {status.replace('_', ' ')}
                    </p>
                    {found?.decisionNote ? (
                      <p className="mt-1 text-xs text-[#52656E] dark:text-[#A6C0C5]">{found.decisionNote}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className={`mt-6 border ${border} ${surfaceAlt} ${cardRadius} p-5`}>
              <p className="text-sm font-semibold text-[#0A3F4A] dark:text-white">
                {lang === 'ur' ? `تکمیل: ${completion.pct}%` : `Submission readiness: ${completion.pct}%`}
              </p>
              {completion.missingFields.length > 0 ? (
                <p className="mt-1 text-xs text-[#52656E] dark:text-[#A6C0C5]">
                  {lang === 'ur' ? 'باقی فیلڈز:' : 'Missing:'} {completion.missingFields.join(', ')}
                </p>
              ) : null}
              <button
                type="button"
                disabled={submitting || envelope.status === 'submitted'}
                onClick={handleSubmitApplication}
                className={`mt-4 inline-flex min-h-[48px] items-center justify-center bg-[#FF7D43] px-6 text-sm font-semibold text-[#1F2D33] hover:bg-[#F26B30] disabled:opacity-60 ${btnRadius}`}
              >
                {envelope.status === 'submitted'
                  ? lang === 'ur'
                    ? 'درخواست جمع ہو چکی ہے'
                    : 'Already submitted'
                  : submitting
                    ? lang === 'ur'
                      ? 'جمع ہو رہی ہے…'
                      : 'Submitting…'
                    : lang === 'ur'
                      ? 'جائزے کے لیے جمع کروائیں'
                      : 'Submit for human review'}
              </button>
            </div>
          </section>
        ) : null}

        {/* NOTIFICATIONS (M15) */}
        {section === 'notifications' ? (
          <section className={`border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
              {t.shell.tabs.notifications}
            </h1>
            {notifications.length === 0 ? (
              <p className="mt-6 text-sm text-[#52656E] dark:text-[#A6C0C5]">
                {lang === 'ur' ? 'ابھی کوئی نئی اطلاع نہیں ہے۔' : 'No notifications yet.'}
              </p>
            ) : (
              <ul className="mt-6 space-y-3">
                {notifications.map((n) => (
                  <li key={n.id} className={`border ${border} ${surfaceAlt} ${cardRadius} p-4`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#0A3F4A] dark:text-white">{n.title}</p>
                        <p className="mt-1 text-xs text-[#4E616A] dark:text-[#B8D0D5]">{n.body}</p>
                      </div>
                      {!n.readAt ? (
                        <button
                          type="button"
                          onClick={async () => {
                            await markNotificationRead(n.id);
                            setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, readAt: new Date().toISOString() } : x)));
                          }}
                          className="text-xs font-semibold text-[#0D8C93] hover:underline"
                        >
                          {lang === 'ur' ? 'پڑھ لیا' : 'Mark read'}
                        </button>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : null}

        {/* PRIVACY & DATA REQUESTS (M23, P05) */}
        {section === 'privacy' ? (
          <section className={`space-y-6 border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <div>
              <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
                {t.shell.tabs.privacy}
              </h1>
              <p className="mt-1 text-sm text-[#4E616A] dark:text-[#B8D0D5]">
                {lang === 'ur' ? 'اپنا ڈیٹا ڈاؤن لوڈ کریں یا تصحیح / حذف کی درخواست بھیجیں۔' : 'Export your own profile data anytime or submit a formal correction/deletion request.'}
              </p>
            </div>

            {reqMsg ? <StatusNotice tone={reqMsg.tone}>{reqMsg.text}</StatusNotice> : null}

            <button
              type="button"
              onClick={handleExportJson}
              className={`inline-flex min-h-[48px] items-center gap-2 border ${border} px-5 text-sm font-semibold text-[#065664] hover:bg-[#E6F5F6] dark:text-[#5CD3DA] dark:hover:bg-[#133239] ${btnRadius}`}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'ur' ? 'میرا ڈرافٹ JSON ڈاؤن لوڈ کریں' : 'Download my draft data (JSON)'}</span>
            </button>

            <form onSubmit={handleDataRequestSubmit} className={`space-y-4 border-t pt-6 ${border}`}>
              <SelectField id="dr-type" label={lang === 'ur' ? 'درخواست کی قسم' : 'Request type'} value={reqType} onChange={(e) => setReqType(e.target.value as 'export' | 'correction' | 'deletion')}>
                <option value="export">{lang === 'ur' ? 'ڈیٹا کاپی (Export)' : 'Full data export'}</option>
                <option value="correction">{lang === 'ur' ? 'ریکارڈ کی تصحیح' : 'Record correction'}</option>
                <option value="deletion">{lang === 'ur' ? 'اکاؤنٹ / ڈیٹا حذف کریں' : 'Account / data deletion'}</option>
              </SelectField>
              <TextareaField id="dr-notes" label={lang === 'ur' ? 'تفصیل' : 'Notes'} maxLength={1000} value={reqNotes} onChange={(e) => setReqNotes(e.target.value)} />
              <button type="submit" className={`inline-flex min-h-[48px] items-center bg-[#065664] px-6 text-sm font-semibold text-white hover:bg-[#0A3F4A] ${btnRadius}`}>
                {lang === 'ur' ? 'درخواست جمع کروائیں' : 'Submit data request'}
              </button>
            </form>
          </section>
        ) : null}

        {/* SETTINGS (S10) */}
        {section === 'settings' ? (
          <section className={`space-y-6 border ${border} ${surface} ${cardRadius} p-6 sm:p-8`}>
            <h1 className={`${headingFont} text-2xl font-bold text-[#0A3F4A] dark:text-white`}>
              {t.shell.tabs.settings}
            </h1>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={toggleLang} className={`min-h-[46px] border ${border} px-5 text-sm font-semibold text-[#065664] dark:text-[#5CD3DA] ${btnRadius}`}>
                {lang === 'ur' ? 'Switch to English' : 'اردو میں دیکھیں'}
              </button>
              <button type="button" onClick={toggleTheme} className={`min-h-[46px] border ${border} px-5 text-sm font-semibold text-[#065664] dark:text-[#5CD3DA] ${btnRadius}`}>
                {theme === 'dark' ? (lang === 'ur' ? 'لائٹ موڈ' : 'Switch to Light') : (lang === 'ur' ? 'ڈارک موڈ' : 'Switch to Dark')}
              </button>
            </div>
            <form onSubmit={handlePasswordUpdate} className={`max-w-md space-y-4 border-t pt-6 ${border}`}>
              <TextField id="pw-new" label={lang === 'ur' ? 'نیا پاس ورڈ' : 'New password'} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              {pwMsg ? <p className="text-xs font-medium text-[#065664] dark:text-[#5CD3DA]">{pwMsg}</p> : null}
              <button type="submit" className={`min-h-[46px] bg-[#065664] px-5 text-sm font-semibold text-white hover:bg-[#0A3F4A] ${btnRadius}`}>
                {lang === 'ur' ? 'پاس ورڈ اپ ڈیٹ کریں' : 'Update password'}
              </button>
            </form>
          </section>
        ) : null}
      </div>
    </PortalShell>
  );
}
