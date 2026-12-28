import { ChatCircleDots, FacebookLogo } from "@phosphor-icons/react/ssr";
import type { Dictionary } from "@/dictionaries/en";
import { groupLinks } from "@/lib/site";

export function GroupButtons({ t, onDark = false }: { t: Dictionary["join"]; onDark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={groupLinks.zalo}
        className={`btn ${onDark ? "bg-ochre text-ink hover:bg-white" : "bg-shutter text-white hover:bg-shutter-deep"}`}
      >
        <ChatCircleDots size={22} weight="fill" aria-hidden />
        {t.zalo}
      </a>
      <a
        href={groupLinks.facebook}
        className={`btn ring-2 ring-inset ${onDark ? "text-white ring-white hover:bg-white hover:text-ink" : "ring-ink hover:bg-ink hover:text-white"}`}
      >
        <FacebookLogo size={22} weight="fill" aria-hidden />
        {t.facebook}
      </a>
    </div>
  );
}
