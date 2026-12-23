"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement effects for the home page:
 * - (scroll reveal is pure CSS now, see globals.css, so nothing can stay hidden)
 * - cursor spotlight on glass cards
 * - animated number-free, CSS-only otherwise. Respects reduced motion.
 */
export function HomeEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-page");
    if (!root) return;

    const cleanups: Array<() => void> = [];

    // Cursor spotlight on glass surfaces (fine pointers only)
    if (window.matchMedia("(hover: hover)").matches) {
      const onMove = (e: PointerEvent) => {
        const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(
          ".glass-card, .home-page .rounded-3xl, .home-page article",
        );
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      root.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => root.removeEventListener("pointermove", onMove));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
