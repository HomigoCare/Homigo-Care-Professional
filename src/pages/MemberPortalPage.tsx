import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PORTAL_COPY } from '../content/portalCopy';
import { PortalShell } from '../components/PortalShell';
import { StatusNotice } from '../components/StatusNotice';
import { SelectField, TextareaField, TextField } from '../components/FormField';
import { AppearanceControls } from '../components/AppearanceControls';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { EmptyStateSvg, VaultSchematicSvg } from '../components/SvgArtwork';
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
  const { lang, dir, isOnline } = useApp();
  const { user, phase2Ready, phase3Ready } = useAuth();
  const { pathname } = useLocation();
  const t = PORTAL_COPY[lang];
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  const section = pathname.split('/')[2] || 'overview';

  const [envelope, setEnvelope] = useState<StoredDraftEnvelope>(() => loadLocalDraft());
  const [saveBadge, setSaveBadge] = useState<'idle' | 'saving' | 'local' | 'server' | 'offline'>('idle');
  const [claims, setClaims] = useState<VerificationClaim[]>([]);
  const [docs, setDocs] = useState<DocumentRecord[]>(() => loadLocalDocMeta());
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const [docCategory, setDocCategory] = useState<DocumentCategory>('academic_transcript');
  const [docExpiry, setDocExpiry] = useState('');
  const [docFeedback, setDocFeedback] = useState<{ tone: 'info' | 'success' | 'warning' | 'error'; text: string } | null>(null);
  const [uploading, setUploading] = useState(false);

  const [reqType, setReqType] = useState<'export' | 'correction' | 'deletion'>('export');
  const [reqNotes, setReqNotes] = useState('');
  const [reqMsg, setReqMsg] = useState<{ tone: 'success' | 'warning' | 'error'; text: string } | null>(null);

  const [submitMsg, setSubmitMsg] = useState<{ tone: 'success' | 'warning' | 'error'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');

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

  // Clear 5-step journey state computed strictly from real data!
  const step1Done = Boolean(user);
  const step2Done = completion.readyToSubmit;
  const step3Done = docs.length > 0;
  const step4Done = envelope.status === 'submitted' || envelope.status === 'under_review' || envelope.status === 'approved';
  const step5Done = claims.filter((c) => c.status === 'verified').length === 4;

  const journey = [
    {
      num: '01',
      label: lang === 'ur' ? 'اکاؤنٹ' : 'Account',
      hint: step1Done ? (lang === 'ur' ? 'سائن ان ہے' : 'Signed in') : lang === 'ur' ? 'اختیاری ڈرافٹ موڈ' : 'Sign in to sync',
      done: step1Done,
      to: '/auth',
    },
    {
      num: '02',
      label: lang === 'ur' ? 'پروفائل' : 'Profile',
      hint: `${completion.pct}% ${lang === 'ur' ? 'مکمل' : 'complete'}`,
      done: step2Done,
      to: '/portal/profile',
    },
    {
      num: '03',
      label: lang === 'ur' ? 'دستاویزات' : 'Documents',
      hint: `${docs.length} ${lang === 'ur' ? 'فائلیں' : 'files'}`,
      done: step3Done,
      to: '/portal/documents',
    },
    {
      num: '04',
      label: lang === 'ur' ? 'جمع اور جائزہ' : 'Submit',
      hint: envelope.status.replace('_', ' '),
      done: step4Done,
      to: '/portal/status',
    },
    {
      num: '05',
      label: lang === 'ur' ? 'فیصلہ' : 'Decision',
      hint: `${claims.filter((c) => c.status === 'verified').length}/4 ${lang === 'ur' ? 'تصدیق' : 'verified'}`,
      done: step5Done,
      to: '/portal/status',
    },
  ];

  // Single unmistakable recommended action based on actual progress
  const nextRecommended = !step2Done
    ? {
        eyebrow: lang === 'ur' ? 'ابھی کرنے والا اگلا قدم' : 'Your next step right now',
        title: lang === 'ur' ? `پروفائل مکمل کریں (ابھی ${completion.pct}%)` : `Complete your profile (${completion.pct}% done)`,
        desc: lang === 'ur' ? 'نام، فون، علاقہ، ادارہ اور کیٹیگری بھریں — ہر تبدیلی خود سیو ہوتی ہے۔' : 'Fill your name, phone, zone, and institution. Everything autosaves automatically.',
        to: '/portal/profile',
        cta: lang === 'ur' ? 'پروفائل کھولیں' : 'Go to Step 2: Profile',
      }
    : !step3Done
      ? {
          eyebrow: lang === 'ur' ? 'ابھی کرنے والا اگلا قدم' : 'Your next step right now',
          title: lang === 'ur' ? 'اپنی پہلی دستاویز والٹ میں شامل کریں' : 'Add your first document to the Vault',
          desc: lang === 'ur' ? 'PDF یا JPG منتخب کریں تاکہ SHA-256 چیک اور سیکیورٹی جانچ مکمل ہو۔' : 'Validate your transcript, degree, or CNIC with SHA-256 integrity hashing.',
          to: '/portal/documents',
          cta: lang === 'ur' ? 'والٹ کھولیں' : 'Go to Step 3: Documents',
        }
      : {
          eyebrow: lang === 'ur' ? 'ابھی کرنے والا اگلا قدم' : 'Your next step right now',
          title: lang === 'ur' ? 'درخواست جمع اور اسٹیٹس دیکھیں' : 'Review & submit for human verification',
          desc: lang === 'ur' ? 'اپنے چاروں دعووں کا اسٹیٹس دیکھیں اور درخواست ریویو کیو میں بھیجیں۔' : 'Check all four independent claim tracks and submit once DB setup is live.',
          to: '/portal/status',
          cta: lang === 'ur' ? 'اسٹیٹس کھولیں' : 'Go to Step 4: Submit',
        };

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
            ? 'فائل کی ویلیڈیشن اور SHA-256 فنگرپرنٹ مکمل ہو گیا۔ پرائیویٹ Storage بکیٹ کنیکٹ ہوتے ہی اپلوڈ مکمل ہو گا۔'
            : 'File validated and SHA-256 fingerprinted locally. Upload to private bucket activates once signed in and private-documents bucket is configured.',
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
      setDocFeedback({ tone: 'warning', text: res.error ?? 'Edge function get-document-link not deployed yet.' });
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
        text: lang === 'ur' ? `درخواست جمع ہو گئی! حوالہ: ${res.reference}` : `Application submitted for human review! Reference: ${res.reference}`,
      });
    } else {
      setSubmitMsg({ tone: 'warning', text: res.error ?? t.common.connectorPending });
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
      setReqMsg({ tone: 'success', text: lang === 'ur' ? 'آپ کی ڈیٹا درخواست محفوظ ہو گئی ہے۔' : 'Your data request has been logged.' });
    } else {
      setReqMsg({ tone: 'warning', text: res.needsMigration ? t.common.connectorPending : res.error ?? 'Failed' });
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
    setPwMsg(error ? error.message : lang === 'ur' ? 'پاس ورڈ اپ ڈیٹ ہو گیا۔' : 'Password updated successfully.');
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

        {/* OVERVIEW / CRYSTAL-CLEAR DASHBOARD */}
        {section === 'overview' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
                { label: lang === 'ur' ? 'ممبر پورٹل' : 'Member Portal' },
                { label: lang === 'ur' ? 'ڈیش بورڈ' : 'Overview' },
              ]}
              contextLine={envelope.referenceCode}
              title={lang === 'ur' ? 'آپ کا ورک اسپیس ایک نظر میں' : 'Your workspace, step by step'}
              purpose={
                lang === 'ur'
                  ? 'یہ آپ کا مرکزی کنٹرول صفحہ ہے۔ نیچے 5 مراحل میں دیکھیں آپ ابھی کہاں کھڑے ہیں اور آگے کون سا بٹن دبانا ہے۔'
                  : 'This dashboard shows exactly where you are in the 5-step verification flow and which single action to take next.'
              }
            />

            {/* Primary Focus Card: Single Next Recommended Action */}
            <section className="rounded-2xl border border-[var(--hc-accent)]/30 bg-[var(--hc-accent-soft)] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-[var(--hc-accent)]">{nextRecommended.eyebrow}</p>
                <h2 className="font-display text-xl font-bold text-[var(--hc-ink)] sm:text-2xl">{nextRecommended.title}</h2>
                <p className="max-w-xl text-sm leading-relaxed text-[var(--hc-ink-muted)]">{nextRecommended.desc}</p>
              </div>
              <Link
                to={nextRecommended.to}
                className="mt-4 inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--hc-accent)] px-5 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)] whitespace-nowrap sm:mt-0"
              >
                <span>{nextRecommended.cta}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
            </section>

            {/* Interactive 5-Step Journey Map */}
            <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="font-display text-base font-bold text-[var(--hc-ink)]">
                  {lang === 'ur' ? 'تصدیق کے 5 مراحل' : 'Your 5-step journey'}
                </h2>
                <span className="font-mono text-xs text-[var(--hc-ink-muted)] tabular-nums">
                  {completion.pct}% · {envelope.status.replace('_', ' ')}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {journey.map((step) => (
                  <Link
                    key={step.num}
                    to={step.to}
                    className={`group flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                      step.done
                        ? 'border-[var(--hc-ok)]/40 bg-[var(--hc-ok-soft)]'
                        : 'border-[var(--hc-line)] bg-[var(--hc-canvas)] hover:border-[var(--hc-accent)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-[var(--hc-accent)] tabular-nums">{step.num}</span>
                      {step.done ? (
                        <CheckCircle2 className="h-4 w-4 text-[var(--hc-ok)]" aria-hidden="true" />
                      ) : (
                        <Circle className="h-4 w-4 text-[var(--hc-line)]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="mt-3 space-y-0.5">
                      <p className="font-display text-sm font-bold text-[var(--hc-ink)] group-hover:text-[var(--hc-accent)]">{step.label}</p>
                      <p className="text-[11px] text-[var(--hc-ink-muted)] tabular-nums">{step.hint}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 4-Claim Independent Track Schematic + Checklist */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-[var(--hc-ink)]">
                    {lang === 'ur' ? '4 الگ الگ تصدیقی حصے' : 'Four separate review claims'}
                  </h2>
                  <Link to="/portal/status" className="text-xs font-semibold text-[var(--hc-accent)] hover:underline">
                    {lang === 'ur' ? 'تفصیل دیکھیں →' : 'Open status →'}
                  </Link>
                </div>
                <div className="space-y-3">
                  {CLAIM_TYPES.map((ct) => {
                    const found = claims.find((c) => c.claimType === ct);
                    const status = found?.status ?? 'pending';
                    const pct = status === 'verified' ? 100 : status === 'needs_info' ? 50 : 12;
                    return (
                      <div key={ct} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium capitalize text-[var(--hc-ink)]">{ct}</span>
                          <span className={status === 'verified' ? 'font-semibold text-[var(--hc-ok)]' : 'text-[var(--hc-ink-muted)]'}>
                            {status.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--hc-surface-subtle)]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              status === 'verified' ? 'bg-[var(--hc-ok)]' : status === 'needs_info' ? 'bg-[var(--hc-brass)]' : 'bg-[var(--hc-accent)]/45'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-5">
                <VaultSchematicSvg />
                <div className="flex items-center justify-between border-t border-[var(--hc-line)] pt-4 text-xs">
                  <span className="text-[var(--hc-ink-muted)]">
                    {envelope.syncedToServer ? t.common.savedServer : t.common.savedLocal}
                  </span>
                  <Link to="/portal/documents" className="font-semibold text-[var(--hc-accent)] hover:underline">
                    {docs.length} {lang === 'ur' ? 'فائلیں →' : 'docs →'}
                  </Link>
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {/* PROFILE & AUTOSAVE WIZARD */}
        {section === 'profile' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'پور ٹل' : 'Portal', to: '/portal' },
                { label: lang === 'ur' ? 'مرحلہ 2: پروفائل' : 'Step 2: Profile' },
              ]}
              contextLine={`${completion.pct}%`}
              title={lang === 'ur' ? 'پروفائل اور کیٹیگری مراحل' : 'Category Profile & Autosave'}
              purpose={
                saveBadge === 'saving'
                  ? t.common.saving
                  : saveBadge === 'server'
                    ? t.common.savedServer
                    : saveBadge === 'offline'
                      ? t.common.offlineDraft
                      : envelope.syncedToServer
                        ? t.common.savedServer
                        : t.common.savedLocal
              }
              actions={
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface)] px-3 py-1.5 font-mono text-xs font-semibold tabular-nums text-[var(--hc-accent)]">
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  {completion.pct}%
                </span>
              }
            />

            <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--hc-brass)]">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'ur'
                          ? '18 سال سے کم عمر: سرپرست کی رضامندی درکار ہو گی۔'
                          : 'Under 18: guardian consent rule applies pending legal sign-off.'}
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
                    <option key={prov} value={prov}>{prov}</option>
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
                    <option key={z} value={z}>{z}</option>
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

              <div className="mt-8 border-t border-[var(--hc-line)] pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-base font-bold text-[var(--hc-ink)]">
                    {lang === 'ur' ? 'تعلیمی کامیابیاں (زیادہ سے زیادہ 3)' : 'Academic achievements (up to 3)'}
                  </h2>
                  {envelope.draft.achievements.length < 3 ? (
                    <button
                      type="button"
                      onClick={addAchievement}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--hc-line)] px-3 text-xs font-semibold text-[var(--hc-accent)] hover:border-[var(--hc-accent)]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'ur' ? 'شامل کریں' : 'Add'}</span>
                    </button>
                  ) : null}
                </div>

                <div className="mt-4 space-y-3">
                  {envelope.draft.achievements.map((ach, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-4 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          placeholder={lang === 'ur' ? 'عنوان' : 'Achievement title'}
                          value={ach.title}
                          onChange={(e) => updateAchievement(idx, 'title', e.target.value)}
                          className="min-h-[42px] w-full rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface)] px-3 text-sm text-[var(--hc-ink)]"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <input
                          type="text"
                          placeholder={lang === 'ur' ? 'ادارہ' : 'Institution'}
                          value={ach.institution}
                          onChange={(e) => updateAchievement(idx, 'institution', e.target.value)}
                          className="min-h-[42px] w-full rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface)] px-3 text-sm text-[var(--hc-ink)]"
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
                          className="min-h-[42px] w-full rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface)] px-3 text-sm font-mono text-[var(--hc-ink)]"
                        />
                        <button
                          type="button"
                          onClick={() => removeAchievement(idx)}
                          aria-label="Remove achievement"
                          className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border border-[var(--hc-err)]/40 text-[var(--hc-err)] hover:bg-[var(--hc-err-soft)]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <NextStepBar
              backTo="/portal"
              backLabel={lang === 'ur' ? 'واپس ڈیش بورڈ' : 'Back to Dashboard'}
              nextEyebrow={lang === 'ur' ? 'مرحلہ 3 از 5' : 'Step 3 of 5'}
              nextTitle={lang === 'ur' ? 'اب دستاویزات والٹ میں فائلیں شامل کریں' : 'Validate & add your documents in the Vault'}
              nextTo="/portal/documents"
              nextLabel={lang === 'ur' ? 'ڈاکیومنٹ والٹ' : 'Next: Document Vault'}
            />
          </div>
        ) : null}

        {/* PRIVATE DOCUMENT VAULT */}
        {section === 'documents' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'پورٹل' : 'Portal', to: '/portal' },
                { label: lang === 'ur' ? 'مرحلہ 3: دستاویزات' : 'Step 3: Documents' },
              ]}
              contextLine={`${docs.length} ${lang === 'ur' ? 'ریکارڈ' : 'records'}`}
              title={lang === 'ur' ? 'پرائیویٹ دستاویزات والٹ' : 'Private Document Vault'}
              purpose={
                lang === 'ur'
                  ? 'صرف PDF/DOC/DOCX/JPG/PNG (10MB) یا MP4/WebM (50MB) کی اجازت ہے۔ غلط ایکسٹینشن خود بلاک ہوتی ہے اور SHA-256 چیک سم فوری بنتا ہے۔'
                  : 'Strict file allowlist with double-extension blocking and client-side SHA-256 integrity hashing before private bucket upload.'
              }
            />

            {docFeedback ? <StatusNotice tone={docFeedback.tone}>{docFeedback.text}</StatusNotice> : null}

            <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-5 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-5">
                  <SelectField
                    id="doc-category"
                    label={lang === 'ur' ? 'دستاویز کی قسم' : 'Document category'}
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as DocumentCategory)}
                  >
                    {DOC_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>{c[lang]}</option>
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
                    className={`flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--hc-accent)] px-4 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)] ${uploading ? 'opacity-60' : ''}`}
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    <span>{uploading ? (lang === 'ur' ? 'جاری…' : 'Checking…') : lang === 'ur' ? 'فائل منتخب کریں' : 'Select file'}</span>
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
                <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-[var(--hc-line)] p-8 text-center">
                  <div className="w-full max-w-xs">
                    <VaultSchematicSvg />
                  </div>
                  <p className="text-sm text-[var(--hc-ink-muted)]">
                    {lang === 'ur' ? 'ابھی کوئی دستاویز شامل نہیں کی گئی۔ اوپر سے PDF یا تصویر منتخب کریں۔' : 'No documents added yet. Select a file above to run validation and SHA-256 hashing.'}
                  </p>
                </div>
              ) : (
                <ul className="mt-6 space-y-3">
                  {docs.map((doc) => {
                    const expState = getDocumentExpiryState(doc.expiryDate);
                    return (
                      <li key={doc.id} className="flex flex-col gap-3 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[var(--hc-ink)]">{doc.originalName}</p>
                          <p className="mt-0.5 font-mono text-[11px] text-[var(--hc-ink-muted)]">
                            {doc.docCategory.replace(/_/g, ' ')} · {formatBytes(doc.sizeBytes)} · v{doc.version}
                            {doc.sha256Hex ? ` · SHA-256: ${doc.sha256Hex.slice(0, 10)}…` : ''}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-3 text-[11px] font-semibold">
                            <span className={doc.syncedToBucket ? 'text-[var(--hc-ok)]' : 'text-[var(--hc-brass)]'}>
                              {doc.syncedToBucket ? 'Private bucket' : 'Pending bucket upload'}
                            </span>
                            {expState === 'expired' ? <span className="text-[var(--hc-err)]">Expired</span> : null}
                            {expState === 'expiring_soon' ? <span className="text-[var(--hc-brass)]">Expiring soon</span> : null}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleOpenSignedLink(doc)}
                          className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-lg border border-[var(--hc-line)] bg-[var(--hc-surface)] px-3.5 text-xs font-semibold text-[var(--hc-accent)] hover:border-[var(--hc-accent)]"
                        >
                          {lang === 'ur' ? 'محفوظ لنک' : 'Signed link'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <NextStepBar
              backTo="/portal/profile"
              backLabel={lang === 'ur' ? 'واپس پروفائل' : 'Back to Profile'}
              nextEyebrow={lang === 'ur' ? 'مرحلہ 4 از 5' : 'Step 4 of 5'}
              nextTitle={lang === 'ur' ? 'درخواست کا خلاصہ دیکھیں اور جائزے کے لیے بھیجیں' : 'Review readiness & submit all 4 claims'}
              nextTo="/portal/status"
              nextLabel={lang === 'ur' ? 'اسٹیٹس اور جمع' : 'Next: Review & Submit'}
            />
          </div>
        ) : null}

        {/* REVIEW & SUBMIT + STATUS */}
        {section === 'status' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'پورٹل' : 'Portal', to: '/portal' },
                { label: lang === 'ur' ? 'مرحلہ 4: اسٹیٹس' : 'Step 4: Status' },
              ]}
              contextLine={envelope.referenceCode}
              title={lang === 'ur' ? 'درخواست جمع کروائیں اور اسٹیٹس دیکھیں' : 'Review, Submit & Claim Status'}
              purpose={
                lang === 'ur'
                  ? 'ہر قابلیت کو الگ الگ انسانی ریویور چیک کرتا ہے — خودکار منظوری کبھی نہیں دی جاتی۔'
                  : 'Identity, education, registration, and experience are verified independently by named human reviewers.'
              }
            />

            {submitMsg ? <StatusNotice tone={submitMsg.tone}>{submitMsg.text}</StatusNotice> : null}

            <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {CLAIM_TYPES.map((ct, idx) => {
                  const found = claims.find((c) => c.claimType === ct);
                  const status = found?.status ?? 'pending';
                  return (
                    <div key={ct} className="rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-[var(--hc-accent)]">
                          0{idx + 1} · {ct}
                        </span>
                        {status === 'verified' ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--hc-ok)]" aria-hidden="true" />
                        ) : (
                          <Clock className="h-4 w-4 text-[var(--hc-brass)]" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-2 font-display text-sm font-bold capitalize text-[var(--hc-ink)]">
                        {status.replace('_', ' ')}
                      </p>
                      {found?.decisionNote ? (
                        <p className="mt-1 text-xs text-[var(--hc-ink-muted)]">{found.decisionNote}</p>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-5">
                <p className="text-sm font-semibold text-[var(--hc-ink)]">
                  {lang === 'ur' ? `تکمیل: ${completion.pct}%` : `Submission readiness: ${completion.pct}%`}
                </p>
                {completion.missingFields.length > 0 ? (
                  <p className="mt-1 text-xs text-[var(--hc-ink-muted)]">
                    {lang === 'ur' ? 'باقی فیلڈز:' : 'Missing:'} {completion.missingFields.join(', ')}
                  </p>
                ) : null}
                <button
                  type="button"
                  disabled={submitting || envelope.status === 'submitted'}
                  onClick={handleSubmitApplication}
                  className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)] disabled:opacity-60"
                >
                  {envelope.status === 'submitted'
                    ? lang === 'ur' ? 'درخواست جمع ہو چکی ہے' : 'Already submitted'
                    : submitting
                      ? lang === 'ur' ? 'جمع ہو رہی ہے…' : 'Submitting…'
                      : lang === 'ur' ? 'جائزے کے لیے جمع کروائیں' : 'Submit for human review'}
                </button>
              </div>
            </section>

            <NextStepBar
              backTo="/portal/documents"
              backLabel={lang === 'ur' ? 'واپس ڈاکیومنٹ والٹ' : 'Back to Vault'}
              nextEyebrow={lang === 'ur' ? 'پرائیویسی کنٹرول' : 'Your data rights'}
              nextTitle={lang === 'ur' ? 'اپنا ڈیٹا ڈاؤن لوڈ یا تصحیح کی درخواست دیں' : 'Export your JSON draft or manage privacy requests'}
              nextTo="/portal/privacy"
              nextLabel={lang === 'ur' ? 'پرائیویسی اور ڈیٹا' : 'Open Privacy & Data'}
            />
          </div>
        ) : null}

        {/* NOTIFICATIONS */}
        {section === 'notifications' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'پورٹل' : 'Portal', to: '/portal' },
                { label: t.shell.tabs.notifications },
              ]}
              title={t.shell.tabs.notifications}
              purpose={lang === 'ur' ? 'درخواست اور تصدیق کی تمام اپڈیٹس یہاں آئیں گی۔' : 'Reviewer notes, status updates, and action reminders appear here.'}
            />

            <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-8 text-center">
                  <EmptyStateSvg className="h-20 w-20" />
                  <p className="text-sm text-[var(--hc-ink-muted)]">
                    {lang === 'ur' ? 'ابھی کوئی نئی اطلاع نہیں ہے۔' : 'No notifications yet.'}
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {notifications.map((n) => (
                    <li key={n.id} className="rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-[var(--hc-ink)]">{n.title}</p>
                          <p className="mt-1 text-xs text-[var(--hc-ink-muted)]">{n.body}</p>
                        </div>
                        {!n.readAt ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await markNotificationRead(n.id);
                              setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, readAt: new Date().toISOString() } : x)));
                            }}
                            className="text-xs font-semibold text-[var(--hc-accent)] hover:underline"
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
          </div>
        ) : null}

        {/* PRIVACY & DATA REQUESTS */}
        {section === 'privacy' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'پورٹل' : 'Portal', to: '/portal' },
                { label: t.shell.tabs.privacy },
              ]}
              title={t.shell.tabs.privacy}
              purpose={lang === 'ur' ? 'اپنا ڈیٹا ڈاؤن لوڈ کریں یا تصحیح / حذف کی درخواست بھیجیں۔' : 'Export your own profile data anytime or submit a formal correction/deletion request.'}
            />

            <section className="space-y-6 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8">
              {reqMsg ? <StatusNotice tone={reqMsg.tone}>{reqMsg.text}</StatusNotice> : null}

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-canvas)] px-5 text-sm font-semibold text-[var(--hc-accent)] hover:border-[var(--hc-accent)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ur' ? 'میرا ڈرافٹ JSON ڈاؤن لوڈ کریں' : 'Download my draft data (JSON)'}</span>
              </button>

              <form onSubmit={handleDataRequestSubmit} className="space-y-4 border-t border-[var(--hc-line)] pt-6">
                <SelectField id="dr-type" label={lang === 'ur' ? 'درخواست کی قسم' : 'Request type'} value={reqType} onChange={(e) => setReqType(e.target.value as 'export' | 'correction' | 'deletion')}>
                  <option value="export">{lang === 'ur' ? 'ڈیٹا کاپی (Export)' : 'Full data export'}</option>
                  <option value="correction">{lang === 'ur' ? 'ریکارڈ کی تصحیح' : 'Record correction'}</option>
                  <option value="deletion">{lang === 'ur' ? 'اکاؤنٹ / ڈیٹا حذف کریں' : 'Account / data deletion'}</option>
                </SelectField>
                <TextareaField id="dr-notes" label={lang === 'ur' ? 'تفصیل' : 'Notes'} maxLength={1000} value={reqNotes} onChange={(e) => setReqNotes(e.target.value)} />
                <button type="submit" className="inline-flex min-h-[46px] items-center rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)]">
                  {lang === 'ur' ? 'درخواست جمع کروائیں' : 'Submit data request'}
                </button>
              </form>
            </section>
          </div>
        ) : null}

        {/* SETTINGS */}
        {section === 'settings' ? (
          <div className="space-y-6">
            <PageContextHeader
              compact
              breadcrumbs={[
                { label: lang === 'ur' ? 'پورٹل' : 'Portal', to: '/portal' },
                { label: t.shell.tabs.settings },
              ]}
              title={t.shell.tabs.settings}
              purpose={lang === 'ur' ? 'اپنے پورٹل کا نیا رنگ، تھیم، زبان، ڈینسٹی اور پاس ورڈ تبدیل کریں۔' : 'Adjust your Meridian appearance settings and account password.'}
            />

            <section className="space-y-8 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8">
              <AppearanceControls />

              <form onSubmit={handlePasswordUpdate} className="max-w-md space-y-4 border-t border-[var(--hc-line)] pt-6">
                <h2 className="font-display text-base font-bold text-[var(--hc-ink)]">
                  {lang === 'ur' ? 'اکاؤنٹ پاس ورڈ تبدیل کریں' : 'Update account password'}
                </h2>
                <TextField id="pw-new" label={lang === 'ur' ? 'نیا پاس ورڈ' : 'New password'} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                {pwMsg ? <p className="text-xs font-medium text-[var(--hc-accent)]">{pwMsg}</p> : null}
                <button type="submit" className="min-h-[44px] rounded-xl bg-[var(--hc-accent)] px-5 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)]">
                  {lang === 'ur' ? 'پاس ورڈ اپ ڈیٹ کریں' : 'Update password'}
                </button>
              </form>
            </section>
          </div>
        ) : null}
      </div>
    </PortalShell>
  );
}
