"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { SauceDrip } from "@/components/ui/SauceDrip";
import { WordReveal } from "@/components/ui/WordReveal";
import { IFOOD_URL, MAPS_DIRECTIONS_URL, SITE } from "@/lib/config";
import { loadGsapScroll } from "@/lib/gsap-scroll";

interface OrderProps {
  /** Opcional: quando o cliente enviar o vídeo curto da chapa (3–5s, sem áudio), passe ex.: "/videos/chapa.mp4". */
  videoSrc?: string;
}

export function Order({ videoSrc }: OrderProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const backdrop = backdropRef.current;
    if (!section || !backdrop) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (videoRef.current) {
      if (reducedMotion) {
        videoRef.current.pause();
      } else {
        void videoRef.current.play().catch(() => {});
      }
    }

    let cancelled = false;
    let revert: (() => void) | null = null;

    void loadGsapScroll()
      .then(({ gsap }) => {
        if (cancelled) return;
        const mm = gsap.matchMedia();
        revert = () => mm.revert();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.fromTo(
            backdrop,
            { yPercent: -8, scale: 1.08 },
            {
              yPercent: 8,
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      })
      .catch((error: unknown) => {
        if (!cancelled) console.error("Não foi possível iniciar o parallax da seção de pedido.", error);
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pedir"
      className="order-section relative overflow-clip px-4 pb-28 pt-40 text-cream sm:px-14 md:pb-36 md:pt-48"
    >
      <div className="order-section__media" aria-hidden="true">
        <div
          ref={backdropRef}
          className={
            videoSrc
              ? "order-section__media-layer order-section__media-layer--video"
              : "order-section__media-layer"
          }
        >
          {videoSrc ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={videoSrc}
              poster="/images/chimibacon.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          ) : (
            <Photo name="chimibacon" sizes="100vw" alt="" quality={75} />
          )}
        </div>
        <div
          className={
            videoSrc
              ? "order-section__scrim order-section__scrim--video"
              : "order-section__scrim"
          }
        />
      </div>

      <SauceDrip variant="charcoal" />

      <div className="relative z-10 mx-auto max-w-[900px] text-center">
        <p className="section-eyebrow">Seu próximo favorito está a um clique</p>
        <WordReveal text="Bateu a fome?" className="section-title section-title--light order-section__title mb-7" />
        <p className="mx-auto mb-8 max-w-[50ch] text-cream/90">
          Peça para receber quentinho em casa ou venha viver a experiência na {SITE.name}, no Itaim Bibi.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={IFOOD_URL}>Peça no iFood</Button>
          <Button href={MAPS_DIRECTIONS_URL} variant="dark">Como chegar</Button>
        </div>
      </div>
    </section>
  );
}
