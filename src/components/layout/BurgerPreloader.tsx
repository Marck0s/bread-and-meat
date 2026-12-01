"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

let hasCompletedInitialPreload = false;

const MIN_VISIBLE_MS = 1050;
const MAX_WAIT_MS = 2600;
const EXIT_DURATION_MS = 620;

/**
 * Preloader de entrada com hambúrguer sendo montado camada por camada em CSS puro
 * (anima já no first paint, antes do JS). Só aparece na primeira carga, fora de
 * `prefers-reduced-motion: reduce`, e desmonta completamente após a cortina de saída.
 */
export function BurgerPreloader() {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">(() =>
    hasCompletedInitialPreload ? "done" : "loading",
  );

  useEffect(() => {
    if (hasCompletedInitialPreload) {
      setPhase("done");
      return;
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasCompletedInitialPreload = true;
      setPhase("done");
      return;
    }

    let cancelled = false;
    let exitTimer = 0;
    const mountedAt = performance.now();

    const triggerExit = () => {
      if (cancelled || hasCompletedInitialPreload) return;
      hasCompletedInitialPreload = true;
      setPhase("exiting");
      exitTimer = window.setTimeout(() => {
        if (!cancelled) setPhase("done");
      }, EXIT_DURATION_MS);
    };

    const waitForHeroImage = () =>
      new Promise<void>((resolve) => {
        const heroImg = document.querySelector<HTMLImageElement>(".hero__intro-bg");
        if (!heroImg || heroImg.complete) {
          resolve();
          return;
        }
        const done = () => {
          heroImg.removeEventListener("load", done);
          heroImg.removeEventListener("error", done);
          resolve();
        };
        heroImg.addEventListener("load", done, { once: true });
        heroImg.addEventListener("error", done, { once: true });
      });

    const waitForWindowLoad = () =>
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), { once: true });
          });

    const waitForFonts = () =>
      document.fonts?.ready ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    const maxCapTimer = window.setTimeout(triggerExit, MAX_WAIT_MS);

    void Promise.all([waitForHeroImage(), waitForFonts(), waitForWindowLoad()]).then(() => {
      if (cancelled) return;
      const elapsed = performance.now() - mountedAt;
      const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
      window.setTimeout(triggerExit, remaining);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(maxCapTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={cn("burger-preloader", phase === "exiting" && "is-exiting")}
      role="status"
      aria-live="polite"
      aria-label="Carregando Pão com Carne"
    >
      <div className="burger-preloader__inner">
        <div className="burger-preloader__stage" aria-hidden="true">
          <svg
            className="burger-preloader__svg"
            viewBox="0 0 220 190"
            fill="none"
            focusable="false"
          >
            {/* Sombra base */}
            <ellipse
              className="bp-layer bp-layer--shadow"
              cx="110"
              cy="168"
              rx="74"
              ry="10"
              fill="#0a0503"
              opacity="0.72"
            />

            {/* 1. Pão de baixo */}
            <g className="bp-layer bp-layer--bun-bottom">
              <path
                d="M44 138h132c0 16-14 25-34 25H78c-20 0-34-9-34-25Z"
                fill="#c96e1d"
              />
              <path
                d="M44 138h132v6H44v-6Z"
                fill="#e28d38"
              />
              <path
                d="M52 152c18 6 98 6 116 0"
                stroke="#9a4b0e"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.55"
              />
            </g>

            {/* 2. Carne 180g na chapa */}
            <g className="bp-layer bp-layer--patty">
              <rect x="38" y="114" width="144" height="27" rx="13" fill="#4a1d13" />
              <rect x="42" y="117" width="136" height="9" rx="4.5" fill="#63291b" opacity="0.75" />
              <path
                d="M56 128h14M88 131h18M124 127h20M156 132h10"
                stroke="#2c0f09"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>

            {/* 3. Cheddar derretido */}
            <g className="bp-layer bp-layer--cheese">
              <path
                d="M39 113h142c2 0 3 3 1 5l-13 10c-3 2-7 1-9-2l-4-6-18 16c-4 3-10 3-13-1l-10-12-16 14c-4 3-10 3-13-1l-12-13-13 9c-4 2-9 1-11-3l-12-11c-1-2 0-5 1-5Z"
                fill="#f6c445"
              />
              <path
                d="M48 116h124"
                stroke="#ffe184"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>

            {/* 4. Tomate, bacon e toque de chimichurri */}
            <g className="bp-layer bp-layer--toppings">
              <rect x="46" y="102" width="128" height="12" rx="6" fill="#b3261e" />
              <path
                d="M46 105c12-6 24 4 36-2s24 5 38-1 24 5 36-1 18 3 22 4"
                stroke="#4d7c3f"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="72" cy="107" r="2.2" fill="#f6c445" opacity="0.85" />
              <circle cx="114" cy="106" r="2.2" fill="#f6c445" opacity="0.85" />
              <circle cx="152" cy="107" r="2.2" fill="#f6c445" opacity="0.85" />
            </g>

            {/* 5. Pão de cima com gergelim */}
            <g className="bp-layer bp-layer--bun-top">
              <path
                d="M42 101c2-36 30-56 68-56s66 20 68 56H42Z"
                fill="#d47824"
              />
              <path
                d="M54 92c6-24 27-38 56-38 14 0 26 3 36 10"
                stroke="#eca04f"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.48"
              />
              <path d="M44 97h132" stroke="#9e4d0f" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
              {/* Sementes de gergelim */}
              <ellipse cx="80" cy="64" rx="4.2" ry="2.2" transform="rotate(-18 80 64)" fill="#f7f0e2" />
              <ellipse cx="104" cy="57" rx="4.2" ry="2.2" transform="rotate(8 104 57)" fill="#f7f0e2" />
              <ellipse cx="128" cy="61" rx="4.2" ry="2.2" transform="rotate(20 128 61)" fill="#f7f0e2" />
              <ellipse cx="92" cy="76" rx="4" ry="2" transform="rotate(-8 92 76)" fill="#f7f0e2" />
              <ellipse cx="118" cy="74" rx="4" ry="2" transform="rotate(14 118 74)" fill="#f7f0e2" />
              <ellipse cx="144" cy="76" rx="4" ry="2" transform="rotate(26 144 76)" fill="#f7f0e2" />
              <ellipse cx="68" cy="80" rx="3.8" ry="2" transform="rotate(-24 68 80)" fill="#24120f" opacity="0.7" />
              <ellipse cx="134" cy="83" rx="3.8" ry="2" transform="rotate(16 134 83)" fill="#24120f" opacity="0.7" />
            </g>

            {/* 6. Vapor subindo */}
            <g className="bp-steam">
              <path
                className="bp-steam__wisp bp-steam__wisp--1"
                d="M84 36c-5-8 5-14 0-22"
                stroke="#f7f0e2"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                className="bp-steam__wisp bp-steam__wisp--2"
                d="M110 32c-5-9 5-16 0-24"
                stroke="#f6c445"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                className="bp-steam__wisp bp-steam__wisp--3"
                d="M136 36c-5-8 5-14 0-22"
                stroke="#f7f0e2"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        <p className="burger-preloader__brand">
          Pão <i>com</i> Carne
        </p>
        <div className="burger-preloader__bar" aria-hidden="true">
          <span className="burger-preloader__bar-fill" />
        </div>
        <span className="burger-preloader__label">Montando na chapa…</span>
      </div>
    </div>
  );
}
