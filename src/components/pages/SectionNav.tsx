import styles from "./SectionNav.module.css";

/** A row of anchors to the sections of a long page. Scrolls sideways on phones. */
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className={styles.nav} aria-label="Sections">
      <div className={`container ${styles.row}`}>
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} className={styles.link}>
            {it.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
