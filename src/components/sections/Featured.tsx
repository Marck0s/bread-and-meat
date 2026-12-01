"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SauceDrip } from "@/components/ui/SauceDrip";
import { WordReveal } from "@/components/ui/WordReveal";
import { MAPS_DIRECTIONS_URL } from "@/lib/config";
import { loadGsapScroll } from "@/lib/gsap-scroll";

const LEAD_REASON = {
  number: "01",
  title: "Uma história de família",
  text: "Receitas que vieram da família de Pedro Valsassina e seguem encontrando lugar à mesa.",
} as const;

const SECONDARY_REASONS = [
  {
    number: "02",
    title: "Sem frescura. Com qualidade.",
    text: "Pão, carne e boas combinações. O essencial bem-feito, do nosso jeito.",
  },
  {
    number: "03",
    title: "Um endereço para voltar",
    text: "Estamos na Rua Bandeira Paulista, 478, no Itaim Bibi. Venha conhecer a casa.",
  },
] as const;

export function Featured() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const photoLayer = photoLayerRef.current;
    if (!section || !photoLayer) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    void loadGsapScroll()
      .then(({ gsap }) => {
        if (cancelled) return;
        const mm = gsap.matchMedia();
        revert = () => mm.revert();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.fromTo(
            photoLayer,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: photoLayer.closest(".story-bento__lead"),
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      })
      .catch((error: unknown) => {
        if (!cancelled) console.error("Não foi possível iniciar o parallax da seção Feita para reunir.", error);
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-title"
      className="story-section story-section--welcome relative overflow-clip px-4 pb-20 pt-36 sm:px-10 md:pb-28 md:pt-44 lg:px-14"
    >
      <SauceDrip variant="tomato" />
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="story-intro">
          <div>
            <p className="section-eyebrow">Mais do que um hambúrguer</p>
            <WordReveal id="featured-title" text="Feita para reunir." className="section-title" />
          </div>
          <p className="story-intro__copy">
            Uma casa de família, bons encontros e comida feita para dar vontade de voltar.
          </p>
        </div>

        <div className="story-bento mt-10 grid gap-5 lg:mt-12 lg:grid-cols-[1.12fr_.88fr] lg:gap-6">
          <Reveal
            as="article"
            variant="mask"
            className="story-bento__lead group relative flex flex-col justify-between overflow-hidden p-6 sm:p-8"
          >
            <div className="story-bento__media relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-[12px] lg:aspect-[16/11]">
              <div ref={photoLayerRef} className="story-bento__media-parallax">
                <Photo
                  name="burgerNaMao"
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  quality={90}
                />
              </div>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <span className="story-value__number">{LEAD_REASON.number}</span>
                <span className="story-bento__eyebrow">Receita de família</span>
              </div>
              <h3 className="mt-5 text-[clamp(26px,2.8vw,38px)] leading-tight text-cream">
                {LEAD_REASON.title}
              </h3>
              <p className="mb-0 mt-3 max-w-[44ch] text-[15.5px] leading-relaxed text-cream/80">
                {LEAD_REASON.text}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:grid-rows-[1fr_1fr_auto] lg:gap-6">
            {SECONDARY_REASONS.map((reason, i) => (
              <Reveal
                key={reason.number}
                as="article"
                delay={(i + 1) * 110}
                className="story-value story-value--stacked group flex flex-col justify-between p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="story-value__number">{reason.number}</span>
                  <span aria-hidden="true" className="story-value__ghost">
                    {reason.number}
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="text-[clamp(22px,2.2vw,30px)] leading-tight text-ink">
                    {reason.title}
                  </h3>
                  <p className="mb-0 mt-2.5 text-[15px] leading-relaxed text-ink/80">
                    {reason.text}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={280} className="story-bento__actions flex flex-wrap gap-3 pt-1">
              <Button href="#historia" variant="dark">Conheça nossa história</Button>
              <Button href={MAPS_DIRECTIONS_URL}>Venha conhecer a casa</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
