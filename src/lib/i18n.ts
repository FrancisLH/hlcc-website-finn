import type { Dictionary } from "@/dictionaries/en";

export const locales = ["en", "vi", "fr", "de", "es"] as const;
export type Locale = (typeof locales)[number];

/** Each language's own name, as shown in the language menu. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
};

/** Remembers the language a visitor picked in the language menu. */
export const LOCALE_COOKIE = "locale";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/dictionaries/en").then((m) => m.en),
  vi: () => import("@/dictionaries/vi").then((m) => m.vi),
  fr: () => import("@/dictionaries/fr").then((m) => m.fr),
  de: () => import("@/dictionaries/de").then((m) => m.de),
  es: () => import("@/dictionaries/es").then((m) => m.es),
};

export const getDictionary = (lang: Locale) => dictionaries[lang]();

/** Used for dates and times, and for link previews. */
export const intlLocale: Record<Locale, string> = {
  en: "en-GB",
  vi: "vi-VN",
  fr: "fr-FR",
  de: "de-DE",
  es: "es-ES",
};
