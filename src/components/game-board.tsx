"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CaretLeft,
  CaretRight,
  Pause,
  Play,
  SkipBack,
} from "@phosphor-icons/react";
import game from "@/data/fischer-byrne-1956.json";
import type { Dictionary } from "@/dictionaries/en";
import { Piece, type PieceType } from "./pieces";

type PieceState = {
  id: string;
  type: PieceType;
  white: boolean;
  square: string;
  captured: boolean;
};

const FILES = "abcdefgh";
/** After 17…Be6, the move that leaves Black's queen to be taken. */
const FEATURED_PLY = 34;
const STEP_MS = 1100;

const opening: PieceState[] = [..."rnbqkbnr"].flatMap((type, i) =>
  [
    { type: type as PieceType, white: true, square: `${FILES[i]}1` },
    { type: "p" as const, white: true, square: `${FILES[i]}2` },
    { type: "p" as const, white: false, square: `${FILES[i]}7` },
    { type: type as PieceType, white: false, square: `${FILES[i]}8` },
  ].map((p) => ({ ...p, id: p.square, captured: false })),
);

/** Each move is [notation, from, to, …rook from, rook to when castling]. */
function positionAt(ply: number): PieceState[] {
  return game.slice(0, ply).reduce<PieceState[]>((pieces, [, ...path]) => {
    const [from, to, rookFrom, rookTo] = path;
    return pieces.map((p) => {
      if (p.captured) return p;
      if (p.square === from) return { ...p, square: to };
      if (p.square === to) return { ...p, captured: true };
      if (rookFrom && p.square === rookFrom) return { ...p, square: rookTo };
      return p;
    });
  }, opening);
}

/** Column and row on screen, seen from Black's (Fischer's) side. */
const place = (square: string) => ({
  col: 7 - FILES.indexOf(square[0]),
  row: Number(square[1]) - 1,
});

export function GameBoard({ t }: { t: Dictionary["board"] }) {
  const [ply, setPly] = useState(FEATURED_PLY);
  const [wantsPlay, setWantsPlay] = useState(false);
  const atEnd = ply === game.length;
  const playing = wantsPlay && !atEnd;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPly((p) => p + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, ply]);

  const pieces = useMemo(() => positionAt(ply), [ply]);
  const last = ply > 0 ? game[ply - 1] : null;
  const moveText = last
    ? `${Math.ceil(ply / 2)}${ply % 2 ? "." : "…"} ${last[0]}${atEnd ? `, ${t.mate}` : ""}`
    : t.opening;

  const goTo = (next: number) => {
    setWantsPlay(false);
    setPly(next);
  };
  const togglePlay = () => {
    if (atEnd) setPly(FEATURED_PLY);
    setWantsPlay(!playing);
  };

  const control =
    "grid size-12 place-items-center rounded-md transition-colors hover:bg-shutter active:bg-shutter disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <figure className="@container w-full max-w-[max(18rem,min(36rem,100svh-11.5rem))] md:justify-self-end">
      <div
        role="img"
        aria-label={`${t.label}: ${moveText}`}
        className="relative aspect-square overflow-hidden bg-celadon ring-8 ring-shutter"
      >
        <svg viewBox="0 0 8 8" aria-hidden="true" className="absolute inset-0 size-full">
          {Array.from({ length: 32 }, (_, i) => {
            const row = Math.floor(i / 4);
            return (
              <rect
                key={i}
                x={(i % 4) * 2 + ((row + 1) % 2)}
                y={row}
                width="1"
                height="1"
                className="fill-jade"
              />
            );
          })}
          {last?.slice(1, 3).map((square) => {
            const { col, row } = place(square);
            return (
              <rect key={square} x={col} y={row} width="1" height="1" className="fill-ochre" />
            );
          })}
        </svg>
        {pieces.map((p) => {
          const { col, row } = place(p.square);
          return (
            <div
              key={p.id}
              className={`absolute top-0 left-0 size-1/8 p-[0.6%] transition-[translate,opacity] duration-300 ease-out ${p.captured ? "opacity-0" : ""}`}
              style={{ translate: `${col * 100}% ${row * 100}%` }}
            >
              <Piece type={p.type} white={p.white} />
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
        <button
          type="button"
          onClick={togglePlay}
          className="btn order-last w-full whitespace-nowrap ring-1 ring-white/60 ring-inset hover:bg-white hover:text-ink @[25rem]:order-none @[25rem]:w-auto"
        >
          {playing ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
          {playing ? t.pause : atEnd ? t.replay : t.play}
        </button>
        <div className="-ml-3 flex @[25rem]:ml-0">
          <button type="button" aria-label={t.start} disabled={ply === 0} onClick={() => goTo(0)} className={control}>
            <SkipBack size={22} weight="fill" />
          </button>
          <button type="button" aria-label={t.back} disabled={ply === 0} onClick={() => goTo(ply - 1)} className={control}>
            <CaretLeft size={24} weight="bold" />
          </button>
          <button type="button" aria-label={t.forward} disabled={atEnd} onClick={() => goTo(ply + 1)} className={control}>
            <CaretRight size={24} weight="bold" />
          </button>
        </div>
        <p aria-live={playing ? "off" : "polite"} className="ml-auto text-right leading-tight font-semibold tabular-nums">
          {moveText}
        </p>
      </div>

      <figcaption className="mt-4">
        <p className="font-display text-2xl leading-tight font-bold text-ochre">
          <q className="[quotes:none]">{t.quote}</q> {t.author}
        </p>
        <p className="mt-1 max-w-[52ch]">{t.story}</p>
      </figcaption>
    </figure>
  );
}
