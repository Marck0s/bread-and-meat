"use client";

import { useEffect, useRef } from "react";
import { loadGsapScroll } from "@/lib/gsap-scroll";

/**
 * Interações táteis para desktop com ponteiro fino:
 * - Anel fluido que acompanha o ponteiro com GSAP quickTo (sem esconder o cursor nativo).
 * - Atração magnética sutil nos botões `.btn` com retorno elástico.
 * Desligado automaticamente em toque e com `prefers-reduced-motion: reduce`.
 */
export function PointerEffects() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    void loadGsapScroll()
      .then(({ gsap }) => {
        if (cancelled) return;

        const moveX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
        const moveY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });
        let visible = false;
        let activeMagnet: HTMLElement | null = null;

        const releaseMagnet = () => {
          if (!activeMagnet) return;
          const target = activeMagnet;
          activeMagnet = null;
          gsap.to(target, {
            x: 0,
            y: 0,
            duration: 0.55,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
            onComplete: () => {
              gsap.set(target, { clearProps: "transform" });
            },
          });
        };

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;

          if (!visible) {
            visible = true;
            gsap.set(ring, { x: event.clientX, y: event.clientY });
            ring.dataset.visible = "true";
          } else {
            moveX(event.clientX);
            moveY(event.clientY);
          }

          const target = event.target instanceof Element ? event.target : null;
          const magnet = target?.closest<HTMLElement>(".btn") ?? null;

          if (magnet) {
            if (activeMagnet && activeMagnet !== magnet) releaseMagnet();
            activeMagnet = magnet;
            const rect = magnet.getBoundingClientRect();
            const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            gsap.to(magnet, {
              x: Math.max(-7, Math.min(7, relX * 7)),
              y: Math.max(-5, Math.min(5, relY * 5)),
              duration: 0.26,
              ease: "power3.out",
              overwrite: "auto",
            });
            ring.dataset.state = "interactive";
            return;
          }

          if (activeMagnet) releaseMagnet();

          if (target?.closest("a, button, [role='tab']")) {
            ring.dataset.state = "interactive";
          } else if (target?.closest(".gallery-card, .story-photo, .story-bento__lead")) {
            ring.dataset.state = "media";
          } else {
            ring.dataset.state = "default";
          }
        };

        const onLeave = () => {
          visible = false;
          delete ring.dataset.visible;
          ring.dataset.state = "default";
          releaseMagnet();
        };

        const onDown = () => {
          ring.dataset.pressed = "true";
        };

        const onUp = () => {
          delete ring.dataset.pressed;
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });

        cleanup = () => {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("pointerleave", onLeave);
          window.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          releaseMagnet();
        };
      })
      .catch((error: unknown) => {
        if (!cancelled) console.error("Não foi possível iniciar as interações de ponteiro.", error);
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return <div ref={ringRef} aria-hidden="true" className="cursor-follower" data-state="default" />;
}
