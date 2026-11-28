import styles from "./hero.module.css";

const corners = [
  ["cornerTl", styles.cornerTl],
  ["cornerTr", styles.cornerTr],
  ["cornerBl", styles.cornerBl],
  ["cornerBr", styles.cornerBr],
] as const;

/**
 * Camera frame details, built from DOM + CSS borders (not a stretched SVG)
 * so brackets never distort across the different desktop / tablet / mobile aspect ratios.
 * Only the center reticle responds to the pointer; edge ticks and corners stay fixed.
 */
export default function ViewfinderOverlay() {
  return (
    <div className={styles.frame} data-hero-frame aria-hidden="true">
      {corners.map(([key, cls]) => (
        <span
          key={key}
          className={`${styles.corner} ${cls}`}
          data-frame-corner
        />
      ))}

      <span className={`${styles.tick} ${styles.tickTop}`} />
      <span className={`${styles.tick} ${styles.tickBottom}`} />
      <span className={`${styles.tick} ${styles.tickStart}`} />
      <span className={`${styles.tick} ${styles.tickEnd}`} />

      <svg className={styles.reticle} viewBox="0 0 100 100" focusable="false">
        <circle className={styles.reticleRing} cx="50" cy="50" r="30" />
        <path
          className={styles.reticleRing}
          d="M50 6V26M50 74V94M6 50H26M74 50H94"
        />
        <circle className={styles.reticleDot} cx="50" cy="50" r="3" />
      </svg>

      <span className={styles.recMark}>
        <span />
      </span>
    </div>
  );
}
