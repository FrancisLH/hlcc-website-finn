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
    <svg viewBox="0 0 100 100" aria-hidden="true" className="w-full max-w-56">
      <circle cx="50" cy="50" r="48" className={dark ? "fill-shutter-deep" : "fill-white"} />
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

/** The two weekly sessions as the two faces of a chess clock. */
export function ChessClock({ t }: { t: Dictionary["schedule"] }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-2 grid-rows-[auto_auto_auto_1fr] overflow-hidden rounded-xl">
        {weekly.map((s) => {
          const dark = s.id === "friday";
          return (
            <section
              key={s.id}
              className={`row-span-4 grid grid-rows-subgrid px-[4vw] py-8 sm:p-10 ${dark ? "bg-shutter text-white" : "bg-ochre"}`}
            >
              <Dial start={s.start} end={s.end} dark={dark} />
                <h3 className="mt-8 self-end font-display text-[clamp(1.125rem,5.2cqi,1.875rem)] leading-tight font-bold">{t[s.id].name}</h3>
                <p className="text-[clamp(0.9375rem,4.6vw,1.25rem)] font-semibold whitespace-nowrap tabular-nums">
                  {clock(s.start)} – {clock(s.end)}
                </p>
                <p className="mt-4 max-w-[32ch] leading-normal">{t[s.id].text}</p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
