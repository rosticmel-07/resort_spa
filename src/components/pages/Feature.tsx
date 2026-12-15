import Image, { type StaticImageData } from "next/image";
import Parallax from "../Parallax";
import styles from "./Feature.module.css";

/** One service: text with a short list on one side, two or three photos on the other. */
export default function Feature({
  id,
  index,
  title,
  text,
  points,
  photos,
  flip,
}: {
  id: string;
  index: string;
  title: string;
  text: string;
  points: string[];
  photos: StaticImageData[];
  flip?: boolean;
}) {
  return (
    <section id={id} className={styles.section} data-flip={flip || undefined} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <span className={styles.index} aria-hidden="true">
            {index}
          </span>
          <h2 id={`${id}-title`} className="h2">
            {title}
          </h2>
          <p className={styles.lead}>{text}</p>
          <ul className={styles.points}>
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div className={styles.mosaic} aria-hidden="true">
          {photos.map((src, i) => (
            <Parallax key={src.src} className={styles.photo} amount={i === 0 ? 8 : 12}>
              <Image
                src={src}
                alt=""
                fill
                quality={80}
                placeholder="blur"
                sizes={i === 0 ? "(min-width: 1200px) 50vw, 100vw" : "(min-width: 1200px) 25vw, 50vw"}
              />
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
