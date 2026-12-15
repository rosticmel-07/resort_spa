"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useI18n, formatPrice } from "@/i18n/client";
import { roomBySlug, type RoomSlug } from "@/data/rooms";
import styles from "./HouseHero.module.css";

export default function HouseHero({ slug }: { slug: RoomSlug }) {
  const { t, locale } = useI18n();
  const room = roomBySlug(slug)!;
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(q(`.${styles.photo}`), { scale: 1.2, duration: 2.2 })
        .from(q(`.${styles.media}`), { clipPath: "inset(12% 8% 0% 8%)", duration: 1.6 }, 0)
        .from(q("[data-line]"), { yPercent: 110, duration: 1.3, stagger: 0.08 }, 0.35)
        .from(q("[data-fade]"), { autoAlpha: 0, y: 20, duration: 1, stagger: 0.06 }, 0.6);

      gsap.to(q(`.${styles.photo}`), {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const facts = [
    { label: t.room.facts.guests, value: String(room.guests) },
    { label: t.room.facts.bedrooms, value: String(room.bedrooms) },
    ...(room.building ? [{ label: t.room.facts.building, value: `№${room.building}` }] : []),
    { label: t.room.facts.price, value: `${t.rooms.from} ${formatPrice(room.priceWeekday, locale)} ${t.currency}` },
  ];

  return (
    <section ref={root} className={styles.hero}>
      <div className={styles.media}>
        <Image className={styles.photo} src={room.cover} alt="" fill preload placeholder="blur" sizes="100vw" />
        <div className={styles.shade} />
      </div>

      <div className={`container ${styles.content}`}>
        <Link href={`/${locale}/rooms`} className={styles.back} data-fade>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {t.room.back}
        </Link>

        <h1 className={styles.name}>
          <span className={styles.line}>
            <span data-line>{room.name[locale]}</span>
          </span>
        </h1>
        <p className={styles.tagline} data-fade>
          {room.tagline[locale]}
        </p>

        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={styles.fact} data-fade>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
