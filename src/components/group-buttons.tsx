import { ChatCircleDots, FacebookLogo } from "@phosphor-icons/react/ssr";
import type { Dictionary } from "@/dictionaries/en";
import { groupLinks } from "@/lib/site";

export function GroupButtons({ t }: { t: Dictionary["join"] }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={groupLinks.zalo}
        className="btn bg-ochre text-ink hover:bg-white"
      >
        <ChatCircleDots size={22} weight="fill" aria-hidden />
        {t.zalo}
      </a>
      <a
        href={groupLinks.facebook}
        className="btn ring-1 ring-white/60 ring-inset hover:bg-white hover:text-ink"
      >
        <FacebookLogo size={22} weight="fill" aria-hidden />
        {t.facebook}
      </a>
    </div>
  );
}
