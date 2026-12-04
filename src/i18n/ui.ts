export const languages = {
  fa: "فارسی",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "fa";

/** Shared, language-independent facts. Change them in one place only. */
export const site = {
  nameFa: "حوریه جهان بکام",
  nameEn: "Hoori JahanBekam",
  studioFa: "استودیو کام",
  studioEn: "Studio Kam",
  email: "hooriehjahanbekam.kam@gmail.com",
  instagram: "https://www.instagram.com/studiokam__/",
  instagramHandle: "@studiokam__",
  website: "https://studiokam.ir/",
  websiteLabel: "studiokam.ir",
  portfolio:
    "https://drive.google.com/drive/folders/1X0kqaPeRXAHX5ZJyTBCPuuXcL_6NuG_j?usp=drive_link",
} as const;

export const ui = {
  fa: {
    "nav.about": "درباره",
    "nav.services": "خدمات",
    "nav.work": "نمونه‌کارها",
    "nav.institutional": "پروژه‌های نهادی",
    "nav.clients": "مشتری‌ها",
    "nav.contact": "تماس",
    "nav.menu": "منو",

    "hero.role": "طراح ارتباط تصویری و مدیر خلاق",
    "hero.cta": "دیدن نمونه‌کارها",
    "hero.contact": "تماس بگیرید",

    "footer.tagline": "هویت بصری · برندینگ · طراحی سایت",
    "footer.rights": "تمام حقوق محفوظ است.",

    "lang.switchTo": "English",
    "lang.switchLabel": "تغییر زبان به انگلیسی",
  },
  en: {
    "nav.about": "About",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.institutional": "Institutional",
    "nav.clients": "Clients",
    "nav.contact": "Contact",
    "nav.menu": "Menu",

    "hero.role": "Visual Communication Designer & Creative Director",
    "hero.cta": "View work",
    "hero.contact": "Get in touch",

    "footer.tagline": "Brand Identity · Branding · Web Design",
    "footer.rights": "All rights reserved.",

    "lang.switchTo": "فارسی",
    "lang.switchLabel": "Switch language to Persian",
  },
} as const;

/** Returns a `t("key")` function for the given language. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Section anchors, shared by both languages so the IDs never drift.
    The order here must match the order of the sections on the page. */
export const navItems = [
  { key: "nav.about", hash: "#about" },
  { key: "nav.services", hash: "#services" },
  { key: "nav.work", hash: "#work" },
  { key: "nav.institutional", hash: "#institutional" },
  { key: "nav.clients", hash: "#clients" },
  { key: "nav.contact", hash: "#contact" },
] as const;

/** Prefixes a path with the language segment. fa lives at the root. */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === "/" ? "" : clean}`;
}