"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { findItem } from "@/data/menu";
import { MENU_URL } from "@/lib/config";
import { IMG } from "@/lib/images";

const SHOWCASE_NAMES = [
  "Chimibacon",
  "Fake Smash",
  "Meu Mano Chimichurri",
  "Quarteirola",
] as const;

const SHOWCASE_ITEMS = SHOWCASE_NAMES.map((name) => {
  const item = findItem(name);
  const photo = item?.photo;
  if (!item || !photo) {
    throw new Error(`Missing photo for menu showcase item "${name}".`);
  }
  return { ...item, photo };
});

export function MenuShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    const progressFill = progressFillRef.current;
    if (!section || !pin || !track || !progress || !progressFill) return;

    const slides = Array.from(
      track.querySelectorAll<HTMLElement>(".menu-showcase__slide"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      section.dataset.fallback = "true";
      return;
    }

    let disposed = false;
    let cleanupGsap: (() => void) | null = null;

    void import("@/lib/gsap-scroll")
      .then(async ({ loadGsapScroll }) => {
        if (disposed) return;
        const { gsap, ScrollTrigger } = await loadGsapScroll();
        if (disposed) return;

        const isCoarse = window.matchMedia("(pointer: coarse)").matches;

        section.style.setProperty("--menu-slide-count", String(slides.length));
        const updateSlideWidth = () => {
          section.style.setProperty("--menu-slide-width", `${section.clientWidth}px`);
        };
        updateSlideWidth();
        ScrollTrigger.addEventListener("refreshInit", updateSlideWidth);
        delete section.dataset.fallback;
        section.dataset.ready = "true";

        let lastActiveIndex = -1;
        let lastRoundedPct = -1;

        const syncProgress = (value: number) => {
          const clamped = Math.min(1, Math.max(0, value));
          gsap.set(progressFill, { scaleX: clamped });

          const roundedPct = Math.round(clamped * 100);
          if (roundedPct !== lastRoundedPct) {
            lastRoundedPct = roundedPct;
            progress.setAttribute("aria-valuenow", String(roundedPct));
          }

          const activeIndex = Math.round(clamped * (slides.length - 1));
          if (activeIndex !== lastActiveIndex) {
            lastActiveIndex = activeIndex;
            slides.forEach((slide, index) => {
              const active = index === activeIndex;
              slide.inert = !active;
              if (active) {
                slide.removeAttribute("aria-hidden");
              } else {
                slide.setAttribute("aria-hidden", "true");
              }
            });
          }
        };

        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - section.clientWidth),
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: () => `top top-=${Math.round(pin.clientHeight * 0.3)}`,
            end: "bottom bottom",
            scrub: isCoarse ? true : 0.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              syncProgress(self.progress);
            },
          },
        });

        syncProgress(0);
        ScrollTrigger.refresh();
        cleanupGsap = () => {
          ScrollTrigger.removeEventListener("refreshInit", updateSlideWidth);
          tween.scrollTrigger?.kill();
          tween.kill();
          slides.forEach((slide) => {
            slide.inert = false;
            slide.removeAttribute("aria-hidden");
          });
        };
      })
      .catch((error: unknown) => {
        if (!disposed) {
          console.error("Could not initialize the menu showcase carousel.", error);
          section.dataset.fallback = "true";
        }
      });

    return () => {
      disposed = true;
      cleanupGsap?.();
    };
  }, []);

  return (
    <section
      id="destaques"
      ref={sectionRef}
      className="menu-showcase"
      aria-label="Burgers favoritos da casa"
      data-fallback="true"
    >
      <div className="menu-showcase__pin" ref={pinRef}>
        <div className="menu-showcase__track" ref={trackRef}>
          {SHOWCASE_ITEMS.map((item, index) => (
            <article className="menu-showcase__slide" key={item.name}>
              <div className="menu-showcase__copy">
                <p className="menu-showcase__eyebrow">
                  Favoritos da casa <span>{String(index + 1).padStart(2, "0")} / {String(SHOWCASE_ITEMS.length).padStart(2, "0")}</span>
                </p>
                <h2>{item.name}</h2>
                <p className="menu-showcase__description">{item.description}</p>
                <div className="menu-showcase__cta-row">
                  <p className="menu-showcase__price">
                    R$ {item.price.toFixed(2).replace(".", ",")}
                  </p>
                  <Button href={MENU_URL}>Ver cardápio completo</Button>
                </div>
              </div>

              {index === 0 ? (
                <img
                  className="menu-showcase__burger-image menu-showcase__hero-image"
                  src="/hero-img/burguer.webp"
                  alt={item.name}
                  decoding="async"
                />
              ) : item.photo === "doubleFake" || item.photo === "meuMano" || item.photo === "quarteirola" ? (
                <img
                  className={
                    item.photo === "doubleFake"
                      ? "menu-showcase__burger-image menu-showcase__burger-image--fake-smash"
                      : "menu-showcase__burger-image"
                  }
                  src={IMG[item.photo].src}
                  alt={item.name}
                  decoding="async"
                />
              ) : (
                <div className="menu-showcase__photo" style={{ position: "absolute" }}>
                  <Photo
                    name={item.photo}
                    sizes="(max-width: 640px) 100vw, 55vw"
                    alt={item.name}
                    className="object-contain"
                  />
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="menu-showcase__progress">
          <span>Role para ver os favoritos</span>
          <div
            ref={progressRef}
            className="menu-showcase__progress-track"
            role="progressbar"
            aria-label="Progresso do carrossel de burgers"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <span ref={progressFillRef} className="menu-showcase__progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
