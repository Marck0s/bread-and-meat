"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { RatingStars } from "@/components/ui/RatingStars";
import { WordReveal } from "@/components/ui/WordReveal";
import { REVIEWS, type Review } from "@/data/reviews";
import { GOOGLE_REVIEW_URL } from "@/lib/config";
import { cn } from "@/lib/cn";

function ReviewCard({ r }: { r: Review }) {
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();
  const canExpand = r.text.length > r.highlight.length + 55;

  return (
    <article
      className={cn(
        "rev-card flex w-[clamp(300px,31vw,420px)] flex-none snap-start flex-col gap-3 border-[3px] border-mustard bg-cream p-6 text-ink shadow-[8px_8px_0_#B3261E] transition-transform duration-500 hover:-translate-y-1.5",
        expanded && "is-expanded",
      )}
    >
      <header className="flex items-center gap-3">
        <div
          className="grid h-11 w-11 flex-none place-items-center rounded-full bg-brand font-display text-[20px] text-cream"
          aria-hidden="true"
        >
          {r.name[0]}
        </div>
        <div className="min-w-0">
          <b className="block truncate text-[17px] leading-snug">{r.name}</b>
          <small className="block truncate opacity-75">{r.profile}</small>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[15px]">
        <span className="tracking-[2px] text-[#F6C445]" aria-label={`${r.stars} de 5 estrelas`}>
          {"★".repeat(r.stars)}
        </span>
        <span className="rev-card__meta text-xs">{r.when}</span>
        <span className="rev-card__meta text-xs" aria-hidden="true">·</span>
        <span className="rev-card__meta text-xs">{r.meal}</span>
      </div>

      <div
        id={bodyId}
        className="rev-card__body"
        {...(expanded ? { "data-lenis-prevent": "" } : {})}
      >
        {!expanded ? (
          <>
            <blockquote className="rev-card__highlight">
              “{r.highlight}”
            </blockquote>
            <p className="rev-card__excerpt">{r.text}</p>
          </>
        ) : (
          <p className="rev-card__full">{r.text}</p>
        )}
      </div>

      {canExpand && (
        <button
          type="button"
          className="rev-card__toggle"
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? "Ver resumo" : "Ler avaliação completa"}
        </button>
      )}

      <ul className="mt-auto flex list-none flex-wrap gap-1.5 border-t border-dotted border-cream/25 p-0 pt-3">
        {r.tags.slice(0, 4).map((t) => (
          <li key={t} className="bg-mustard px-2.5 py-1 text-xs font-semibold">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * Galeria horizontal controlada pela rolagem: o painel fica `sticky` enquanto a fita
 * é deslocada com translate3d proporcionalmente ao progresso. O percurso é calculado
 * pela largura real da fita. Em telas pequenas, com poucas avaliações ou com
 * "reduzir movimento", vira uma fita rolável por gesto.
 */
export function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const fita = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = track.current, p = palco.current, f = fita.current, b = bar.current;
    if (!t || !p || !f || !b) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let sticky = false, travel = 0, raf = 0, listening = false;

    const update = () => {
      raf = 0;
      if (!sticky) return;
      const prog = Math.min(1, Math.max(0, -t.getBoundingClientRect().top / Math.max(1, travel)));
      f.style.transform = `translate3d(${-prog * travel}px,0,0)`;
      b.style.transform = `scaleX(${prog})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const layout = () => {
      sticky = REVIEWS.length >= 3 && !mq.matches && innerWidth > 760;
      t.classList.toggle("is-sticky", sticky);
      if (!sticky) { t.style.height = ""; f.style.transform = ""; return; }
      const pad = parseFloat(getComputedStyle(f).paddingRight) || 0;
      travel = Math.max(0, f.scrollWidth - p.clientWidth + pad);
      t.style.height = `${p.offsetHeight + travel}px`;
      update();
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !listening) { addEventListener("scroll", onScroll, { passive: true }); listening = true; update(); }
      else if (!e.isIntersecting && listening) { removeEventListener("scroll", onScroll); listening = false; }
    }, { rootMargin: "200px" });
    io.observe(t);
    const ro = new ResizeObserver(layout);
    ro.observe(p);
    addEventListener("resize", layout);
    layout();

    return () => {
      io.disconnect(); ro.disconnect();
      removeEventListener("scroll", onScroll); removeEventListener("resize", layout);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="avaliacoes" className="reviews-section text-cream">
      <div ref={track} className="rev-track">
        <div ref={palco} className="rev-palco">
          <div className="px-4 sm:px-14">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div>
                <p className="section-eyebrow">A casa é feita de encontros</p>
                <WordReveal text="Quem prova, recomenda." className="section-title section-title--light" />
                <p className="mt-3 max-w-[46ch] opacity-85">Experiências reais de quem já sentou à mesa com a gente.</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:ml-auto lg:justify-end">
                <div className="flex items-center gap-3">
                  <p className="sr-only">Nota 4,8 de 5 estrelas no Google, com mais de 15 mil avaliações.</p>
                  <span aria-hidden="true">
                    <CountUp to={4.8} decimals={1} className="font-display text-4xl leading-none text-mustard tabular-nums" />
                  </span>
                  <div aria-hidden="true">
                    <RatingStars className="block text-lg leading-none text-mustard" />
                    <span className="mt-1 block text-sm opacity-85">
                      <CountUp to={15} prefix="+" suffix=" mil" duration={1900} /> avaliações no Google
                    </span>
                  </div>
                </div>
                <Button href={GOOGLE_REVIEW_URL} variant="yellow" small>
                  Já provou? Avalie sua experiência!
                </Button>
              </div>
            </div>
            <p aria-hidden="true" className="mt-3.5 text-[14px] font-semibold text-mustard">
              <span className="hint-dk">Continue rolando para ver mais</span>
              <span className="hint-mb">Deslize para o lado para ver mais</span> →
            </p>
          </div>
          <div ref={fita} className={`rev-fita ${REVIEWS.length < 3 ? "justify-center" : ""}`}>
            {REVIEWS.map((r) => <ReviewCard key={r.name} r={r} />)}
          </div>
          <i ref={bar} aria-hidden="true" className="rev-bar mx-4 block h-1 origin-left scale-x-0 bg-mustard sm:mx-14" />
        </div>
      </div>
    </section>
  );
}
