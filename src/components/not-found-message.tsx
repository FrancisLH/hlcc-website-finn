"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { Dictionary } from "@/dictionaries/en";
import { hasLocale, type Locale } from "@/lib/i18n";

/** not-found.tsx receives no params, so the language is read on the client. */
export function NotFoundMessage({ messages }: { messages: Record<Locale, Dictionary["notFound"]> }) {
  const { lang } = useParams<{ lang: string }>();
  const locale: Locale = hasLocale(lang) ? lang : "en";
  const t = messages[locale];
  return (
    <section className="wrap py-24 lg:py-36">
      <h1 className="title">{t.title}</h1>
      <p className="mt-4 text-lg">{t.text}</p>
      <Link href={`/${locale}`} className="btn mt-7 bg-shutter text-white hover:bg-shutter-deep">
        {t.home}
      </Link>
    </section>
  );
}
