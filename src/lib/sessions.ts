/** Weekly sessions, in Hanoi local time (UTC+7, no daylight saving). */
export const weekly = [
  { id: "friday", weekday: 5, start: 19, end: 23 },
  { id: "sunday", weekday: 0, start: 14, end: 18 },
] as const;

export type SessionId = (typeof weekly)[number]["id"];

/** Days with no meetup (usually Tết), as YYYY-MM-DD in Hanoi. */
export const daysOff: readonly string[] = [];

export type Session = {
  id: SessionId;
  start: Date;
  end: Date;
};

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const HANOI_OFFSET = 7 * HOUR;

/** The next `count` sessions that have not finished yet, soonest first. */
export function upcomingSessions(now: Date, count: number): Session[] {
  const hanoiNow = now.getTime() + HANOI_OFFSET;
  const today = Math.floor(hanoiNow / DAY) * DAY;
  const found: Session[] = [];

  for (let i = 0; found.length < count && i < 90; i++) {
    const day = today + i * DAY;
    const date = new Date(day);
    if (daysOff.includes(date.toISOString().slice(0, 10))) continue;
    const slot = weekly.find((s) => s.weekday === date.getUTCDay());
    if (!slot) continue;
    const end = new Date(day + slot.end * HOUR - HANOI_OFFSET);
    if (end <= now) continue;
    found.push({
      id: slot.id,
      start: new Date(day + slot.start * HOUR - HANOI_OFFSET),
      end,
    });
  }
  return found;
}

export const clock = (hour: number) => `${String(hour).padStart(2, "0")}:00`;
