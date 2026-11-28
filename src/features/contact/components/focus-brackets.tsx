import styles from "./contact-page.module.css";

export default function FocusBrackets() {
  return (
    <span className={styles.bracketFrame} aria-hidden="true">
      <i className={`${styles.bracket} ${styles.bracketTopStart}`} data-focus-bracket />
      <i className={`${styles.bracket} ${styles.bracketTopEnd}`} data-focus-bracket />
      <i className={`${styles.bracket} ${styles.bracketBottomStart}`} data-focus-bracket />
      <i className={`${styles.bracket} ${styles.bracketBottomEnd}`} data-focus-bracket />
    </span>
  );
}
