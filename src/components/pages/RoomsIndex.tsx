"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n, formatPrice } from "@/i18n/client";
import { rooms } from "@/data/rooms";
import styles from "./RoomsIndex.module.css";

const buildings = [0, 1, 2] as const;
const guestOptions = [0, 1, 2, 3, 4] as const;

/** Every room category, filtered by building and by how many guests it sleeps. */
export default function RoomsIndex() {
  const { t, locale } = useI18n();
  const [building, setBuilding] = useState<(typeof buildings)[number]>(0);
  const [guests, setGuests] = useState<(typeof guestOptions)[number]>(0);

  const list = rooms.filter(
    (r) => (building === 0 || r.building === building) && r.guests + r.extraBeds >= guests,
  );

  return (
    <section className={styles.section} aria-label={t.rooms.page.title}>
      <div className="container">
        <div className={styles.filters}>
          <div className={styles.group} role="group" aria-labelledby="f-building">
            <span id="f-building" className={styles.label}>
              {t.rooms.page.building}
            </span>
            {buildings.map((b) => (
              <button
                key={b}
                type="button"
                className={styles.chip}
                aria-pressed={building === b}
                onClick={() => setBuilding(b)}
              >
                {b === 0 ? t.rooms.page.any : `№${b}`}
              </button>
            ))}
          </div>
          <div className={styles.group} role="group" aria-labelledby="f-guests">
            <span id="f-guests" className={styles.label}>
              {t.rooms.page.guests}
            </span>
            {guestOptions.map((g) => (
              <button
                key={g}
                type="button"
                className={styles.chip}
                aria-pressed={guests === g}
                onClick={() => setGuests(g)}
              >
                {g === 0 ? t.rooms.page.any : t.rooms.page.guestsOpt(g)}
              </button>
            ))}
          </div>
          <p className={styles.found} aria-live="polite">
            {t.rooms.page.found(list.length)}
          </p>
        </div>

        {list.length === 0 && <p className={styles.empty}>{t.rooms.page.empty}</p>}

        <div className={styles.grid}>
          {list.map((r, i) => {
            const href = `/${locale}/rooms/${r.slug}`;
            return (
              <article key={r.slug} className={styles.card}>
                <Link href={href} className={styles.photo} tabIndex={-1} aria-hidden="true">
                  <Image
                    src={r.cover}
                    alt=""
                    fill
                    placeholder="blur"
                    loading={i < 3 ? "eager" : "lazy"}
                    sizes="(min-width: 1200px) 30vw, (min-width: 768px) 46vw, 92vw"
                  />
                  {r.building && <span className={styles.tag}>{t.rooms.building(r.building)}</span>}
                </Link>
                <div className={styles.meta}>
                  <h2 className={styles.name}>
                    <Link href={href}>{r.name[locale]}</Link>
                  </h2>
                  <p className={styles.tagline}>{r.tagline[locale]}</p>
                  <p className={styles.specs}>
                    {t.rooms.guests(r.guests + r.extraBeds)} · {t.rooms.bedrooms(r.bedrooms)}
                  </p>
                </div>
                <div className={styles.foot}>
                  <p className={styles.price}>
                    {t.rooms.from} <strong>{formatPrice(r.priceWeekday, locale)}</strong> {t.currency}
                  </p>
                  <div className={styles.actions}>
                    <Link href={`${href}#booking`} className="btn" aria-label={`${t.rooms.book}: ${r.name[locale]}`}>
                      {t.rooms.book}
                    </Link>
                    <Link href={href} className="btn btn--ghost" aria-label={`${t.rooms.details}: ${r.name[locale]}`}>
                      {t.rooms.details}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
