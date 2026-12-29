import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CalendarPlus,
  CaretDown,
  NavigationArrow,
} from "@phosphor-icons/react/ssr";
import { ChessClock } from "@/components/chess-clock";
import { Gallery } from "@/components/gallery";
import { GameBoard } from "@/components/game-board";
import { GroupButtons } from "@/components/group-buttons";
import { ComingUp, NextMeetup } from "@/components/upcoming";
import longTable from "@/images/long-table.webp";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { mapEmbedUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { languages: { en: "/en", vi: "/vi" } },
};

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsClub",
    name: site.name,
    sport: "Chess",
    description: t.meta.description,
    url: `${site.url}/${lang}`,
    telephone: `+${site.hosts[0].phone}`,
    email: site.hosts[0].email,
    sameAs: [site.facebookGroupUrl],
    hasMap: site.venue.mapUrl,
    isAccessibleForFree: true,
    address: {
      "@type": "PostalAddress",
      name: site.venue.name,
      addressLocality: "Hà Nội",
      addressCountry: "VN",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "19:00", closes: "23:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "14:00", closes: "18:00" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="bg-shutter-deep text-white">
        <div className="wrap grid gap-x-12 gap-y-16 pt-10 pb-20 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-24 lg:pt-16 lg:pb-28 short:pt-4">
          <div className="@container flex flex-col gap-10 lg:gap-14">
            <div>
              <h1 lang="en" className="font-display text-hero font-extrabold text-ochre md:text-[clamp(3rem,min(17cqi,13svh),6rem)]/[0.95]">{t.hero.title}</h1>
              <p className="mt-8 max-w-[40ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed short:mt-4">{t.hero.lead}</p>
            </div>
            <div>
              <NextMeetup lang={lang} t={t.hero} />
              <div className="btn-row mt-8">
                <a href={site.venue.mapUrl} className="btn bg-ochre text-ink hover:bg-white">
                  <NavigationArrow size={20} weight="fill" aria-hidden />
                  {t.hero.directions}
                </a>
                <a href="#schedule" className="btn ring-1 ring-white/60 ring-inset hover:bg-white hover:text-ink">
                  {t.hero.schedule}
                </a>
              </div>
            </div>
          </div>
          <GameBoard t={t.board} />
        </div>
        <div className="tile-band" />
      </section>

      <section className="section-y">
        <Gallery t={t.photos} />
      </section>

      <section id="schedule" className="section-y bg-white">
        <div className="wrap">
          <h2 className="title">{t.schedule.title}</h2>
          <p className="mt-5 text-lg sm:text-xl">{t.schedule.walkIn}</p>

          <div className="mt-12 grid items-center gap-x-24 gap-y-14 lg:mt-16 lg:grid-cols-2">
            <ChessClock t={t.schedule} />
            <div>
              <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">{t.schedule.comingUp}</h3>
              <div className="mt-4">
                <ComingUp lang={lang} />
              </div>
              <p className="mt-6 max-w-[52ch] text-ink-soft">{t.schedule.tet}</p>
              <a
                href={`/${lang}/calendar.ics`}
                className="btn mt-8 ring-1 ring-ink ring-inset hover:bg-ink hover:text-white"
              >
                <CalendarPlus size={22} weight="bold" aria-hidden />
                {t.schedule.calendar}
              </a>
            </div>
          </div>

          <div className="mt-20 grid items-center gap-x-24 gap-y-12 lg:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <div>
              <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">{t.schedule.home}</h3>
              <p className="mt-5 max-w-[52ch] leading-relaxed">{t.schedule.venue}</p>
              <a
                href={site.venue.mapUrl}
                className="btn mt-8 w-full bg-shutter text-white hover:bg-shutter-deep sm:w-auto"
              >
                <NavigationArrow size={20} weight="fill" aria-hidden />
                {t.schedule.directions}
              </a>
            </div>
            <iframe
              src={mapEmbedUrl(lang)}
              title={t.schedule.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full rounded-md bg-celadon lg:h-112 short:h-60"
            />
          </div>
        </div>
      </section>

      <section id="expect" className="wrap section-y grid gap-x-12 gap-y-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-x-24">
        <div className="md:sticky md:top-28 md:self-start short:static">
          <h2 className="title">{t.expect.title}</h2>
          <Image
            src={longTable}
            alt={t.expect.photo}
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="mt-10 w-full rounded-md sm:max-md:max-w-106"
          />
        </div>
        <div className="space-y-12 lg:space-y-16 lg:pt-2">
          {t.expect.items.map((item) => (
            <section key={item.title}>
              <h3 className="font-display text-2xl leading-tight font-bold text-shutter sm:text-3xl">{item.title}</h3>
              <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{item.text}</p>
            </section>
          ))}
        </div>
      </section>

      <section id="faq" className="section-y bg-white">
        <div className="wrap grid gap-x-24 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="title">{t.faq.title}</h2>
          <div className="lg:-mt-3">
            {t.faq.items.map((item) => (
              <details key={item.q} className="faq group border-ink/15 not-first:border-t">
                <summary className="flex min-h-18 list-none items-center justify-between gap-6 py-5 text-lg leading-snug font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <CaretDown
                    size={20}
                    weight="bold"
                    aria-hidden
                    className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-[65ch] pr-8 pb-7 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-shutter-deep text-white">
        <div className="wrap grid items-end gap-x-24 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <h2 className="font-display text-hero font-extrabold text-ochre">{t.join.title}</h2>
          <div>
            <p className="mb-10 max-w-[46ch] text-lg leading-relaxed">{t.join.text}</p>
            <GroupButtons t={t.join} />
          </div>
        </div>
      </section>
    </>
  );
}
