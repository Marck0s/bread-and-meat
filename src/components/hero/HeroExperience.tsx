"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { IFOOD_URL, MENU_URL } from "@/lib/config";

interface LayerRefs {
  table: HTMLImageElement | null;
  plate: HTMLImageElement | null;
  burger: HTMLImageElement | null;
  burgerName: HTMLSpanElement | null;
  seal: HTMLImageElement | null;
  lamp: HTMLImageElement | null;
  steam: HTMLElement | null;
}

export function HeroExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLImageElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const burgerRef = useRef<HTMLImageElement>(null);
  const burgerNameRef = useRef<HTMLSpanElement>(null);
  const sealRef = useRef<HTMLImageElement>(null);
  const lampRef = useRef<HTMLImageElement>(null);
  const steamRef = useRef<HTMLDivElement>(null);
  const introSceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const firstMenuBurger = document.querySelector<HTMLImageElement>(
      ".menu-showcase__hero-image",
    );
    const copy = stage.querySelector<HTMLElement>(".hero__copy");
    const eyebrow = stage.querySelector<HTMLElement>(".hero__eyebrow");
    const background = stage.querySelector<HTMLImageElement>(".hero__background");
    const lighting = stage.querySelector<HTMLElement>(".hero__light");
    const vignette = stage.querySelector<HTMLElement>(".hero__vignette");
    const footer = stage.querySelector<HTMLElement>(".hero__footer");

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      stage.dataset.reduced = "true";
      stage.dataset.ready = "true";
      section.dataset.fallback = "false";
      return;
    }

    let disposed = false;
    let cleanupGsap: (() => void) | null = null;

    void import("@/lib/gsap-scroll")
      .then(async ({ loadGsapScroll }) => {
        if (disposed) return;
        const { gsap, ScrollTrigger } = await loadGsapScroll();
        if (disposed) return;

        const layers: LayerRefs = {
          table: tableRef.current,
          plate: plateRef.current,
          burger: burgerRef.current,
          burgerName: burgerNameRef.current,
          seal: sealRef.current,
          lamp: lampRef.current,
          steam: steamRef.current,
        };

        const progressFill = stage.querySelector<HTMLElement>(".hero__progress-fill");
        const scrollCue = stage.querySelector<HTMLElement>(".hero__scroll-cue");
        const mm = gsap.matchMedia();

        mm.add(
          {
            desktop: "(min-width: 1024px)",
            mobile: "(max-width: 1023px)",
            coarse: "(pointer: coarse)",
          },
          (ctx) => {
            const { desktop, coarse } = ctx.conditions ?? {};

            if (desktop) {
              gsap.set(stage, {
                "--hero-shadow-opacity": 0,
                "--hero-shadow-x": "0px",
                "--hero-shadow-y": "10px",
                "--hero-shadow-scale": 0.72,
                "--hero-shadow-blur": "16px",
              });
            }

            gsap.set(
              [layers.table, layers.plate, layers.burger, layers.seal, layers.lamp, layers.steam],
              desktop
                ? { opacity: 0, transformPerspective: 1200, force3D: true }
                : { opacity: 0, force3D: true },
            );
            gsap.set(layers.burgerName, { opacity: 0, x: desktop ? -120 : -56, force3D: true });
            gsap.set(layers.table, { yPercent: 18, scale: 1.05, transformOrigin: "50% 100%" });
            gsap.set(layers.plate, { xPercent: 55, yPercent: 8, scale: 0.86, rotate: 5 });
            gsap.set(layers.burger, { xPercent: -85, yPercent: 10, scale: 0.8, rotate: -8, transformOrigin: "50% 58%" });
            gsap.set(layers.seal, { scale: 0.42, rotate: 22 });
            gsap.set(layers.lamp, { yPercent: -20, scale: 0.88 });
            const introScene = introSceneRef.current;

            if (copy) gsap.set(copy, { y: 0, autoAlpha: 1 });
            if (eyebrow) gsap.set(eyebrow, { y: 0, autoAlpha: 1 });
            if (introScene) gsap.set(introScene, { autoAlpha: 1, scale: 1, force3D: true });
            if (progressFill) {
              gsap.set(progressFill, desktop ? { scaleY: 0, scaleX: 1 } : { scaleX: 0, scaleY: 1 });
            }
            if (scrollCue) gsap.set(scrollCue, { opacity: 1 });
            gsap.set([background, lighting, vignette, footer], { autoAlpha: 1 });
            if (firstMenuBurger) gsap.set(firstMenuBurger, { opacity: 0 });

            let lastPointerNone = false;
            let lastCopyInert = false;

            const timeline = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: coarse ? true : 0.14,
                invalidateOnRefresh: true,
                onUpdate: (trigger: InstanceType<typeof ScrollTrigger>) => {
                  const pointerNone = trigger.progress >= 0.99;
                  if (pointerNone !== lastPointerNone) {
                    lastPointerNone = pointerNone;
                    stage.style.pointerEvents = pointerNone ? "none" : "";
                  }
                  const copyInert = trigger.progress >= 0.24;
                  if (copy && copyInert !== lastCopyInert) {
                    lastCopyInert = copyInert;
                    copy.inert = copyInert;
                  }
                },
              },
            });

            if (progressFill) {
              timeline.to(
                progressFill,
                desktop ? { scaleY: 1, duration: 1, ease: "none" } : { scaleX: 1, duration: 1, ease: "none" },
                0,
              );
            }
            if (scrollCue) {
              timeline.to(scrollCue, { opacity: 0, duration: 0.1, ease: "none" }, 0);
            }

            timeline
              .to(eyebrow, { autoAlpha: 0, y: -14, duration: 0.08 }, 0.03)
              .to(copy, { autoAlpha: 0, y: -36, duration: 0.12 }, 0.04)
              .to(introScene, { autoAlpha: 0, scale: desktop ? 1.15 : 1.06, duration: 0.16, ease: "power2.inOut" }, 0.02)
              .to(layers.table, { opacity: 1, yPercent: 0, scale: 1, duration: 0.12 }, 0.04)
              .to(layers.plate, { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, rotate: 0, duration: 0.14 }, 0.14)
              .to(layers.burger, { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, rotate: 0, duration: 0.16 }, 0.25)
              .to(layers.burgerName, { opacity: 1, x: 0, duration: 0.16 }, 0.25)
              .to(layers.seal, { opacity: 1, scale: 1, rotate: 0, duration: 0.1 }, 0.46)
              .to(layers.lamp, { opacity: 1, yPercent: 0, scale: 1, duration: 0.1 }, 0.51)
              .to(layers.steam, { opacity: desktop ? 0.82 : 0.48, duration: 0.22 }, 0.42);

            if (desktop) {
              timeline.to(stage, {
                "--hero-shadow-opacity": 0.68,
                "--hero-shadow-x": "-8px",
                "--hero-shadow-y": "13px",
                "--hero-shadow-scale": 1,
                "--hero-shadow-blur": "18px",
                duration: 0.18,
              }, 0.25);
            }

            // Keep the assembled composition briefly before the next section arrives.
            timeline
              .to(layers.burger, { yPercent: -1.5, rotate: 0.4, duration: 0.08 }, 0.57)
              .to(layers.plate, { yPercent: 1.2, duration: 0.08 }, 0.57)
              .to(layers.seal, { yPercent: -2, rotate: 2, duration: 0.08 }, 0.57)
              .to(layers.lamp, { yPercent: -19, duration: 0.08 }, 0.57);

            if (desktop) {
              timeline.to(stage, {
                "--hero-shadow-x": "10px",
                "--hero-shadow-y": "16px",
                "--hero-shadow-blur": "20px",
                "--hero-shadow-opacity": 0.58,
                duration: 0.12,
              }, 0.57);
            }

            // The next section rises over the hero; the burger is the only layer retained.
            timeline
              .to(footer, { autoAlpha: 0, duration: 0.06 }, 0.64)
              .to(layers.table, { opacity: 0, yPercent: 14, scale: 0.94, duration: 0.07 }, 0.65)
              .to(layers.plate, { opacity: 0, yPercent: 18, rotate: 3, duration: 0.07 }, 0.70)
              .to(layers.burgerName, { opacity: 0, x: -60, duration: 0.07 }, 0.70)
              .to(layers.seal, { opacity: 0, scale: 0.54, rotate: 18, duration: 0.07 }, 0.70)
              .to(layers.lamp, { opacity: 0, yPercent: -28, scale: 0.82, duration: 0.07 }, 0.70)
              .to(layers.steam, { opacity: 0, yPercent: -35, scale: 0.7, duration: 0.07 }, 0.70)
              .to(background, { autoAlpha: 0, duration: 0.32 }, 0.65)
              .to(lighting, { autoAlpha: 0, duration: 0.2 }, 0.65)
              .to(vignette, { autoAlpha: 0, duration: 0.2 }, 0.65);

            if (desktop) {
              timeline.to(stage, {
                "--hero-shadow-opacity": 0,
                "--hero-shadow-scale": 0.58,
                "--hero-shadow-y": "22px",
                duration: 0.07,
              }, 0.70);
            }

            timeline
              .to(layers.burger, { yPercent: 0, rotate: 0, duration: 0.1 }, 0.86)
              .set(firstMenuBurger, { opacity: 1 }, 0.98)
              .set(layers.burger, { opacity: 0 }, 0.98)
              .to({}, { duration: 0.02 }, 0.98);

            return () => {
              stage.style.pointerEvents = "";
              if (copy) copy.inert = false;
            };
          },
        );

        ScrollTrigger.refresh();
        stage.dataset.ready = "true";

        cleanupGsap = () => {
          mm.revert();
          stage.style.pointerEvents = "";
        };
      })
      .catch(() => {
        if (!disposed) {
          section.dataset.fallback = "true";
          stage.dataset.ready = "true";
        }
      });

    return () => {
      disposed = true;
      cleanupGsap?.();
    };
  }, []);

  return (
    <section id="inicio" ref={sectionRef} className="hero hero--layered" aria-labelledby="hero-title">
      <div className="hero__stage" ref={stageRef}>
        <img className="hero__background" src="/hero-img/background.webp" alt="" aria-hidden="true" decoding="async" />
        <div ref={introSceneRef} className="hero__intro-scene" aria-hidden="true">
          <img className="hero__intro-bg" src="/images/ambiente.jpg" alt="" fetchPriority="high" />
          <div className="hero__intro-scrim" />
        </div>

        <div className="hero__art" aria-hidden="true">
          <img ref={lampRef} className="hero__lamp" src="/hero-img/lamp.webp" alt="" decoding="async" />
          <img ref={tableRef} className="hero__table" src="/hero-img/table.webp" alt="" decoding="async" />
          <div className="hero__plate-anchor">
            <img ref={plateRef} className="hero__plate" src="/hero-img/plate.webp" alt="" decoding="async" />
          </div>
          <div className="hero__burger-anchor">
            <span className="hero__burger-name" aria-hidden="true">
              <span ref={burgerNameRef} className="hero__burger-name-content">
                <span className="hero__burger-name-chimi">CHIMI</span>
                <span className="hero__burger-name-bacon">BACON</span>
              </span>
            </span>
            <img ref={burgerRef} className="hero__burger" src="/hero-img/burguer.webp" alt="" decoding="async" />
            <div ref={steamRef} className="hero__steam" aria-hidden="true">
              <svg className="hero__steam-defs" width="0" height="0" focusable="false">
                <defs>
                  <radialGradient id="hero-steam-grad" cx="50%" cy="52%" r="50%">
                    <stop offset="0%" stopColor="#fff9ee" stopOpacity="0.88" />
                    <stop offset="45%" stopColor="#fff4e0" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#fff4e0" stopOpacity="0" />
                  </radialGradient>
                  <filter id="hero-steam-noise-a" x="-45%" y="-45%" width="190%" height="190%" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.02 0.032" numOctaves="3" seed="3" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="34" xChannelSelector="R" yChannelSelector="G" result="warped" />
                    <feGaussianBlur in="warped" stdDeviation="7.5" />
                  </filter>
                  <filter id="hero-steam-noise-b" x="-45%" y="-45%" width="190%" height="190%" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.024 0.028" numOctaves="3" seed="11" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" result="warped" />
                    <feGaussianBlur in="warped" stdDeviation="8.5" />
                  </filter>
                  <filter id="hero-steam-noise-c" x="-45%" y="-45%" width="190%" height="190%" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.018 0.036" numOctaves="3" seed="19" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" result="warped" />
                    <feGaussianBlur in="warped" stdDeviation="6.5" />
                  </filter>
                </defs>
              </svg>

              <div className="hero__steam-wisp hero__steam-wisp--1">
                <svg viewBox="0 0 180 240" focusable="false">
                  <g filter="url(#hero-steam-noise-a)">
                    <ellipse cx="92" cy="148" rx="34" ry="64" fill="url(#hero-steam-grad)" />
                    <ellipse cx="78" cy="96" rx="28" ry="52" fill="url(#hero-steam-grad)" opacity="0.72" />
                  </g>
                </svg>
              </div>
              <div className="hero__steam-wisp hero__steam-wisp--2">
                <svg viewBox="0 0 180 240" focusable="false">
                  <g filter="url(#hero-steam-noise-b)">
                    <ellipse cx="88" cy="142" rx="40" ry="70" fill="url(#hero-steam-grad)" />
                    <ellipse cx="104" cy="90" rx="30" ry="54" fill="url(#hero-steam-grad)" opacity="0.68" />
                  </g>
                </svg>
              </div>
              <div className="hero__steam-wisp hero__steam-wisp--3">
                <svg viewBox="0 0 180 240" focusable="false">
                  <g filter="url(#hero-steam-noise-c)">
                    <ellipse cx="90" cy="150" rx="30" ry="62" fill="url(#hero-steam-grad)" />
                    <ellipse cx="82" cy="98" rx="24" ry="48" fill="url(#hero-steam-grad)" opacity="0.78" />
                  </g>
                </svg>
              </div>
              <div className="hero__steam-wisp hero__steam-wisp--4">
                <svg viewBox="0 0 180 240" focusable="false">
                  <g filter="url(#hero-steam-noise-a)">
                    <ellipse cx="94" cy="140" rx="38" ry="68" fill="url(#hero-steam-grad)" />
                    <ellipse cx="84" cy="86" rx="28" ry="50" fill="url(#hero-steam-grad)" opacity="0.65" />
                  </g>
                </svg>
              </div>
              <div className="hero__steam-wisp hero__steam-wisp--5">
                <svg viewBox="0 0 180 240" focusable="false">
                  <g filter="url(#hero-steam-noise-b)">
                    <ellipse cx="86" cy="152" rx="32" ry="60" fill="url(#hero-steam-grad)" />
                    <ellipse cx="100" cy="102" rx="26" ry="46" fill="url(#hero-steam-grad)" opacity="0.7" />
                  </g>
                </svg>
              </div>
              <div className="hero__steam-wisp hero__steam-wisp--6">
                <svg viewBox="0 0 180 240" focusable="false">
                  <g filter="url(#hero-steam-noise-c)">
                    <ellipse cx="92" cy="144" rx="36" ry="66" fill="url(#hero-steam-grad)" />
                    <ellipse cx="80" cy="92" rx="26" ry="48" fill="url(#hero-steam-grad)" opacity="0.6" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <img ref={sealRef} className="hero__seal" src="/hero-img/selo.webp" alt="" decoding="async" />
        </div>

        <div className="hero__light" aria-hidden="true" />
        <div className="hero__vignette" aria-hidden="true" />

        <div className="hero__content">
          <p className="hero__eyebrow">
            <span>Pão com Carne</span>
            <span className="hero__dot" aria-hidden="true">·</span>
            <span>Itaim Bibi</span>
          </p>

          <div className="hero__copy">
            <p className="hero__kicker">Receita de família · São Paulo</p>
            <h1 id="hero-title" className="hero__title">
              Sabor de família.
              <span className="hero__title-accent">Sem frescura.</span>
            </h1>
            <p className="hero__lede">
              Pão, carne e bons encontros. Da portinha na Bandeira Paulista direto para a sua mesa.
            </p>
            <div className="hero__actions">
              <Button href={MENU_URL}>Conheça o cardápio</Button>
              <Button href={IFOOD_URL} variant="dark">Peça no iFood</Button>
            </div>
            <ul className="hero__meta" aria-label="Destaques da casa">
              <li>Bandeira Paulista, 478</li>
              <li>Blend 180g na chapa</li>
              <li>Chimichurri da casa</li>
            </ul>
          </div>

          <div className="hero__footer">
            <div className="hero__scroll-cue" aria-hidden="true">
              <span className="hero__scroll-line" />
              <span>Role para sentar à mesa</span>
            </div>
            <div
              className="hero__progress"
              role="progressbar"
              aria-label="Progresso da animação"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
            >
              <span className="hero__progress-track" aria-hidden="true">
                <span className="hero__progress-fill" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
