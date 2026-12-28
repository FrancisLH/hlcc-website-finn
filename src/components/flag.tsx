import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

/** Drawn as SVG because Windows has no flag emoji. All share a 30 × 20 box. */
const flags: Record<Locale, ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#c8102e" strokeWidth="1.6" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#fff" strokeWidth="6.6" d="M15 0v20M0 10h30" />
      <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
    </>
  ),
  vi: (
    <>
      <path fill="#da251d" d="M0 0h30v20H0z" />
      <path
        fill="#ff0"
        d="m15 4 1.35 4.15h4.36l-3.53 2.56 1.35 4.14L15 12.29l-3.53 2.56 1.35-4.14-3.53-2.56h4.36z"
      />
    </>
  ),
  fr: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#002654" d="M0 0h10v20H0z" />
      <path fill="#ce1126" d="M20 0h10v20H20z" />
    </>
  ),
  de: (
    <>
      <path d="M0 0h30v7H0z" />
      <path fill="#d00" d="M0 6.67h30v7H0z" />
      <path fill="#ffce00" d="M0 13.33h30V20H0z" />
    </>
  ),
  es: (
    <>
      <path fill="#aa151b" d="M0 0h30v20H0z" />
      <path fill="#f1bf00" d="M0 5h30v10H0z" />
    </>
  ),
};

/** Decorative: always shown next to the language's name. */
export function Flag({ locale }: { locale: Locale }) {
  return (
    <span className="block h-4 w-6 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-ink/20">
      <svg viewBox="0 0 30 20" aria-hidden="true" className="size-full">
        {flags[locale]}
      </svg>
    </span>
  );
}
