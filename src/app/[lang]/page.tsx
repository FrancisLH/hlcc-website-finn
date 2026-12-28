import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowSquareOut,
  CalendarPlus,
  CaretDown,
  NavigationArrow,
} from "@phosphor-icons/react/ssr";
import { ChessClock } from "@/components/chess-clock";
import { GameBoard } from "@/components/game-board";
import { GroupButtons } from "@/components/group-buttons";
import { ComingUp, NextMeetup } from "@/components/upcoming";
import clubTable from "@/images/club-table.jpg";
import longTable from "@/images/long-table.jpg";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { mapLinks, site } from "@/lib/site";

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
        <div className="wrap grid gap-x-10 gap-y-12 pt-8 pb-14 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-x-16 lg:pt-12 lg:pb-20 short:pt-4">
          <div className="@container flex flex-col gap-8 lg:tall:justify-between">
            <div>
              <h1 lang="en" className="font-display text-hero font-extrabold text-ochre md:text-[clamp(3rem,min(21cqi,15svh),7.5rem)]/[0.92]">{t.hero.title}</h1>
              <p className="mt-6 max-w-[42ch] text-lg lg:text-xl lg:leading-relaxed short:mt-4">{t.hero.lead}</p>
            </div>
            <div>
              <NextMeetup lang={lang} t={t.hero} />
              <div className="btn-row mt-5">
                <a href={mapLinks.directions} className="btn bg-ochre text-ink hover:bg-white">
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

      <section className="wrap grid items-end gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-12 lg:py-28">
        <h2 className="title text-wrap">{t.photos.title}</h2>
        <Image
          src={clubTable}
          alt={t.photos.table}
          placeholder="blur"
          sizes="(min-width: 1024px) 66vw, (min-width: 640px) 100vw, 150vw"
          className="w-full rounded-md max-sm:mx-[calc(50%-50vw)] max-sm:aspect-4/3 max-sm:w-screen max-sm:max-w-none max-sm:rounded-none max-sm:object-cover max-sm:object-[41%_50%]"
        />
      </section>

      <section id="schedule" className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <h2 className="title">{t.schedule.title}</h2>
          <p className="mt-4 text-lg sm:text-xl">{t.schedule.walkIn}</p>

          <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
            <div>
              <ChessClock t={t.schedule} />
              <h3 className="mt-8 text-xl font-bold">{t.schedule.comingUp}</h3>
              <ComingUp lang={lang} />
              <p className="mt-3 max-w-[60ch] text-ink-soft">{t.schedule.tet}</p>
              <a
                href={`/${lang}/calendar.ics`}
                className="btn mt-5 ring-1 ring-ink ring-inset hover:bg-ink hover:text-white"
              >
                <CalendarPlus size={22} weight="bold" aria-hidden />
                {t.schedule.calendar}
              </a>
            </div>

            <div className="flex flex-col">
              <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">{t.schedule.home}</h3>
              <p className="mt-3 max-w-[60ch]">{t.schedule.venue}</p>
              <iframe
                src={mapLinks.embed(lang)}
                title={t.schedule.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-6 min-h-80 w-full short:min-h-60 flex-1 rounded-md bg-celadon"
              />
              <div className="btn-row mt-5">
                <a href={mapLinks.directions} className="btn bg-shutter text-white hover:bg-shutter-deep">
                  <NavigationArrow size={20} weight="fill" aria-hidden />
                  {t.schedule.directions}
                </a>
                <a href={mapLinks.open} className="btn ring-1 ring-ink ring-inset hover:bg-ink hover:text-white">
                  <ArrowSquareOut size={20} weight="bold" aria-hidden />
                  {t.schedule.openMap}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="expect" className="wrap grid gap-x-16 gap-y-8 py-14 sm:py-20 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-10 lg:gap-x-16 lg:py-28">
        <div className="md:sticky md:top-28 md:self-start short:static">
          <h2 className="title">{t.expect.title}</h2>
          <Image
            src={longTable}
            alt={t.expect.photo}
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="mt-8 w-full rounded-md sm:max-md:max-w-106"
          />
        </div>
        <div className="space-y-8 sm:space-y-10 lg:pt-2">
          {t.expect.items.map((item) => (
            <section key={item.title}>
              <h3 className="font-display text-2xl leading-tight font-bold text-shutter sm:text-3xl">{item.title}</h3>
              <p className="mt-2 max-w-[65ch] text-lg">{item.text}</p>
            </section>
          ))}
        </div>
      </section>

      <section id="faq" className="bg-celadon py-14 sm:py-20 lg:py-28">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="title">{t.faq.title}</h2>
          <div className="border-y-2 border-ink">
            {t.faq.items.map((item) => (
              <details key={item.q} className="faq group border-ink/25 not-first:border-t">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 text-lg leading-snug font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <CaretDown
                    size={20}
                    weight="bold"
                    aria-hidden
                    className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-[65ch] pr-8 pb-5">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-shutter-deep py-14 sm:py-20 text-white lg:py-28">
        <div className="wrap grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <h2 className="font-display text-hero font-extrabold text-ochre">{t.join.title}</h2>
          <div>
            <p className="mb-7 max-w-[50ch] text-lg">{t.join.text}</p>
            <GroupButtons t={t.join} />
          </div>
        </div>
      </section>
    </>
  );
}
