"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { EventPhoto } from "@/lib/events";

const buttonClass = "absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-deep-green shadow-lg flex items-center justify-center hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-default";

export default function PhotoCarousel({ photos, title }: { photos: EventPhoto[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const last = photos.length - 1;

  const goTo = (target: number) => {
    const element = track.current;
    if (!element) return;
    element.scrollTo({ left: Math.max(0, Math.min(last, target)) * element.clientWidth });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <section aria-roledescription="carousel" aria-label={`Photos : ${title}`} onKeyDown={handleKeyDown}>
      <div className="relative">
        <div
          ref={track}
          tabIndex={0}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth rounded-2xl bg-slate-900 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map(({ id, src }, i) => (
            <div key={id} className="relative w-full shrink-0 snap-center snap-always aspect-4/3 md:aspect-video max-h-[80vh]">
              <Image
                src={src}
                alt={`${title} - photo ${i + 1} sur ${photos.length}`}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Photo précédente" className={`${buttonClass} left-3`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index === last} aria-label="Photo suivante" className={`${buttonClass} right-3`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <p className="mt-4 text-center text-sm text-slate-600" aria-live="polite">
          Photo {index + 1} sur {photos.length}
        </p>
      )}
    </section>
  );
}
