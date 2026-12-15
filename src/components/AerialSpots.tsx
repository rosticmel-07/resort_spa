"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { useI18n } from "@/i18n/client";
import { photos } from "@/data/photos";
import Parallax from "./Parallax";
import styles from "./AerialSpots.module.css";

type SpotKey = "main" | "rooms" | "tennis";

/** Positions are percentages of the aerial photo (where each building is in the shot). */
const spots: { id: SpotKey; x: number; y: number; photo: StaticImageData }[] = [
  { id: "main", x: 49, y: 77, photo: photos.entranceSunny },
  { id: "rooms", x: 61, y: 71, photo: photos.mainBuildingGarden },
  { id: "tennis", x: 68, y: 88, photo: photos.tennisCourt },
];

export default function AerialSpots() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState<SpotKey>("main");
  const current = spots.find((s) => s.id === active)!;
  const info = t.aerial.spots[active];

  return (
    <section id="intro" className={styles.section} aria-labelledby="aerial-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <h2 id="aerial-title" className="h2">
            {t.aerial.title}
          </h2>
          <p className={styles.lead}>{t.aerial.lead}</p>
          <dl className={styles.facts}>
            {t.intro.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>

          <article className={styles.card} key={active} aria-live="polite">
            <div className={styles.cardPhoto}>
              <Image src={current.photo} alt="" fill placeholder="blur" sizes="(min-width: 1200px) 12vw, 30vw" />
            </div>
            <div className={styles.cardBody}>
              <h3>{info.name}</h3>
              <p>{info.text}</p>
              {active === "rooms" && (
                <a href={`/${locale}#rooms`} className={styles.cardLink}>
                  {t.aerial.open}
                </a>
              )}
            </div>
          </article>
        </div>

        <div className={styles.photoWrap}>
          <div className={styles.photo}>
            <Parallax className={styles.parallax} amount={8} reveal={false}>
              <Image src={photos.aerialAutumn} alt="" fill placeholder="blur" sizes="(min-width: 1200px) 60vw, 100vw" />
            </Parallax>
            {spots.map((s) => (
              <button
                key={s.id}
                type="button"
                className={styles.spot}
                data-active={s.id === active || undefined}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                onClick={() => setActive(s.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.id)}
                aria-pressed={s.id === active}
              >
                <span className={styles.dot} />
                <span className={styles.label}>{t.aerial.spots[s.id].name}</span>
              </button>
            ))}
          </div>
          <p className={styles.hint}>{t.aerial.hint}</p>
        </div>
      </div>
    </section>
  );
}
