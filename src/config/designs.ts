export type DesignId = 'default' | 'editorial' | 'swiss' | 'humanist' | 'executive' | 'glass';

export interface DesignMeta {
  id: DesignId;
  order: number;
  label: { en: string; ur: string };
  tag: { en: string; ur: string };
  summary: { en: string; ur: string };
  swatches: [string, string, string];
  previewThumb: string;
  assets: {
    hero: string;
    about: string;
    review: string;
    families: string;
    secondary: string;
    bgTexture?: string;
  };
  styles: {
    pageBg: string;
    surface: string;
    surfaceAlt: string;
    border: string;
    cardRadius: string;
    btnRadius: string;
    headingFont: string;
    headerSurface: string;
    footerBg: string;
    accentBar: string;
  };
}

export const DESIGN_LIST: ReadonlyArray<DesignMeta> = [
  {
    id: 'default',
    order: 0,
    label: { en: 'Classic Foundation', ur: 'کلاسک بنیاد (ڈیفالٹ)' },
    tag: { en: 'Default', ur: 'ڈیفالٹ' },
    summary: {
      en: 'Clean initial brand layout with official emblem panel.',
      ur: 'آفیشل لوگو پینل کے ساتھ اصل سادہ برانڈ ڈیزائن۔',
    },
    swatches: ['#F5F8F9', '#065664', '#FF7D43'],
    previewThumb: '/brand/img/icon-256.webp',
    assets: {
      hero: '/brand/img/icon-512.webp',
      about: '/assets/workflow/separate-checks.webp',
      review: '/assets/workflow/human-accountability.webp',
      families: '/assets/ecosystem/islamabad-skyline.webp',
      secondary: '/assets/workflow/five-stage-path.webp',
    },
    styles: {
      pageBg: 'bg-[#F5F8F9] dark:bg-[#08181C]',
      surface: 'bg-white dark:bg-[#0F262C]',
      surfaceAlt: 'bg-[#E6F5F6]/55 dark:bg-[#0C2127]',
      border: 'border-[#DCE6E8] dark:border-[#1E3E46]',
      cardRadius: 'rounded-2xl',
      btnRadius: 'rounded-xl',
      headingFont: 'font-display',
      headerSurface: 'bg-white/95 dark:bg-[#0A1E23]/95 border-b border-[#DCE6E8]/90 dark:border-[#1E3E46]',
      footerBg: 'bg-[#0A3F4A] dark:bg-[#062329] border-t border-[#165865]',
      accentBar: 'bg-[#0D8C93]',
    },
  },
  {
    id: 'editorial',
    order: 1,
    label: { en: 'Clinical White Editorial', ur: 'کلینیکل وائٹ ایڈیٹوریل' },
    tag: { en: 'Design 1', ur: 'ڈیزائن 1' },
    summary: {
      en: 'Pure white magazine poise, serif display & soft morning daylight.',
      ur: 'خالص سفید میگزین اسٹائل، نفیس سیریف ٹائپوگرافی اور صبح کی نرم روشنی۔',
    },
    swatches: ['#FFFFFF', '#065664', '#E6F5F6'],
    previewThumb: '/assets/themes/design-1-editorial/hc-a041-d1-hero.webp',
    assets: {
      hero: '/assets/themes/design-1-editorial/hc-a041-d1-hero.webp',
      about: '/assets/themes/design-1-editorial/hc-a042-d1-about.webp',
      review: '/assets/themes/design-1-editorial/hc-a043-d1-review.webp',
      families: '/assets/themes/design-1-editorial/hc-a044-d1-families.webp',
      secondary: '/assets/characters/hero-trio-cutout.webp',
      bgTexture: '/assets/backgrounds/bg-white-daylight.webp',
    },
    styles: {
      pageBg: 'bg-white dark:bg-[#071518]',
      surface: 'bg-white dark:bg-[#0D2126]',
      surfaceAlt: 'bg-[#F8FAFB] dark:bg-[#0A1B1F]',
      border: 'border-[#E5ECEE] dark:border-[#1B3A42]',
      cardRadius: 'rounded-xl',
      btnRadius: 'rounded-full',
      headingFont: 'font-editorial',
      headerSurface: 'bg-white/98 dark:bg-[#071518]/95 border-b border-[#E5ECEE] dark:border-[#1B3A42]',
      footerBg: 'bg-[#063A44] dark:bg-[#041D22] border-t border-[#15505B]',
      accentBar: 'bg-[#065664]',
    },
  },
  {
    id: 'swiss',
    order: 2,
    label: { en: 'Modern Swiss Care', ur: 'ماڈرن سوئس کیئر' },
    tag: { en: 'Design 2', ur: 'ڈیزائن 2' },
    summary: {
      en: 'Precision alabaster grid, sharp corners & surgical orange rules.',
      ur: 'نفیس گرڈ لائنز، تیز جیومیٹرک کونے اور جدید سوئس ترتیب۔',
    },
    swatches: ['#FAFBFB', '#0A3F4A', '#FF7D43'],
    previewThumb: '/assets/themes/design-2-swiss/hc-a045-d2-hero.webp',
    assets: {
      hero: '/assets/themes/design-2-swiss/hc-a045-d2-hero.webp',
      about: '/assets/themes/design-2-swiss/hc-a046-d2-about.webp',
      review: '/assets/themes/design-2-swiss/hc-a047-d2-review.webp',
      families: '/assets/themes/design-2-swiss/hc-a048-d2-community.webp',
      secondary: '/assets/characters/doctor-male-mbbs.webp',
      bgTexture: '/assets/backgrounds/bg-swiss-grid.svg',
    },
    styles: {
      pageBg: 'bg-[#FAFBFB] dark:bg-[#071417]',
      surface: 'bg-white dark:bg-[#0C2025]',
      surfaceAlt: 'bg-[#F2F6F7] dark:bg-[#091A1E]',
      border: 'border-[#CFDCE0] dark:border-[#1F3F47]',
      cardRadius: 'rounded-sm',
      btnRadius: 'rounded-none',
      headingFont: 'font-swiss',
      headerSurface: 'bg-[#FAFBFB]/98 dark:bg-[#071417]/95 border-b border-[#CFDCE0] dark:border-[#1F3F47]',
      footerBg: 'bg-[#081F25] dark:bg-[#041114] border-t-2 border-[#FF7D43]',
      accentBar: 'bg-[#FF7D43]',
    },
  },
  {
    id: 'humanist',
    order: 3,
    label: { en: 'Warm Humanist Health', ur: 'وارم ہیومنسٹ ہیلتھ' },
    tag: { en: 'Design 3', ur: 'ڈیزائن 3' },
    summary: {
      en: 'Ivory daylight warmth, soft organic curves & mentorship photography.',
      ur: 'نرم ہلکی سفیدی، گولائیاں اور انسانی ہمدردی پر مبنی خوبصورت تصاویر۔',
    },
    swatches: ['#FCFBF9', '#0D8C93', '#FEB83C'],
    previewThumb: '/assets/themes/design-3-humanist/hc-a049-d3-hero.webp',
    assets: {
      hero: '/assets/themes/design-3-humanist/hc-a049-d3-hero.webp',
      about: '/assets/themes/design-3-humanist/hc-a050-d3-about.webp',
      review: '/assets/themes/design-3-humanist/hc-a051-d3-mentorship.webp',
      families: '/assets/themes/design-3-humanist/hc-a052-d3-families.webp',
      secondary: '/assets/ecosystem/islamabad-skyline.webp',
      bgTexture: '/assets/backgrounds/bg-cotton-paper.webp',
    },
    styles: {
      pageBg: 'bg-[#FCFBF9] dark:bg-[#0B191B]',
      surface: 'bg-white dark:bg-[#112629]',
      surfaceAlt: 'bg-[#F3F8F7] dark:bg-[#0E2124]',
      border: 'border-[#E6E3DC] dark:border-[#213D40]',
      cardRadius: 'rounded-3xl',
      btnRadius: 'rounded-full',
      headingFont: 'font-editorial',
      headerSurface: 'bg-[#FCFBF9]/95 dark:bg-[#0B191B]/95 border-b border-[#E6E3DC] dark:border-[#213D40]',
      footerBg: 'bg-[#0B4A52] dark:bg-[#06262B] border-t border-[#1C646D]',
      accentBar: 'bg-[#0D8C93]',
    },
  },
  {
    id: 'executive',
    order: 4,
    label: { en: 'Executive Institutional', ur: 'ایگزیکٹو انسٹی ٹیوشنل' },
    tag: { en: 'Design 4', ur: 'ڈیزائن 4' },
    summary: {
      en: 'Stark white & slate prestige, dark petrol bands & gold hairlines.',
      ur: 'اعلیٰ ادارہ جاتی وقار، پٹرول ٹیل بینڈز اور گولڈ باریک لکیر۔',
    },
    swatches: ['#FFFFFF', '#0A3F4A', '#FEB83C'],
    previewThumb: '/assets/themes/design-4-executive/hc-a053-d4-hero.webp',
    assets: {
      hero: '/assets/themes/design-4-executive/hc-a053-d4-hero.webp',
      about: '/assets/themes/design-4-executive/hc-a054-d4-governance.webp',
      review: '/assets/themes/design-4-executive/hc-a055-d4-excellence.webp',
      families: '/assets/themes/design-4-executive/hc-a056-d4-research.webp',
      secondary: '/assets/workflow/separate-checks.webp',
    },
    styles: {
      pageBg: 'bg-[#F4F6F8] dark:bg-[#071317]',
      surface: 'bg-white dark:bg-[#0E2228]',
      surfaceAlt: 'bg-white dark:bg-[#0B1C22]',
      border: 'border-[#D5DFE3] dark:border-[#1E3B44]',
      cardRadius: 'rounded-lg',
      btnRadius: 'rounded-md',
      headingFont: 'font-editorial',
      headerSurface: 'bg-white dark:bg-[#071317] border-b border-[#D5DFE3] dark:border-[#1E3B44]',
      footerBg: 'bg-[#072B33] dark:bg-[#031418] border-t-2 border-[#FEB83C]',
      accentBar: 'bg-[#FEB83C]',
    },
  },
  {
    id: 'glass',
    order: 5,
    label: { en: 'Dynamic Glass & Motion', ur: 'ڈائنامک گلاس اینڈ موشن' },
    tag: { en: 'Design 5', ur: 'ڈیزائن 5' },
    summary: {
      en: 'Luminous frosted glass, 3D renders & smooth animated character guides.',
      ur: 'شفاف فروسٹڈ گلاس، 3D ویژوئلز اور اینیمیٹڈ ڈاکٹر/نرس گائیڈز۔',
    },
    swatches: ['#FFFFFF', '#27B3BC', '#FF7D43'],
    previewThumb: '/assets/themes/design-5-glass/hc-a057-d5-hero.webp',
    assets: {
      hero: '/assets/themes/design-5-glass/hc-a057-d5-hero.webp',
      about: '/assets/themes/design-5-glass/hc-a058-d5-profile-glass.webp',
      review: '/assets/themes/design-5-glass/hc-a059-d5-stethoscope-3d.webp',
      families: '/assets/themes/design-5-glass/hc-a060-d5-network-glass.webp',
      secondary: '/assets/animated/anim-verification-steps.svg',
      bgTexture: '/assets/backgrounds/bg-glass-frost.webp',
    },
    styles: {
      pageBg: 'bg-white dark:bg-[#061317]',
      surface: 'bg-white/75 backdrop-blur-xl dark:bg-[#0D252C]/75',
      surfaceAlt: 'bg-[#EBF7F8]/65 backdrop-blur-md dark:bg-[#0B2026]/70',
      border: 'border-white/90 ring-1 ring-[#D4EAED] dark:border-[#1E4A54]/70 dark:ring-[#1E4A54]/40',
      cardRadius: 'rounded-[28px]',
      btnRadius: 'rounded-2xl',
      headingFont: 'font-swiss',
      headerSurface: 'bg-white/75 backdrop-blur-xl dark:bg-[#061317]/80 border-b border-[#DCEEEF]/80 dark:border-[#1A3F47]',
      footerBg: 'bg-[#083842] dark:bg-[#041C21] border-t border-[#27B3BC]/40',
      accentBar: 'bg-[#27B3BC]',
    },
  },
];

export function getDesignMeta(id: DesignId): DesignMeta {
  return DESIGN_LIST.find((d) => d.id === id) ?? DESIGN_LIST[0];
}

export const PATHWAY_CHARACTER_MAP: Record<string, string> = {
  student: '/assets/characters/student-nursing-female.webp',
  nursing: '/assets/characters/nurse-female-bsn.webp',
  doctor: '/assets/characters/doctor-female-senior.webp',
  allied: '/assets/characters/allied-dpt-female.webp',
  core_team: '/assets/characters/core-ops-female.webp',
};

export const PATHWAY_OBJECT_MAP: Record<string, string> = {
  student: '/assets/objects/obj-student-cap.webp',
  nursing: '/assets/objects/obj-nursing-badge.webp',
  doctor: '/assets/objects/obj-stethoscope.webp',
  allied: '/assets/objects/obj-microscope.webp',
  core_team: '/assets/objects/obj-core-team.webp',
};

export const STEP_OBJECT_MAP: string[] = [
  '/assets/workflow/step-account.webp',
  '/assets/workflow/step-documents.webp',
  '/assets/workflow/step-assessment.webp',
  '/assets/workflow/step-review.webp',
];
