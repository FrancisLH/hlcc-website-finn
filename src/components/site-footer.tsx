import { FacebookLogo } from "@phosphor-icons/react/ssr";
import type { Dictionary } from "@/dictionaries/en";
import { groupLinks, site } from "@/lib/site";

export function SiteFooter({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="border-t border-white/15 bg-shutter-deep text-plaster">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
        <p>
          © {site.name}. {t.rights}.
        </p>
        <ul className="flex gap-2">
          <li>
            <a
              href={groupLinks.zalo}
              className="flex min-h-11 items-center px-3 font-bold underline-offset-4 hover:underline"
            >
              Zalo
            </a>
          </li>
          <li>
            <a
              href={groupLinks.facebook}
              className="flex min-h-11 items-center gap-2 px-3 font-bold underline-offset-4 hover:underline"
            >
              <FacebookLogo size={22} weight="fill" aria-hidden />
              Facebook
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
