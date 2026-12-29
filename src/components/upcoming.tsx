"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/dictionaries/en";
import { intlLocale, type Locale } from "@/lib/i18n";
import { type Session, upcomingSessions } from "@/lib/sessions";

/** Sessions depend on today's date, so they are worked out in the browser. */
function useUpcoming(count: number) {
  const [state, setState] = useState<{ sessions: Session[]; now: Date } | null>(null);
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setState({ now, sessions: upcomingSessions(now, count) });
    };
    const first = setTimeout(update);
    const timer = setInterval(update, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [count]);
  return state;
}

const format = (lang: Locale, date: Date, options: Intl.DateTimeFormatOptions) => {
  const text = new Intl.DateTimeFormat(intlLocale[lang], {
    timeZone: "Asia/Ho_Chi_Minh",
    ...options,
  }).format(date);
  return text[0].toUpperCase() + text.slice(1);
};

const time: Intl.DateTimeFormatOptions = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
const day: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" };

export function NextMeetup({ lang, t }: { lang: Locale; t: Dictionary["hero"] }) {
  const state = useUpcoming(1);
  const next = state?.sessions[0];
  const live = next && state.now >= next.start;

  return (
    <p className="text-lg leading-snug">
      {live ? t.now : t.next}
      <strong className="mt-2 block font-display text-[clamp(1.375rem,7.4vw,1.875rem)] leading-tight font-bold lg:text-4xl">
        {!next
          ? t.fallback
          : live
            ? `${t.until} ${format(lang, next.end, time)}`
            : `${format(lang, next.start, day)}, ${format(lang, next.start, time)}`}
      </strong>
    </p>
  );
}

export function ComingUp({ lang }: { lang: Locale }) {
  const state = useUpcoming(4);
  return (
    <ul className="min-h-72 divide-y divide-celadon">
      {state?.sessions.map((s) => (
        <li key={s.start.toISOString()} className="flex justify-between gap-4 py-5 sm:text-lg">
          <time dateTime={s.start.toISOString()}>{format(lang, s.start, day)}</time>
          <span className="whitespace-nowrap tabular-nums">
            {format(lang, s.start, time)} – {format(lang, s.end, time)}
          </span>
        </li>
      ))}
    </ul>
  );
}
