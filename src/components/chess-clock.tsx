import type { Dictionary } from "@/dictionaries/en";
import { clock, weekly } from "@/lib/sessions";

const point = (hour: number, radius: number) => {
  const angle = (hour / 12) * 2 * Math.PI;
  const round = (n: number) => Number(n.toFixed(2));
  return [round(50 + radius * Math.sin(angle)), round(50 - radius * Math.cos(angle))];
};

/** Analogue dial set to the start time, with the session's hours filled in. */
function Dial({ start, end, dark }: { start: number; end: number; dark: boolean }) {
  const [x1, y1] = point(start, 36);
  const [x2, y2] = point(end, 36);
  const [hx, hy] = point(start, 22);
  const hand = dark ? "stroke-white" : "stroke-ink";

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="w-32 max-[22.5rem]:w-24 shrink-0 sm:w-44 lg:w-52">
      <circle cx="50" cy="50" r="48" className={dark ? "fill-shutter-deep" : "fill-celadon"} />
      <path d={`M50 50L${x1} ${y1}A36 36 0 0 1 ${x2} ${y2}z`} className="fill-ochre" />
      {Array.from({ length: 12 }, (_, h) => {
        const [ax, ay] = point(h, 44);
        const [bx, by] = point(h, h % 3 ? 41 : 38);
        return <path key={h} d={`M${ax} ${ay}L${bx} ${by}`} className={hand} strokeWidth={h % 3 ? 1.2 : 2.4} />;
      })}
      <path d={`M50 50L${hx} ${hy}`} className={dark ? "stroke-white" : "stroke-ink"} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M50 50V16" className={hand} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="50" cy="50" r="4" className={dark ? "fill-white" : "fill-ink"} />
    </svg>
  );
}

/** The two weekly sessions as the two dials of a chess clock. */
export function ChessClock({ t }: { t: Dictionary["schedule"] }) {
  return (
    <div className="mt-14 grid gap-x-24 gap-y-14 lg:mt-20 lg:grid-cols-2">
      {weekly.map((s) => (
        <section key={s.id} className="flex items-center gap-6 sm:gap-10">
          <Dial start={s.start} end={s.end} dark={s.id === "friday"} />
          <div>
            <h3 className="subhead">{t[s.id].name}</h3>
            <p className="mt-1 font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-tight font-bold whitespace-nowrap tabular-nums">
              {clock(s.start)} – {clock(s.end)}
            </p>
            <p className="mt-3 max-w-[30ch] leading-relaxed text-ink-soft">{t[s.id].text}</p>
          </div>
        </section>
      ))}
    </div>
  );
}
