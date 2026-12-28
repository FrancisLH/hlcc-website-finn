"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CaretDown, Check, List, X } from "@phosphor-icons/react";
import type { Dictionary } from "@/dictionaries/en";
import { LOCALE_COOKIE, type Locale, localeNames, locales } from "@/lib/i18n";
import { Flag } from "./flag";
import { Logo } from "./logo";

export function SiteHeader({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<"menu" | "language" | null>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      header.current?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus();
      setOpen(null);
    };
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  const toggle = (panel: "menu" | "language") => setOpen((v) => (v === panel ? null : panel));
  const links = [
    { href: `/${lang}`, label: t.home },
    { href: `/${lang}#schedule`, label: t.schedule },
    { href: `/${lang}#expect`, label: t.expect },
    { href: `/${lang}#faq`, label: t.faq },
    { href: `/${lang}/contact`, label: t.contact },
  ];

  return (
    <header ref={header} className="sticky top-0 z-20 short:relative bg-shutter-deep text-white">
      <div className="wrap flex min-h-18 items-center gap-3 sm:gap-6 short:min-h-14">
        <Link
          href={`/${lang}`}
          className="mr-auto flex min-h-11 items-center gap-3 font-display text-lg leading-none font-bold whitespace-nowrap"
        >
          <Logo className="size-11 shrink-0" />
          <span>
            Hanoi Lucky
            <br />
            Chess Club
          </span>
        </Link>

        <nav
          id="site-nav"
          aria-label={t.label}
          className={`${open === "menu" ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-100%)] overflow-y-auto bg-shutter py-3 shadow-[0_1.5rem_2rem_-1rem_rgb(12_42_31/0.35)] lg:static lg:block lg:overflow-visible lg:bg-transparent lg:py-0 lg:shadow-none`}
        >
          <ul className="wrap lg:flex lg:gap-1 lg:px-0">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(null)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-md text-lg font-medium underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-ochre aria-[current=page]:decoration-3 lg:min-h-11 lg:px-3 lg:text-base"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative shrink-0">
          <button
            type="button"
            aria-expanded={open === "language"}
            aria-controls="site-languages"
            onClick={() => toggle("language")}
            className="flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold ring-1 ring-white/60 transition-colors ring-inset hover:bg-white hover:text-ink"
          >
            <span className="sr-only">{t.language}: </span>
            <Flag locale={lang} />
            <span className="max-[28rem]:sr-only">{localeNames[lang]}</span>
            <span aria-hidden="true" className="uppercase max-[22rem]:hidden min-[28rem]:hidden">
              {lang}
            </span>
            <CaretDown
              size={16}
              weight="bold"
              aria-hidden
              className={`transition-transform ${open === "language" ? "rotate-180" : ""}`}
            />
          </button>
          <ul
            id="site-languages"
            className={`${open === "language" ? "block" : "hidden"} absolute top-full right-0 mt-2 max-h-[calc(100svh-5rem)] w-48 overflow-y-auto rounded-md bg-white p-1.5 text-ink shadow-[0_1rem_2.5rem_-0.75rem_rgb(12_42_31/0.6)]`}
          >
            {locales.map((locale) => (
              <li key={locale}>
                <Link
                  href={pathname.replace(/^\/[^/]+/, `/${locale}`)}
                  hrefLang={locale}
                  lang={locale}
                  aria-current={locale === lang ? "true" : undefined}
                  onClick={() => {
                    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
                    setOpen(null);
                  }}
                  className="flex min-h-11 items-center gap-3 rounded-sm px-3 font-medium hover:bg-celadon aria-[current=true]:font-bold"
                >
                  <Flag locale={locale} />
                  {localeNames[locale]}
                  {locale === lang && <Check size={18} weight="bold" aria-hidden className="ml-auto" />}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          aria-expanded={open === "menu"}
          aria-controls="site-nav"
          aria-label={open === "menu" ? t.closeMenu : t.openMenu}
          onClick={() => toggle("menu")}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-md lg:hidden"
        >
          {open === "menu" ? <X size={26} weight="bold" /> : <List size={26} weight="bold" />}
        </button>
      </div>
    </header>
  );
}
