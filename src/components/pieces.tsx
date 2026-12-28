/** Flat chess silhouettes drawn for this site, on a 40 × 40 grid. */
const base = "M9 35.5h22V32c0-1.7-1.3-3-3-3H12c-1.7 0-3 1.3-3 3z";

const shapes = {
  p: "M20 8a5.8 5.8 0 0 1 3.7 10.2c.3 4.6 1.8 7.8 4.3 10.8H12c2.5-3 4-6.2 4.3-10.8A5.8 5.8 0 0 1 20 8z",
  r: "M10.5 8H15v3h3V8h4v3h3V8h4.5v7L26 17.5 27 29H13l1-11.5L10.5 15z",
  n: "M12 29c0-6.5 6-8.5 6.5-12.5l-4.7 3c-1.6 1-3.5.6-4.2-.9-.5-1.1-.2-2.3.7-3.2L16 9.5l.3-4.5 4.4 3C27 9 30.5 15 30.5 21.5c0 3-.4 5.2-1 7.5z",
  b: "M20 3.5a2.5 2.5 0 0 1 1.8 4.2C26 11 28 14.8 28 18.3c0 3-1.6 5.1-3.7 6.3L25.5 29h-11l1.2-4.4C13.6 23.4 12 21.3 12 18.3c0-3.5 2-7.3 6.2-10.6A2.5 2.5 0 0 1 20 3.5z",
  q: "M7 9.5l6 8 1.5-11L20 16l5.5-9.5 1.5 11 6-8L28.5 29h-17z",
  k: "M18.3 3h3.4v3h3v3.3h-3v3.2c3.6-2 10.8-1.6 10.8 5 0 4.8-4 7-5 11.5h-15c-1-4.5-5-6.7-5-11.5 0-6.6 7.2-7 10.8-5V9.3h-3V6h3z",
};

const details: Partial<Record<keyof typeof shapes, string>> = {
  n: "M19.5 12.2h.01",
  b: "M20 12.5v7M16.5 16h7",
};

export type PieceType = keyof typeof shapes;

export function Piece({ type, white }: { type: PieceType; white: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={
        white
          ? "fill-white stroke-ink"
          : "fill-ink stroke-ink"
      }
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={shapes[type]} />
      <path d={base} className={white ? undefined : "stroke-celadon"} strokeWidth={white ? undefined : 0.8} />
      {details[type] && (
        <path
          d={details[type]}
          fill="none"
          strokeWidth="2"
          className={white ? "stroke-ink" : "stroke-celadon"}
        />
      )}
    </svg>
  );
}
