"use client";

import { useEffect, useRef } from "react";
import { loadGsapScroll } from "@/lib/gsap-scroll";
import { cn } from "@/lib/cn";

export type DripVariant = "tomato" | "charcoal";

interface SauceDripProps {
  variant?: DripVariant;
  className?: string;
}

const PALETTES: Record<DripVariant, { back: string; front: string }> = {
  tomato: { back: "#7d201a", front: "#b3261e" },
  charcoal: { back: "#331d17", front: "#1a0f0c" },
};

/**
 * Transição assinatura "molho escorrendo": duas camadas de SVG que se alongam
 * verticalmente com o scroll (apenas scaleY, compositor-friendly), simulando
 * viscosidade ao entrar na seção. Em "reduzir movimento", fica estática.
 */
export function SauceDrip({ variant = "tomato", className }: SauceDripProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<SVGSVGElement>(null);
  const frontRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const back = backRef.current;
    const front = frontRef.current;
    if (!wrap || !back || !front) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    void loadGsapScroll()
      .then(({ gsap }) => {
        if (cancelled) return;
        const mm = gsap.matchMedia();
        revert = () => mm.revert();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: wrap,
              start: "top 98%",
              end: "top 24%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            back,
            { scaleY: 0.26, transformOrigin: "50% 0%" },
            { scaleY: 1 },
            0,
          ).fromTo(
            front,
            { scaleY: 0.16, transformOrigin: "50% 0%" },
            { scaleY: 1 },
            0.08,
          );
        });
      })
      .catch((error: unknown) => {
        if (!cancelled) console.error("Não foi possível animar o molho de transição.", error);
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const { back, front } = PALETTES[variant];

  return (
    <div ref={wrapRef} aria-hidden="true" className={cn("sauce-drip", className)}>
      <svg
        ref={backRef}
        className="sauce-drip__layer sauce-drip__layer--back"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path
          fill={back}
          d="M0 0h1440v94c-88-10-144-2-216 14-72 16-118 14-166-4-26-10-46-10-58 2-12 12-7 34-19 52-13 20-34 24-50 10-17-15-9-41-29-55-31-22-94-22-170-4-82 20-136 36-214 25-71-9-118-26-188-27-67-1-124 16-188 8-53-5-95-19-142-21z"
        />
      </svg>
      <svg
        ref={frontRef}
        className="sauce-drip__layer sauce-drip__layer--front"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path
          fill={front}
          d="M0 0h1440v72c-104-8-151-1-216 12-70 14-114 12-155-3-23-8-40-8-51 1-11 10-7 26-18 40-11 15-27 18-40 7-14-12-8-31-25-42-27-18-80-18-145-4-72 16-121 28-190 20-62-7-102-20-164-20-59-1-109 12-164 7C224 86 180 73 140 72 88 71 45 80 0 78z"
        />
      </svg>
    </div>
  );
}
