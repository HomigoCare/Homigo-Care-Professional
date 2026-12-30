import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, KeyRound, Lock, Mail, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { PORTAL_COPY } from '../content/portalCopy';
import { evaluatePasswordStrength, isValidOtpCode, type PathwayType } from '../lib/portalLogic';
import { StatusNotice } from '../components/StatusNotice';
import { SelectField, TextField } from '../components/FormField';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { AuthSchematicSvg } from '../components/SvgArtwork';
import { BrandMark } from '../components/BrandMark';

type AuthMode = 'signin' | 'signup' | 'verify' | 'recover';

export function AuthPage() {
  const { lang, dir } = useApp();
  const { user, isConfigured, phase2Ready } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const t = PORTAL_COPY[lang].auth;
  const arrowClass = dir === 'rtl' ? 'rotate-180' : '';

  const initialMode = (searchParams.get('mode') as AuthMode) || 'signin';
  const [mode, setMode] = useState<AuthMode>(
    ['signin', 'signup', 'verify', 'recover'].includes(initialMode) ? initialMode : 'signin',
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [pathway, setPathway] = useState<PathwayType>('student');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const strength = evaluatePasswordStrength(password);

  function switchMode(next: AuthMode) {
    setMode(next);
    setErrorMsg('');
    setSuccessMsg('');
    setSearchParams({ mode: next }, { replace: true });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isConfigured || !supabase) {
      setErrorMsg(
        lang === 'ur'
          ? 'Supabase کنیکٹر سیٹ نہیں ہے۔ برائے کرم CONNECTOR_GUIDE_PHASE_2_3.md دیکھیں۔'
          : 'Supabase connector is not configured. See docs/CONNECTOR_GUIDE_PHASE_2_3.md.',
      );
      return;
    }

    setBusy(true);
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) setErrorMsg(error.message);
        else navigate('/portal');
      } else if (mode === 'signup') {
        if (fullName.trim().length < 2) {
          setErrorMsg(lang === 'ur' ? 'مکمل نام درج کریں (کم از کم 2 حروف)۔' : 'Enter your full name (min 2 characters).');
        } else if (strength.score < 2) {
          setErrorMsg(lang === 'ur' ? 'برائے کرم مضبوط پاس ورڈ منتخب کریں (8+ حروف، بڑا/چھوٹا حرف، ہندسہ اور علامت)۔' : 'Choose a stronger password (8+ chars, uppercase, lowercase, digit & symbol).');
        } else if (!consent) {
          setErrorMsg(lang === 'ur' ? 'پالیسیوں سے اتفاق لازمی ہے۔' : 'Please accept the policy notice to continue.');
        } else {
          const { error } = await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              emailRedirectTo: `${window.location.origin}/portal`,
              data: { full_name: fullName.trim(), pathway, preferred_lang: lang },
            },
          });
          if (error) {
            setErrorMsg(error.message);
          } else {
            setSuccessMsg(
              lang === 'ur'
                ? 'اکاؤنٹ بن گیا! اپنا ای میل ان باکس چیک کر کے تصدیقی لنک یا 6 ہندسوں کا کوڈ درج کریں۔'
                : 'Account created! Check your email for the confirmation link or 6-digit verification code.',
            );
            setMode('verify');
          }
        }
      } else if (mode === 'verify') {
        if (!isValidOtpCode(otp)) {
          setErrorMsg(lang === 'ur' ? 'درست 6 ہندسوں کا عددی کوڈ درج کریں۔' : 'Enter a valid 6-digit numeric code.');
        } else {
          const { error } = await supabase.auth.verifyOtp({
            email: email.trim(),
            token: otp.trim(),
            type: 'signup',
          });
          if (error) setErrorMsg(error.message);
          else navigate('/portal');
        }
      } else if (mode === 'recover') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/portal/settings`,
        });
        if (error) {
          setErrorMsg(error.message);
        } else {
          setSuccessMsg(
            lang === 'ur'
              ? 'پاس ورڈ بحالی کی ای میل بھیج دی گئی ہے (اگر یہ ای میل رجسٹرڈ ہے)۔'
              : 'If an account exists for that email, a password recovery link has been sent.',
          );
        }
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'اکاؤنٹ رسائی' : 'Account Access' },
        ]}
        contextLine={lang === 'ur' ? 'مرحلہ 1 از 5 · لاگ ان اور OTP' : 'Phase 2 · Step 1 of 5'}
        title={
          mode === 'signin'
            ? t.signInTitle
            : mode === 'signup'
              ? t.signUpTitle
              : mode === 'verify'
                ? t.verifyTitle
                : t.recoverTitle
        }
        purpose={t.subtitle}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: SVG sequence + honest status */}
        <div className="space-y-5 lg:col-span-5">
          <div className="flex flex-col items-center rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 text-center">
            <BrandMark variant="stacked" compact />
          </div>

          <div className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-5">
            <p className="mb-3 font-mono text-[11px] font-medium text-[var(--hc-accent)]">
              {lang === 'ur' ? 'لاگ ان کے 3 آسان مراحل' : 'How account access works'}
            </p>
            <AuthSchematicSvg />
          </div>

          <StatusNotice tone={phase2Ready ? 'success' : 'warning'} title={t.connectorNoticeTitle}>
            <p className="text-xs">{t.connectorNoticeBody}</p>
            <p className="mt-2 font-mono text-[11px] font-semibold text-[var(--hc-ink)]">
              {phase2Ready
                ? lang === 'ur'
                  ? 'فیز 2 ڈیٹا بیس ٹیبلز: لائیو کنیکٹڈ'
                  : 'Phase 2 database tables: Connected'
                : lang === 'ur'
                  ? 'فیز 2 ڈیٹا بیس ٹیبلز: SQL 004/005 باقی'
                  : 'Phase 2 database tables: Run SQL 004/005 to enable sync'}
            </p>
          </StatusNotice>
        </div>

        {/* Right: Clean Auth Panel */}
        <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 sm:p-8 lg:col-span-7">
          {user ? (
            <div className="space-y-4">
              <StatusNotice tone="success" title={lang === 'ur' ? 'آپ سائن ان ہیں' : 'You are signed in'}>
                <p>{user.email}</p>
              </StatusNotice>
              <Link
                to="/portal"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] hover:bg-[var(--hc-accent-hover)]"
              >
                <span>{t.goToPortalDraft}</span>
                <ArrowRight className={`h-4 w-4 ${arrowClass}`} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <>
              <div role="tablist" className="mb-6 grid grid-cols-4 gap-1 rounded-xl bg-[var(--hc-surface-subtle)] p-1">
                {([
                  { id: 'signin', label: t.tabs.signin, icon: Lock },
                  { id: 'signup', label: t.tabs.signup, icon: UserPlus },
                  { id: 'verify', label: t.tabs.verify, icon: Mail },
                  { id: 'recover', label: t.tabs.recover, icon: KeyRound },
                ] as const).map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchMode(tab.id)}
                      className={`flex min-h-[42px] flex-col items-center justify-center gap-1 rounded-lg px-1 text-[11px] font-semibold transition-colors sm:flex-row sm:gap-1.5 sm:text-xs ${
                        active
                          ? 'bg-[var(--hc-surface)] text-[var(--hc-accent)] shadow-sm'
                          : 'text-[var(--hc-ink-muted)] hover:text-[var(--hc-ink)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg ? <StatusNotice tone="error">{errorMsg}</StatusNotice> : null}
                {successMsg ? <StatusNotice tone="success">{successMsg}</StatusNotice> : null}

                {mode === 'signup' ? (
                  <>
                    <TextField
                      id="auth-name"
                      label={t.fullName}
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                    <SelectField
                      id="auth-pathway"
                      label={t.pathway}
                      value={pathway}
                      onChange={(e) => setPathway(e.target.value as PathwayType)}
                    >
                      <option value="student">{lang === 'ur' ? 'طلبہ (Students)' : 'Students'}</option>
                      <option value="nursing">{lang === 'ur' ? 'نرسز (Nurses)' : 'Nurses'}</option>
                      <option value="doctor">{lang === 'ur' ? 'ڈاکٹرز اور ڈینٹسٹس' : 'Doctors & Dentists'}</option>
                      <option value="allied">{lang === 'ur' ? 'الائیڈ ہیلتھ' : 'Allied Health'}</option>
                      <option value="core_team">{lang === 'ur' ? 'کور ٹیم' : 'Core Team'}</option>
                    </SelectField>
                  </>
                ) : null}

                <TextField
                  id="auth-email"
                  label={t.email}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                {mode === 'signin' || mode === 'signup' ? (
                  <div className="space-y-1.5">
                    <TextField
                      id="auth-password"
                      label={t.password}
                      type="password"
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    {mode === 'signup' && password.length > 0 ? (
                      <div className="space-y-1">
                        <div className="flex gap-1" aria-hidden="true">
                          {[0, 1, 2, 3, 4].map((idx) => (
                            <span
                              key={idx}
                              className={`h-1.5 flex-1 rounded-full ${
                                idx <= strength.score
                                  ? strength.score >= 3
                                    ? 'bg-[var(--hc-ok)]'
                                    : strength.score === 2
                                      ? 'bg-[var(--hc-brass)]'
                                      : 'bg-[var(--hc-err)]'
                                  : 'bg-[var(--hc-line)]'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-[11px] font-medium text-[var(--hc-ink-muted)]">
                          {t.strengthLabels[strength.score]}
                        </p>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {mode === 'verify' ? (
                  <TextField
                    id="auth-otp"
                    label={t.otpCode}
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="123456"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  />
                ) : null}

                {mode === 'signup' ? (
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[var(--hc-ink-muted)]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[var(--hc-accent)]"
                    />
                    <span>{t.consentLabel}</span>
                  </label>
                ) : null}

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[var(--hc-accent)] px-6 text-sm font-semibold text-[var(--hc-accent-ink)] transition-colors hover:bg-[var(--hc-accent-hover)] disabled:opacity-60"
                >
                  {busy
                    ? lang === 'ur'
                      ? 'پراسیس ہو رہا ہے…'
                      : 'Processing…'
                    : mode === 'signin'
                      ? t.signInBtn
                      : mode === 'signup'
                        ? t.signUpBtn
                        : mode === 'verify'
                          ? t.verifyBtn
                          : t.recoverBtn}
                </button>
              </form>
            </>
          )}
        </section>
      </div>

      <NextStepBar
        backTo="/join"
        backLabel={lang === 'ur' ? 'واپس کیٹیگریز پر' : 'Back to Pathways'}
        nextEyebrow={lang === 'ur' ? 'لاگ ان کے بغیر ڈرافٹ؟' : 'Draft without signing in yet?'}
        nextTitle={lang === 'ur' ? 'سیدھا ممبر پورٹل کھول کر اپنا ڈرافٹ چیک کریں' : 'Open the Member Portal workspace right now'}
        nextTo="/portal"
        nextLabel={t.goToPortalDraft}
      />
    </div>
  );
}
