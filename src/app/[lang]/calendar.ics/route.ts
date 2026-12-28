import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { weekly } from "@/lib/sessions";
import { site } from "@/lib/site";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

const escape = (text: string) => text.replace(/[\\;,]/g, "\\$&");

/** First occurrence of each weekday; the weekly rule repeats from there. */
const firstDay = { friday: "20260102", sunday: "20260104" };

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/calendar.ics">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response(null, { status: 404 });
  const t = await getDictionary(lang);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${site.name}//Schedule//EN`,
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Ho_Chi_Minh",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0700",
    "TZOFFSETTO:+0700",
    "END:STANDARD",
    "END:VTIMEZONE",
    ...weekly.flatMap((s) => [
      "BEGIN:VEVENT",
      `UID:${s.id}@hanoi-lucky-chess-club`,
      "DTSTAMP:20260101T000000Z",
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${firstDay[s.id]}T${s.start}0000`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${firstDay[s.id]}T${s.end}0000`,
      "RRULE:FREQ=WEEKLY",
      `SUMMARY:${escape(`${site.name}: ${t.schedule[s.id].name}`)}`,
      `LOCATION:${escape(`${site.venue.name}, ${site.venue.area}`)}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="hanoi-lucky-chess-club.ics"',
    },
  });
}
