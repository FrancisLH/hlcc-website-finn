import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/phudu";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "../globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import clubTable from "@/images/club-table.jpg";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#12352a", viewportFit: "cover" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title, template: `%s | ${meta.title}` },
    description: meta.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      locale: lang === "vi" ? "vi_VN" : "en_GB",
      images: [{ url: clubTable.src, width: clubTable.width, height: clubTable.height }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="btn fixed top-2 left-2 z-30 -translate-y-24 bg-ink text-white focus:translate-y-0"
        >
          {t.nav.skip}
        </a>
        <SiteHeader lang={lang} t={t.nav} />
        <main id="content" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
          {children}
        </main>
        <SiteFooter t={t.footer} />
      </body>
    </html>
  );
}
