"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { photos } from "@/data/photos";
import styles from "./Territory.module.css";

const images = [
  photos.pool1,
  photos.saunaJacuzziContrast,
  photos.spaBathCandles,
  photos.atticDining1,
  photos.tennisCourt,
  photos.kidsPoolJacuzzi,
];

export default function Territory() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  // Every service photo starts loading about two screens before the section,
  // so hovering a service never shows an empty or blurred frame.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "200% 0px" },
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} id="territory" className={styles.section} aria-labelledby="territory-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <h2 id="territory-title" className="h2">
            {t.territory.title}
          </h2>
          <div className={styles.intro}>
            <p className={styles.lead}>{t.territory.lead}</p>
            <Link href={`/${locale}/services`} className="btn">
              {t.territory.more}
            </Link>
          </div>
        </div>

        <div className={styles.stage} aria-hidden="true">
          {images.map((src, i) => (
            <div key={src.src} className={styles.frame} data-active={i === active || undefined}>
              <Image placeholder="blur" src={src} alt="" fill quality={80} loading={near ? "eager" : "lazy"} sizes="(min-width: 1200px) 44vw, 0px" />
            </div>
          ))}
        </div>

        <ul className={styles.list}>
          {t.territory.items.map((item, i) => (
            <li
              key={item.title}
              className={styles.item}
              data-active={i === active || undefined}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
            >
              <div className={styles.thumb}>
                <Image placeholder="blur" src={images[i]} alt="" fill quality={80} loading={near ? "eager" : "lazy"} sizes="(min-width: 1200px) 0px, (min-width: 768px) 40vw, 92vw" />
              </div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
