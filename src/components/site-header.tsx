"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import type { Dictionary } from "@/dictionaries/en";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";
import { Logo } from "./logo";

export function SiteHeader({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  const other: Locale = lang === "en" ? "vi" : "en";
  const otherPath = pathname.replace(/^\/[^/]+/, `/${other}`);
  const links = [
    { href: `/${lang}`, label: t.home },
    { href: `/${lang}#schedule`, label: t.schedule },
    { href: `/${lang}#expect`, label: t.expect },
    { href: `/${lang}#faq`, label: t.faq },
    { href: `/${lang}/contact`, label: t.contact },
  ];

  return (
    <header ref={header} className="sticky top-0 z-20 short:static bg-shutter-deep text-white">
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
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-100%)] overflow-y-auto bg-shutter py-3 shadow-[0_1.5rem_2rem_-1rem_rgb(12_42_31/0.35)] lg:static lg:block lg:overflow-visible lg:bg-transparent lg:py-0 lg:shadow-none`}
        >
          <ul className="wrap lg:flex lg:gap-1 lg:px-0">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-md text-lg font-medium underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-ochre aria-[current=page]:decoration-3 lg:min-h-11 lg:px-3 lg:text-base"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={otherPath}
          hrefLang={other}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
          }}
          lang={other}
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md px-3 font-semibold ring-1 ring-white/60 transition-colors ring-inset hover:bg-white hover:text-ink"
        >
          <span className="max-[24rem]:sr-only">{t.switchLanguage}</span>
          <span aria-hidden="true" className="uppercase min-[24rem]:hidden">
            {other}
          </span>
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-md lg:hidden"
        >
          {open ? <X size={26} weight="bold" /> : <List size={26} weight="bold" />}
        </button>
      </div>
    </header>
  );
}
