import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SITE_CONTENT, type Locale, type SiteCopy } from '../content/siteContent';
import { DESIGN_LIST, getDesignMeta, type DesignId, type DesignMeta } from '../config/designs';
import { recordPolicyConsent } from '../lib/enquiries';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEYS = {
  lang: 'hc_lang',
  theme: 'hc_theme',
  design: 'hc_design',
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
  design: DesignId;
  designMeta: DesignMeta;
  copy: SiteCopy;
  isOnline: boolean;
  cookieAnalytics: boolean;
  setLang: (next: Locale) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  setDesign: (next: DesignId) => void;
  setCookieAnalytics: (granted: boolean) => Promise<'saved' | 'not_configured' | 'error'>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(() => {
    const saved = readStorage(STORAGE_KEYS.lang);
    return saved === 'ur' ? 'ur' : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = readStorage(STORAGE_KEYS.theme);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });

  const [design, setDesignState] = useState<DesignId>(() => {
    const saved = readStorage(STORAGE_KEYS.design);
    if (saved && DESIGN_LIST.some((d) => d.id === saved)) {
      return saved as DesignId;
    }
    return 'editorial';
  });

  const [cookieAnalytics, setCookieAnalyticsState] = useState<boolean>(() => {
    return readStorage(STORAGE_KEYS.analytics) === 'granted';
  });

  const [isOnline, setIsOnline] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' ? navigator.onLine : true;
  });

  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    writeStorage(STORAGE_KEYS.lang, lang);
  }, [lang, dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.design = design;
    writeStorage(STORAGE_KEYS.design, design);
  }, [design]);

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
  const setDesign = useCallback((next: DesignId) => setDesignState(next), []);

  const setCookieAnalytics = useCallback(
    async (granted: boolean): Promise<'saved' | 'not_configured' | 'error'> => {
      setCookieAnalyticsState(granted);
      writeStorage(STORAGE_KEYS.analytics, granted ? 'granted' : 'denied');
      const subjectRef = getOrCreateSubjectRef();
      return recordPolicyConsent(subjectRef, 'cookies_analytics', granted, lang);
    },
    [lang],
  );

  const designMeta = useMemo(() => getDesignMeta(design), [design]);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      dir,
      theme,
      design,
      designMeta,
      copy: SITE_CONTENT[lang],
      isOnline,
      cookieAnalytics,
      setLang,
      toggleLang,
      toggleTheme,
      setDesign,
      setCookieAnalytics,
    }),
    [lang, dir, theme, design, designMeta, isOnline, cookieAnalytics, setLang, toggleLang, toggleTheme, setDesign, setCookieAnalytics],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
