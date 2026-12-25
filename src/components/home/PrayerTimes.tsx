'use client';

import {useCallback, useEffect, useRef, useState} from "react";
import {prayerTimes} from "@/lib/config";
import {getMagribhTime} from "@/lib/prayer";

export default function PrayerTimes({ initialMagribh }: { initialMagribh: string }) {
  const [magribhTime, setMagribhTime] = useState(initialMagribh);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const prayerSectionRef = useRef<HTMLElement>(null);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      prayerSectionRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // La page est mise en cache : on recalcule Magribh pour le jour réel du visiteur.
  useEffect(() => {
    setMagribhTime(getMagribhTime());
  }, []);

  return (
    <section
      ref={prayerSectionRef}
      id="horaires-priere"
      className={`bg-linear-to-br from-slate-50 to-amber-50/30 scroll-mt-20 ${isFullscreen ? 'flex items-center justify-center min-h-screen' : 'py-12'}`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Horaires de prière</h2>

          <div className="bg-linear-to-br from-deep-green/90 via-deep-green/85 to-deep-green/90 rounded-2xl p-12 shadow-2xl">
            <p className="text-white text-lg mb-8">
              Consultez les horaires de prière actualisés quotidiennement
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-8 md:flex-nowrap">
              {prayerTimes.map((element) => (
                <div key={element.prayer} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors duration-300 shrink-0 basis-[calc(33.333%-1rem)] md:basis-auto md:flex-1">
                  <p className="text-amber-100 text-sm font-medium mb-2 text-center">{element.prayer}</p>
                  <p className="text-gold text-2xl font-bold text-center">
                    {element.prayer === 'Magribh' ? magribhTime : element.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-2 px-6 py-3  text-deep-green/80 hover:text-deep-green cursor-pointer rounded-xl transition-colors duration-300 text-sm font-medium"
          >
            {isFullscreen ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                </svg>
                Quitter le plein écran
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                </svg>
                Plein écran
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
