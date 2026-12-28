import { NotFoundMessage } from "@/components/not-found-message";
import type { Dictionary } from "@/dictionaries/en";
import { getDictionary, type Locale, locales } from "@/lib/i18n";

export default async function NotFound() {
  const entries = await Promise.all(
    locales.map(async (lang) => [lang, (await getDictionary(lang)).notFound] as const),
  );
  return (
    <NotFoundMessage
      messages={Object.fromEntries(entries) as Record<Locale, Dictionary["notFound"]>}
    />
  );
}
