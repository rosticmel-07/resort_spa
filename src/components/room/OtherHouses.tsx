"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n, formatPrice } from "@/i18n/client";
import { rooms, type RoomSlug } from "@/data/rooms";
import { useSlider } from "../useSlider";
import styles from "./OtherHouses.module.css";

export default function OtherHouses({ slug }: { slug: RoomSlug }) {
  const { t, locale } = useI18n();
  const current = rooms.find((h) => h.slug === slug)!;
  // The four categories closest in price, cheapest first.
  const others = rooms
    .filter((h) => h.slug !== slug)
    .sort((a, b) => Math.abs(a.priceWeekday - current.priceWeekday) - Math.abs(b.priceWeekday - current.priceWeekday))
    .slice(0, 4)
    .sort((a, b) => a.priceWeekday - b.priceWeekday);
  const [track, slide] = useSlider<HTMLDivElement>();

  return (
    <section className={styles.section} aria-labelledby="other-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="other-title" className="h2">
            {t.room.other}
          </h2>
          <Link href={`/${locale}/rooms`} className={styles.all}>
            {t.rooms.allCount(rooms.length)}
          </Link>
        </div>
        <div ref={track} className={styles.grid}>
          {others.map((h) => {
            const href = `/${locale}/rooms/${h.slug}`;
            return (
              <article key={h.slug} className={styles.card}>
                <Link href={href} className={styles.photo} tabIndex={-1} aria-hidden="true">
                  <Image placeholder="blur" src={h.cover} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" />
                </Link>
                <div className={styles.meta}>
                  <h3>
                    <Link href={href}>{h.name[locale]}</Link>
                  </h3>
                  <p>
                    {h.building ? `${t.rooms.building(h.building)}, ` : ""}
                    {t.rooms.guests(h.guests)}, {t.rooms.from} {formatPrice(h.priceWeekday, locale)} {t.currency}
                  </p>
                </div>
                <div className={styles.actions}>
                  <Link href={`${href}#booking`} className="btn" aria-label={`${t.rooms.book}: ${h.name[locale]}`}>
                    {t.rooms.book}
                  </Link>
                  <Link href={href} className="btn btn--ghost" aria-label={`${t.rooms.details}: ${h.name[locale]}`}>
                    {t.rooms.details}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className={styles.meter} aria-hidden="true">
          {slide + 1} / {others.length}
          <i style={{ ["--p" as string]: (slide + 1) / others.length }} />
        </p>
      </div>
    </section>
  );
}
