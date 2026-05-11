"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/copy";
import { SLIDES } from "@/lib/copy";

type Props = {
  lang: Lang;
};

export function HeroSlideshow({ lang }: Props) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (reducedMotion.current) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(t);
  }, []);

  const go = useCallback((dir: -1 | 1) => {
    setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);
  }, []);

  return (
    <div className="relative h-[52vh] min-h-[320px] w-full overflow-hidden bg-pine lg:h-full lg:min-h-[560px]">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.src}
            alt={lang === "hr" ? slide.altHr : slide.altEn}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-pine/80 via-pine/20 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-pine/25 lg:to-pine/70"
            aria-hidden
          />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 lg:p-6">
        <div className="pointer-events-auto flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            className="rounded-sm border border-sand/40 bg-pine/50 px-3 py-2 text-sm text-sand backdrop-blur-sm transition hover:bg-pine/70"
            aria-label={lang === "hr" ? "Prethodna slika" : "Previous image"}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="rounded-sm border border-sand/40 bg-pine/50 px-3 py-2 text-sm text-sand backdrop-blur-sm transition hover:bg-pine/70"
            aria-label={lang === "hr" ? "Sljedeća slika" : "Next image"}
          >
            →
          </button>
        </div>
        <div className="pointer-events-auto flex gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition ${
                i === index ? "bg-ember w-6" : "bg-sand/50 hover:bg-sand"
              }`}
              aria-label={`${lang === "hr" ? "Slika" : "Slide"} ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
