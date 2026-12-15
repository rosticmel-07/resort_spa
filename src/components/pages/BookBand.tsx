import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./BookBand.module.css";

/** The closing block of an inner page: a call to pick a room, and the phone. */
export default function BookBand({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <h2 className="h2">{t.cta.title}</h2>
        <div className={styles.actions}>
          <Link href={`/${locale}/rooms`} className="btn btn--light">
            {t.cta.button}
          </Link>
          <a href={`tel:${t.footer.phone.replace(/\s/g, "")}`} className={styles.phone}>
            {t.footer.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
