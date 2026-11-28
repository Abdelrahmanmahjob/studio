"use client";

import { useTranslations } from "next-intl";
import HeroActions from "./hero-actions";
import styles from "./hero.module.css";

const HEADLINE_LINES = ["headlineFirst", "headlineSecond"] as const;

/**
 * The headline is revealed line by line through a mask. Words and letters are never split:
 * that would break Arabic letter joining.
 */
export default function HeroContent() {
  const t = useTranslations("hero");

  return (
    <div className={styles.heroCopy}>
      <h1 id="hero-title" className={styles.headline} data-hero-headline>
        {HEADLINE_LINES.map((key) => (
          <span key={key} className={styles.lineMask}>
            <span className={styles.line} data-hero-line>
              {t(key)}
            </span>
          </span>
        ))}
      </h1>
      <p
        id="hero-description"
        className={styles.description}
        data-hero-description
      >
        {t("supporting")}
      </p>
      <HeroActions />
    </div>
  );
}
