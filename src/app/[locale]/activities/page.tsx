import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { activitiesPage as page } from "@/data/pages";
import PageHero from "@/components/pages/PageHero";
import BookBand from "@/components/pages/BookBand";
import Parallax from "@/components/Parallax";
import styles from "./activities.module.css";

export async function generateMetadata({ params }: PageProps<"/[locale]/activities">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: `${page.title[locale]} — ${getDictionary(locale).brand}`, description: page.lead[locale] };
}

export default async function ActivitiesPage({ params }: PageProps<"/[locale]/activities">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        kicker={t.hero.place}
        title={page.title[locale]}
        lead={page.lead[locale]}
        photo={page.hero}
        position="50% 30%"
      />

      <section className={styles.onSite} aria-labelledby="onsite-title">
        <div className="container">
          <h2 id="onsite-title" className="h2">
            {page.onSite.title[locale]}
          </h2>
          <div className={styles.cards}>
            {page.onSite.items.map((it) => (
              <article key={it.title.en} className={styles.card}>
                <Parallax className={styles.cardPhoto} amount={8}>
                  <Image
                    src={it.photo}
                    alt=""
                    fill
                    quality={80}
                    placeholder="blur"
                    sizes="(min-width: 1200px) 30vw, (min-width: 768px) 46vw, 82vw"
                  />
                </Parallax>
                <h3>{it.title[locale]}</h3>
                <p>{it.text[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.nearby} aria-labelledby="nearby-title">
        <div className={`container ${styles.nearbyGrid}`}>
          <div className={styles.nearbyText}>
            <h2 id="nearby-title" className="h2">
              {page.nearby.title[locale]}
            </h2>
            <p className={styles.lead}>{page.nearby.lead[locale]}</p>
            <dl className={styles.places}>
              {page.nearby.items.map((it) => (
                <div key={it.name.en}>
                  <dt>
                    {it.name[locale]}
                    <small>{it.text[locale]}</small>
                  </dt>
                  <dd>{it.value[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Parallax className={styles.nearbyPhoto} amount={10}>
            <Image
              src={page.nearby.photo}
              alt=""
              fill
              quality={80}
              placeholder="blur"
              sizes="(min-width: 1200px) 45vw, 100vw"
            />
          </Parallax>
        </div>
      </section>

      <section className={styles.seasons} aria-labelledby="seasons-title">
        <div className="container">
          <h2 id="seasons-title" className="h2">
            {page.seasons.title[locale]}
          </h2>
          <div className={styles.seasonGrid}>
            {page.seasons.items.map((it) => (
              <article key={it.title.en} className={styles.season}>
                <Parallax className={styles.seasonPhoto} amount={10}>
                  <Image
                    src={it.photo}
                    alt=""
                    fill
                    quality={80}
                    placeholder="blur"
                    sizes="(min-width: 768px) 46vw, 100vw"
                  />
                </Parallax>
                <h3>{it.title[locale]}</h3>
                <p>{it.text[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookBand locale={locale} />
    </>
  );
}
