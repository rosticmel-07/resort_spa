"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { featuredRooms } from "@/data/rooms";
import { Logo } from "./Header";
import styles from "./Footer.module.css";

export default function Footer() {
  const { locale, t } = useI18n();
  const home = `/${locale}`;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.col}>
            <h2 className={styles.heading}>{t.footer.contacts}</h2>
            <a className={styles.big} href={`tel:${t.footer.phone.replace(/\s/g, "")}`}>
              {t.footer.phone}
            </a>
            {t.footer.email && (
              <a className={styles.big} href={`mailto:${t.footer.email}`}>
                {t.footer.email}
              </a>
            )}
            <p className={styles.muted}>{t.footer.address}</p>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>{t.nav.rooms}</h2>
            {featuredRooms.map((h) => (
              <Link key={h.slug} href={`${home}/rooms/${h.slug}`} className={styles.link}>
                {h.name[locale]}
              </Link>
            ))}
            <Link href={`${home}/rooms`} className={styles.link}>
              {t.rooms.all}
            </Link>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>{t.brand}</h2>
            <Link href={`${home}/services`} className={styles.link}>
              {t.nav.territory}
            </Link>
            <Link href={`${home}/activities`} className={styles.link}>
              {t.nav.activities}
            </Link>
            <Link href={`${home}#events`} className={styles.link}>
              {t.nav.events}
            </Link>
            <Link href={`${home}#location`} className={styles.link}>
              {t.nav.location}
            </Link>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>{t.footer.social}</h2>
            <a className={styles.link} href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className={styles.link} href="https://t.me" target="_blank" rel="noreferrer">
              Telegram
            </a>
            <a className={styles.link} href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>

        <p className={styles.wordmark} aria-hidden="true">
          {t.brand}
        </p>

        <div className={styles.bottom}>
          <span className={styles.mark}>
            <Logo />
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span>{t.footer.demo}</span>
        </div>
      </div>
    </footer>
  );
}
