"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/data";

const SLIDE_DURATION = 6500;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((index: number) => {
    const next = (index + heroSlides.length) % heroSlides.length;
    setActive(next);
    setProgressKey((k) => k + 1);
  }, []);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (!playing) return;
    timeoutRef.current = setTimeout(() => {
      setActive((a) => (a + 1) % heroSlides.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [active, playing]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Department of Defence Production highlights"
      className="relative w-full overflow-hidden bg-navy-900"
      onMouseEnter={() => setPlaying(true)}
      onMouseLeave={() => setPlaying(true)}
      onFocus={() => setPlaying(false)}
      onBlur={() => setPlaying(true)}
    >
      <div className="relative h-[62vh] min-h-[420px] max-h-[680px] w-full">
        {heroSlides.map((slide, index) => {
          const isActive = index === active;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${heroSlides.length}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <div
                className={`absolute inset-0 will-change-transform ${
                  isActive ? "animate-[kenburns_9s_ease-out_forwards]" : ""
                }`}
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/45 to-navy-900/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-navy-900/10 to-transparent" />

              <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="mb-3 inline-flex items-center gap-2 border-l-4 border-gold-500 pl-3 text-sm font-semibold uppercase tracking-wider text-gold-300">
                    {slide.eyebrow}
                  </p>
                  <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                    {slide.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm text-slate-100/90 sm:text-base">
                    {slide.description}
                  </p>
                  <Link
                    href={slide.href}
                    className="mt-6 inline-flex items-center gap-2 rounded-sm bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Learn more
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 pb-4 sm:px-6 lg:px-8">
            <div className="flex flex-1 items-center gap-2">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                  aria-current={index === active}
                  className="relative h-1.5 flex-1 max-w-16 overflow-hidden rounded-full bg-white/25"
                >
                  {index === active && (
                    <span
                      key={progressKey}
                      className="absolute inset-y-0 left-0 block rounded-full bg-gold-500 [animation:progress_var(--dur)_linear_forwards]"
                      style={
                        {
                          "--dur": `${SLIDE_DURATION}ms`,
                          animationPlayState: playing ? "running" : "paused",
                        } as React.CSSProperties
                      }
                    />
                  )}
                  {index !== active && (
                    <span className="absolute inset-0 block bg-white/0" />
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="hidden cursor-pointer rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:inline-flex"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="hidden cursor-pointer rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:inline-flex"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              className="rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {playing ? (
                <Pause className="h-4 w-4" aria-hidden />
              ) : (
                <Play className="h-4 w-4" aria-hidden />
              )}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes kenburns {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[kenburns_9s_ease-out_forwards\\] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
