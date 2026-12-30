import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { GovernanceSvg, VaultSchematicSvg } from '../components/SvgArtwork';

export function RoadmapPage() {
  const { lang, dir } = useApp();
  const { phase2Ready, phase3Ready } = useAuth();
  const arrow = dir === 'rtl' ? 'rotate-180' : '';

  const phases = [
    {
      num: 'Phase 0',
      title: lang === 'ur' ? 'بنیاد اور سیکیورٹی' : 'Foundation & Security Rules',
      state: 'ready' as const,
      stateLabel: lang === 'ur' ? 'مکمل' : 'Complete',
      summary: lang === 'ur'
        ? 'نیا Meridian SVG ڈیزائن سسٹم، دو لسانی EN/UR سپورٹ، Supabase کنیکٹر، اور deny-by-default ڈیٹا بیس رولز۔'
        : 'Meridian SVG-first design system, bilingual EN/UR RTL layout, Cloudflare/Supabase setup, and deny-by-default RLS migrations.',
      items: [
        lang === 'ur' ? 'رنگ، ڈارک موڈ، فونٹ اور ڈینسٹی کی کسٹم سیٹنگز' : 'Custom Emerald/Sapphire/Plum accents, Dark Mode, Density & Motion settings',
        lang === 'ur' ? 'کوئی راسٹر تصویر نہیں — تمام ڈائیگرامز خالص SVG' : 'Zero raster photos — lightweight animated inline SVG schematics',
        lang === 'ur' ? '20/20 آٹومیٹڈ یونٹ ٹیسٹس پاس' : 'Pure validation & portal logic verified by automated unit tests',
      ],
      to: '/settings',
      cta: lang === 'ur' ? 'اسٹائل سیٹنگز دیکھیں' : 'Open Style Settings',
    },
    {
      num: 'Phase 1',
      title: lang === 'ur' ? 'پبلک گائیڈ اور معلومات' : 'Public Guide & Information',
      state: 'ready' as const,
      stateLabel: lang === 'ur' ? 'مکمل' : 'Complete',
      summary: lang === 'ur'
        ? 'نئے وزیٹرز کو واضح طور پر سمجھانے کے لیے کہ HOMIGO CARE کیا ہے، کون شامل ہو سکتا ہے، اور کیا چیز شامل نہیں۔'
        : 'Clear onboarding pages explaining the mission, 5 healthcare tracks, team governance, family boundary notice, FAQ, and policies.',
      items: [
        lang === 'ur' ? 'پانچ کیٹیگریز کی انٹرایکٹو گائیڈ' : 'Interactive 5-pathway guide with student 1-minute video briefing',
        lang === 'ur' ? 'قابلِ تلاش FAQ اور محفوظ رابطہ فارم (enquiries ٹیبل لائیو)' : 'Searchable FAQ and live Supabase enquiry form with confidential option',
        lang === 'ur' ? 'آپٹ اِن کوکی اور پرائیویسی پالیسی پیجز' : 'Interactive opt-in analytics toggle and draft legal policies',
      ],
      to: '/join',
      cta: lang === 'ur' ? 'کیٹیگریز کھولیں' : 'Open Pathways',
    },
    {
      num: 'Phase 2',
      title: lang === 'ur' ? 'اکاؤنٹس، OTP اور پروفائل ورک اسپیس' : 'Accounts, OTP & Member Profiles',
      state: phase2Ready ? ('ready' as const) : ('pending' as const),
      stateLabel: phase2Ready ? (lang === 'ur' ? 'لائیو کنیکٹڈ' : 'DB connected') : lang === 'ur' ? 'UI تیار · SQL باقی' : 'UI built · SQL pending',
      summary: lang === 'ur'
        ? 'حقیقی Supabase Auth، ای میل 6 ہندسوں والا OTP، پاس ورڈ ریکوری، 5 اسٹیپ ممبر ڈیش بورڈ اور ڈرافٹ آٹو سیو۔'
        : 'Real Supabase Auth, 6-digit OTP verification, password recovery, 5-step dashboard map, and autosaving pathway profile.',
      items: [
        lang === 'ur' ? 'لوکل ڈرافٹ آٹو سیو ریلوڈ کے بعد بھی محفوظ' : 'Profile draft autosaves locally right now and syncs once SQL 004 runs',
        lang === 'ur' ? 'ڈیٹا ایکسپورٹ اور ڈیلیشن درخواست کا پرائیویسی پیج' : 'Privacy & Data Rights page with JSON draft export and request log',
        lang === 'ur' ? 'کنیکٹر گائیڈ: docs/CONNECTOR_GUIDE_PHASE_2_3.md' : 'Plug-in ready via docs/CONNECTOR_GUIDE_PHASE_2_3.md',
      ],
      to: '/portal',
      cta: lang === 'ur' ? 'ممبر ڈیش بورڈ کھولیں' : 'Open Member Portal',
    },
    {
      num: 'Phase 3',
      title: lang === 'ur' ? 'پرائیویٹ والٹ اور ایڈمن ریویو' : 'Private Document Vault & Review Queue',
      state: phase3Ready ? ('ready' as const) : ('pending' as const),
      stateLabel: phase3Ready ? (lang === 'ur' ? 'لائیو کنیکٹڈ' : 'DB connected') : lang === 'ur' ? 'UI تیار · SQL باقی' : 'UI built · SQL pending',
      summary: lang === 'ur'
        ? 'دستاویزات کی سخت جانچ (SHA-256)، 4 الگ الگ تصدیقی دعوے، RBAC سے لاک ریویو کنسول اور آڈٹ لاگ۔'
        : 'Strict file validation with SHA-256 hashing, separate 4-claim review workflow, immutable audit log, and zero mock admin bypass.',
      items: [
        lang === 'ur' ? 'مشکوک فائلیں (جیسے shell.php.pdf) خود بلاک' : 'Blocks double extensions, path traversal, SVG, and executables',
        lang === 'ur' ? 'کوئی جعلی ایڈمن لاگ ان نہیں — سخت رول گیٹ' : 'Strict staff RBAC gate (reviewer, admin, super_admin, auditor)',
        lang === 'ur' ? 'پرائیویٹ Storage بکٹس SQL 005 کے بعد فعال ہوں گے' : 'Private buckets & signed 300s links activate after SQL 005 deploy',
      ],
      to: '/admin',
      cta: lang === 'ur' ? 'ریویو کنسول دیکھیں' : 'Open Review Console',
    },
    {
      num: 'Phase 4',
      title: lang === 'ur' ? 'اسکریننگ اسیسمنٹس اور ویڈیو جائزہ' : 'Screening Assessments & Video Review',
      state: 'planned' as const,
      stateLabel: lang === 'ur' ? 'اگلا مرحلہ' : 'Planned',
      summary: lang === 'ur'
        ? 'ٹائمڈ امتحانات، عملی جائزے اور ریویور روبرکس (ابھی فیچر فلیگز کے پیچھے بند ہیں)۔'
        : 'Timed MCQs, pathway screening quizzes, and structured video rubric scoring (locked behind feature flags until launch).',
      items: [
        lang === 'ur' ? 'دوبارہ امتحان کے قوانین اور ٹائم لمٹ' : 'Retake policy, question timing, and integrity rules',
        lang === 'ur' ? 'محفوظ ریویو روبرک اور نوٹس' : 'Reviewer rubric scoring with dual sign-off',
      ],
    },
    {
      num: 'Phase 5',
      title: lang === 'ur' ? 'منظور شدہ ممبر ڈائریکٹری اور QR شناخت' : 'Approved Directory & QR Member IDs',
      state: 'planned' as const,
      stateLabel: lang === 'ur' ? 'مستقبل کا مرحلہ' : 'Planned',
      summary: lang === 'ur'
        ? 'صرف مکمل تصدیق شدہ ممبران کے لیے QR بیج اور پبلک ڈائریکٹری۔ مریض بکنگ اس ویب سائٹ میں شامل نہیں۔'
        : 'Public directory gate (after minimum approved cohort) and signed QR membership verification. Patient booking stays excluded.',
      items: [
        lang === 'ur' ? 'صرف منظور شدہ دعوے ہی ڈائریکٹری میں دکھیں گے' : 'Separate verified claim badges only — zero inflated claims',
        lang === 'ur' ? 'فوری منسوخی اور ایکسپائری چیک' : 'Instant revocation and licence expiry status alerts',
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'فیزز اور روڈ میپ' : 'Phases & Roadmap' },
        ]}
        contextLine={lang === 'ur' ? 'مکمل سسٹم کا نقشہ' : 'Complete System Map'}
        title={lang === 'ur' ? 'ویب سائٹ کے تمام فیزز اور ان کی اصل حالت' : 'All phases of HOMIGO CARE, clearly mapped'}
        purpose={
          lang === 'ur'
            ? 'یہاں آپ ایک نظر میں دیکھ سکتے ہیں کہ کون سا فیز ابھی استعمال کے لیے تیار ہے، کون سا Supabase کنیکٹر کے انتظار میں ہے، اور آگے کیا بننے والا ہے۔'
            : 'See honestly what is already working today, what awaits Supabase SQL setup, and what is intentionally planned for later phases.'
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {phases.map((p) => (
          <section
            key={p.num}
            className="flex flex-col justify-between rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-7"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--hc-accent)]">{p.num}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                  {p.state === 'ready' ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--hc-ok)]" aria-hidden="true" />
                  ) : p.state === 'pending' ? (
                    <Clock className="h-3.5 w-3.5 text-[var(--hc-brass)]" aria-hidden="true" />
                  ) : (
                    <Layers className="h-3.5 w-3.5 text-[var(--hc-ink-muted)]" aria-hidden="true" />
                  )}
                  <span
                    className={
                      p.state === 'ready'
                        ? 'text-[var(--hc-ok)]'
                        : p.state === 'pending'
                          ? 'text-[var(--hc-brass)]'
                          : 'text-[var(--hc-ink-muted)]'
                    }
                  >
                    {p.stateLabel}
                  </span>
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-[var(--hc-ink)]">{p.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--hc-ink-muted)]">{p.summary}</p>
              <ul className="space-y-2 border-t border-[var(--hc-line)] pt-4 text-xs leading-relaxed text-[var(--hc-ink-muted)]">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--hc-accent)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {p.to && p.cta ? (
              <div className="mt-6">
                <Link
                  to={p.to}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--hc-line)] bg-[var(--hc-canvas)] px-4 text-xs font-semibold text-[var(--hc-ink)] hover:border-[var(--hc-accent)] hover:text-[var(--hc-accent)]"
                >
                  <span>{p.cta}</span>
                  <ArrowRight className={`h-3.5 w-3.5 ${arrow}`} aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </section>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6">
          <p className="mb-3 font-mono text-[11px] text-[var(--hc-accent)]">
            {lang === 'ur' ? 'فیز 3 ڈاکیومنٹ ماڈل' : 'Phase 3 Document Architecture'}
          </p>
          <VaultSchematicSvg />
        </div>
        <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6">
          <p className="mb-3 font-mono text-[11px] text-[var(--hc-accent)]">
            {lang === 'ur' ? 'انسانی جوابدہی ماڈل' : 'Human Accountability Architecture'}
          </p>
          <GovernanceSvg />
        </div>
      </div>

      <NextStepBar
        backTo="/"
        backLabel={lang === 'ur' ? 'واپس ہوم پر' : 'Back to Home'}
        nextEyebrow={lang === 'ur' ? 'اگلا قدم' : 'Next step'}
        nextTitle={lang === 'ur' ? 'ممبر ڈیش بورڈ میں جا کر اپنا ڈرافٹ شروع کریں' : 'Open the Member Portal and walk through Steps 1 to 5'}
        nextTo="/portal"
        nextLabel={lang === 'ur' ? 'ممبر پورٹل کھولیں' : 'Open Member Portal'}
      />
    </div>
  );
}
