"use client";

import { useEffect, useRef } from "react";
import { loadGsapScroll } from "@/lib/gsap-scroll";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  words: readonly string[];
  /** "left" desloca para a esquerda enquanto a página desce; "right" o inverso. */
  direction?: "left" | "right";
  className?: string;
}

/** Faixa de texto gigante cujo deslocamento é guiado pelo scroll (scrub). */
export function Marquee({ words, direction = "left", className }: MarqueeProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const band = bandRef.current;
    const track = trackRef.current;
    if (!band || !track || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    void loadGsapScroll()
      .then(({ gsap }) => {
        if (cancelled) return;
        const context = gsap.context(() => {
          const from = direction === "left" ? 0 : -33;
          const to = direction === "left" ? -33 : 0;
          gsap.fromTo(
            track,
            { xPercent: from },
            {
              xPercent: to,
              ease: "none",
              scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        }, band);
        revert = () => context.revert();
      })
      .catch((error: unknown) => {
        if (!cancelled) console.error("Não foi possível iniciar o marquee.", error);
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [direction]);

  const group = words.map((word, i) => (
    <span key={`${word}-${i}`} className="marquee__item">
      {word}
      <span className="marquee__dot" aria-hidden="true">✦</span>
    </span>
  ));

  return (
    <div ref={bandRef} className={cn("marquee", className)} role="presentation" aria-hidden="true">
      <div ref={trackRef} className="marquee__track">
        {group}
        {group}
        {group}
      </div>
    </div>
  );
}
