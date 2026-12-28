# Hanoi Lucky Chess Club

Bilingual (English / Vietnamese) website for the club. Next.js App Router, React, Tailwind CSS, TypeScript. Every page is static.

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## What to edit

| To change | Edit |
| --- | --- |
| Zalo / Facebook links, hosts, phone numbers, venue | `src/lib/site.ts` |
| Meeting days and hours, days off (Tết) | `src/lib/sessions.ts` |
| Any text on the site | `src/dictionaries/en.ts` and `vi.ts` |
| Photos | `src/images/` |
| Colours and type | `src/app/globals.css` |

If the meeting hours change, also update the text in the dictionaries and `openingHoursSpecification` in `src/app/[lang]/page.tsx`. If the weekday changes, update `firstDay` in `src/app/[lang]/calendar.ics/route.ts` too. The clock, the upcoming list and the calendar hours follow `sessions.ts`.

Set `NEXT_PUBLIC_SITE_URL` to the public address when building for production. It is used for share previews, the sitemap and `robots.txt`.

## Before launch

- Fill in the `TODO(club)` items in `src/lib/site.ts`. Until then the Zalo button opens an email to a host and the Facebook button opens a Facebook group search.
- Replace the photos in `src/images/` with the originals. The current ones were cropped from screenshots.
- Check the FAQ answers. The questions come from the old site; the answers were written from its other text.
