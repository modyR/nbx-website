"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseAutoScrollOptions {
  /** Milliseconds between each auto-scroll step (default 3000) */
  interval?: number;
  /** Milliseconds to pause after user interaction before resuming (default 5000) */
  resumeDelay?: number;
  /** Only run when this media query matches, e.g. "(max-width: 767px)" */
  mediaQuery?: string;
}

export function useAutoScroll<T extends HTMLElement>({
  interval = 3000,
  resumeDelay = 5000,
  mediaQuery = "(max-width: 767px)",
}: UseAutoScrollOptions = {}) {
  const ref = useRef<T>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const pause = useCallback(() => {
    paused.current = true;
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      paused.current = false;
    }, resumeDelay);
  }, [resumeDelay]);

  useEffect(() => {
    const mq = window.matchMedia(mediaQuery);
    if (!mq.matches) return;

    const el = ref.current;
    if (!el) return;

    const scrollNext = () => {
      if (paused.current || !el) return;

      const { scrollLeft, scrollWidth, clientWidth } = el;
      const atEnd = scrollLeft + clientWidth >= scrollWidth - 4;

      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const cards = el.children;
        if (!cards.length) return;
        const cardWidth = (cards[0] as HTMLElement).offsetWidth;
        const gap = parseFloat(getComputedStyle(el).gap) || 0;
        el.scrollBy({ left: cardWidth + gap, behavior: "smooth" });
      }
    };

    const id = setInterval(scrollNext, interval);

    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("pointerdown", pause);

    const handleMqChange = (e: MediaQueryListEvent) => {
      if (!e.matches) clearInterval(id);
    };
    mq.addEventListener("change", handleMqChange);

    return () => {
      clearInterval(id);
      clearTimeout(resumeTimer.current);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("pointerdown", pause);
      mq.removeEventListener("change", handleMqChange);
    };
  }, [interval, mediaQuery, pause]);

  return ref;
}
