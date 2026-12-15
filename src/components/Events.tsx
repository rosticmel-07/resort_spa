"use client";

import Image from "next/image";
import { useI18n } from "@/i18n/client";
import { photos } from "@/data/photos";
import Parallax from "./Parallax";
import styles from "./Events.module.css";

export default function Events() {
  const { t } = useI18n();
  const tel = `tel:${t.footer.phone.replace(/\s/g, "")}`;

  return (
    <section id="events" className={styles.section} aria-labelledby="events-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <h2 id="events-title" className="h2">
            {t.events.title}
          </h2>
          <p className={styles.lead}>{t.events.lead}</p>
          <dl className={styles.halls}>
            {t.events.halls.map((h) => (
              <div key={h.name}>
                <dt>{h.name}</dt>
                <dd>{h.value}</dd>
              </div>
            ))}
          </dl>
          <a href={tel} className="btn btn--light">
            {t.events.cta}
          </a>
        </div>

        <div className={styles.mosaic} aria-hidden="true">
          <Parallax className={styles.big} amount={10}>
            <Image src={photos.conferenceBig1} alt="" fill placeholder="blur" sizes="(min-width: 1200px) 40vw, 100vw" />
          </Parallax>
          <Parallax className={styles.small} amount={14}>
            <Image src={photos.banquetWhite} alt="" fill placeholder="blur" sizes="(min-width: 1200px) 20vw, 50vw" />
          </Parallax>
          <Parallax className={styles.small} amount={18}>
            <Image src={photos.conferenceTop} alt="" fill placeholder="blur" sizes="(min-width: 1200px) 20vw, 50vw" />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
