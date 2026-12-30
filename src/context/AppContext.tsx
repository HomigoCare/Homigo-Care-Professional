import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SITE_CONTENT, type Locale, type SiteCopy } from '../content/siteContent';
import { recordPolicyConsent } from '../lib/enquiries';

export type ThemeMode = 'light' | 'dark';
export type AccentPreset = 'emerald' | 'sapphire' | 'plum';
export type DensityMode = 'comfortable' | 'compact';
export type MotionMode = 'smooth' | 'reduced';

const STORAGE_KEYS = {
  lang: 'hc_lang',
  theme: 'hc_theme',
  accent: 'hc_accent_v2',
  density: 'hc_density_v2',
  motion: 'hc_motion_v2',
  analytics: 'hc_cookie_analytics',
  subjectRef: 'hc_consent_subject',
} as const;

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore restricted storage environments.
  }
}

function getOrCreateSubjectRef(): string {
  const existing = readStorage(STORAGE_KEYS.subjectRef);
  if (existing && /^[a-z0-9-]{8,64}$/i.test(existing)) return existing;
  const bytes = new Uint8Array(8);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  }
  const ref = `browser-${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')}`;
  writeStorage(STORAGE_KEYS.subjectRef, ref);
  return ref;
}

interface AppContextValue {
  lang: Locale;
  dir: 'ltr' | 'rtl';
  theme: ThemeMode;
  accent: AccentPreset;
  density: DensityMode;
  motion: MotionMode;
  copy: SiteCopy;
  isOnline: boolean;
  cookieAnalytics: boolean;
  setLang: (next: Locale) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  setAccent: (next: AccentPreset) => void;
  setDensity: (next: DensityMode) => void;
  setMotion: (next: MotionMode) => void;
  resetAppearance: () => void;
  setCookieAnalytics: (granted: boolean) => Promise<'saved' | 'not_configured' | 'error'>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(() => (readStorage(STORAGE_KEYS.lang) === 'ur' ? 'ur' : 'en'));
  const [theme, setTheme] = useState<ThemeMode>(() => (readStorage(STORAGE_KEYS.theme) === 'dark' ? 'dark' : 'light'));
  const [accent, setAccentState] = useState<AccentPreset>(() => {
    const saved = readStorage(STORAGE_KEYS.accent);
    return saved === 'sapphire' || saved === 'plum' ? saved : 'emerald';
  });
  const [density, setDensityState] = useState<DensityMode>(() =>
    readStorage(STORAGE_KEYS.density) === 'compact' ? 'compact' : 'comfortable',
  );
  const [motion, setMotionState] = useState<MotionMode>(() =>
    readStorage(STORAGE_KEYS.motion) === 'reduced' ? 'reduced' : 'smooth',
  );
  const [cookieAnalytics, setCookieAnalyticsState] = useState<boolean>(
    () => readStorage(STORAGE_KEYS.analytics) === 'granted',
  );
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    writeStorage(STORAGE_KEYS.lang, lang);
  }, [lang, dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    writeStorage(STORAGE_KEYS.accent, accent);
  }, [accent]);

  useEffect(() => {
    document.documentElement.dataset.density = density;
    writeStorage(STORAGE_KEYS.density, density);
  }, [density]);

  useEffect(() => {
    document.documentElement.dataset.motion = motion;
    writeStorage(STORAGE_KEYS.motion, motion);
  }, [motion]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const setLang = useCallback((next: Locale) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'en' ? 'ur' : 'en')), []);
  const toggleTheme = useCallback(() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')), []);
  const setAccent = useCallback((next: AccentPreset) => setAccentState(next), []);
  const setDensity = useCallback((next: DensityMode) => setDensityState(next), []);
  const setMotion = useCallback((next: MotionMode) => setMotionState(next), []);
  const resetAppearance = useCallback(() => {
    setTheme('light');
    setAccentState('emerald');
    setDensityState('comfortable');
    setMotionState('smooth');
  }, []);

  const setCookieAnalytics = useCallback(
    async (granted: boolean): Promise<'saved' | 'not_configured' | 'error'> => {
      setCookieAnalyticsState(granted);
      writeStorage(STORAGE_KEYS.analytics, granted ? 'granted' : 'denied');
      const subjectRef = getOrCreateSubjectRef();
      return recordPolicyConsent(subjectRef, 'cookies_analytics', granted, lang);
    },
    [lang],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      dir,
      theme,
      accent,
      density,
      motion,
      copy: SITE_CONTENT[lang],
      isOnline,
      cookieAnalytics,
      setLang,
      toggleLang,
      toggleTheme,
      setAccent,
      setDensity,
      setMotion,
      resetAppearance,
      setCookieAnalytics,
    }),
    [
      lang,
      dir,
      theme,
      accent,
      density,
      motion,
      isOnline,
      cookieAnalytics,
      setLang,
      toggleLang,
      toggleTheme,
      setAccent,
      setDensity,
      setMotion,
      resetAppearance,
      setCookieAnalytics,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
