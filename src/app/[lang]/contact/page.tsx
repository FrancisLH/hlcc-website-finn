import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ChatCircleDots,
  EnvelopeSimple,
  NavigationArrow,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/ssr";
import { GroupButtons } from "@/components/group-buttons";
import francis from "@/images/francis.webp";
import hai from "@/images/hai.webp";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

const portraits = { francis, hai };

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    title: meta.contactTitle,
    description: meta.contactDescription,
    alternates: { languages: { en: "/en/contact", vi: "/vi/contact" } },
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <section className="bg-shutter-deep text-white">
        <div className="wrap grid items-end gap-x-24 gap-y-10 pt-10 pb-20 lg:grid-cols-2 lg:pt-16 lg:pb-28">
          <h1 className="font-display text-hero font-extrabold text-ochre">{t.contact.title}</h1>
          <div>
            <p className="mb-10 max-w-[52ch] text-lg leading-relaxed">{t.contact.text}</p>
            <GroupButtons t={t.join} />
          </div>
        </div>
        <div className="tile-band" />
      </section>

      <section className="wrap section-y">
        <h2 className="title">{t.contact.hosts}</h2>
        <ul className="mt-12 grid gap-16 lg:mt-16 lg:grid-cols-2 lg:gap-24">
          {site.hosts.map((host) => (
            <li key={host.id} className="flex flex-col gap-8 sm:flex-row sm:items-start">
              <Image
                src={portraits[host.id]}
                alt={`${t.contact.portrait} ${host.name}`}
                sizes="192px"
                className="size-44 shrink-0 rounded-full sm:size-48"
              />
              <div className="min-w-0">
                <h3 className="font-display text-3xl leading-tight font-bold">{host.name}</h3>
                <p className="text-ink-soft">{t.contact.role}</p>
                <a
                  href={`mailto:${host.email}`}
                  className="mt-2 flex min-h-11 items-center gap-2 font-semibold break-all underline underline-offset-4 hover:decoration-2"
                >
                  <EnvelopeSimple size={22} weight="bold" aria-hidden className="shrink-0" />
                  {host.email}
                </a>
                {host.phone && (
                  <div className="btn-row mt-5">
                    <a href={`tel:+${host.phone}`} className="btn bg-shutter text-white hover:bg-shutter-deep">
                      <Phone size={20} weight="fill" aria-hidden />
                      {t.contact.call}
                    </a>
                    <a href={`https://wa.me/${host.phone}`} className="btn ring-1 ring-ink ring-inset hover:bg-ink hover:text-white">
                      <WhatsappLogo size={20} weight="fill" aria-hidden />
                      WhatsApp
                    </a>
                    <a href={`https://zalo.me/${host.phone}`} className="btn ring-1 ring-ink ring-inset hover:bg-ink hover:text-white">
                      <ChatCircleDots size={20} weight="fill" aria-hidden />
                      Zalo
                    </a>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-celadon py-20 lg:py-28">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-10">
          <div>
            <h2 className="title">{t.contact.visitTitle}</h2>
            <p className="mt-5 max-w-[60ch] text-lg">{t.contact.visit}</p>
          </div>
          <a href={site.venue.mapUrl} className="btn w-full bg-shutter text-white hover:bg-shutter-deep sm:w-auto">
            <NavigationArrow size={20} weight="fill" aria-hidden />
            {t.schedule.directions}
          </a>
        </div>
      </section>
    </>
  );
}
