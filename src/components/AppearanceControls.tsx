import { RotateCcw } from 'lucide-react';
import { useApp, type AccentPreset } from '../context/AppContext';

const ACCENTS: Array<{ id: AccentPreset; swatch: string; en: string; ur: string; descEn: string; descUr: string }> = [
  { id: 'emerald', swatch: '#0B6E5C', en: 'Emerald Forest', ur: 'ایمرالڈ فارسٹ', descEn: 'Default clinical calm', descUr: 'بنیادی پرسکون کلینیکل رنگ' },
  { id: 'sapphire', swatch: '#1E4E8C', en: 'Deep Sapphire', ur: 'ڈیپ سیفائر', descEn: 'Institutional navy clarity', descUr: 'ادارہ جاتی نیوی وضاحت' },
  { id: 'plum', swatch: '#5C3A78', en: 'Slate Plum', ur: 'سلیٹ پلم', descEn: 'Refined editorial contrast', descUr: 'نفیس ایڈیٹوریل امتزاج' },
];

export function AppearanceControls() {
  const { lang, theme, accent, density, motion, setLang, toggleTheme, setAccent, setDensity, setMotion, resetAppearance } = useApp();

  return (
    <div className="space-y-6">
      {/* Accent Palette */}
      <div className="space-y-3">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--hc-ink)]">
            {lang === 'ur' ? 'رنگ کا انداز (Accent Style)' : 'Color Accent Style'}
          </h3>
          <p className="text-xs text-[var(--hc-ink-muted)]">
            {lang === 'ur' ? 'پوری ویب سائٹ اور تمام SVG ڈائیگرامز کا رنگ فوراً تبدیل ہوتا ہے۔' : 'Instantly updates buttons, links, active states, and every SVG illustration.'}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ACCENTS.map((item) => {
            const active = accent === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setAccent(item.id)}
                className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-start transition-colors ${
                  active
                    ? 'border-[var(--hc-accent)] bg-[var(--hc-accent-soft)]'
                    : 'border-[var(--hc-line)] bg-[var(--hc-surface)] hover:border-[var(--hc-accent)]/50'
                }`}
              >
                <span className="h-5 w-10 rounded-md" style={{ backgroundColor: item.swatch }} aria-hidden="true" />
                <span className="text-sm font-semibold text-[var(--hc-ink)]">{lang === 'ur' ? item.ur : item.en}</span>
                <span className="text-xs text-[var(--hc-ink-muted)]">{lang === 'ur' ? item.descUr : item.descEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode / Language / Density / Motion */}
      <div className="grid grid-cols-1 gap-4 border-t border-[var(--hc-line)] pt-5 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-4">
          <p className="text-sm font-semibold text-[var(--hc-ink)]">{lang === 'ur' ? 'تھیم موڈ' : 'Theme Mode'}</p>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[var(--hc-surface-subtle)] p-1">
            <button
              type="button"
              onClick={() => { if (theme !== 'light') toggleTheme(); }}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${theme === 'light' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              {lang === 'ur' ? 'لائٹ' : 'Light'}
            </button>
            <button
              type="button"
              onClick={() => { if (theme !== 'dark') toggleTheme(); }}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${theme === 'dark' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              {lang === 'ur' ? 'ڈارک' : 'Dark'}
            </button>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-4">
          <p className="text-sm font-semibold text-[var(--hc-ink)]">{lang === 'ur' ? 'زبان اور سمت' : 'Language & Direction'}</p>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[var(--hc-surface-subtle)] p-1">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${lang === 'en' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              English (LTR)
            </button>
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${lang === 'ur' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              اردو (RTL)
            </button>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-4">
          <p className="text-sm font-semibold text-[var(--hc-ink)]">{lang === 'ur' ? 'لے آؤٹ کی کشادگی' : 'Layout Density'}</p>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[var(--hc-surface-subtle)] p-1">
            <button
              type="button"
              onClick={() => setDensity('comfortable')}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${density === 'comfortable' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              {lang === 'ur' ? 'کشادہ' : 'Comfortable'}
            </button>
            <button
              type="button"
              onClick={() => setDensity('compact')}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${density === 'compact' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              {lang === 'ur' ? 'مختصر' : 'Compact'}
            </button>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-4">
          <p className="text-sm font-semibold text-[var(--hc-ink)]">{lang === 'ur' ? 'حرکت اور اینیمیشن' : 'Motion & Animation'}</p>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-[var(--hc-surface-subtle)] p-1">
            <button
              type="button"
              onClick={() => setMotion('smooth')}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${motion === 'smooth' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              {lang === 'ur' ? 'نرم اینیمیشن' : 'Smooth'}
            </button>
            <button
              type="button"
              onClick={() => setMotion('reduced')}
              className={`min-h-[38px] rounded-md text-xs font-semibold ${motion === 'reduced' ? 'bg-[var(--hc-surface)] text-[var(--hc-ink)] shadow-sm' : 'text-[var(--hc-ink-muted)]'}`}
            >
              {lang === 'ur' ? 'کم حرکت' : 'Reduced'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={resetAppearance}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--hc-line)] px-4 text-xs font-semibold text-[var(--hc-ink-muted)] hover:border-[var(--hc-accent)] hover:text-[var(--hc-ink)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'ur' ? 'ڈیفالٹ سیٹنگز بحال کریں' : 'Reset to default style'}</span>
        </button>
      </div>
    </div>
  );
}
