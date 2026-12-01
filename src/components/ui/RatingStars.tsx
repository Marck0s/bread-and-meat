"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

/** Cinco estrelas que acendem uma a uma ao entrar na tela. */
export function RatingStars({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { threshold: 0.3 });
  return (
    <span ref={ref} aria-hidden="true" className={cn("rating-stars", seen && "is-in", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="rating-star" style={{ transitionDelay: `${300 + i * 110}ms` }}>★</span>
      ))}
    </span>
  );
}
