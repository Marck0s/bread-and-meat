"use client";

import { useEffect, useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { WordReveal } from "@/components/ui/WordReveal";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { loadGsapScroll } from "@/lib/gsap-scroll";
import type { ImgKey } from "@/lib/images";

type ShotVariant = "portrait" | "square" | "wide";

interface Shot {
  photo: ImgKey;
  variant: ShotVariant;
  tag?: string;
}

const SHOTS: Shot[] = [
  { photo: "burgersDeCima", variant: "portrait" },
  { photo: "burgerCogumelos", variant: "portrait" },
  { photo: "burgerCesta", variant: "portrait" },
  { photo: "burgerCebolaBacon", variant: "square" },
  { photo: "burgerDuasMaos", variant: "square" },
  { photo: "doisBurgers", variant: "wide" },
];

const VARIANT_CLASS: Record<ShotVariant, string> = {
  portrait: "gallery-card--portrait",
  square: "gallery-card--square",
  wide: "gallery-card--wide",
};

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const currentCountRef = useRef<HTMLSpanElement>(null);
  const entered = useInView(stageRef, { threshold: 0.12 });

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !stage || !track || !progress) return;

    let cancelled = false;
    let revertMatchMedia: (() => void) | null = null;

    void loadGsapScroll()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled) return;

        const mm = gsap.matchMedia();
        revertMatchMedia = () => mm.revert();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          delete section.dataset.fallback;
          section.dataset.ready = "true";
          track.removeAttribute("tabindex");

          const getTravel = () => Math.max(0, track.scrollWidth - stage.clientWidth);

          const updateMetrics = () => {
            section.style.setProperty("--gallery-travel", `${getTravel()}px`);
          };

          const syncProgress = (value: number) => {
            const clamped = Math.min(1, Math.max(0, value));
            section.style.setProperty("--gallery-progress", clamped.toFixed(4));
            progress.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
            if (currentCountRef.current) {
              const activeIdx = Math.min(
                SHOTS.length,
                Math.max(1, Math.round(clamped * (SHOTS.length - 1)) + 1),
              );
              currentCountRef.current.textContent = String(activeIdx).padStart(2, "0");
            }
          };

          updateMetrics();
          syncProgress(0);
          ScrollTrigger.addEventListener("refreshInit", updateMetrics);

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
              invalidateOnRefresh: true,
              onUpdate: (self) => syncProgress(self.progress),
            },
          });

          tl.fromTo(
            track,
            {
              x: () => -getTravel(),
            },
            {
              x: 0,
            },
            0,
          );

          const parallaxItems = track.querySelectorAll<HTMLElement>(".gallery-tile__parallax");
          if (parallaxItems.length > 0) {
            tl.fromTo(
              parallaxItems,
              { xPercent: 4 },
              { xPercent: -4 },
              0,
            );
          }

          ScrollTrigger.refresh();
          void document.fonts?.ready?.then(() => {
            if (!cancelled) ScrollTrigger.refresh();
          });

          return () => {
            ScrollTrigger.removeEventListener("refreshInit", updateMetrics);
            section.dataset.fallback = "true";
            delete section.dataset.ready;
            track.setAttribute("tabindex", "0");
            section.style.removeProperty("--gallery-travel");
            section.style.removeProperty("--gallery-progress");
          };
        });
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          console.error("Não foi possível iniciar o carrossel da galeria.", error);
          section.dataset.fallback = "true";
        }
      });

    return () => {
      cancelled = true;
      revertMatchMedia?.();
    };
  }, []);

  const totalFormatted = String(SHOTS.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      aria-labelledby="gallery-title"
      className={cn("gallery-section relative text-cream", entered && "is-entered")}
      data-fallback="true"
    >
      <div ref={stageRef} className="gallery-carousel__stage">
        <div className="gallery-carousel__header">
          <div>
            <p className="section-eyebrow">Feito para compartilhar</p>
            <WordReveal
              id="gallery-title"
              text="Direto da chapa"
              className="section-title section-title--light"
            />
          </div>
          <p aria-hidden="true" className="gallery-carousel__cue">
            <span className="gallery-carousel__cue-scroll">
              <span className="gallery-carousel__cue-arrow">←</span> Continue rolando para explorar
            </span>
            <span className="gallery-carousel__cue-swipe">
              Deslize para o lado para explorar <span className="gallery-carousel__cue-arrow">→</span>
            </span>
          </p>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-label="Fotos dos hambúrgueres direto da chapa"
          tabIndex={0}
          className="gallery-carousel__track"
        >
          {SHOTS.map((s, index) => (
            <div
              key={s.photo}
              className={`gallery-tile gallery-card ${VARIANT_CLASS[s.variant]}`}
            >
              <figure className="gallery-card__frame relative m-0 h-full w-full overflow-hidden">
                <div className="gallery-tile__parallax">
                  <Photo
                    name={s.photo}
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 52vw, 480px"
                    quality={90}
                  />
                </div>
                <span aria-hidden="true" className="gallery-card__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {s.tag && (
                  <span className="gallery-tile__tag absolute bottom-3.5 left-3.5 px-3.5 py-1.5 font-display text-lg">
                    {s.tag}
                  </span>
                )}
              </figure>
            </div>
          ))}
        </div>

        <div className="gallery-carousel__footer">
          <div className="gallery-carousel__count" aria-hidden="true">
            <span ref={currentCountRef}>01</span>
            <span className="gallery-carousel__count-sep">/</span>
            <span>{totalFormatted}</span>
          </div>
          <div
            ref={progressRef}
            className="gallery-carousel__progress-track"
            role="progressbar"
            aria-label="Progresso da galeria Direto da chapa"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <span className="gallery-carousel__progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
