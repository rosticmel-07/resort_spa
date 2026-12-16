"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useI18n } from "@/i18n/client";
import { roomBySlug, type RoomSlug } from "@/data/rooms";
import { useSlider } from "../useSlider";
import styles from "./HouseGallery.module.css";

export default function HouseGallery({ slug }: { slug: RoomSlug }) {
  const { t, locale } = useI18n();
  const room = roomBySlug(slug)!;
  const images = room.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [track, slide, edge, move] = useSlider<HTMLDivElement>();
  const fits = edge.atStart && edge.atEnd;
  const swipeX = useRef<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const label = (i: number) => `${room.name[locale]}, ${t.room.photo} ${i + 1} / ${images.length}`;

  return (
    <section className={styles.section} aria-labelledby="gallery-title">
      <div className={`container ${styles.head}`}>
        <h2 id="gallery-title" className="h2">
          {t.room.gallery}
        </h2>
        {!fits && (
          <div className={styles.arrows}>
            <button type="button" onClick={() => move(-1)} disabled={edge.atStart} aria-label={t.room.prevPhoto}>
              <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button type="button" onClick={() => move(1)} disabled={edge.atEnd} aria-label={t.room.nextPhoto}>
              <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div ref={track} className={styles.track}>
        {images.map((src, i) => (
          <button
            key={src.src}
            type="button"
            className={styles.item}
            style={{ ["--ratio" as string]: src.width / src.height }}
            onClick={() => setOpen(i)}
            aria-label={label(i)}
          >
            <Image src={src} alt="" fill sizes="(min-width: 1200px) 440px, (min-width: 768px) 360px, 80vw" placeholder="blur" />
          </button>
        ))}
      </div>

      <div className="container">
        <p className={styles.meter} aria-hidden="true">
          {slide + 1} / {images.length}
          <i style={{ ["--p" as string]: (slide + 1) / images.length }} />
        </p>
      </div>

      {open !== null &&
        createPortal(
          <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={label(open)}
            onTouchStart={(e) => (swipeX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (swipeX.current === null) return;
              const dx = e.changedTouches[0].clientX - swipeX.current;
              swipeX.current = null;
              if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
            }}
          >
            <button type="button" className={styles.backdrop} onClick={close} aria-label={t.nav.close} />
            <div className={styles.stage}>
              <Image placeholder="blur" key={images[open].src} src={images[open]} alt="" fill sizes="100vw" className={styles.big} />
            </div>
            <div className={styles.controls}>
              <span className={styles.counter}>
                {open + 1} / {images.length}
              </span>
              <div className={styles.thumbs}>
                {images.map((src, i) => (
                  <button
                    key={src.src}
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={label(i)}
                    aria-current={i === open || undefined}
                  >
                    <Image src={src} alt="" fill sizes="64px" />
                  </button>
                ))}
              </div>
              <div className={styles.buttons}>
                <button type="button" onClick={() => step(-1)} aria-label={t.room.prevPhoto}>
                  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <button type="button" onClick={() => step(1)} aria-label={t.room.nextPhoto}>
                  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <button type="button" onClick={close} aria-label={t.nav.close} autoFocus>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M3 3l12 12M15 3 3 15" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
