import { useApp } from '../context/AppContext';
import { AppearanceControls } from '../components/AppearanceControls';
import { NextStepBar, PageContextHeader } from '../components/PageContext';
import { HeroBlueprintSvg } from '../components/SvgArtwork';

export function SettingsPage() {
  const { lang } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <PageContextHeader
        breadcrumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ڈیزائن اور سیٹنگز' : 'Appearance & Settings' },
        ]}
        contextLine={lang === 'ur' ? 'نیا کسٹم ڈیزائن سسٹم' : 'Custom Meridian System'}
        title={lang === 'ur' ? 'نیا ڈیزائن، رنگ اور لے آؤٹ سیٹنگز' : 'Customize your workspace style'}
        purpose={
          lang === 'ur'
            ? 'پرانے ڈیزائن کو مکمل ختم کر کے نیا SVG پر مبنی نظام لگایا گیا ہے۔ یہاں سے آپ رنگ، لائٹ/ڈارک موڈ، زبان اور اینیمیشن اپنی پسند سے بدل سکتے ہیں۔'
            : 'All photos and the old style drawer are removed. Adjust your live accent palette, theme mode, language direction, spacing density, and motion preference below.'
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-7 sm:p-8">
          <AppearanceControls />
        </section>

        <aside className="space-y-4 rounded-2xl border border-[var(--hc-line)] bg-[var(--hc-surface)] p-6 lg:col-span-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-medium text-[var(--hc-accent)]">
              {lang === 'ur' ? 'لائیو SVG پیش نظارہ' : 'Live SVG preview'}
            </p>
            <p className="text-sm font-semibold text-[var(--hc-ink)]">
              {lang === 'ur' ? 'رنگ بدلتے ہی ڈائیگرام خود بدل جاتا ہے' : 'Every schematic updates immediately with your chosen palette'}
            </p>
          </div>
          <HeroBlueprintSvg />
        </aside>
      </div>

      <NextStepBar
        backTo="/"
        backLabel={lang === 'ur' ? 'واپس ہوم پر' : 'Back to Home'}
        nextEyebrow={lang === 'ur' ? 'تیار ہے؟' : 'All set?'}
        nextTitle={lang === 'ur' ? 'اپنے نئے اسٹائل کے ساتھ ممبر پورٹل کھولیں' : 'Continue into the redesigned Member Portal'}
        nextTo="/portal"
        nextLabel={lang === 'ur' ? 'پورٹل کھولیں' : 'Open Portal'}
      />
    </div>
  );
}
