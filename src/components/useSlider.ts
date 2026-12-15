"use client";

import { useEffect, useRef, useState } from "react";

/**
 * For a horizontal scroll-snap track: returns a ref for the track
 * and the index of the card that is currently snapped into view.
 */
export function useSlider<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    const measure = () => {
      const first = el.children[0] as HTMLElement | undefined;
      if (!first) return;
      const last = el.children.length - 1;
      const step = first.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
      // The last card cannot reach the left edge, so the end of the track counts as the last card.
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      setIndex(atEnd && el.scrollLeft > 0 ? last : Math.min(last, Math.round(el.scrollLeft / step)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return [ref, index] as const;
}
