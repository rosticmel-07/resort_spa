import Image, { type StaticImageData } from "next/image";
import styles from "./PageHero.module.css";

/** The dark photo header of an inner page. The site header sits on top of it. */
export default function PageHero({
  kicker,
  title,
  lead,
  photo,
  position = "50% 50%",
}: {
  kicker?: string;
  title: string;
  lead: string;
  photo: StaticImageData;
  position?: string;
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.media}>
        <Image
          className={styles.photo}
          src={photo}
          alt=""
          fill
          preload
          quality={80}
          placeholder="blur"
          sizes="100vw"
          style={{ objectPosition: position }}
        />
        <div className={styles.shade} />
      </div>
      <div className={`container ${styles.content}`}>
        {kicker && <p className={styles.kicker}>{kicker}</p>}
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
      </div>
    </section>
  );
}
