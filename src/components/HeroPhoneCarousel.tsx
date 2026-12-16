"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { buildDemoUrl, type DesignItem } from "@/config/catalog";
import PhoneMockup from "./PhoneMockup";

interface HeroPhoneCarouselProps {
  designs: DesignItem[];
}

export default function HeroPhoneCarousel({ designs }: HeroPhoneCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (nextIdx: number, dir: "next" | "prev") => {
      if (nextIdx === activeIndex) return;
      setDirection(dir);
      setPrevIndex(activeIndex);
      setActiveIndex(nextIdx);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (paused || designs.length <= 1) return;
    const timer = setInterval(() => {
      goTo((activeIndex + 1) % designs.length, "next");
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, activeIndex, designs.length, goTo]);

  if (designs.length === 0) return null;

  const total = designs.length;
  const activeDesign = designs[activeIndex];
  const leftPeekDesign = designs[(activeIndex - 1 + total) % total];
  const rightPeekDesign = designs[(activeIndex + 1) % total];
  const demoHref = buildDemoUrl(activeDesign.demoUrl);

  const handlePrev = () => {
    goTo((activeIndex - 1 + total) % total, "prev");
  };

  const handleNext = () => {
    goTo((activeIndex + 1) % total, "next");
  };

  return (
    <div
      className="relative mx-auto flex max-w-[310px] flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative flex w-full items-center justify-center">
        {/* Soft Ambient Glow */}
        <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-slate-200/75 via-violet-200/60 to-white blur-2xl" />

        {/* Left & Right Peeking Side Cards (Fanned Deck) */}
        {total > 2 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Lihat sebelumnya: ${leftPeekDesign.name}`}
              className="absolute left-0 top-1/2 z-0 block h-[245px] w-[122px] translate-x-0.5 -translate-y-1/2 -rotate-6 overflow-hidden rounded-[1.4rem] border-[4px] border-slate-700/80 bg-white opacity-75 shadow-lg transition-all duration-1000 hover:opacity-90 sm:h-[280px] sm:w-[145px] sm:-translate-x-5 sm:rounded-[1.6rem] sm:opacity-60 sm:hover:-translate-x-7 sm:hover:opacity-85"
            >
              <Image
                src={leftPeekDesign.thumbnail}
                alt={leftPeekDesign.name}
                fill
                sizes="(max-width: 640px) 122px, 145px"
                className="object-cover"
              />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Lihat berikutnya: ${rightPeekDesign.name}`}
              className="absolute right-0 top-1/2 z-0 block h-[245px] w-[122px] -translate-x-0.5 -translate-y-1/2 rotate-6 overflow-hidden rounded-[1.4rem] border-[4px] border-slate-700/80 bg-white opacity-75 shadow-lg transition-all duration-1000 hover:opacity-90 sm:h-[280px] sm:w-[145px] sm:translate-x-5 sm:rounded-[1.6rem] sm:opacity-60 sm:hover:translate-x-7 sm:hover:opacity-85"
            >
              <Image
                src={rightPeekDesign.thumbnail}
                alt={rightPeekDesign.name}
                fill
                sizes="(max-width: 640px) 122px, 145px"
                className="object-cover"
              />
            </button>
          </>
        )}

        {/* Prev / Next Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Desain sebelumnya"
              className="absolute left-1 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg transition-all hover:scale-105 hover:border-violet-300 hover:text-violet-700 active:scale-95 sm:-left-2 sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Desain berikutnya"
              className="absolute right-1 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg transition-all hover:scale-105 hover:border-violet-300 hover:text-violet-700 active:scale-95 sm:-right-2 sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Main Floating Phone Frame with Directional Slide + Scale Animation */}
        <div className="animate-hero-float relative z-10 w-full">
          <PhoneMockup className="relative max-w-[215px] sm:max-w-[255px]">
            <a
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka demo ${activeDesign.name}`}
              className="group relative block h-full w-full overflow-hidden bg-slate-900"
            >
              {/* Outgoing slide */}
              {prevIndex !== null && prevIndex !== activeIndex && (
                <div
                  key={`out-${designs[prevIndex].id}-${activeIndex}`}
                  className={`absolute inset-0 z-10 ${direction === "next"
                      ? "animate-hero-out-next"
                      : "animate-hero-out-prev"
                    }`}
                >
                  <Image
                    src={designs[prevIndex].thumbnail}
                    alt={`Preview ${designs[prevIndex].name}`}
                    fill
                    sizes="(max-width: 640px) 235px, 255px"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Incoming / Active slide */}
              <div
                key={`in-${activeDesign.id}-${activeIndex}`}
                className={`absolute inset-0 z-20 ${prevIndex !== null
                    ? direction === "next"
                      ? "animate-hero-in-next"
                      : "animate-hero-in-prev"
                    : ""
                  }`}
              >
                <Image
                  src={activeDesign.thumbnail}
                  alt={`Preview desain ${activeDesign.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 235px, 255px"
                  className="object-cover"
                />
              </div>

              <span className="absolute bottom-3 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                Lihat Demo
                <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          </PhoneMockup>
        </div>
      </div>

      {/* Animated Active Design Label + Live Progress Dot Indicators */}
      <div className="relative z-20 mt-4 flex flex-col items-center gap-2.5">
        <a
          key={activeDesign.id}
          href={demoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-hero-label inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-4 py-1.5 text-xs shadow-sm transition-colors hover:border-violet-300"
        >
          <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
            {String(activeIndex + 1).padStart(2, "0")}/{total}
          </span>
          <span className="font-semibold text-slate-800">
            {activeDesign.name}
          </span>
          <span className="text-slate-300">•</span>
          <span className="font-medium text-violet-700">
            {activeDesign.category}
          </span>
        </a>

        {total > 1 && (
          <div className="flex items-center gap-1.5">
            {designs.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    goTo(idx, idx >= activeIndex ? "next" : "prev")
                  }
                  aria-label={`Tampilkan ${item.name}`}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${isCurrent
                      ? "w-7 bg-violet-200"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                >
                  {isCurrent && !paused && (
                    <span
                      key={`prog-${activeIndex}`}
                      className="animate-hero-progress absolute inset-0 rounded-full bg-violet-600"
                    />
                  )}
                  {isCurrent && paused && (
                    <span className="absolute inset-0 rounded-full bg-violet-600" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
