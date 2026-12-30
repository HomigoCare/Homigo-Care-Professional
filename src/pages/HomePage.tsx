import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileLock2, Lock, Map, ShieldCheck, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { HeroBlueprintSvg, PathwaySvg, TwinCitiesMapSvg } from '../components/SvgArtwork';
import { NextStepBar } from '../components/PageContext';

export function HomePage() {
  const { copy, lang, dir } = useApp();
  const { phase2Ready, phase3Ready } = useAuth();
  const arrow = dir === 'rtl' ? 'rotate-180' : '';

  const journeySteps = [
    {
      num: '01',
      title: lang === 'ur' ? 'اپنی کیٹیگری چنیں' : 'Choose Pathway',
      desc: lang === 'ur' ? 'دیکھیں آپ کس راستے سے شامل ہوں گے (طلبہ، نرسیں، ڈاکٹر یا ٹیم)۔' : 'See eligibility and required documents for your healthcare track.',
      to: '/join',
      action: lang === 'ur' ? 'راستے دیکھیں' : 'View pathways',
    },
    {
      num: '02',
      title: lang === 'ur' ? 'اکاؤنٹ بنائیں' : 'Create Account',
      desc: lang === 'ur' ? 'محفوظ سائن ان، ای میل OTP تصدیق اور پاس ورڈ ریکوری۔' : 'Real Supabase authentication with 6-digit email OTP verification.',
      to: '/auth?mode=signup',
      action: lang === 'ur' ? 'اکاؤنٹ کھولیں' : 'Sign up',
    },
    {
      num: '03',
      title: lang === 'ur' ? 'پروفائل اور ڈرافٹ' : 'Build Profile',
      desc: lang === 'ur' ? 'تعلیم، علاقہ اور کونسل کی تفصیلات خودکار سیو کے ساتھ بھریں۔' : 'Step-by-step details with local draft autosave and progress check.',
      to: '/portal/profile',
      action: lang === 'ur' ? 'پروفائل بھریں' : 'Open profile',
    },
    {
      num: '04',
      title: lang === 'ur' ? 'دستاویزات کا والٹ' : 'Document Vault',
      desc: lang === 'ur' ? 'SHA-256 چیک کے ساتھ PDF/JPG اپلوڈ، غلط فائلیں خود بلاک۔' : 'Strict file checks and SHA-256 integrity hashing before upload.',
      to: '/portal/documents',
      action: lang === 'ur' ? 'والٹ کھولیں' : 'Open vault',
    },
    {
      num: '05',
      title: lang === 'ur' ? 'الگ الگ تصدیق' : 'Human Review',
      desc: lang === 'ur' ? 'شناخت، تعلیم، کونسل اور تجربہ الگ الگ انسانی جائزے سے گزرتا ہے۔' : 'Four separate claims reviewed by staff with an immutable audit trail.',
      to: '/portal/status',
      action: lang === 'ur' ? 'اسٹیٹس دیکھیں' : 'Check status',
    },
  ];

  const phases = [
    {
      id: '01',
      name: lang === 'ur' ? 'پبلک گائیڈ اور معلومات' : 'Public Guide & Onboarding',
      status: lang === 'ur' ? 'تیار اور لائیو' : 'Built & ready',
      ok: true,
      to: '/join',
      note: lang === 'ur' ? 'راستے، ٹیم، خاندانوں کی معلومات، رابطہ اور پالیسیاں۔' : 'Pathways, mission, team, families notice, FAQ, contact & policies.',
    },
    {
      id: '02',
      name: lang === 'ur' ? 'اکاؤنٹس، OTP اور پروفائلز' : 'Accounts, OTP & Profiles',
      status: phase2Ready ? (lang === 'ur' ? 'لائیو کنیکٹڈ' : 'DB connected') : lang === 'ur' ? 'SQL کنیکٹر باقی' : 'UI built · SQL pending',
      ok: phase2Ready,
      to: '/portal',
      note: lang === 'ur' ? 'ڈرافٹ آٹو سیو تیار؛ SQL 004 کے بعد لائیو سنک شروع ہوگا۔' : 'Local autosave & Auth UI work now; run SQL 004 for live sync.',
    },
    {
      id: '03',
      name: lang === 'ur' ? 'ڈاکیومنٹ والٹ اور ریویو کیو' : 'Private Vault & Review Console',
      status: phase3Ready ? (lang === 'ur' ? 'لائیو کنیکٹڈ' : 'DB connected') : lang === 'ur' ? 'SQL کنیکٹر باقی' : 'UI built · SQL pending',
      ok: phase3Ready,
      to: '/admin',
      note: lang === 'ur' ? 'SHA-256 چیک اور RBAC لاک تیار؛ SQL 005 کے بعد بکٹس جڑیں گے۔' : 'Strict file check & RBAC lock ready; run SQL 005 to attach buckets.',
    },
    {
      id: '04–05',
      name: lang === 'ur' ? 'اسکریننگ ٹیسٹ اور ڈائریکٹری' : 'Assessments & Verified Directory',
      status: lang === 'ur' ? 'منصوبے میں شامل' : 'Planned next',
      ok: false,
      to: '/roadmap',
      note: lang === 'ur' ? 'اگلے فیزز کی مکمل تفصیل روڈ میپ پیج پر دستیاب ہے۔' : 'Track upcoming screening exams, video reviews, and QR member IDs.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* HERO: Clean 2-column Meridian Blueprint Split */}
      <section className="hc-blueprint-bg rounded-3xl border border-[var(--hc-line)] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-xs font-medium text-[var(--hc-accent)]">
              {lang === 'ur' ? 'اسلام آباد اور راولپنڈی · ہیلتھ کیئر ورک فورس پورٹل' : 'Islamabad & Rawalpindi · Healthcare Workforce Portal'}
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--hc-ink)] sm:text-5xl lg:text-[54px]">
              {lang === 'ur'
                ? 'پیشہ ورانہ صحت کی شناخت کا ایک واضح اور قابلِ بھروسہ نظام'
                : 'One clear workspace for verified healthcare professionals.'}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--hc-ink-muted)] sm:text-[17px]">
              {lang === 'ur'
                ? 'بنا الجھن کے سمجھیں کہ آپ کو کس راستے سے شامل ہونا ہے، کون سی دستاویزات چاہییں، اور تصدیق کے پانچ مراحل کیسے کام کرتے ہیں۔ تمام ڈیزائن خالص SVG پر مبنی اور تیز ہیں۔'
                : 'Understand exactly where to go, which pathway fits you, and how each credential is reviewed separately by real people—built with crisp SVG schematics and zero clutter.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/portal"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] transition-colors hover:bg-[var(--hc-accent-hover)] whitespace-nowrap"
              >
                <span>{lang === 'ur' ? 'اپنا ڈیش بورڈ کھولیں' : 'Open Member Portal'}</span>
                <ArrowRight className={`h-4 w-4 ${arrow}`} aria-hidden="true" />
              </Link>
              <Link
                to="/join"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] px-5 text-sm font-semibold text-[var(--hc-ink)] transition-colors hover:border-[var(--hc-accent)] whitespace-nowrap"
              >
                <span>{lang === 'ur' ? 'پہلے راستے سمجھیں' : 'Explore 5 Pathways'}</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-xs text-[var(--hc-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--hc-accent)]" aria-hidden="true" />
                {lang === 'ur' ? 'کوئی مریض بکنگ نہیں' : 'No patient booking here'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <FileLock2 className="h-3.5 w-3.5 text-[var(--hc-accent)]" aria-hidden="true" />
                {lang === 'ur' ? 'پرائیویٹ دستاویز والٹ' : 'Private SHA-256 vault'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[var(--hc-accent)]" aria-hidden="true" />
                {lang === 'ur' ? 'حقیقی انسانی جائزہ' : 'Human review only'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroBlueprintSvg />
          </div>
        </div>
      </section>

      {/* SECTION 1: Start Here — Crystal-clear 5-Step Flow */}
      <section className="mt-12 lg:mt-14">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-medium text-[var(--hc-accent)]">
              {lang === 'ur' ? 'یہاں سے شروع کریں · 5 واضح مراحل' : 'Start here · 5 clear steps'}
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--hc-ink)] sm:text-3xl">
              {lang === 'ur' ? 'اب کہاں جانا ہے؟ ہر مرحلہ ایک نظر میں' : 'Where to go next, step by step'}
            </h2>
          </div>
          <Link to="/roadmap" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--hc-accent)] hover:underline whitespace-nowrap">
            <span>{lang === 'ur' ? 'مکمل فیز روڈ میپ' : 'See full phase roadmap'}</span>
            <ArrowRight className={`h-4 w-4 ${arrow}`} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {journeySteps.map((step) => (
            <Link
              key={step.num}
              to={step.to}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-5 transition-colors hover:border-[var(--hc-accent)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-[var(--hc-accent)] tabular-nums">{step.num}</span>
                  <ArrowRight className={`h-4 w-4 text-[var(--hc-ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--hc-accent)] ${arrow}`} aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[var(--hc-ink)]">{step.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--hc-ink-muted)]">{step.desc}</p>
              </div>
              <p className="mt-5 border-t border-[var(--hc-line)] pt-3 text-xs font-semibold text-[var(--hc-accent)]">
                {step.action}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 2: 5 Healthcare Pathways with Custom Geometric SVGs */}
      <section className="mt-16 lg:mt-20">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs font-medium text-[var(--hc-accent)]">
            {lang === 'ur' ? 'پانچ شمولیتی کیٹیگریز' : 'Five applicant pathways'}
          </p>
          <h2 className="font-display text-2xl font-bold text-[var(--hc-ink)] sm:text-3xl">
            {copy.join.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {copy.join.pathways.map((pathway) => (
            <Link
              key={pathway.id}
              to={`/join?track=${pathway.id}`}
              className="group flex flex-col items-start gap-4 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-5 transition-colors hover:border-[var(--hc-accent)]"
            >
              <PathwaySvg pathway={pathway.id} className="h-20 w-20" />
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[var(--hc-ink)] group-hover:text-[var(--hc-accent)]">
                  {pathway.title}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-[var(--hc-ink-muted)]">
                  {pathway.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: Build Status across Phases + Region Schematic */}
      <section className="mt-16 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-medium text-[var(--hc-accent)]">
                {lang === 'ur' ? 'ایماندار سسٹم اسٹیٹس' : 'Honest build overview'}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--hc-ink)]">
                {lang === 'ur' ? 'تمام فیزز ایک جگہ پر' : 'Every phase at a glance'}
              </h2>
            </div>
            <Map className="h-6 w-6 shrink-0 text-[var(--hc-accent)]" aria-hidden="true" />
          </div>

          <div className="divide-y divide-[var(--hc-line)]">
            {phases.map((p) => (
              <Link
                key={p.id}
                to={p.to}
                className="group flex flex-col gap-2 py-4 transition-colors hover:bg-[var(--hc-canvas)]/60 sm:flex-row sm:items-center sm:justify-between sm:px-2"
              >
                <div className="space-y-1">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[var(--hc-ink)]">
                    <span className="font-mono text-xs text-[var(--hc-accent)] tabular-nums">Phase {p.id}</span>
                    <span>{p.name}</span>
                  </p>
                  <p className="text-xs text-[var(--hc-ink-muted)]">{p.note}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium whitespace-nowrap">
                  {p.ok ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--hc-ok)]" aria-hidden="true" />
                  ) : (
                    <UserCheck className="h-3.5 w-3.5 text-[var(--hc-brass)]" aria-hidden="true" />
                  )}
                  <span className={p.ok ? 'text-[var(--hc-ok)]' : 'text-[var(--hc-brass)]'}>{p.status}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-5 sm:p-8">
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-[var(--hc-accent)]">
              {lang === 'ur' ? 'آغاز کا علاقہ' : 'Launch region'}
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--hc-ink)]">
              {lang === 'ur' ? 'اسلام آباد اور راولپنڈی' : 'Islamabad & Rawalpindi'}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--hc-ink-muted)]">
              {lang === 'ur'
                ? 'پہلا مرحلہ صرف جڑواں شہروں کے ہیلتھ کیئر طلبہ اور پروفیشنلز کے لیے ہے۔ یہ ایمرجنسی یا مریض بکنگ ویب سائٹ نہیں۔'
                : 'Built first for twin-city healthcare students, nurses, doctors, allied health graduates, and core team applicants.'}
            </p>
          </div>
          <TwinCitiesMapSvg />
          <div className="flex flex-wrap gap-3">
            <Link to="/families" className="text-xs font-semibold text-[var(--hc-accent)] hover:underline">
              {lang === 'ur' ? 'خاندانوں کے لیے وضاحت →' : 'Read notice for families →'}
            </Link>
            <Link to="/settings" className="text-xs font-semibold text-[var(--hc-ink-muted)] hover:text-[var(--hc-ink)] hover:underline">
              {lang === 'ur' ? 'رنگ اور اسٹائل بدلیں →' : 'Customize colors & style →'}
            </Link>
          </div>
        </div>
      </section>

      <NextStepBar
        nextEyebrow={lang === 'ur' ? 'اگلا واضح قدم' : 'Recommended next step'}
        nextTitle={lang === 'ur' ? 'اپنے لیے درست کیٹیگری اور مطلوبہ دستاویزات دیکھیں' : 'Check which pathway matches you before applying'}
        nextTo="/join"
        nextLabel={lang === 'ur' ? 'کیٹیگریز دیکھیں' : 'Go to Pathways'}
      />
    </div>
  );
}
