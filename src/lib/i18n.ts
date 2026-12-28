import type { Dictionary } from "@/dictionaries/en";

export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];

/** Remembers the language a visitor picked with the switcher. */
export const LOCALE_COOKIE = "locale";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/dictionaries/en").then((m) => m.en),
  vi: () => import("@/dictionaries/vi").then((m) => m.vi),
};

export const getDictionary = (lang: Locale) => dictionaries[lang]();

export const intlLocale: Record<Locale, string> = { en: "en-GB", vi: "vi-VN" };
