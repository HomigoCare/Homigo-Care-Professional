import { useEffect, useState } from 'react';
import { Check, Palette, X } from 'lucide-react';
import { DESIGN_LIST, type DesignId } from '../config/designs';
import { useApp } from '../context/AppContext';

export function DesignSwitcher() {
  const { design, designMeta, setDesign, lang } = useApp();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function choose(id: DesignId) {
    setDesign(id);
    setOpen(false);
  }

  return (
    <>
      {/* Unobtrusive floating Design Studio button (above mobile bottom nav) */}
      <button
        type="button"
        id="open-design-switcher"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="design-switcher-drawer"
        className="fixed bottom-[74px] end-4 z-40 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#065664]/20 bg-white/95 px-4 text-xs font-semibold text-[#0A3F4A] shadow-[0_8px_24px_rgba(6,86,100,0.16)] backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-[#0D8C93] lg:bottom-6 lg:end-6 dark:border-[#27B3BC]/30 dark:bg-[#0D252C]/95 dark:text-[#EDF5F6]"
      >
        <Palette className="h-4 w-4 text-[#0D8C93] dark:text-[#5CD3DA]" aria-hidden="true" />
        <span className="whitespace-nowrap">
          {lang === 'ur' ? `ڈیزائن: ${designMeta.tag.ur}` : `${designMeta.tag.en} · 6 Styles`}
        </span>
      </button>

      {/* Slide-over Design Studio Panel */}
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          id="design-switcher-drawer"
          aria-label={lang === 'ur' ? 'ڈیزائن اسٹوڈیو' : 'Design Studio'}
        >
          <div
            className="absolute inset-0 bg-[#0A3F4A]/45 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 flex max-h-[88vh] w-full flex-col rounded-t-3xl border-t border-[#DCE6E8] bg-white shadow-2xl sm:h-full sm:max-h-full sm:max-w-[440px] sm:rounded-none sm:border-s sm:border-t-0 dark:border-[#1E3E46] dark:bg-[#0A1D22]">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5ECEE] px-5 py-4 dark:border-[#1E3E46]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0D8C93] dark:text-[#5CD3DA]">
                  {lang === 'ur' ? '6 لائیو تھیمز' : '6 Live Themes'}
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-[#0A3F4A] dark:text-white">
                  {lang === 'ur' ? 'ویب سائٹ ڈیزائن منتخب کریں' : 'Choose website design'}
                </h2>
                <p className="mt-0.5 text-xs text-[#5B6B73] dark:text-[#9EB9BF]">
                  {lang === 'ur'
                    ? '1 اصل ڈیفالٹ + 5 نئے پروفیشنل سفید ڈیزائن'
                    : '1 classic default + 5 new white-first luxury designs'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'ur' ? 'بند کریں' : 'Close design switcher'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#3C4F57] hover:bg-[#E6F5F6] dark:text-[#C5DCE0] dark:hover:bg-[#133239]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
              {DESIGN_LIST.map((item) => {
                const active = item.id === design;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-design-option={item.id}
                    aria-pressed={active}
                    onClick={() => choose(item.id)}
                    className={`group flex w-full items-center gap-3.5 rounded-2xl border p-2.5 text-start transition-all ${
                      active
                        ? 'border-[#065664] bg-[#E6F5F6]/70 ring-1 ring-[#065664]/20 dark:border-[#27B3BC] dark:bg-[#12333B]'
                        : 'border-[#DCE6E8] bg-white hover:border-[#0D8C93] dark:border-[#1E3E46] dark:bg-[#0F262C] dark:hover:border-[#27B3BC]'
                    }`}
                  >
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#DCE6E8] bg-[#F5F8F9] dark:border-[#24464F] dark:bg-[#091A1E]">
                      <img
                        src={item.previewThumb}
                        alt={item.label.en}
                        className="h-full w-full object-cover object-right transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-[#0D8C93] dark:text-[#5CD3DA]">
                          {item.tag[lang]}
                        </span>
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {item.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="h-2.5 w-2.5 rounded-full border border-black/10"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-0.5 truncate text-sm font-bold text-[#0A3F4A] dark:text-white">
                        {item.label[lang]}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#52656E] dark:text-[#A6C0C5]">
                        {item.summary[lang]}
                      </p>
                    </div>
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? 'border-[#065664] bg-[#065664] text-white dark:border-[#27B3BC] dark:bg-[#27B3BC] dark:text-[#061317]'
                          : 'border-[#CBD8DC] text-transparent dark:border-[#24464F]'
                      }`}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
