"use client";

import { useEffect } from "react";
import { loadGsapScroll } from "@/lib/gsap-scroll";

/**
 * Scroll suave (Lenis) sincronizado ao ScrollTrigger. Só liga com ponteiro fino
 * e sem "reduzir movimento"; no toque o scroll nativo continua valendo.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fineDesktop = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fineDesktop) return;

    let disposed = false;
    let cleanup: (() => void) | null = null;

    void Promise.all([import("lenis"), loadGsapScroll()])
      .then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (disposed) return;

        const lenis = new Lenis({
          autoRaf: false,
          lerp: 0.1,
          wheelMultiplier: 0.95,
          anchors: { offset: -80 },
        });

        const onTick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);

        cleanup = () => {
          gsap.ticker.remove(onTick);
          lenis.off("scroll", ScrollTrigger.update);
          lenis.destroy();
        };
      })
      .catch((error: unknown) => {
        if (!disposed) console.error("Não foi possível iniciar o scroll suave.", error);
      });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return null;
}
