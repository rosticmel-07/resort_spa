"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const START = { index: 0, atStart: true, atEnd: false };

/**
 * For a horizontal scroll-snap track (cards may differ in width). Returns a ref for the track,
 * the index of the card snapped into view, whether the track is at its start or end
 * (both are true when everything fits), and a function that moves by a screenful.
 */
export function useSlider<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState(START);

  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    const measure = () => {
      const cards = [...el.children] as HTMLElement[];
      if (!cards.length) return;
      const max = el.scrollWidth - el.clientWidth;
      const atStart = el.scrollLeft <= 2;
      const atEnd = el.scrollLeft >= max - 2;
      // The last card cannot reach the left edge, so the end of the track counts as the last card.
      let index = cards.length - 1;
      if (!atEnd || atStart) {
        const x = el.scrollLeft + cards[0].offsetLeft;
        const distance = cards.map((c) => Math.abs(c.offsetLeft - x));
        index = distance.indexOf(Math.min(...distance));
      }
      setState((s) => (s.index === index && s.atStart === atStart && s.atEnd === atEnd ? s : { index, atStart, atEnd }));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      ro.disconnect();
    };
  }, []);

  const move = useCallback((dir: 1 | -1) => {
    const el = ref.current!;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: smooth ? "smooth" : "auto" });
  }, []);

  return [ref, state.index, state, move] as const;
}
