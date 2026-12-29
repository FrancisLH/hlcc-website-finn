"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import type { Dictionary } from "@/dictionaries/en";
import photo1 from "@/images/gallery/1.webp";
import photo2 from "@/images/gallery/2.webp";
import photo3 from "@/images/gallery/3.webp";
import photo4 from "@/images/gallery/4.webp";
import photo5 from "@/images/gallery/5.webp";
import photo6 from "@/images/gallery/6.webp";
import photo7 from "@/images/gallery/7.webp";
import photo8 from "@/images/gallery/8.webp";

/** Same order as `photos.alts` in the dictionaries. */
const photos: StaticImageData[] = [photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8];

/** Swipe on touch screens, arrow buttons or keyboard everywhere else. */
export function Gallery({ t }: { t: Dictionary["photos"] }) {
  const strip = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (direction === 1 && atEnd) el.scrollTo({ left: 0 });
    else if (direction === -1 && atStart) el.scrollTo({ left: el.scrollWidth });
    else el.scrollBy({ left: direction * step });
  };

  const arrow =
    "grid size-12 place-items-center rounded-md ring-1 ring-ink ring-inset transition-colors hover:bg-ink hover:text-white";

  return (
    <>
      <div className="wrap flex items-end justify-between gap-8">
        <h2 className="title max-w-[18em]">{t.title}</h2>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" aria-label={t.previous} onClick={() => move(-1)} className={arrow}>
            <ArrowLeft size={22} weight="bold" />
          </button>
          <button type="button" aria-label={t.next} onClick={() => move(1)} className={arrow}>
            <ArrowRight size={22} weight="bold" />
          </button>
        </div>
      </div>
      <ul
        ref={strip}
        tabIndex={0}
        aria-label={t.label}
        className="gallery mt-10 flex lg:mt-14 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth motion-reduce:scroll-auto sm:gap-8"
      >
        {photos.map((photo, i) => (
          <li key={photo.src} className="w-[86vw] shrink-0 snap-start sm:w-[min(60vw,44rem)] short:w-[50vw]">
            <Image
              src={photo}
              alt={t.alts[i]}
              placeholder="blur"
              sizes="(min-width: 640px) 60vw, 86vw"
              className="aspect-4/3 w-full rounded-md object-cover"
            />
          </li>
        ))}
      </ul>
    </>
  );
}
