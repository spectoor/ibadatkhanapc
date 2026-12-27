"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { EventMedia } from "@/lib/events";

// aria-disabled plutôt que disabled : un bouton désactivé qui a le focus bloque les flèches du clavier.
const buttonClass = "absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-deep-green shadow-lg flex items-center justify-center hover:bg-white transition-colors aria-disabled:opacity-40 aria-disabled:cursor-default";

// Le bouton de lecture disparaît au clic : le lecteur reprend le focus clavier.
const focusPlayer = (player: HTMLIFrameElement | null) => player?.focus({ preventScroll: true });

export default function MediaCarousel({ media, title }: { media: EventMedia[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const last = media.length - 1;
  const hasVideo = media.some(({ kind }) => kind === 'video');
  const [noun, previousLabel, nextLabel] = hasVideo
    ? ['Média', 'Média précédent', 'Média suivant']
    : ['Photo', 'Photo précédente', 'Photo suivante'];

  const goTo = (target: number) => {
    const element = track.current;
    if (!element) return;
    element.scrollTo({ left: Math.max(0, Math.min(last, target)) * element.clientWidth });
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    // Le passage en plein écran redimensionne la page : il ne doit pas couper la vidéo.
    if (document.fullscreenElement) return;
    const next = Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth);
    if (next === index) return;
    setIndex(next);
    setPlayingId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <section aria-roledescription="carousel" aria-label={`${hasVideo ? 'Photos et vidéos' : 'Photos'} : ${title}`} onKeyDown={handleKeyDown}>
      <div className="relative">
        <div
          ref={track}
          tabIndex={0}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth rounded-2xl bg-slate-900 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {media.map(({ id, kind, src }, i) => (
            <div key={id} className="relative w-full shrink-0 snap-center snap-always aspect-4/3 md:aspect-video max-h-[80vh]">
              {playingId === id ? (
                <iframe
                  ref={focusPlayer}
                  src={`https://drive.google.com/file/d/${id}/preview`}
                  title={`${title} - vidéo ${i + 1} sur ${media.length}`}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                <>
                  <Image
                    src={src}
                    alt={kind === 'video' ? '' : `${title} - photo ${i + 1} sur ${media.length}`}
                    fill
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    className="object-contain"
                    preload={i === 0}
                  />
                  {kind === 'video' && (
                    <button
                      type="button"
                      onClick={() => setPlayingId(id)}
                      aria-label={`Lire la vidéo ${i + 1} sur ${media.length}`}
                      className="group absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-20 h-20 rounded-full bg-white/90 text-deep-green shadow-lg flex items-center justify-center group-hover:bg-white transition-colors">
                        <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        {media.length > 1 && (
          <>
            <button type="button" onClick={() => goTo(index - 1)} aria-disabled={index === 0} aria-label={previousLabel} className={`${buttonClass} left-3`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button type="button" onClick={() => goTo(index + 1)} aria-disabled={index === last} aria-label={nextLabel} className={`${buttonClass} right-3`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {media.length > 1 && (
        <p className="mt-4 text-center text-sm text-slate-600" aria-live="polite">
          {noun} {index + 1} sur {media.length}
        </p>
      )}
    </section>
  );
}
