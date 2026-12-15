"use client";

import { useI18n, formatPrice } from "@/i18n/client";
import { roomBySlug, type RoomSlug } from "@/data/rooms";
import styles from "./HouseAbout.module.css";

export default function HouseAbout({ slug }: { slug: RoomSlug }) {
  const { t, locale } = useI18n();
  const room = roomBySlug(slug)!;

  return (
    <section className={styles.section} aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <h2 id="about-title" className={styles.label}>
          {t.room.about}
        </h2>
        <div className={styles.text}>
          {room.description.map((p, i) => (
            <p key={i} className={i === 0 ? styles.first : undefined}>
              {p[locale]}
            </p>
          ))}
        </div>

        <h2 className={styles.label}>{t.room.amenities}</h2>
        <div className={styles.side}>
          <ul className={styles.amenities}>
            {room.amenities.map((a) => (
              <li key={a.en}>{a[locale]}</li>
            ))}
          </ul>
          <dl className={styles.prices}>
            <div>
              <dt>{t.room.weekday}</dt>
              <dd>
                {formatPrice(room.priceWeekday, locale)} {t.currency}
              </dd>
            </div>
            <div>
              <dt>{t.room.weekend}</dt>
              <dd>
                {formatPrice(room.priceWeekend, locale)} {t.currency}
              </dd>
            </div>
          </dl>
          <p className={styles.times}>{t.room.checkTimes}</p>
        </div>
      </div>
    </section>
  );
}
